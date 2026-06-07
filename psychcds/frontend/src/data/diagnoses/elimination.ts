import { DiagnosisDefinition } from '../../types';

export const ELIMINATION_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6C00', name: 'Enuresis',
    dsm5Code: '307.6', dsm5Name: 'Enuresis',
    description: 'Repeated voiding of urine into bed or clothes, whether involuntary or intentional. The behaviour is clinically significant as manifested by either a frequency of at least twice a week for at least 3 consecutive months or the presence of clinically significant distress or impairment.',
    required: ['enuresis'],
    supporting: ['socialWithdrawal', 'depressedMood', 'excessiveGuilt', 'anxiety'],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 0, minDurationDays: 90, durationLabel: 'At least 3 months (or significant distress)',
    minSeverity: 1, severityLabel: 'Mild–Moderate',
    differential: ['6C01', 'MedicalCondition'],
    specifiers: ['Nocturnal only', 'Diurnal only', 'Nocturnal and diurnal'],
  },
  {
    code: '6C01', name: 'Encopresis',
    dsm5Code: '307.7', dsm5Name: 'Encopresis',
    description: 'Repeated passage of faeces into inappropriate places (e.g., clothing, floor), whether involuntary or intentional. At least one such event occurs each month for at least 3 months.',
    required: ['encopresis'],
    supporting: ['socialWithdrawal', 'depressedMood', 'excessiveGuilt', 'aggressiveBehavior'],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 0, minDurationDays: 90, durationLabel: 'At least 3 months',
    minSeverity: 1, severityLabel: 'Mild–Moderate',
    differential: ['6C00', 'MedicalCondition'],
    specifiers: ['With constipation and overflow incontinence', 'Without constipation and overflow incontinence'],
  }
];
