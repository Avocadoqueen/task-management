"use client"

import * as React from "react"

export function Avatar({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const classes = [
    "inline-flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-700",
    className,
  ]
    .filter(Boolean)
    .join(" ")
  return <div className={classes} {...props} />
}

export function AvatarFallback({ className = "", ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  const classes = ["select-none", className].filter(Boolean).join(" ")
  return <span className={classes} {...props} />
}



