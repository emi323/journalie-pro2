import React from "react";
import TherapyModule from "../TherapyModule";

type Props = Omit<React.ComponentProps<typeof TherapyModule>, "name" | "tone">;

export default function CBT(props: Props) {
  return <TherapyModule name="CBT" tone="bg-warning/10" {...props} />;
}
