"use client";

import dynamic from "next/dynamic";

const GSAPAnimator = dynamic(
  () => import("@/components/motion/GSAPAnimator").then((mod) => mod.GSAPAnimator),
  { ssr: false }
);

export function LazyGSAPAnimator() {
  return <GSAPAnimator />;
}
