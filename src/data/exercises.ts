import type { TherapyName } from "./psychoeducation";

export type FieldType =
  "text" | "textarea" | "range" | "number" | "select" | "checkbox";

export type ExerciseField = {
  name: string;
  label: string;
  type: FieldType;

  section?: string;
  help?: string;
  example?: string;
  placeholder?: string;

  min?: number;
  max?: number;
  step?: number;

  options?: string[];

  defaultValue?: string | number | boolean;
};

export type TherapyExercise = {
  id: string;
  title: string;
  description: string;
  fields: ExerciseField[];
};

export const exercises: Record<TherapyName, TherapyExercise[]> = {
  OCD: [
    {
      id: "ocd-cycle",
      title: "OCD Cycle Tracker",
      description:
        "Map the trigger, obsession, distress, compulsion and response-prevention choice.",
      fields: [
        {
          name: "trigger",
          section: "Step 1",
          label: "What triggered OCD?",
          type: "textarea",
          placeholder: "Situation, thought, image, sensation or memory...",
        },
        {
          name: "obsession",
          section: "Step 2",
          label: "What did OCD say?",
          type: "textarea",
          placeholder: "What if...? Maybe...? How do I know...?",
        },
        {
          name: "distress",
          section: "Step 3",
          label: "How strong was the distress or urge?",
          type: "range",
          min: 0,
          max: 10,
          defaultValue: 5,
        },
        {
          name: "compulsion",
          section: "Step 4",
          label: "What compulsion did you feel pulled toward?",
          type: "textarea",
          placeholder: "Checking, reassurance, reviewing, researching...",
        },
        {
          name: "response",
          section: "Step 5",
          label: "What could response prevention look like?",
          type: "textarea",
          placeholder: "Maybe, maybe not. I can continue without solving this.",
        },
      ],
    },

    {
      id: "erp-ladder",
      title: "ERP Ladder",
      description:
        "Plan an exposure and identify the ritual you want to practise reducing.",
      fields: [
        {
          name: "exposure",
          label: "Exposure idea",
          type: "textarea",
        },
        {
          name: "difficulty",
          label: "Expected difficulty",
          type: "range",
          min: 0,
          max: 10,
          defaultValue: 4,
        },
        {
          name: "ritual",
          label: "Compulsion to resist",
          type: "textarea",
        },
        {
          name: "learning",
          label: "What are you practising learning?",
          type: "textarea",
        },
      ],
    },

    {
      id: "skin-picking",
      title: "Skin-Picking Trigger Log",
      description:
        "Notice patterns around urges, triggers and skin-picking behaviour.",
      fields: [
        {
          name: "location",
          label: "Where were you?",
          type: "text",
        },
        {
          name: "activity",
          label: "What were you doing?",
          type: "text",
        },
        {
          name: "trigger",
          label: "What triggered the urge?",
          type: "textarea",
        },
        {
          name: "urge",
          label: "Urge intensity",
          type: "range",
          min: 0,
          max: 10,
          defaultValue: 5,
        },
        {
          name: "response",
          label: "Alternative response",
          type: "textarea",
        },
      ],
    },

    {
      id: "urge-timer",
      title: "Compulsion Delay Timer",
      description:
        "Practise allowing an urge to be present before deciding what to do.",
      fields: [],
    },
  ],

  ACT: [
    {
      id: "choice-point",
      title: "Choice Point",
      description: "Notice what is showing up and choose a values-led action.",
      fields: [
        {
          name: "situation",
          label: "Situation",
          type: "textarea",
        },
        {
          name: "thoughts",
          label: "Thoughts / stories",
          type: "textarea",
        },
        {
          name: "feelings",
          label: "Feelings / sensations",
          type: "textarea",
        },
        {
          name: "away",
          label: "Away moves",
          type: "textarea",
        },
        {
          name: "values",
          label: "Values",
          type: "textarea",
        },
        {
          name: "toward",
          label: "Toward move",
          type: "textarea",
        },
      ],
    },

    {
      id: "defusion",
      title: "Defusion Practice",
      description: "Practise noticing thoughts as thoughts.",
      fields: [
        {
          name: "thought",
          label: "Thought",
          type: "textarea",
        },
        {
          name: "hooked",
          label: "How hooked do you feel?",
          type: "range",
          min: 0,
          max: 10,
          defaultValue: 5,
        },
        {
          name: "phrase",
          label: "Defusion phrase",
          type: "select",
          options: [
            "I'm noticing I'm having the thought that...",
            "My mind is telling me...",
            "There goes that story again.",
            "Thank you, mind.",
          ],
        },
      ],
    },

    {
      id: "values",
      title: "Values Compass",
      description: "Explore directions that matter to you.",
      fields: [
        {
          name: "relationships",
          label: "Relationships",
          type: "textarea",
        },
        {
          name: "learning",
          label: "Learning / growth",
          type: "textarea",
        },
        {
          name: "health",
          label: "Health / wellbeing",
          type: "textarea",
        },
        {
          name: "action",
          label: "One small values-based action",
          type: "textarea",
        },
      ],
    },

    {
      id: "drop-anchor",
      title: "Drop Anchor",
      description: "Reconnect with your body and the present moment.",
      fields: [
        {
          name: "notice",
          label: "What is showing up?",
          type: "textarea",
        },
        {
          name: "body",
          label: "What can you feel in your body?",
          type: "textarea",
        },
        {
          name: "world",
          label: "What can you notice around you?",
          type: "textarea",
        },
      ],
    },

    {
      id: "leaves-stream",
      title: "Leaves on a Stream",
      description:
        "Place thoughts on leaves and watch them move through awareness.",
      fields: [],
    },
  ],

  DBT: [
    {
      id: "stop",
      title: "STOP",
      description: "Pause before acting on an urge.",
      fields: [
        {
          name: "stop",
          label: "S — Stop",
          type: "textarea",
        },
        {
          name: "step",
          label: "T — Take a step back",
          type: "textarea",
        },
        {
          name: "observe",
          label: "O — Observe",
          type: "textarea",
        },
        {
          name: "proceed",
          label: "P — Proceed mindfully",
          type: "textarea",
        },
      ],
    },

    {
      id: "wise-mind",
      title: "Wise Mind",
      description: "Compare Emotion Mind and Reasonable Mind.",
      fields: [
        {
          name: "emotion",
          label: "Emotion Mind",
          type: "textarea",
        },
        {
          name: "reason",
          label: "Reasonable Mind",
          type: "textarea",
        },
        {
          name: "wise",
          label: "Wise Mind",
          type: "textarea",
        },
      ],
    },

    {
      id: "recognizing-emotions",
      title: "Recognizing Your Emotions",
      description:
        "Explore the situation, interpretation, emotions, urges, actions and outcomes.",
      fields: [
        {
          name: "situation",
          section: "Step 1",
          label: "Describe the situation",
          type: "textarea",
        },
        {
          name: "interpretation",
          section: "Step 2",
          label: "How did you interpret the situation?",
          type: "textarea",
        },
        {
          name: "primaryEmotion",
          section: "Step 3",
          label: "Primary emotion",
          type: "select",
          options: [
            "Anger",
            "Fear",
            "Sadness",
            "Shame",
            "Guilt",
            "Disappointment",
            "Loneliness",
            "Joy",
            "Other",
          ],
        },
        {
          name: "intensity",
          section: "Step 3",
          label: "Emotion intensity",
          type: "range",
          min: 0,
          max: 10,
          defaultValue: 5,
        },
        {
          name: "secondary",
          section: "Step 3",
          label: "Secondary emotions",
          type: "textarea",
        },
        {
          name: "body",
          section: "Step 3",
          label: "What happened in your body?",
          type: "textarea",
        },
        {
          name: "urge",
          section: "Step 4",
          label: "What did you feel an urge to do?",
          type: "textarea",
        },
        {
          name: "action",
          section: "Step 5",
          label: "What did you actually do?",
          type: "textarea",
        },
        {
          name: "outcome",
          section: "Step 6",
          label: "What happened afterward?",
          type: "textarea",
        },
      ],
    },

    {
      id: "emotion-wave",
      title: "Emotion Wave Surfer",
      description: "Track an emotion as it rises, peaks and changes.",
      fields: [],
    },
  ],

  CBT: [
    {
      id: "thought-record",
      title: "Thought Record",
      description:
        "Explore a situation, automatic thought, emotion, evidence and balanced perspective.",
      fields: [
        {
          name: "situation",
          label: "Situation",
          type: "textarea",
        },
        {
          name: "thought",
          label: "Automatic thought",
          type: "textarea",
        },
        {
          name: "belief",
          label: "Belief strength",
          type: "range",
          min: 0,
          max: 100,
          defaultValue: 50,
        },
        {
          name: "emotion",
          label: "Emotion",
          type: "textarea",
        },
        {
          name: "evidenceFor",
          label: "Evidence for",
          type: "textarea",
        },
        {
          name: "evidenceAgainst",
          label: "Evidence against",
          type: "textarea",
        },
        {
          name: "balanced",
          label: "Balanced perspective",
          type: "textarea",
        },
      ],
    },

    {
      id: "behavioural-experiment",
      title: "Behavioural Experiment",
      description: "Test a prediction against what actually happens.",
      fields: [
        {
          name: "prediction",
          label: "Prediction",
          type: "textarea",
        },
        {
          name: "before",
          label: "Belief before",
          type: "range",
          min: 0,
          max: 100,
          defaultValue: 50,
        },
        {
          name: "experiment",
          label: "Experiment",
          type: "textarea",
        },
        {
          name: "result",
          label: "What happened?",
          type: "textarea",
        },
        {
          name: "after",
          label: "Belief after",
          type: "range",
          min: 0,
          max: 100,
          defaultValue: 50,
        },
      ],
    },

    {
      id: "core-beliefs",
      title: "Core Belief Map",
      description: "Explore a deeper belief and its effects.",
      fields: [
        {
          name: "belief",
          label: "Core belief",
          type: "textarea",
        },
        {
          name: "origin",
          label: "Where might it have developed?",
          type: "textarea",
        },
        {
          name: "trigger",
          label: "What activates it now?",
          type: "textarea",
        },
        {
          name: "alternative",
          label: "More adaptive belief",
          type: "textarea",
        },
      ],
    },

    {
      id: "thought-detective",
      title: "Thought Detective",
      description:
        "Investigate a thought by sorting evidence and creating a broader perspective.",
      fields: [],
    },

    /* SHAME GAMES */

    {
      id: "shame-mirror-game",
      title: "Shame Mirror",
      description:
        "Notice the story shame is reflecting back and turn the mirror toward a broader view.",
      fields: [],
    },

    {
      id: "shame-voices",
      title: "Shame Voice vs Balanced Voice",
      description:
        "Separate harsh shame statements from a more grounded response.",
      fields: [],
    },

    {
      id: "shame-shield",
      title: "Shame Shield",
      description:
        "Explore the protective behaviours you use when shame appears.",
      fields: [],
    },

    /* CBT-I GAMES */

    {
      id: "sleep-clock-game",
      title: "Sleep Clock",
      description: "Build a visual picture of your sleep timing and night.",
      fields: [],
    },

    {
      id: "wind-down-builder",
      title: "Wind-Down Builder",
      description: "Build your own pre-sleep routine interactively.",
      fields: [],
    },

    {
      id: "sleep-thought-game",
      title: "Sleep Thought Detective",
      description: "Explore anxious or absolute predictions about sleep.",
      fields: [],
    },
  ],

  IFS: [
    {
      id: "parts",
      title: "Parts Check-In",
      description: "Get curious about a part that is present.",
      fields: [
        {
          name: "part",
          label: "Which part is present?",
          type: "text",
        },
        {
          name: "feeling",
          label: "What does it feel?",
          type: "textarea",
        },
        {
          name: "job",
          label: "What job is it trying to do?",
          type: "textarea",
        },
        {
          name: "fear",
          label: "What is it afraid of?",
          type: "textarea",
        },
      ],
    },

    {
      id: "parts-room",
      title: "Parts Room",
      description: "Create visual parts around a central Self space.",
      fields: [],
    },
  ],

  Somatic: [
    {
      id: "body-scan",
      title: "Body Scan",
      description: "Notice body sensations.",
      fields: [
        {
          name: "activation",
          label: "Activation",
          type: "range",
          min: 0,
          max: 10,
          defaultValue: 5,
        },
        {
          name: "location",
          label: "Where do you notice sensation?",
          type: "textarea",
        },
        {
          name: "quality",
          label: "Describe the sensation",
          type: "textarea",
        },
      ],
    },

    {
      id: "orient",
      title: "Orienting",
      description: "Notice supportive details around you.",
      fields: [
        {
          name: "see",
          label: "What can you see?",
          type: "textarea",
        },
        {
          name: "hear",
          label: "What can you hear?",
          type: "textarea",
        },
        {
          name: "feel",
          label: "What can you physically feel?",
          type: "textarea",
        },
      ],
    },

    {
      id: "body-emotion-map",
      title: "Body Emotion Map",
      description:
        "Place emotions and sensations directly onto a body outline.",
      fields: [],
    },
  ],
};
