import React from "react";
import TherapyModule from "../TherapyModule";

type Props = Omit<React.ComponentProps<typeof TherapyModule>, "name" | "tone">;

export default function IFS(props: Props) {
  return <TherapyModule name="IFS" tone="bg-error/10" {...props} />;
}
