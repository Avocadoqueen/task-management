"use client"

import * as React from "react"

export function Card({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const classes = [
    "rounded-xl border border-gray-200 bg-white text-gray-900 shadow-sm",
    "dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return <div className={classes} {...props} />
}

export function CardHeader({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const classes = ["flex flex-col space-y-1.5 p-4 border-b border-gray-100", className]
    .filter(Boolean)
    .join(" ")
  return <div className={classes} {...props} />
}

export function CardTitle({ className = "", ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  const classes = ["text-lg font-semibold leading-none tracking-tight", className].filter(Boolean).join(" ")
  return <h3 className={classes} {...props} />
}

export function CardDescription({ className = "", ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  const classes = ["text-sm text-gray-500", className].filter(Boolean).join(" ")
  return <p className={classes} {...props} />
}

export function CardContent({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const classes = ["p-4 pt-2", className].filter(Boolean).join(" ")
  return <div className={classes} {...props} />
}



