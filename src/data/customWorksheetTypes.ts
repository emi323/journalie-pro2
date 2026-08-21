export type CustomFieldType =
  "text" | "textarea" | "range" | "checkbox" | "select" | "number";

export type CustomWorksheetField = {
  id: string;
  label: string;
  type: CustomFieldType;
  placeholder?: string;
  min?: number;
  max?: number;
  options?: string[];
};

export type CustomWorksheet = {
  id: string;
  title: string;
  description: string;
  therapy: "OCD" | "ACT" | "DBT" | "CBT" | "IFS" | "Somatic" | "Personal";

  fields: CustomWorksheetField[];

  createdAt: string;
};
