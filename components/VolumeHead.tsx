// Editorial volume header — roman numeral, title, optional aside.
// Sits inside container-edit at the top of each Volume.

import { ReactNode } from "react";

export default function VolumeHead({
  numeral,
  title,
  aside,
}: {
  numeral: string;
  title: string;
  aside?: ReactNode;
}) {
  return (
    <div className="volume-head">
      <span className="volume-num">vol · {numeral}</span>
      <h2 className="h-section text-ink">{title}</h2>
      <div className="text-right">{aside}</div>
    </div>
  );
}
