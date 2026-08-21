import React, { useState } from "react";

import Header from "../components/Header";

import type {
  CustomFieldType,
  CustomWorksheet,
  CustomWorksheetField,
} from "../data/customWorksheetTypes";

type Props = {
  onSave: (worksheet: CustomWorksheet) => void;
};

export default function WorksheetBuilder({ onSave }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [therapy, setTherapy] =
    useState<CustomWorksheet["therapy"]>("Personal");

  const [fields, setFields] = useState<CustomWorksheetField[]>([]);

  function addField(type: CustomFieldType) {
    const newField: CustomWorksheetField = {
      id: crypto.randomUUID(),

      label: "New question",

      type,

      placeholder: "",
    };

    if (type === "range") {
      newField.min = 0;
      newField.max = 10;
    }

    if (type === "select") {
      newField.options = ["Option 1", "Option 2"];
    }

    setFields((current) => [...current, newField]);
  }

  function updateField(id: string, patch: Partial<CustomWorksheetField>) {
    setFields((current) =>
      current.map((field) =>
        field.id === id
          ? {
              ...field,
              ...patch,
            }
          : field,
      ),
    );
  }

  function removeField(id: string) {
    setFields((current) => current.filter((field) => field.id !== id));
  }

  function saveWorksheet() {
    if (!title.trim()) {
      return;
    }

    if (fields.length === 0) {
      return;
    }

    const worksheet: CustomWorksheet = {
      id: crypto.randomUUID(),

      title: title.trim(),

      description: description.trim(),

      therapy,

      fields,

      createdAt: new Date().toISOString(),
    };

    onSave(worksheet);

    setTitle("");
    setDescription("");
    setTherapy("Personal");
    setFields([]);
  }

  return (
    <main className="mx-auto max-w-5xl p-6 md:p-8">
      <Header
        title="Create a worksheet"
        subtitle="Build your own interactive reflection or therapy worksheet."
      />

      {/* BASIC DETAILS */}

      <section className="card border border-base-300 bg-base-100">
        <div className="card-body">
          <h2 className="card-title">Worksheet details</h2>

          <input
            className="input input-bordered w-full"
            placeholder="Worksheet title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <textarea
            className="textarea textarea-bordered w-full"
            placeholder="What is this worksheet for?"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <select
            className="select select-bordered w-full"
            value={therapy}
            onChange={(event) =>
              setTherapy(event.target.value as CustomWorksheet["therapy"])
            }
          >
            <option>Personal</option>
            <option>OCD</option>
            <option>ACT</option>
            <option>DBT</option>
            <option>CBT</option>
            <option>IFS</option>
            <option>Somatic</option>
          </select>
        </div>
      </section>

      {/* ADD QUESTIONS */}

      <section className="mt-5 card border border-base-300 bg-base-100">
        <div className="card-body">
          <h2 className="card-title">Add questions</h2>

          <p className="text-sm opacity-60">
            Choose what kind of response you want.
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              className="btn btn-sm btn-outline"
              onClick={() => addField("text")}
            >
              + Short text
            </button>

            <button
              className="btn btn-sm btn-outline"
              onClick={() => addField("textarea")}
            >
              + Long text
            </button>

            <button
              className="btn btn-sm btn-outline"
              onClick={() => addField("range")}
            >
              + Slider
            </button>

            <button
              className="btn btn-sm btn-outline"
              onClick={() => addField("checkbox")}
            >
              + Checkbox
            </button>

            <button
              className="btn btn-sm btn-outline"
              onClick={() => addField("select")}
            >
              + Dropdown
            </button>

            <button
              className="btn btn-sm btn-outline"
              onClick={() => addField("number")}
            >
              + Number
            </button>
          </div>
        </div>
      </section>

      {/* FIELD EDITOR */}

      <div className="mt-5 space-y-4">
        {fields.map((field, index) => (
          <FieldEditor
            key={field.id}
            field={field}
            number={index + 1}
            onChange={(patch) => updateField(field.id, patch)}
            onDelete={() => removeField(field.id)}
          />
        ))}
      </div>

      {/* SAVE */}

      {fields.length > 0 && (
        <button className="btn btn-primary mt-6 w-full" onClick={saveWorksheet}>
          Save worksheet
        </button>
      )}
    </main>
  );
}

type EditorProps = {
  field: CustomWorksheetField;

  number: number;

  onChange: (patch: Partial<CustomWorksheetField>) => void;

  onDelete: () => void;
};

function FieldEditor({ field, number, onChange, onDelete }: EditorProps) {
  return (
    <div className="card border border-base-300 bg-base-100">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <span className="badge badge-primary">Question {number}</span>

          <button className="btn btn-ghost btn-sm" onClick={onDelete}>
            Delete
          </button>
        </div>

        <label className="block">
          <span className="text-sm font-semibold">Question</span>

          <input
            className="input input-bordered mt-2 w-full"
            value={field.label}
            onChange={(event) =>
              onChange({
                label: event.target.value,
              })
            }
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold">Question type</span>

          <select
            className="select select-bordered mt-2 w-full"
            value={field.type}
            onChange={(event) =>
              onChange({
                type: event.target.value as CustomFieldType,
              })
            }
          >
            <option value="text">Short text</option>

            <option value="textarea">Long text</option>

            <option value="range">Slider</option>

            <option value="checkbox">Checkbox</option>

            <option value="select">Dropdown</option>

            <option value="number">Number</option>
          </select>
        </label>

        {(field.type === "text" || field.type === "textarea") && (
          <label className="block">
            <span className="text-sm font-semibold">Placeholder</span>

            <input
              className="input input-bordered mt-2 w-full"
              value={field.placeholder ?? ""}
              onChange={(event) =>
                onChange({
                  placeholder: event.target.value,
                })
              }
            />
          </label>
        )}

        {field.type === "range" && (
          <div className="grid grid-cols-2 gap-3">
            <label>
              <span className="text-sm">Minimum</span>

              <input
                type="number"
                className="input input-bordered mt-2 w-full"
                value={field.min ?? 0}
                onChange={(event) =>
                  onChange({
                    min: Number(event.target.value),
                  })
                }
              />
            </label>

            <label>
              <span className="text-sm">Maximum</span>

              <input
                type="number"
                className="input input-bordered mt-2 w-full"
                value={field.max ?? 10}
                onChange={(event) =>
                  onChange({
                    max: Number(event.target.value),
                  })
                }
              />
            </label>
          </div>
        )}

        {field.type === "select" && (
          <label className="block">
            <span className="text-sm font-semibold">Options</span>

            <textarea
              className="textarea textarea-bordered mt-2 w-full"
              value={field.options?.join("\n") ?? ""}
              placeholder={"Option 1\nOption 2\nOption 3"}
              onChange={(event) =>
                onChange({
                  options: event.target.value.split("\n").filter(Boolean),
                })
              }
            />
          </label>
        )}
      </div>
    </div>
  );
}
