"use client"

import * as React from "react"

interface DropdownContextValue {
  open: boolean
  setOpen: (open: boolean) => void
}

const DropdownContext = React.createContext<DropdownContextValue | null>(null)

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return <DropdownContext.Provider value={{ open, setOpen }}>{children}</DropdownContext.Provider>
}

export interface DropdownMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function DropdownMenuTrigger({ className = "", children, ...props }: DropdownMenuTriggerProps) {
  const ctx = React.useContext(DropdownContext)
  if (!ctx) throw new Error("DropdownMenuTrigger must be used within <DropdownMenu>")

  return (
    <button
      type="button"
      className={className}
      onClick={() => ctx.setOpen(!ctx.open)}
      {...props}
    >
      {children}
    </button>
  )
}

export interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DropdownMenuContent({ className = "", children, ...props }: DropdownMenuContentProps) {
  const ctx = React.useContext(DropdownContext)
  if (!ctx || !ctx.open) return null

  const classes = [
    "absolute z-50 mt-2 min-w-[8rem] rounded-md border border-gray-200 bg-white py-1 text-sm shadow-lg",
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

export interface DropdownMenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function DropdownMenuItem({ className = "", children, ...props }: DropdownMenuItemProps) {
  const classes = [
    "flex w-full cursor-pointer items-center px-3 py-1.5 text-left text-sm hover:bg-gray-100",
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



