"use client"

import * as React from "react"

interface SelectContextValue {
  value: string
  setValue: (value: string) => void
}

const SelectContext = React.createContext<SelectContextValue | null>(null)

interface SelectProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
}

export function Select({ value, defaultValue, onValueChange, children }: SelectProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "")
  const isControlled = value !== undefined
  const currentValue = isControlled ? (value as string) : internalValue

  const setValue = (next: string) => {
    if (!isControlled) setInternalValue(next)
    onValueChange?.(next)
  }

  return <SelectContext.Provider value={{ value: currentValue, setValue }}>{children}</SelectContext.Provider>
}

export interface SelectTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function SelectTrigger({ className = "", children, ...props }: SelectTriggerProps) {
  const classes = [
    "flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export interface SelectContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function SelectContent({ className = "", children, ...props }: SelectContentProps) {
  const classes = [
    "mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white py-1 text-sm shadow-lg",
    className,
  ]
    .filter(Boolean)
    .join(" ")
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

interface SelectItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
}

export function SelectItem({ value, className = "", children, ...props }: SelectItemProps) {
  const ctx = React.useContext(SelectContext)
  if (!ctx) {
    throw new Error("SelectItem must be used within <Select>")
  }

  const isSelected = ctx.value === value

  const classes = [
    "flex w-full cursor-pointer items-center px-3 py-1.5 text-left text-sm",
    isSelected ? "bg-blue-50 text-blue-700" : "hover:bg-gray-100",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      className={classes}
      onClick={() => ctx.setValue(value)}
      {...props}
    >
      {children}
    </button>
  )
}

interface SelectValueProps {
  placeholder?: string
}

export function SelectValue({ placeholder }: SelectValueProps) {
  const ctx = React.useContext(SelectContext)
  if (!ctx) return null
  return <span className="text-sm text-gray-900">{ctx.value || placeholder}</span>
}



