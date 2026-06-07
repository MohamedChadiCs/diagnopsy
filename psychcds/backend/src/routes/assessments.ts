import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { Assessment } from '../models/Assessment';
import { Patient } from '../models/Patient';
import { authenticate, AuthRequest } from '../middleware/auth';
import { runDiagnosticEngine } from '../services/diagnosticEngine';

const router = Router();
router.use(authenticate);

// GET /api/assessments - list assessments
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt((req.query.page as string) || '1');
    const limit = parseInt((req.query.limit as string) || '20');
    const patientId = req.query.patient as string;
    const status = req.query.status as string;

    const filter: Record<string, unknown> = { psychiatrist: req.user!.id };
    if (patientId) filter.patient = patientId;
    if (status) filter.status = status;

    const total = await Assessment.countDocuments(filter);
    const assessments = await Assessment.find(filter)
      .populate('patient', 'firstName lastName patientId dateOfBirth gender')
      .sort({ sessionDate: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      assessments,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch {
    res.status(500).json({ error: 'Failed to fetch assessments' });
  }
});

// POST /api/assessments - create new assessment
router.post(
  '/',
  [body('patient').notEmpty().withMessage('Patient ID required')],
  async (req: AuthRequest, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    try {
      // Verify patient belongs to this psychiatrist
      const patient = await Patient.findOne({
        _id: req.body.patient,
        psychiatrist: req.user!.id,
      });
      if (!patient) {
        res.status(404).json({ error: 'Patient not found' });
        return;
      }

      const assessment = await Assessment.create({
        ...req.body,
        psychiatrist: req.user!.id,
      });

      await assessment.populate('patient', 'firstName lastName patientId dateOfBirth gender');
      res.status(201).json(assessment);
    } catch (err) {
      res.status(500).json({ error: 'Failed to create assessment' });
    }
  }
);

// GET /api/assessments/:id
router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assessment = await Assessment.findOne({
      _id: req.params.id,
      psychiatrist: req.user!.id,
    }).populate('patient', 'firstName lastName patientId dateOfBirth gender');

    if (!assessment) {
      res.status(404).json({ error: 'Assessment not found' });
      return;
    }
    res.json(assessment);
  } catch {
    res.status(500).json({ error: 'Failed to fetch assessment' });
  }
});

// PATCH /api/assessments/:id - update assessment
router.patch('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assessment = await Assessment.findOne({
      _id: req.params.id,
      psychiatrist: req.user!.id,
    });

    if (!assessment) {
      res.status(404).json({ error: 'Assessment not found' });
      return;
    }

    const allowed = [
      'sessionDate', 'chiefComplaint', 'symptoms', 'functionalImpairment',
      'diagnosticResults', 'confirmedDiagnosis', 'medications',
      'followUpRecommendations', 'followUpDate', 'clinicalNotes', 'status',
    ];

    allowed.forEach((k) => {
      if (req.body[k] !== undefined) {
        (assessment as Record<string, unknown>)[k] = req.body[k];
      }
    });

    await assessment.save();
    await assessment.populate('patient', 'firstName lastName patientId dateOfBirth gender');
    res.json(assessment);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update assessment' });
  }
});

// DELETE /api/assessments/:id
router.delete('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assessment = await Assessment.findOneAndDelete({
      _id: req.params.id,
      psychiatrist: req.user!.id,
    });
    if (!assessment) {
      res.status(404).json({ error: 'Assessment not found' });
      return;
    }
    res.json({ message: 'Assessment deleted' });
  } catch {
    res.status(500).json({ error: 'Failed to delete assessment' });
  }
});

// POST /api/assessments/:id/run-engine - run diagnostic engine
router.post('/:id/run-engine', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assessment = await Assessment.findOne({
      _id: req.params.id,
      psychiatrist: req.user!.id,
    });

    if (!assessment) {
      res.status(404).json({ error: 'Assessment not found' });
      return;
    }

    const symptomsObj: Record<string, { present: boolean; severity: number }> = {};
    if (assessment.symptoms) {
      for (const [key, val] of assessment.symptoms.entries()) {
        symptomsObj[key] = { present: val.present, severity: val.severity };
      }
    }

    const results = diagnosticEngine.run(symptomsObj);
    assessment.diagnosticResults = results;
    await assessment.save();

    res.json({ diagnosticResults: results });
  } catch (err) {
    res.status(500).json({ error: 'Failed to run diagnostic engine' });
  }
});

// POST /api/assessments/:id/confirm-diagnosis
router.post('/:id/confirm-diagnosis', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { code, name, score, notes } = req.body;

    const assessment = await Assessment.findOneAndUpdate(
      { _id: req.params.id, psychiatrist: req.user!.id },
      {
        $set: {
          confirmedDiagnosis: {
            code, name, score,
            notes: notes || '',
            confirmedAt: new Date(),
            confirmedBy: req.user!.id,
          },
          status: 'completed',
        },
      },
      { new: true }
    );

    if (!assessment) {
      res.status(404).json({ error: 'Assessment not found' });
      return;
    }
    res.json(assessment);
  } catch {
    res.status(500).json({ error: 'Failed to confirm diagnosis' });
  }
});

// GET /api/assessments/patient/:patientId/progress - symptom progress over time
router.get('/patient/:patientId/progress', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assessments = await Assessment.find({
      patient: req.params.patientId,
      psychiatrist: req.user!.id,
    })
      .sort({ sessionDate: 1 })
      .select('sessionDate symptoms confirmedDiagnosis riskLevel sessionNumber')
      .lean();

    if (!assessments.length) {
      res.json({ sessions: [], symptomTrends: {} });
      return;
    }

    // Extract symptom trends
    const allSymptoms = new Set<string>();
    assessments.forEach((a) => {
      if (a.symptoms) {
        Object.keys(a.symptoms).forEach((k) => allSymptoms.add(k));
      }
    });

    const symptomTrends: Record<string, number[]> = {};
    allSymptoms.forEach((sym) => {
      symptomTrends[sym] = assessments.map((a) => {
        const symData = a.symptoms ? (a.symptoms as Record<string, { present: boolean; severity: number }>)[sym] : null;
        return symData?.present ? symData.severity : 0;
      });
    });

    const sessions = assessments.map((a) => ({
      id: a._id,
      date: a.sessionDate,
      sessionNumber: a.sessionNumber,
      riskLevel: a.riskLevel,
      confirmedDiagnosis: a.confirmedDiagnosis,
    }));

    res.json({ sessions, symptomTrends });
  } catch {
    res.status(500).json({ error: 'Failed to fetch progress data' });
  }
});

export default router;
