"use client"

import * as React from "react"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "destructive" | "secondary"
}

export function Badge({ className = "", variant = "default", ...props }: BadgeProps) {
  const base =
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors"

  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    default: "border-transparent bg-blue-100 text-blue-800",
    outline: "border-gray-300 text-gray-900",
    destructive: "border-transparent bg-red-100 text-red-800",
    secondary: "border-transparent bg-gray-100 text-gray-800",
  }

  const classes = [base, variants[variant] ?? variants.default, className].filter(Boolean).join(" ")

  return <span className={classes} {...props} />
}



