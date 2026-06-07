import { DiagnosisDefinition } from '../../types';

export const TRAUMA_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6B40', name: 'Post-Traumatic Stress Disorder',
    dsm5Code: '309.81', dsm5Name: 'Post-Traumatic Stress Disorder',
    description: 'Exposure to actual/threatened death, serious injury or sexual violence, followed by intrusion, avoidance, negative cognitions/mood, and hyperarousal; ≥1 month.',
    required: ['nightmares', 'restlessness'],
    supporting: [
      'difficultyFallingAsleep', 'aggressiveBehavior', 'moodSwings', 'socialWithdrawal',
      'memoryImpairment', 'concentrationReduced', 'irritability', 'fear', 'depressedMood',
      'activityIncreased', 'trauma_physicalAbuse', 'trauma_emotionalAbuse', 'trauma_sexualAbuse',
      'trauma_domesticViolence', 'trauma_majorLifeTrauma'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 2, minSupporting: 2, minDurationDays: 30, durationLabel: '≥1 month post-trauma',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B41', '6B00', '6A70'],
    specifiers: ['With dissociative symptoms', 'Delayed expression'],
  },
  {
    code: '6B41', name: 'Complex Post-Traumatic Stress Disorder',
    dsm5Code: '309.81', dsm5Name: 'PTSD (with complex features)',
    description: 'PTSD criteria plus disturbances in self-organization: affect dysregulation, negative self-concept, and relationship difficulties. Typically follows prolonged or repeated trauma.',
    required: ['nightmares', 'moodSwings'],
    supporting: [
      'restlessness', 'difficultyFallingAsleep', 'aggressiveBehavior', 'socialWithdrawal',
      'memoryImpairment', 'concentrationReduced', 'irritability', 'fear', 'depressedMood',
      'hopelessness', 'selfHarm', 'suicidalThoughts',
      'trauma_physicalAbuse', 'trauma_emotionalAbuse', 'trauma_sexualAbuse',
      'trauma_domesticViolence', 'trauma_majorLifeTrauma'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 2, minSupporting: 3, minDurationDays: 30, durationLabel: '≥1 month post-trauma',
    minSeverity: 3, severityLabel: 'Severe',
    differential: ['6B40', '6D10', '6A70'],
    specifiers: ['With affect dysregulation', 'With negative self-concept', 'With interpersonal disturbances'],
  },
  {
    code: '6B42', name: 'Adjustment Disorder',
    dsm5Code: '309.x', dsm5Name: 'Adjustment Disorders',
    description: 'Maladaptive reaction to an identifiable psychosocial stressor, developing within 1 month of onset. Symptoms do not meet criteria for another specific disorder. Resolves within 6 months.',
    required: ['depressedMood', 'excessiveWorry'],
    requiredGroups: [['depressedMood', 'excessiveWorry', 'moodSwings', 'aggressiveBehavior']],
    supporting: [
      'difficultyFallingAsleep', 'concentrationReduced', 'socialWithdrawal',
      'irritability', 'restlessness', 'hopelessness'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 1, durationLabel: 'Within 1 month of stressor; resolves ≤6 months',
    minSeverity: 1, severityLabel: 'Mild–Moderate',
    differential: ['6A70', '6B00', '6B40'],
    specifiers: ['With depressed mood', 'With anxiety', 'With mixed anxiety and depressed mood', 'With disturbance of conduct'],
  },
  {
    code: '6B43', name: 'Acute Stress Reaction',
    dsm5Code: '308.3', dsm5Name: 'Acute Stress Disorder',
    description: 'Transient emotional, cognitive and behavioural symptoms immediately following an overwhelming traumatic experience; resolves within 4 weeks.',
    required: ['aggressiveBehavior', 'moodSwings'],
    supporting: ['difficultyFallingAsleep', 'nightmares', 'fear', 'restlessness', 'concentrationReduced', 'memoryImpairment'],
    exclusions: [],
    contradictory: [],
    minRequired: 2, minSupporting: 1, minDurationDays: 1, durationLabel: '<4 weeks post-trauma',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B40', '6B00', '6A70'],
  },
  {
    code: '6B44', name: 'Prolonged Grief Disorder',
    dsm5Code: 'V62.82', dsm5Name: 'Persistent Complex Bereavement Disorder',
    description: 'Persistent and pervasive grief response following the death of a close person, exceeding expected social/cultural norms. Longing for the deceased, emotional pain, preoccupation with the deceased. ≥6 months (adults) / ≥6 months (children).',
    required: ['depressedMood', 'socialWithdrawal'],
    supporting: [
      'hopelessness', 'anhedonia', 'difficultyFallingAsleep', 'concentrationReduced',
      'excessiveGuilt', 'suicidalThoughts', 'activityReduced', 'moodSwings'
    ],
    exclusions: [],
    contradictory: ['euphoria', 'grandiosity'],
    minRequired: 2, minSupporting: 2, minDurationDays: 180, durationLabel: '≥6 months after bereavement',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6A70', '6B42', '6B00'],
    specifiers: [],
  }
];
