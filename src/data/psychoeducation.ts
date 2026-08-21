export type TherapyName = "OCD" | "ACT" | "DBT" | "CBT" | "IFS" | "Somatic";

export const psychoeducation: Record<TherapyName, string[]> = {
  OCD: [
    "OCD can involve intrusive thoughts, images, urges, or doubts that feel important or threatening.",
    "Compulsions can be visible actions or mental rituals such as checking, reassurance-seeking, reviewing, or researching.",
    "ERP-style practice involves approaching triggers while reducing rituals and allowing uncertainty to remain.",
  ],
  ACT: [
    "ACT focuses on psychological flexibility rather than trying to eliminate every difficult thought or feeling.",
    "Defusion means noticing a thought as a mental event instead of automatically treating it as a command or fact.",
    "Values help guide small actions even when discomfort is present.",
  ],
  DBT: [
    "DBT teaches mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness.",
    "STOP creates a pause between an urge and an action.",
    "Wise Mind aims to integrate emotional and reasonable information.",
  ],
  CBT: [
    "CBT explores links between situations, thoughts, emotions, body sensations, and behaviour.",
    "Automatic thoughts can feel convincing without representing the whole picture.",
    "Balanced thinking aims to include the evidence rather than force positivity.",
  ],
  IFS: [
    "Parts-based reflection treats inner conflict as different protective or vulnerable perspectives.",
    "Protective parts may use criticism, control, urgency, or avoidance because they expect something difficult.",
    "Curiosity can help you understand what a part fears and needs.",
  ],
  Somatic: [
    "Somatic reflection brings attention to present-moment body sensations.",
    "The goal does not have to be immediate relaxation.",
    "Orienting means deliberately noticing neutral or supportive details in the environment.",
  ],
};
