import React from "react";
import TherapyModule from "../TherapyModule";

type Props = Omit<React.ComponentProps<typeof TherapyModule>, "name" | "tone">;

export default function DBT(props: Props) {
  return <TherapyModule name="DBT" tone="bg-info/10" {...props} />;
}
