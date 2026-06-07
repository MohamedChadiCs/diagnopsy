import { DiagnosisDefinition } from '../../types';

export const SLEEP_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '7A00', name: 'Insomnia Disorder',
    dsm5Code: '780.52', dsm5Name: 'Insomnia Disorder',
    description: 'Predominant complaint of dissatisfaction with sleep quantity or quality, with difficulty initiating, maintaining sleep, or early-morning awakening. ≥3 nights/week for ≥3 months. Causes clinically significant distress or impairment.',
    required: ['difficultyFallingAsleep'],
    requiredGroups: [['difficultyFallingAsleep', 'frequentAwakening', 'earlyAwakening']],
    supporting: [
      'concentrationReduced', 'irritability', 'depressedMood', 'excessiveWorry',
      'memoryImpairment', 'activityReduced', 'daytimeSleepiness'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 90, durationLabel: '≥3 nights/week for ≥3 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['7A01', '6A70', '6B00'],
    specifiers: ['Episodic', 'Persistent', 'Recurrent'],
  },
  {
    code: '7A01', name: 'Hypersomnolence Disorder',
    dsm5Code: '780.54', dsm5Name: 'Hypersomnolence Disorder',
    description: 'Self-reported excessive sleepiness despite ≥7 hours of sleep, with recurrent periods of sleep or lapses within the same day. ≥3 times/week for ≥1 month.',
    required: ['excessiveSleeping', 'daytimeSleepiness'],
    supporting: [
      'concentrationReduced', 'memoryImpairment', 'depressedMood', 'irritability',
      'activityReduced'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: '≥3 times/week for ≥1 month',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['7A00', '6A70', '6A73'],
    specifiers: ['Acute', 'Subacute', 'Persistent'],
  },
  {
    code: '7A02', name: 'Narcolepsy',
    dsm5Code: '347.00', dsm5Name: 'Narcolepsy',
    description: 'Recurrent periods of an irrepressible need to sleep, lapsing into sleep, or napping occurring within the same day. ≥3 times/week for ≥3 months. Often accompanied by cataplexy, hypocretin deficiency, or specific REM sleep abnormalities.',
    required: ['daytimeSleepiness'],
    supporting: [
      'excessiveSleeping', 'concentrationReduced', 'memoryImpairment', 'hallucinations', 'frequentAwakening'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 90, durationLabel: '≥3 nights/week for ≥3 months',
    minSeverity: 3, severityLabel: 'Severe',
    differential: ['7A01', '7A00', '6A70'],
    specifiers: ['Type 1 (with cataplexy/hypocretin deficiency)', 'Type 2 (without cataplexy/hypocretin deficiency)'],
  },
  {
    code: '7A03', name: 'Obstructive Sleep Apnoea',
    dsm5Code: '327.23', dsm5Name: 'Obstructive Sleep Apnea Hypopnea',
    description: 'Repeated episodes of partial or complete upper airway obstruction during sleep, usually associated with snoring, gasping, and daytime sleepiness.',
    required: ['frequentAwakening', 'daytimeSleepiness'],
    supporting: [
      'difficultyFallingAsleep', 'concentrationReduced', 'memoryImpairment', 'irritability', 'depressedMood'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 2, minDurationDays: 30, durationLabel: 'Chronic recurrent',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['7A00', '7A01', '7A22'],
    specifiers: ['Mild', 'Moderate', 'Severe'],
  },
  {
    code: '7A04', name: 'Circadian Rhythm Sleep-Wake Disorder',
    dsm5Code: '327.3x', dsm5Name: 'Circadian Rhythm Sleep-Wake Disorders',
    description: 'A persistent or recurrent pattern of sleep disruption primarily due to an alteration of the circadian system or a misalignment between the endogenous circadian rhythm and the sleep-wake schedule required by an individual\'s physical environment or social/professional schedule.',
    required: ['difficultyFallingAsleep', 'daytimeSleepiness'],
    supporting: [
      'frequentAwakening', 'earlyAwakening', 'concentrationReduced', 'memoryImpairment', 'irritability', 'depressedMood'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 2, minSupporting: 1, minDurationDays: 90, durationLabel: '≥3 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['7A00', '7A01', '6A70'],
    specifiers: ['Delayed sleep phase type', 'Advanced sleep phase type', 'Irregular sleep-wake type', 'Non-24-hour sleep-wake type', 'Shift work type'],
  },
  {
    code: '7A20', name: 'Non-REM Sleep Arousal Disorders',
    dsm5Code: '327.4x', dsm5Name: 'Non-Rapid Eye Movement Sleep Arousal Disorders',
    description: 'Recurrent episodes of incomplete awakening from sleep, usually occurring during the first third of the major sleep episode, accompanied by sleepwalking or sleep terrors.',
    required: ['frequentAwakening'],
    supporting: [
      'daytimeSleepiness', 'fear', 'concentrationReduced', 'memoryImpairment'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: 'Recurrent episodes',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['7A22', '7A00', '6B40'],
    specifiers: ['Sleepwalking type', 'Sleep terror type'],
  },
  {
    code: '7A22', name: 'Nightmare Disorder',
    dsm5Code: '307.47', dsm5Name: 'Nightmare Disorder',
    description: 'Repeated occurrences of extended, extremely dysphoric, well-remembered dreams that usually involve efforts to avoid threats. Causes clinically significant distress.',
    required: ['nightmares'],
    supporting: [
      'difficultyFallingAsleep', 'fear', 'depressedMood', 'concentrationReduced',
      'excessiveWorry', 'daytimeSleepiness'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: 'Frequent episodes ≥1 month',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B40', '7A00', '6A70'],
    specifiers: ['During sleep onset', 'Acute', 'Subacute', 'Persistent'],
  },
  {
    code: '7A23', name: 'Restless Legs Syndrome',
    dsm5Code: '333.94', dsm5Name: 'Restless Legs Syndrome',
    description: 'An urge to move the legs, usually accompanied by or in response to uncomfortable and unpleasant sensations in the legs, characterized by worsening during rest, relief by movement, and worsening in the evening/night.',
    required: ['difficultyFallingAsleep'],
    supporting: [
      'frequentAwakening', 'daytimeSleepiness', 'concentrationReduced', 'irritability', 'restlessness'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 2, minDurationDays: 90, durationLabel: '≥3 times/week for ≥3 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['7A00', '6B00', '6A70'],
    specifiers: [],
  }
];
