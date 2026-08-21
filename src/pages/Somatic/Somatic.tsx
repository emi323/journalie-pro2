import React from "react";
import TherapyModule from "../TherapyModule";

type Props = Omit<React.ComponentProps<typeof TherapyModule>, "name" | "tone">;

export default function Somatic(props: Props) {
  return <TherapyModule name="Somatic" tone="bg-accent/10" {...props} />;
}
