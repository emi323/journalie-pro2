import React from "react";
import TherapyModule from "../TherapyModule";

type Props = Omit<React.ComponentProps<typeof TherapyModule>, "name" | "tone">;

export default function OCD(props: Props) {
  return <TherapyModule name="OCD" tone="bg-success/10" {...props} />;
}
