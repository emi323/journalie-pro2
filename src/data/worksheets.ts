import type { TherapyName } from "./psychoeducation";

export const worksheetPrompts: Record<TherapyName, string[]> = {
  OCD: [
    "What triggered the obsession?",
    "What is OCD asking you to know, prevent, or fix?",
    "What compulsion are you pulled toward?",
    "What would response prevention look like here?",
  ],
  ACT: [
    "What thoughts or feelings are showing up?",
    "What are your away moves?",
    "What matters here?",
    "What small toward move could you take?",
  ],
  DBT: [
    "What happened?",
    "What is Emotion Mind saying?",
    "What is Reasonable Mind saying?",
    "What might Wise Mind say?",
  ],
  CBT: [
    "What happened?",
    "What automatic thought appeared?",
    "What emotions followed?",
    "What is a more balanced perspective?",
  ],
  IFS: [
    "Which part is present?",
    "What job is it trying to do?",
    "What is it afraid would happen if it stopped?",
    "What might it need?",
  ],
  Somatic: [
    "Where do you notice activation?",
    "How would you describe the sensation?",
    "What can you notice around you?",
    "What feels supportive or steadying?",
  ],
};
