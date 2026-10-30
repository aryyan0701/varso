import React from "react";
import Image from "next/image";

export function ThresholdDivider() {
  return (
    <div
      className="w-full flex items-center justify-center gap-4 py-6 pointer-events-none"
      aria-hidden="true"
    >
      <span className="h-[1px] w-14 bg-varso-brass/50" />
      <div className="relative w-[80px] h-fit rounded-xs overflow-hidden">
        <Image
          src="/images/varso_logo.png"
          alt="Varso House emblem"
          width={80}
          height={60}
          className="object-cover"
        />
      </div>
      <span className="h-[1px] w-14 bg-varso-brass/50" />
    </div>
  );
}
