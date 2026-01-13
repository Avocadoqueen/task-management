"use client"

import * as React from "react"

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(({ className = "", ...props }, ref) => {
  const classes = ["text-sm font-medium text-gray-700", className].filter(Boolean).join(" ")
  return <label ref={ref} className={classes} {...props} />
})

Label.displayName = "Label"



