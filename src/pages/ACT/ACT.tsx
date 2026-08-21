import React from "react";
import TherapyModule from "../TherapyModule";

type Props = Omit<React.ComponentProps<typeof TherapyModule>, "name" | "tone">;

export default function ACT(props: Props) {
  return <TherapyModule name="ACT" tone="bg-secondary/10" {...props} />;
}
