import React, { useEffect, useState } from "react";

import Header from "../components/Header";
import PsychoeducationCard from "../components/PsychoeducationCard";
import WorksheetCard from "../components/WorksheetCard";

import { psychoeducation, type TherapyName } from "../data/psychoeducation";

import { worksheetPrompts } from "../data/worksheets";

import {
  exercises,
  type ExerciseField,
  type TherapyExercise,
} from "../data/exercises";

type CalendarEvent = {
  id: string;
  date: string;
  title: string;
};

type Props = {
  name: TherapyName;
  notes?: Record<string, string>;
  onChange?: (key: string, value: string) => void;
  tone?: string;
  onAddCalendarEvent?: (event: CalendarEvent) => void;
};

type FormValue = string | number | boolean;

export default function TherapyModule({
  name,
  notes = {},
  onChange,
  tone = "bg-base-100",
  onAddCalendarEvent,
}: Props) {
  const [tab, setTab] = useState<"learn" | "worksheet">("learn");

  const [selectedExercise, setSelectedExercise] =
    useState<TherapyExercise | null>(null);

  const therapyExercises = exercises[name] ?? [];
  const education = psychoeducation[name] ?? [];
  const prompts = worksheetPrompts[name] ?? [];

  return (
    <main className="therapy-page mx-auto max-w-6xl p-6 md:p-8">
      <Header
        title={name}
        subtitle={`${name} psychoeducation, interactive exercises and guided reflection.`}
      />

      {/* EXERCISE LIBRARY */}

      <section
        className={`therapy-library rounded-box border border-base-300 ${tone} p-5 md:p-6`}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="therapy-eyebrow">Practice library</div>

            <h2 className="mt-1 text-2xl font-bold">Interactive exercises</h2>

            <p className="mt-1 max-w-xl text-sm opacity-60">
              Choose a guided worksheet or interactive practice.
            </p>
          </div>

          <div className="badge badge-outline">
            {therapyExercises.length} practices
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {therapyExercises.map((exercise, index) => {
            const isGame = exercise.fields.length === 0;

            return (
              <button
                key={exercise.id}
                type="button"
                style={{
                  animationDelay: `${index * 45}ms`,
                }}
                className="therapy-exercise-card animate-therapy-card"
                onClick={() => setSelectedExercise(exercise)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="therapy-exercise-icon">
                    {isGame ? "✦" : index + 1}
                  </div>

                  {isGame && (
                    <span className="badge badge-secondary badge-outline badge-sm">
                      Interactive
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-bold">{exercise.title}</h3>

                <p className="mt-2 text-sm leading-6 opacity-60">
                  {exercise.description}
                </p>

                <div className="mt-5 text-sm font-semibold text-primary">
                  {isGame ? "Open interactive practice →" : "Begin exercise →"}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* LEARN / REFLECTION */}

      <div role="tablist" className="tabs tabs-box mt-7 w-fit">
        <button
          type="button"
          role="tab"
          className={`tab ${tab === "learn" ? "tab-active" : ""}`}
          onClick={() => setTab("learn")}
        >
          Psychoeducation
        </button>

        <button
          type="button"
          role="tab"
          className={`tab ${tab === "worksheet" ? "tab-active" : ""}`}
          onClick={() => setTab("worksheet")}
        >
          Guided reflection
        </button>
      </div>

      {tab === "learn" && (
        <div className="mt-5 space-y-3">
          {education.map((text, index) => (
            <PsychoeducationCard
              key={`${name}-${index}`}
              number={index + 1}
              text={text}
            />
          ))}
        </div>
      )}

      {tab === "worksheet" && (
        <div className="mt-5 space-y-3">
          {prompts.map((prompt, index) => {
            const key = `${name}-${index}`;

            return (
              <WorksheetCard
                key={key}
                number={index + 1}
                prompt={prompt}
                value={notes[key] ?? ""}
                onChange={(value) => onChange?.(key, value)}
              />
            );
          })}
        </div>
      )}

      {selectedExercise && (
        <ExerciseModal
          therapy={name}
          exercise={selectedExercise}
          onClose={() => setSelectedExercise(null)}
          onAddCalendarEvent={onAddCalendarEvent}
        />
      )}
    </main>
  );
}

/* =========================================================
   EXERCISE ROUTER
========================================================= */

type ModalProps = {
  therapy: TherapyName;
  exercise: TherapyExercise;
  onClose: () => void;
  onAddCalendarEvent?: (event: CalendarEvent) => void;
};

function ExerciseModal(props: ModalProps) {
  const { exercise } = props;

  switch (exercise.id) {
    case "leaves-stream":
      return (
        <GameModal {...props}>
          <LeavesOnStream />
        </GameModal>
      );

    case "body-emotion-map":
      return (
        <GameModal {...props}>
          <BodyEmotionMap />
        </GameModal>
      );

    case "emotion-wave":
      return (
        <GameModal {...props}>
          <EmotionWaveGame />
        </GameModal>
      );

    case "thought-detective":
      return (
        <GameModal {...props}>
          <ThoughtDetectiveGame />
        </GameModal>
      );

    case "urge-timer":
      return (
        <GameModal {...props}>
          <CompulsionDelayGame />
        </GameModal>
      );

    case "parts-room":
      return (
        <GameModal {...props}>
          <PartsRoomGame />
        </GameModal>
      );

    case "shame-mirror-game":
      return (
        <GameModal {...props}>
          <ShameMirrorGame />
        </GameModal>
      );

    case "shame-voices":
      return (
        <GameModal {...props}>
          <ShameVoicesGame />
        </GameModal>
      );

    case "shame-shield":
      return (
        <GameModal {...props}>
          <ShameShieldGame />
        </GameModal>
      );

    case "sleep-clock-game":
      return (
        <GameModal {...props}>
          <SleepClockGame />
        </GameModal>
      );

    case "wind-down-builder":
      return (
        <GameModal {...props}>
          <WindDownBuilder />
        </GameModal>
      );

    case "sleep-thought-game":
      return (
        <GameModal {...props}>
          <SleepThoughtGame />
        </GameModal>
      );

    default:
      return <NormalExerciseModal {...props} />;
  }
}

/* =========================================================
   GAME MODAL
========================================================= */

function GameModal({
  therapy,
  exercise,
  onClose,
  onAddCalendarEvent,
  children,
}: ModalProps & {
  children: React.ReactNode;
}) {
  return (
    <dialog open className="modal">
      <div className="modal-box therapy-modal animate-therapy-modal max-h-[92vh] max-w-5xl overflow-y-auto">
        <ModalHeader therapy={therapy} exercise={exercise} onClose={onClose} />

        <div className="therapy-game-shell">{children}</div>

        <CalendarSection
          therapy={therapy}
          exercise={exercise}
          onAddCalendarEvent={onAddCalendarEvent}
        />
      </div>

      <button type="button" className="modal-backdrop" onClick={onClose}>
        close
      </button>
    </dialog>
  );
}

/* =========================================================
   NORMAL STEP-BY-STEP EXERCISE
========================================================= */

function NormalExerciseModal({
  therapy,
  exercise,
  onClose,
  onAddCalendarEvent,
}: ModalProps) {
  const storageKey = `journalie-${therapy}-${exercise.id}`;

  const [values, setValues] = useState<Record<string, FormValue>>(() =>
    loadValues(storageKey, exercise),
  );

  const [step, setStep] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setValues(loadValues(storageKey, exercise));

    setStep(0);
    setSaved(false);
  }, [storageKey, exercise]);

  const totalSteps = exercise.fields.length;
  const currentField = exercise.fields[step];

  if (!currentField) {
    return null;
  }

  const isFirst = step === 0;
  const isLast = step === totalSteps - 1;

  const progress = Math.round(((step + 1) / totalSteps) * 100);

  function updateField(name: string, value: FormValue) {
    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setSaved(false);
  }

  function saveExercise(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    localStorage.setItem(
      storageKey,
      JSON.stringify({
        therapy,
        exercise: exercise.title,
        values,
        savedAt: new Date().toISOString(),
      }),
    );

    setSaved(true);
  }

  return (
    <dialog open className="modal">
      <div className="modal-box therapy-modal animate-therapy-modal max-h-[92vh] max-w-3xl overflow-y-auto">
        <ModalHeader therapy={therapy} exercise={exercise} onClose={onClose} />

        <div className="mt-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              {currentField.section && (
                <div className="therapy-eyebrow text-primary">
                  {currentField.section}
                </div>
              )}

              <div className="mt-1 text-sm font-semibold">
                Question {step + 1} of {totalSteps}
              </div>
            </div>

            <span className="text-sm opacity-50">{progress}%</span>
          </div>

          <progress
            className="progress progress-primary mt-3 w-full"
            value={step + 1}
            max={totalSteps}
          />
        </div>

        <form className="mt-6" onSubmit={saveExercise}>
          <div
            key={`${exercise.id}-${step}`}
            className="therapy-step-card animate-therapy-step"
          >
            {currentField.help && (
              <div className="therapy-help-box">
                <span className="text-lg">✦</span>

                <p className="text-sm leading-6 opacity-70">
                  {currentField.help}
                </p>
              </div>
            )}

            <DynamicField
              field={currentField}
              value={values[currentField.name]}
              onChange={(value) => updateField(currentField.name, value)}
            />

            {currentField.example && (
              <div className="therapy-example-box">
                <div className="therapy-eyebrow">Example</div>

                <p className="mt-2 text-sm italic opacity-60">
                  {currentField.example}
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              className="btn btn-ghost"
              disabled={isFirst}
              onClick={() => setStep((current) => Math.max(0, current - 1))}
            >
              ← Back
            </button>

            {!isLast ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  setStep((current) => Math.min(totalSteps - 1, current + 1))
                }
              >
                Continue →
              </button>
            ) : (
              <button type="submit" className="btn btn-primary">
                Finish exercise
              </button>
            )}
          </div>

          {saved && (
            <div className="alert alert-success animate-therapy-card mt-5">
              Exercise saved ✓
            </div>
          )}
        </form>

        <div className="mt-6 border-t border-base-300 pt-5">
          <div className="therapy-eyebrow">Jump to question</div>

          <div className="mt-3 flex flex-wrap gap-2">
            {exercise.fields.map((field, index) => (
              <button
                key={field.name}
                type="button"
                className={`btn btn-sm ${
                  index === step ? "btn-primary" : "btn-outline"
                }`}
                onClick={() => setStep(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        <CalendarSection
          therapy={therapy}
          exercise={exercise}
          onAddCalendarEvent={onAddCalendarEvent}
        />
      </div>

      <button type="button" className="modal-backdrop" onClick={onClose}>
        close
      </button>
    </dialog>
  );
}

/* =========================================================
   HEADER + CALENDAR
========================================================= */

function ModalHeader({
  therapy,
  exercise,
  onClose,
}: {
  therapy: TherapyName;
  exercise: TherapyExercise;
  onClose: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="badge badge-primary badge-outline">{therapy}</div>

        <h2 className="mt-3 text-3xl font-bold">{exercise.title}</h2>

        <p className="mt-2 max-w-2xl leading-6 opacity-60">
          {exercise.description}
        </p>
      </div>

      <button
        type="button"
        className="btn btn-circle btn-ghost btn-sm"
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
}

function CalendarSection({
  therapy,
  exercise,
  onAddCalendarEvent,
}: {
  therapy: TherapyName;
  exercise: TherapyExercise;
  onAddCalendarEvent?: (event: CalendarEvent) => void;
}) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const [added, setAdded] = useState(false);

  function addToCalendar() {
    if (!onAddCalendarEvent) {
      return;
    }

    onAddCalendarEvent({
      id: crypto.randomUUID(),
      date,
      title: `${therapy}: ${exercise.title}`,
    });

    setAdded(true);
  }

  return (
    <section className="therapy-calendar-box mt-7">
      <div>
        <div className="therapy-eyebrow">Practice plan</div>

        <h3 className="mt-1 font-bold">Practise again</h3>

        <p className="mt-1 text-sm opacity-60">
          Choose a date to add this practice to your calendar.
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <input
          type="date"
          className="input input-bordered w-full"
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            setAdded(false);
          }}
        />

        <button
          type="button"
          className="btn btn-secondary"
          onClick={addToCalendar}
        >
          Add to calendar
        </button>
      </div>

      {added && (
        <div className="alert alert-success animate-therapy-card mt-3">
          Added to calendar ✓
        </div>
      )}

      {!onAddCalendarEvent && (
        <p className="mt-3 text-xs text-error">
          Calendar connection is not configured in App.tsx.
        </p>
      )}
    </section>
  );
}

/* =========================================================
   LEAVES ON A STREAM
========================================================= */

type FloatingLeaf = {
  id: string;
  text: string;
  lane: number;
};

function LeavesOnStream() {
  const [thought, setThought] = useState("");
  const [leaves, setLeaves] = useState<FloatingLeaf[]>([]);

  const [count, setCount] = useState(0);

  function release() {
    const text = thought.trim();

    if (!text) {
      return;
    }

    const leaf: FloatingLeaf = {
      id: crypto.randomUUID(),
      text,
      lane: Math.floor(Math.random() * 3),
    };

    setLeaves((current) => [...current, leaf]);

    setCount((current) => current + 1);
    setThought("");

    window.setTimeout(() => {
      setLeaves((current) => current.filter((item) => item.id !== leaf.id));
    }, 9500);
  }

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🍃"
        title="Notice. Place. Release."
        text="Write a thought exactly as your mind is saying it, place it on a leaf, and let the stream carry it at its own pace."
      />

      <div className="stream-scene">
        <div className="stream-bank stream-bank-top" />

        <div className="stream-water">
          <div className="stream-ripple ripple-one" />
          <div className="stream-ripple ripple-two" />
          <div className="stream-ripple ripple-three" />

          {leaves.map((leaf) => (
            <div
              key={leaf.id}
              className="floating-leaf"
              style={{
                top: `${20 + leaf.lane * 27}%`,
              }}
            >
              <span className="leaf-icon">🍂</span>

              <span className="leaf-message">{leaf.text}</span>
            </div>
          ))}
        </div>

        <div className="stream-bank stream-bank-bottom" />

        {leaves.length === 0 && (
          <div className="stream-empty">
            <div className="text-4xl">🍃</div>

            <p className="mt-2 text-sm opacity-50">
              Your thoughts can float through here.
            </p>
          </div>
        )}
      </div>

      <section className="therapy-game-card">
        <h3 className="font-bold">What is your mind saying?</h3>

        <textarea
          className="textarea textarea-bordered mt-3 min-h-24 w-full"
          value={thought}
          placeholder="What if I fail?..."
          onChange={(event) => setThought(event.target.value)}
        />

        <button
          type="button"
          className="btn btn-primary mt-3"
          disabled={!thought.trim()}
          onClick={release}
        >
          🍃 Place on leaf
        </button>
      </section>

      {count > 0 && (
        <div className="therapy-game-feedback">
          You have released {count} {count === 1 ? "thought" : "thoughts"}. The
          thought can be present without needing to be followed.
        </div>
      )}
    </div>
  );
}

/* =========================================================
   BODY EMOTION MAP
========================================================= */

type BodyMarker = {
  id: string;
  x: number;
  y: number;
  emotion: string;
  intensity: number;
  sensation: string;
};

const bodyEmotions = [
  "Anxiety",
  "Fear",
  "Sadness",
  "Anger",
  "Shame",
  "Joy",
  "Tension",
  "Numbness",
  "Other",
];

function BodyEmotionMap() {
  const [markers, setMarkers] = useState<BodyMarker[]>([]);

  const [pending, setPending] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const [emotion, setEmotion] = useState("Anxiety");

  const [intensity, setIntensity] = useState(5);

  const [sensation, setSensation] = useState("");

  function bodyClick(event: React.MouseEvent<SVGSVGElement>) {
    const svg = event.currentTarget;
    const point = svg.createSVGPoint();

    point.x = event.clientX;
    point.y = event.clientY;

    const matrix = svg.getScreenCTM()?.inverse();

    if (!matrix) {
      return;
    }

    const location = point.matrixTransform(matrix);

    setPending({
      x: location.x,
      y: location.y,
    });
  }

  function addMarker() {
    if (!pending) {
      return;
    }

    setMarkers((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        x: pending.x,
        y: pending.y,
        emotion,
        intensity,
        sensation,
      },
    ]);

    setPending(null);
    setSensation("");
  }

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🧍"
        title="Where do you feel it?"
        text="Click anywhere on the body, choose the emotion, and describe the sensation you notice there."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="therapy-game-card">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Body map</h3>

            {markers.length > 0 && (
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setMarkers([])}
              >
                Clear
              </button>
            )}
          </div>

          <svg
            viewBox="0 0 300 650"
            className="body-map-svg"
            onClick={bodyClick}
          >
            <circle cx="150" cy="70" r="45" className="body-outline" />

            <path
              d="
                M130 120
                C100 140 90 170 85 220
                L70 360
                L95 365
                L115 245
                L115 390
                L105 590
                L135 590
                L150 410
                L165 590
                L195 590
                L185 390
                L185 245
                L205 365
                L230 360
                L215 220
                C210 170 200 140 170 120
                Z
              "
              className="body-outline"
            />

            {markers.map((marker) => (
              <g key={marker.id}>
                <circle
                  cx={marker.x}
                  cy={marker.y}
                  r={9 + marker.intensity}
                  className="body-emotion-marker"
                />

                <text
                  x={marker.x}
                  y={marker.y + 4}
                  textAnchor="middle"
                  fontSize="8"
                >
                  {marker.intensity}
                </text>
              </g>
            ))}

            {pending && (
              <circle
                cx={pending.x}
                cy={pending.y}
                r="13"
                className="body-pending-marker"
              />
            )}
          </svg>
        </section>

        <section className="therapy-game-card">
          <h3 className="font-bold">Describe the feeling</h3>

          <select
            className="select select-bordered mt-3 w-full"
            value={emotion}
            onChange={(event) => setEmotion(event.target.value)}
          >
            {bodyEmotions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="mt-5">
            <div className="flex justify-between">
              <span className="font-semibold">Intensity</span>

              <span className="badge badge-primary">{intensity}/10</span>
            </div>

            <input
              type="range"
              min="0"
              max="10"
              className="range range-primary mt-3"
              value={intensity}
              onChange={(event) => setIntensity(Number(event.target.value))}
            />
          </div>

          <textarea
            className="textarea textarea-bordered mt-5 min-h-28 w-full"
            placeholder="Tight, heavy, buzzing, warm, shaky..."
            value={sensation}
            onChange={(event) => setSensation(event.target.value)}
          />

          <button
            type="button"
            className="btn btn-primary mt-4 w-full"
            disabled={!pending}
            onClick={addMarker}
          >
            + Place feeling
          </button>

          {markers.length > 0 && (
            <div className="mt-5 space-y-2">
              {markers.map((marker) => (
                <div key={marker.id} className="body-marker-summary">
                  <strong>{marker.emotion}</strong>

                  <span className="badge badge-outline badge-sm">
                    {marker.intensity}/10
                  </span>

                  {marker.sensation && (
                    <p className="mt-1 text-xs opacity-60">
                      {marker.sensation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* =========================================================
   EMOTION WAVE
========================================================= */

function EmotionWaveGame() {
  const [emotion, setEmotion] = useState("Anxiety");

  const [intensity, setIntensity] = useState(5);

  const [history, setHistory] = useState<number[]>([5]);

  const [note, setNote] = useState("");

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🌊"
        title="Ride the wave"
        text="Track the emotion as it changes rather than trying to force it away."
      />

      <div className="grid gap-5 md:grid-cols-2">
        <section className="therapy-game-card">
          <select
            className="select select-bordered w-full"
            value={emotion}
            onChange={(event) => setEmotion(event.target.value)}
          >
            <option>Anxiety</option>
            <option>Anger</option>
            <option>Fear</option>
            <option>Sadness</option>
            <option>Shame</option>
            <option>Frustration</option>
          </select>

          <div className="mt-5">
            <div className="flex justify-between">
              <strong>Current intensity</strong>

              <span className="badge badge-primary">{intensity}/10</span>
            </div>

            <input
              type="range"
              min="0"
              max="10"
              className="range range-primary mt-3"
              value={intensity}
              onChange={(event) => setIntensity(Number(event.target.value))}
            />
          </div>

          <textarea
            className="textarea textarea-bordered mt-5 min-h-24 w-full"
            placeholder="What do you notice right now?"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />

          <button
            className="btn btn-primary mt-4"
            onClick={() => setHistory((current) => [...current, intensity])}
          >
            Log this moment
          </button>
        </section>

        <section className="therapy-game-card">
          <h3 className="font-bold">{emotion} wave</h3>

          <div className="emotion-wave-chart">
            {history.map((value, index) => (
              <div key={`${value}-${index}`} className="emotion-wave-column">
                <div
                  className="emotion-wave-bar"
                  style={{
                    height: `${Math.max(value * 10, 4)}%`,
                  }}
                />

                <span>{value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* =========================================================
   THOUGHT DETECTIVE
========================================================= */

function ThoughtDetectiveGame() {
  const [thought, setThought] = useState("");

  const [draft, setDraft] = useState("");

  const [supports, setSupports] = useState<string[]>([]);

  const [challenges, setChallenges] = useState<string[]>([]);

  const [before, setBefore] = useState(80);

  const [after, setAfter] = useState(50);

  const [balanced, setBalanced] = useState("");

  function add(side: "supports" | "challenges") {
    const text = draft.trim();

    if (!text) {
      return;
    }

    if (side === "supports") {
      setSupports((current) => [...current, text]);
    } else {
      setChallenges((current) => [...current, text]);
    }

    setDraft("");
  }

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🕵️"
        title="Investigate the thought"
        text="Treat the thought like a hypothesis rather than a verdict."
      />

      <section className="therapy-game-card">
        <textarea
          className="textarea textarea-bordered min-h-24 w-full"
          placeholder="What is the automatic thought?"
          value={thought}
          onChange={(event) => setThought(event.target.value)}
        />

        <RatingSlider
          label="Belief before"
          value={before}
          max={100}
          suffix="%"
          onChange={setBefore}
        />
      </section>

      <input
        className="input input-bordered w-full"
        placeholder="Add one piece of evidence..."
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <EvidenceColumn
          title="Supports the thought"
          items={supports}
          className="evidence-supports"
          onAdd={() => add("supports")}
        />

        <EvidenceColumn
          title="Doesn't fully support it"
          items={challenges}
          className="evidence-challenges"
          onAdd={() => add("challenges")}
        />
      </div>

      <section className="therapy-game-card">
        <textarea
          className="textarea textarea-bordered min-h-28 w-full"
          placeholder="What is a broader or more balanced perspective?"
          value={balanced}
          onChange={(event) => setBalanced(event.target.value)}
        />

        <RatingSlider
          label="Belief after"
          value={after}
          max={100}
          suffix="%"
          onChange={setAfter}
        />
      </section>
    </div>
  );
}

function EvidenceColumn({
  title,
  items,
  className,
  onAdd,
}: {
  title: string;
  items: string[];
  className: string;
  onAdd: () => void;
}) {
  return (
    <section className={`evidence-column ${className}`}>
      <h3 className="font-bold">{title}</h3>

      <button
        type="button"
        className="btn btn-sm btn-outline mt-3"
        onClick={onAdd}
      >
        + Add here
      </button>

      <div className="mt-4 space-y-2">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="evidence-card">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   COMPULSION DELAY
========================================================= */

function CompulsionDelayGame() {
  const [seconds, setSeconds] = useState(60);

  const [remaining, setRemaining] = useState(60);

  const [running, setRunning] = useState(false);

  const [urge, setUrge] = useState(6);

  const [note, setNote] = useState("");

  useEffect(() => {
    if (!running || remaining <= 0) {
      return;
    }

    const timer = window.setTimeout(
      () => setRemaining((current) => current - 1),
      1000,
    );

    return () => window.clearTimeout(timer);
  }, [running, remaining]);

  useEffect(() => {
    if (remaining === 0) {
      setRunning(false);
    }
  }, [remaining]);

  function chooseTime(value: number) {
    setSeconds(value);
    setRemaining(value);
    setRunning(false);
  }

  function formatTime(value: number) {
    const mins = Math.floor(value / 60);

    const secs = value % 60;

    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  return (
    <div className="space-y-5">
      <GameIntro
        icon="⏳"
        title="Create some space"
        text="The goal is to practise delaying the ritual while allowing the urge to be present."
      />

      <section className="therapy-game-card text-center">
        <div className="therapy-timer">{formatTime(remaining)}</div>

        <progress
          className="progress progress-primary mt-5"
          value={seconds - remaining}
          max={seconds}
        />

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {[60, 120, 300, 600].map((value) => (
            <button
              key={value}
              type="button"
              disabled={running}
              className={`btn btn-sm ${
                seconds === value ? "btn-primary" : "btn-outline"
              }`}
              onClick={() => chooseTime(value)}
            >
              {value / 60} min
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-primary mt-5"
          onClick={() => setRunning((current) => !current)}
        >
          {running ? "Pause" : "Start delay"}
        </button>
      </section>

      <section className="therapy-game-card">
        <RatingSlider
          label="Urge intensity"
          value={urge}
          max={10}
          suffix="/10"
          onChange={setUrge}
        />

        <textarea
          className="textarea textarea-bordered mt-5 min-h-28 w-full"
          placeholder="What are you noticing while the urge is here?"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </section>
    </div>
  );
}

/* =========================================================
   PARTS ROOM
========================================================= */

type PartCard = {
  id: string;
  name: string;
  message: string;
  fear: string;
};

function PartsRoomGame() {
  const [parts, setParts] = useState<PartCard[]>([]);

  const [name, setName] = useState("");

  const [message, setMessage] = useState("");

  const [fear, setFear] = useState("");

  const [selectedId, setSelectedId] = useState<string | null>(null);

  function addPart() {
    if (!name.trim()) {
      return;
    }

    setParts((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        message: message.trim(),
        fear: fear.trim(),
      },
    ]);

    setName("");
    setMessage("");
    setFear("");
  }

  const selected = parts.find((part) => part.id === selectedId) ?? null;

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🪑"
        title="Parts Room"
        text="Add parts around a central Self space and explore what each one is trying to communicate."
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <section className="parts-room">
          <div className="parts-self">
            <div className="text-3xl">🌿</div>

            <strong>Self</strong>
          </div>

          {parts.map((part, index) => {
            const angle = (index / Math.max(parts.length, 1)) * Math.PI * 2;

            const x = 50 + Math.cos(angle) * 35;

            const y = 50 + Math.sin(angle) * 35;

            return (
              <button
                key={part.id}
                type="button"
                className="parts-card"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
                onClick={() => setSelectedId(part.id)}
              >
                {part.name}
              </button>
            );
          })}
        </section>

        <div className="space-y-4">
          <section className="therapy-game-card">
            <h3 className="font-bold">Add a part</h3>

            <input
              className="input input-bordered mt-3 w-full"
              placeholder="Perfectionist part..."
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <textarea
              className="textarea textarea-bordered mt-3 w-full"
              placeholder="What does it say?"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />

            <textarea
              className="textarea textarea-bordered mt-3 w-full"
              placeholder="What might it fear?"
              value={fear}
              onChange={(event) => setFear(event.target.value)}
            />

            <button className="btn btn-primary mt-3 w-full" onClick={addPart}>
              + Add part
            </button>
          </section>

          {selected && (
            <section className="therapy-game-card animate-therapy-card">
              <span className="badge badge-secondary">Selected</span>

              <h3 className="mt-3 text-xl font-bold">{selected.name}</h3>

              <div className="mt-4">
                <div className="therapy-eyebrow">Message</div>

                <p className="mt-1">
                  {selected.message || "Nothing added yet."}
                </p>
              </div>

              <div className="mt-4">
                <div className="therapy-eyebrow">Fear</div>

                <p className="mt-1">{selected.fear || "Nothing added yet."}</p>
              </div>

              <button
                className="btn btn-error btn-outline mt-5"
                onClick={() => {
                  setParts((current) =>
                    current.filter((part) => part.id !== selected.id),
                  );

                  setSelectedId(null);
                }}
              >
                Remove part
              </button>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SHAME GAMES
========================================================= */

function ShameMirrorGame() {
  const [thought, setThought] = useState("");

  const [balanced, setBalanced] = useState("");

  const [intensity, setIntensity] = useState(6);

  const [turned, setTurned] = useState(false);

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🪞"
        title="Shame Mirror"
        text="Notice what shame says about your whole self, then turn the mirror toward a wider view."
      />

      <div className="grid gap-5 md:grid-cols-2">
        <section className="shame-mirror shame-mirror-dark">
          <h3 className="font-bold">🌧 Shame says...</h3>

          <textarea
            className="textarea textarea-bordered mt-3 min-h-36 w-full"
            placeholder="I'm not good enough..."
            value={thought}
            onChange={(event) => setThought(event.target.value)}
          />

          <RatingSlider
            label="Shame intensity"
            value={intensity}
            max={10}
            suffix="/10"
            onChange={setIntensity}
          />
        </section>

        <section
          className={`shame-mirror ${
            turned ? "shame-mirror-light" : "shame-mirror-hidden"
          }`}
        >
          {!turned ? (
            <div className="grid min-h-56 place-items-center text-center">
              <div>
                <div className="text-6xl">🪞</div>

                <button
                  className="btn btn-primary mt-5"
                  onClick={() => setTurned(true)}
                >
                  Turn the mirror
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className="font-bold">🌿 Wider reflection</h3>

              <textarea
                className="textarea textarea-bordered mt-3 min-h-36 w-full"
                placeholder="A more complete view is..."
                value={balanced}
                onChange={(event) => setBalanced(event.target.value)}
              />
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function ShameVoicesGame() {
  const [draft, setDraft] = useState("");

  const [shame, setShame] = useState<string[]>([]);

  const [balanced, setBalanced] = useState<string[]>([]);

  function add(side: "shame" | "balanced") {
    const text = draft.trim();

    if (!text) {
      return;
    }

    if (side === "shame") {
      setShame((current) => [...current, text]);
    } else {
      setBalanced((current) => [...current, text]);
    }

    setDraft("");
  }

  return (
    <div className="space-y-5">
      <GameIntro
        icon="💬"
        title="Separate the voices"
        text="Put harsh shame statements on one side and a grounded response on the other."
      />

      <input
        className="input input-bordered w-full"
        placeholder="Write one statement..."
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <VoiceColumn
          title="🌧 Shame voice"
          items={shame}
          className="voice-shame"
          onAdd={() => add("shame")}
        />

        <VoiceColumn
          title="🌿 Balanced voice"
          items={balanced}
          className="voice-balanced"
          onAdd={() => add("balanced")}
        />
      </div>
    </div>
  );
}

function VoiceColumn({
  title,
  items,
  className,
  onAdd,
}: {
  title: string;
  items: string[];
  className: string;
  onAdd: () => void;
}) {
  return (
    <section className={`voice-column ${className}`}>
      <h3 className="font-bold">{title}</h3>

      <button className="btn btn-sm btn-outline mt-3" onClick={onAdd}>
        + Add here
      </button>

      <div className="mt-4 space-y-2">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="voice-card">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

function ShameShieldGame() {
  const strategies = [
    "Perfectionism",
    "Hiding",
    "Avoidance",
    "Reassurance",
    "Overexplaining",
    "Comparing",
    "Apologising",
    "Self-criticism",
  ];

  const [selected, setSelected] = useState<string[]>([]);

  const [protecting, setProtecting] = useState("");

  const [newResponse, setNewResponse] = useState("");

  function toggle(strategy: string) {
    setSelected((current) =>
      current.includes(strategy)
        ? current.filter((item) => item !== strategy)
        : [...current, strategy],
    );
  }

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🛡️"
        title="Your Shame Shield"
        text="Choose the strategies you use when shame appears, then explore what they protect you from."
      />

      <div className="shield-stage">
        <div className="shield-shape">
          <div className="text-5xl">🛡️</div>

          <div className="mt-2 text-center text-sm font-bold">
            {selected.length} strategies
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {strategies.map((strategy) => (
          <button
            key={strategy}
            className={`btn ${
              selected.includes(strategy) ? "btn-primary" : "btn-outline"
            }`}
            onClick={() => toggle(strategy)}
          >
            {strategy}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <textarea
          className="textarea textarea-bordered min-h-36"
          placeholder="What is the shield trying to protect you from?"
          value={protecting}
          onChange={(event) => setProtecting(event.target.value)}
        />

        <textarea
          className="textarea textarea-bordered min-h-36"
          placeholder="What might a more flexible response be?"
          value={newResponse}
          onChange={(event) => setNewResponse(event.target.value)}
        />
      </div>
    </div>
  );
}

/* =========================================================
   CBT-I GAMES
========================================================= */

function SleepClockGame() {
  const [bed, setBed] = useState(22);

  const [sleep, setSleep] = useState(23);

  const [wake, setWake] = useState(7);

  const [out, setOut] = useState(7);

  function clockPoint(hour: number, radius: number) {
    const angle = ((hour % 12) / 12) * Math.PI * 2 - Math.PI / 2;

    return {
      x: 150 + Math.cos(angle) * radius,

      y: 150 + Math.sin(angle) * radius,
    };
  }

  const bedPoint = clockPoint(bed, 105);

  const sleepPoint = clockPoint(sleep, 82);

  const wakePoint = clockPoint(wake, 105);

  const outPoint = clockPoint(out, 82);

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🌙"
        title="Your Sleep Clock"
        text="Move the sliders and build a visual picture of your sleep timing."
      />

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <section className="sleep-clock-card">
          <svg viewBox="0 0 300 300" className="sleep-clock-svg">
            <circle cx="150" cy="150" r="120" className="sleep-clock-face" />

            <text x="150" y="35" textAnchor="middle">
              12
            </text>

            <text x="265" y="155" textAnchor="middle">
              3
            </text>

            <text x="150" y="275" textAnchor="middle">
              6
            </text>

            <text x="35" y="155" textAnchor="middle">
              9
            </text>

            <circle
              cx={bedPoint.x}
              cy={bedPoint.y}
              r="10"
              className="clock-dot clock-bed"
            />

            <circle
              cx={sleepPoint.x}
              cy={sleepPoint.y}
              r="10"
              className="clock-dot clock-sleep"
            />

            <circle
              cx={wakePoint.x}
              cy={wakePoint.y}
              r="10"
              className="clock-dot clock-wake"
            />

            <circle
              cx={outPoint.x}
              cy={outPoint.y}
              r="10"
              className="clock-dot clock-out"
            />
          </svg>

          <div className="sleep-clock-legend">
            <span>● Bed</span>
            <span>● Sleep</span>
            <span>● Wake</span>
            <span>● Out of bed</span>
          </div>
        </section>

        <section className="therapy-game-card space-y-5">
          <SleepTimeSlider label="Got into bed" value={bed} onChange={setBed} />

          <SleepTimeSlider
            label="Tried to sleep"
            value={sleep}
            onChange={setSleep}
          />

          <SleepTimeSlider label="Final wake" value={wake} onChange={setWake} />

          <SleepTimeSlider label="Out of bed" value={out} onChange={setOut} />
        </section>
      </div>
    </div>
  );
}

function SleepTimeSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between">
        <strong>{label}</strong>

        <span className="badge badge-primary">{value}:00</span>
      </div>

      <input
        type="range"
        min="0"
        max="23"
        value={value}
        className="range range-primary mt-2"
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

function WindDownBuilder() {
  const options = [
    "Dim lights",
    "Shower",
    "Read",
    "Stretch",
    "Journal",
    "Prepare tomorrow",
    "Quiet music",
    "Breathing practice",
  ];

  const [routine, setRoutine] = useState<string[]>([]);

  function add(item: string) {
    if (routine.includes(item)) {
      return;
    }

    setRoutine((current) => [...current, item]);
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;

    if (target < 0 || target >= routine.length) {
      return;
    }

    setRoutine((current) => {
      const copy = [...current];

      [copy[index], copy[target]] = [copy[target], copy[index]];

      return copy;
    });
  }

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🌙"
        title="Build your wind-down"
        text="Choose activities and arrange them into a simple sequence."
      />

      <div className="flex flex-wrap gap-2">
        {options.map((item) => (
          <button
            key={item}
            className="btn btn-sm btn-outline"
            onClick={() => add(item)}
          >
            + {item}
          </button>
        ))}
      </div>

      <section className="therapy-game-card">
        <h3 className="font-bold">Tonight's routine</h3>

        {routine.length === 0 && (
          <div className="routine-empty">
            Add activities above to build your routine.
          </div>
        )}

        <div className="mt-4 space-y-2">
          {routine.map((item, index) => (
            <div key={item} className="routine-item">
              <span className="routine-number">{index + 1}</span>

              <span className="flex-1 font-medium">{item}</span>

              <button
                className="btn btn-ghost btn-xs"
                onClick={() => move(index, -1)}
              >
                ↑
              </button>

              <button
                className="btn btn-ghost btn-xs"
                onClick={() => move(index, 1)}
              >
                ↓
              </button>

              <button
                className="btn btn-ghost btn-xs"
                onClick={() =>
                  setRoutine((current) => current.filter((_, i) => i !== index))
                }
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SleepThoughtGame() {
  const [thought, setThought] = useState("");

  const [before, setBefore] = useState(80);

  const [balanced, setBalanced] = useState("");

  const [after, setAfter] = useState(50);

  const examples = [
    "Tomorrow will be ruined.",
    "I have to fall asleep now.",
    "I won't cope if I'm tired.",
    "Something is wrong because I'm awake.",
  ];

  return (
    <div className="space-y-5">
      <GameIntro
        icon="🌙🕵️"
        title="Sleep Thought Detective"
        text="Catch absolute predictions about sleep and experiment with a less rigid perspective."
      />

      <div className="flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example}
            className="btn btn-sm btn-outline"
            onClick={() => setThought(example)}
          >
            {example}
          </button>
        ))}
      </div>

      <section className="therapy-game-card">
        <textarea
          className="textarea textarea-bordered min-h-28 w-full"
          placeholder="What is your mind predicting?"
          value={thought}
          onChange={(event) => setThought(event.target.value)}
        />

        <RatingSlider
          label="Belief before"
          value={before}
          max={100}
          suffix="%"
          onChange={setBefore}
        />

        <textarea
          className="textarea textarea-bordered mt-5 min-h-28 w-full"
          placeholder="What is a less absolute, more balanced view?"
          value={balanced}
          onChange={(event) => setBalanced(event.target.value)}
        />

        <RatingSlider
          label="Belief after"
          value={after}
          max={100}
          suffix="%"
          onChange={setAfter}
        />
      </section>
    </div>
  );
}

/* =========================================================
   SHARED GAME COMPONENTS
========================================================= */

function GameIntro({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <section className="therapy-game-intro">
      <div className="therapy-game-intro-icon">{icon}</div>

      <div>
        <h3 className="text-xl font-bold">{title}</h3>

        <p className="mt-1 max-w-2xl text-sm leading-6 opacity-65">{text}</p>
      </div>
    </section>
  );
}

function RatingSlider({
  label,
  value,
  max,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  suffix: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="mt-5">
      <div className="flex justify-between">
        <strong>{label}</strong>

        <span className="badge badge-primary">
          {value}
          {suffix}
        </span>
      </div>

      <input
        type="range"
        min="0"
        max={max}
        value={value}
        className="range range-primary mt-3"
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

/* =========================================================
   DYNAMIC FIELD
========================================================= */

type FieldProps = {
  field: ExerciseField;
  value: FormValue | undefined;
  onChange: (value: FormValue) => void;
};

function DynamicField({ field, value, onChange }: FieldProps) {
  if (field.type === "range") {
    const current =
      typeof value === "number"
        ? value
        : typeof field.defaultValue === "number"
          ? field.defaultValue
          : (field.min ?? 0);

    return (
      <div>
        <div className="flex justify-between gap-4">
          <span className="text-lg font-semibold">{field.label}</span>

          <span className="badge badge-primary">
            {current}
            {field.max === 100 ? "%" : "/10"}
          </span>
        </div>

        <input
          type="range"
          min={field.min ?? 0}
          max={field.max ?? 10}
          step={field.step ?? 1}
          value={current}
          className="range range-primary mt-5"
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </div>
    );
  }

  if (field.type === "select") {
    return (
      <label className="block">
        <span className="text-lg font-semibold">{field.label}</span>

        <select
          className="select select-bordered mt-3 w-full"
          value={typeof value === "string" ? value : ""}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="">Choose an option</option>

          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (field.type === "checkbox") {
    return (
      <label className="therapy-checkbox-field">
        <input
          type="checkbox"
          className="checkbox checkbox-primary"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />

        <span className="font-semibold">{field.label}</span>
      </label>
    );
  }

  if (field.type === "number") {
    return (
      <label className="block">
        <span className="text-lg font-semibold">{field.label}</span>

        <input
          type="number"
          className="input input-bordered mt-3 w-full"
          min={field.min}
          max={field.max}
          value={typeof value === "number" ? value : ""}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </label>
    );
  }

  if (field.type === "text") {
    return (
      <label className="block">
        <span className="text-lg font-semibold">{field.label}</span>

        <input
          type="text"
          className="input input-bordered mt-3 w-full"
          placeholder={field.placeholder}
          value={typeof value === "string" ? value : ""}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    );
  }

  return (
    <label className="block">
      <span className="text-lg font-semibold">{field.label}</span>

      <textarea
        className="textarea textarea-bordered mt-3 min-h-36 w-full"
        placeholder={field.placeholder}
        value={typeof value === "string" ? value : ""}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

/* =========================================================
   STORAGE
========================================================= */

function createInitialValues(
  exercise: TherapyExercise,
): Record<string, FormValue> {
  const values: Record<string, FormValue> = {};

  exercise.fields.forEach((field) => {
    if (field.defaultValue !== undefined) {
      values[field.name] = field.defaultValue;
    } else if (field.type === "checkbox") {
      values[field.name] = false;
    } else if (field.type === "range") {
      values[field.name] = field.min ?? 0;
    } else {
      values[field.name] = "";
    }
  });

  return values;
}

function loadValues(
  storageKey: string,
  exercise: TherapyExercise,
): Record<string, FormValue> {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null") as {
      values?: Record<string, FormValue>;
    } | null;

    return {
      ...createInitialValues(exercise),
      ...(saved?.values ?? {}),
    };
  } catch {
    return createInitialValues(exercise);
  }
}
