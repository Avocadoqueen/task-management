"use client"

import * as React from "react"

export interface CalendarProps extends React.HTMLAttributes<HTMLDivElement> {
  selected?: Date
  onSelect?: (date: Date | undefined) => void
}

export function Calendar({ selected, onSelect, className = "", ...props }: CalendarProps) {
  // Minimal placeholder calendar – in a real app you would use a full calendar component.
  const [value, setValue] = React.useState(
    selected ? selected.toISOString().split("T")[0] : ""
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value
    setValue(next)
    onSelect?.(next ? new Date(next) : undefined)
  }

  const classes = ["inline-block", className].filter(Boolean).join(" ")

  return (
    <div className={classes} {...props}>
      <input
        type="date"
        className="h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        value={value}
        onChange={handleChange}
      />
    </div>
  )
}



