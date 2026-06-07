import { DiagnosisDefinition } from '../../types';

export const DISRUPTIVE_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6C90.0', name: 'Oppositional Defiant Disorder',
    dsm5Code: '313.81', dsm5Name: 'Oppositional Defiant Disorder',
    description: 'A pattern of angry/irritable mood, argumentative/defiant behaviour, or vindictiveness lasting at least 6 months, exhibited during interaction with at least one individual who is not a sibling.',
    required: ['irritability', 'aggressiveBehavior'],
    supporting: ['restlessness', 'moodSwings', 'activityIncreased'],
    exclusions: ['auditoryHallucinations', 'delusions'],
    contradictory: [],
    minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C91', '6A60', '6A80', '6A70'],
    specifiers: ['Mild', 'Moderate', 'Severe'],
  },
  {
    code: '6C91.0', name: 'Conduct Disorder',
    dsm5Code: '312.89', dsm5Name: 'Conduct Disorder',
    description: 'A repetitive and persistent pattern of behaviour in which the basic rights of others or major age-appropriate societal norms or rules are violated.',
    required: ['aggressiveBehavior'],
    supporting: ['irritability', 'impulsivity', 'socialWithdrawal', 'substanceCraving'],
    exclusions: ['auditoryHallucinations', 'delusions'],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 365, durationLabel: '≥12 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C90.0', '6A60', '6A80'],
    specifiers: ['Childhood onset type', 'Adolescent onset type', 'With limited prosocial emotions'],
  }
];
