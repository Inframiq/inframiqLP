// The feedback survey's POST body for /api/feedback. Answers and the
// product context only: no email or other contact details are sent with
// survey responses (see src/lib/privacy.ts). Pure: tested by
// tests/feedback.test.mjs.

export interface SurveyAnswers {
  attention: string;
  confusion: string;
  intent: string;
  missing: string;
}

export function surveyPayload(context: string, answers: SurveyAnswers): { context: string } & SurveyAnswers {
  const { attention, confusion, intent, missing } = answers;
  return { context, attention, confusion, intent, missing };
}
