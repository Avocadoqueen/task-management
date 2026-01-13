"use client"

import * as React from "react"

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {}

export function ScrollArea({ className = "", children, ...props }: ScrollAreaProps) {
  const classes = ["relative overflow-auto", className].filter(Boolean).join(" ")
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}



