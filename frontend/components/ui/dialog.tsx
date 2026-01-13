"use client"

import * as React from "react"

interface DialogContextValue {
  open: boolean
  setOpen: (open: boolean) => void
}

const DialogContext = React.createContext<DialogContextValue | null>(null)

export interface DialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const isControlled = open !== undefined
  const currentOpen = isControlled ? !!open : internalOpen

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  return <DialogContext.Provider value={{ open: currentOpen, setOpen }}>{children}</DialogContext.Provider>
}

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogContent({ className = "", children, ...props }: DialogContentProps) {
  const ctx = React.useContext(DialogContext)
  if (!ctx || !ctx.open) return null

  const classes = [
    "fixed inset-0 z-50 flex items-center justify-center bg-black/40",
    "px-4",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <div className={classes} onClick={() => ctx.setOpen(false)}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
        {...props}
      >
        {children}
      </div>
    </div>
  )
}

export function DialogHeader({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const classes = ["mb-4 space-y-1", className].filter(Boolean).join(" ")
  return <div className={classes} {...props} />
}

export function DialogTitle({ className = "", ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  const classes = ["text-lg font-semibold leading-none tracking-tight", className].filter(Boolean).join(" ")
  return <h2 className={classes} {...props} />
}

export interface DialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function DialogTrigger({ className = "", children, ...props }: DialogTriggerProps) {
  const ctx = React.useContext(DialogContext)
  if (!ctx) {
    throw new Error("DialogTrigger must be used within <Dialog>")
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => ctx.setOpen(true)}
      {...props}
    >
      {children}
    </button>
  )
}



