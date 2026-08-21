import React, { useState } from "react";
import {
  Check,
  Circle,
  Dumbbell,
  Footprints,
  HeartPulse,
  PersonStanding,
  RotateCcw,
} from "lucide-react";

type Workout = {
  id: string;
  day: string;
  title: string;
  detail: string;
  icon: React.ComponentType<{
    size?: number;
    strokeWidth?: number;
  }>;
};

const weeklyPlan: Workout[] = [
  {
    id: "monday",
    day: "Monday",
    title: "Lower Body Strength",
    detail: "Squat-focused strength session",
    icon: Dumbbell,
  },
  {
    id: "tuesday",
    day: "Tuesday",
    title: "Zone 2 + Core",
    detail: "30–40 min cardio, core and mobility",
    icon: HeartPulse,
  },
  {
    id: "wednesday",
    day: "Wednesday",
    title: "Upper Body Strength",
    detail: "Upper body strength and core",
    icon: PersonStanding,
  },
  {
    id: "thursday",
    day: "Thursday",
    title: "Recovery",
    detail: "Walk, mobility or gentle recovery",
    icon: Footprints,
  },
  {
    id: "friday",
    day: "Friday",
    title: "Glutes + Hypertrophy",
    detail: "Lower-body hypertrophy and glute focus",
    icon: Dumbbell,
  },
  {
    id: "saturday",
    day: "Saturday",
    title: "Conditioning",
    detail: "Easy conditioning, cycling, hike or cardio",
    icon: HeartPulse,
  },
  {
    id: "sunday",
    day: "Sunday",
    title: "Rest",
    detail: "Full rest or very light movement",
    icon: RotateCcw,
  },
];

const lowerBodyStrength = [
  {
    exercise: "Back Squat",
    sets: "3–4",
    reps: "6–8",
    note: "Controlled reps, leave 2–3 reps in reserve.",
  },
  {
    exercise: "Romanian Deadlift",
    sets: "3",
    reps: "8–10",
    note: "Hips back, slow lowering phase.",
  },
  {
    exercise: "Hip Thrust",
    sets: "3–4",
    reps: "8–12",
    note: "Pause briefly at the top.",
  },
  {
    exercise: "Bulgarian Split Squat",
    sets: "3",
    reps: "8–10 each",
    note: "Use a comfortable range of motion.",
  },
  {
    exercise: "Calf Raise",
    sets: "3",
    reps: "12–15",
    note: "Slow and controlled.",
  },
];

const gluteWorkout = [
  {
    exercise: "Hip Thrust",
    sets: "4",
    reps: "8–12",
  },
  {
    exercise: "Leg Press",
    sets: "3",
    reps: "10–12",
  },
  {
    exercise: "Reverse Lunge",
    sets: "3",
    reps: "10 each",
  },
  {
    exercise: "Hamstring Curl",
    sets: "3",
    reps: "10–15",
  },
  {
    exercise: "Cable / Band Abduction",
    sets: "3",
    reps: "15–20",
  },
];

export default function WorkoutPlan() {
  const [week, setWeek] = useState(1);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  function toggleWorkout(id: string) {
    setCompleted((current) => ({
      ...current,
      [id]: !current[id],
    }));
  }

  const completedCount = weeklyPlan.filter(
    (workout) => completed[workout.id],
  ).length;

  const progress = (completedCount / weeklyPlan.length) * 100;

  return (
    <main className="workout-page">
      <header className="workout-header">
        <div>
          <p className="therapy-eyebrow">8 week program</p>

          <h1 className="workout-title">Workout Plan</h1>

          <p className="workout-subtitle">
            Build lower-body strength, improve fitness and keep your week
            balanced.
          </p>
        </div>

        <div className="workout-week-picker">
          <button
            type="button"
            disabled={week === 1}
            onClick={() => setWeek((current) => Math.max(1, current - 1))}
          >
            −
          </button>

          <span>
            Week <strong>{week}</strong>
          </span>

          <button
            type="button"
            disabled={week === 8}
            onClick={() => setWeek((current) => Math.min(8, current + 1))}
          >
            +
          </button>
        </div>
      </header>

      <section className="workout-progress-card">
        <div>
          <span>Weekly progress</span>
          <strong>
            {completedCount}/{weeklyPlan.length}
          </strong>
        </div>

        <progress
          className="progress progress-primary w-full"
          value={progress}
          max={100}
        />
      </section>

      <section className="workout-grid">
        {weeklyPlan.map((workout) => {
          const Icon = workout.icon;
          const done = completed[workout.id];

          return (
            <button
              key={workout.id}
              type="button"
              className={`workout-day-card ${done ? "workout-day-done" : ""}`}
              onClick={() => toggleWorkout(workout.id)}
            >
              <div className="workout-day-icon">
                <Icon size={20} strokeWidth={1.8} />
              </div>

              <div className="grow">
                <p className="workout-day-label">{workout.day}</p>

                <h2>{workout.title}</h2>

                <p>{workout.detail}</p>
              </div>

              <span className="workout-check">
                {done ? <Check size={17} /> : <Circle size={17} />}
              </span>
            </button>
          );
        })}
      </section>

      <section className="workout-detail-grid">
        <WorkoutTable
          title="Lower Body Strength"
          subtitle="Main strength day"
          exercises={lowerBodyStrength}
        />

        <WorkoutTable
          title="Glutes + Hypertrophy"
          subtitle="Higher-rep lower-body day"
          exercises={gluteWorkout}
        />
      </section>

      <section className="workout-card">
        <p className="therapy-eyebrow">Cardio progression</p>

        <h2>Zone 2</h2>

        <div className="workout-week-row">
          {[20, 25, 30, 30, 35, 35, 40, 25].map((minutes, index) => (
            <div
              key={index}
              className={
                week === index + 1 ? "workout-week active" : "workout-week"
              }
            >
              <span>W{index + 1}</span>
              <strong>{minutes} min</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="workout-card">
        <p className="therapy-eyebrow">Daily movement</p>

        <h2>Steps</h2>

        <p className="workout-note">
          Aim for roughly 7,000–10,000 steps most days. Treat this as a flexible
          range rather than a pass/fail target.
        </p>
      </section>
    </main>
  );
}

type Exercise = {
  exercise: string;
  sets: string;
  reps: string;
  note?: string;
};

type WorkoutTableProps = {
  title: string;
  subtitle: string;
  exercises: Exercise[];
};

function WorkoutTable({ title, subtitle, exercises }: WorkoutTableProps) {
  return (
    <section className="workout-card">
      <p className="therapy-eyebrow">{subtitle}</p>

      <h2>{title}</h2>

      <div className="workout-exercise-list">
        {exercises.map((exercise) => (
          <div className="workout-exercise" key={exercise.exercise}>
            <div>
              <strong>{exercise.exercise}</strong>

              {exercise.note && <p>{exercise.note}</p>}
            </div>

            <span>
              {exercise.sets} × {exercise.reps}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}