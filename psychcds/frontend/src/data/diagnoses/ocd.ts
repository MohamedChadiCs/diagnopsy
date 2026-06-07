import { DiagnosisDefinition } from '../../types';

export const OCD_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6B20', name: 'Obsessive-Compulsive Disorder',
    dsm5Code: '300.3', dsm5Name: 'Obsessive-Compulsive Disorder',
    description: 'Recurrent, time-consuming obsessions and/or compulsions occupying >1 hour/day, causing significant distress or functional impairment.',
    required: ['obsessions'],
    supporting: ['compulsions', 'excessiveWorry', 'restlessness', 'aggressiveBehavior', 'concentrationReduced', 'socialAnxiety', 'difficultyFallingAsleep'],
    exclusions: [],
    contradictory: ['euphoria', 'grandiosity'],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: '>1 hr/day for ≥1 month',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B21', '6B00', '6A70'],
    specifiers: ['With good/fair insight', 'With poor insight', 'With tic-related disorder'],
  },
  {
    code: '6B21', name: 'Body Dysmorphic Disorder',
    dsm5Code: '300.7', dsm5Name: 'Body Dysmorphic Disorder',
    description: 'Preoccupation with perceived defects in physical appearance; repetitive behaviours causing significant distress.',
    required: ['obsessions'],
    supporting: ['socialAnxiety', 'socialWithdrawal', 'aggressiveBehavior', 'concentrationReduced', 'excessiveWorry'],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 2, minDurationDays: 30, durationLabel: '≥1 month',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6B04', '6A70'],
  },
  {
    code: '6B24', name: 'Hoarding Disorder',
    dsm5Code: '300.3', dsm5Name: 'Hoarding Disorder',
    description: 'Persistent difficulty discarding or parting with possessions, regardless of their actual value, resulting in accumulation that congests living areas and substantially compromises their intended use.',
    required: ['obsessions', 'compulsions'],
    supporting: [
      'socialWithdrawal', 'excessiveWorry', 'concentrationReduced',
      'activityReduced', 'depressedMood'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6A70', '6B00'],
    specifiers: ['With excessive acquisition', 'With good/fair insight', 'With poor insight'],
  },
  {
    code: '6B25.0', name: 'Trichotillomania (Hair-Pulling Disorder)',
    dsm5Code: '312.39', dsm5Name: 'Trichotillomania (Hair-Pulling Disorder)',
    description: 'Recurrent pulling out of one\'s own hair, resulting in hair loss. Repeated attempts to decrease or stop. Causes clinically significant distress or impairment.',
    required: ['compulsions'],
    supporting: [
      'excessiveWorry', 'socialWithdrawal', 'depressedMood', 'restlessness', 'concentrationReduced'
    ],
    exclusions: ['delusions'],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: '≥1 month of recurrent pulling',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6B25.1', '6B21'],
    specifiers: [],
  },
  {
    code: '6B25.1', name: 'Excoriation (Skin-Picking) Disorder',
    dsm5Code: '698.4', dsm5Name: 'Excoriation (Skin-Picking) Disorder',
    description: 'Recurrent skin picking resulting in skin lesions. Repeated attempts to decrease or stop. Causes clinically significant distress or impairment.',
    required: ['compulsions'],
    supporting: [
      'excessiveWorry', 'socialWithdrawal', 'depressedMood', 'restlessness', 'selfHarm'
    ],
    exclusions: ['delusions'],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: '≥1 month of recurrent picking',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6B25.0', '6D10'],
    specifiers: [],
  },
  {
    code: '6B23', name: 'Hypochondriasis (Illness Anxiety Disorder)',
    dsm5Code: '300.7', dsm5Name: 'Illness Anxiety Disorder',
    description: 'Preoccupation with having or acquiring a serious illness despite absence of significant somatic symptoms. High health anxiety with excessive health-related behaviours. ≥6 months.',
    required: ['excessiveWorry', 'obsessions'],
    supporting: [
      'fear', 'socialWithdrawal', 'concentrationReduced', 'difficultyFallingAsleep',
      'depressedMood', 'restlessness'
    ],
    exclusions: ['delusions'],
    contradictory: [],
    minRequired: 2, minSupporting: 1, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6B21', '6B00'],
    specifiers: ['Care-seeking type', 'Care-avoidant type'],
  }
];
