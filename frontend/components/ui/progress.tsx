"use client"

import * as React from "react"

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
}

export function Progress({ value = 0, className = "", ...props }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value))

  const classes = ["relative h-2 w-full overflow-hidden rounded-full bg-gray-200", className]
    .filter(Boolean)
    .join(" ")

  return (
    <div className={classes} {...props}>
      <div
        className="h-full bg-blue-600 transition-all"
        style={{ width: `${clamped}%` }}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        role="progressbar"
      />
    </div>
  )
}



