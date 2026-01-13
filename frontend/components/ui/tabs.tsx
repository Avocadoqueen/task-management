"use client"

import * as React from "react"

type TabsContextValue = {
  value: string
  setValue: (value: string) => void
}

const TabsContext = React.createContext<TabsContextValue | null>(null)

interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export function Tabs({ value, defaultValue, onValueChange, className = "", children, ...props }: TabsProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "")
  const isControlled = value !== undefined

  const currentValue = isControlled ? (value as string) : internalValue

  const setValue = (next: string) => {
    if (!isControlled) {
      setInternalValue(next)
    }
    onValueChange?.(next)
  }

  React.useEffect(() => {
    if (!currentValue && defaultValue) {
      setInternalValue(defaultValue)
    }
  }, [currentValue, defaultValue])

  return (
    <TabsContext.Provider value={{ value: currentValue, setValue }}>
      <div className={["space-y-2", className].filter(Boolean).join(" ")} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  )
}

export function TabsList({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const classes = [
    "inline-flex h-10 items-center justify-center rounded-md bg-gray-100 p-1 text-gray-600",
    className,
  ]
    .filter(Boolean)
    .join(" ")
  return <div className={classes} {...props} />
}

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
}

export function TabsTrigger({ className = "", value, ...props }: TabsTriggerProps) {
  const ctx = React.useContext(TabsContext)
  if (!ctx) {
    throw new Error("TabsTrigger must be used within <Tabs>")
  }

  const isActive = ctx.value === value

  const classes = [
    "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    isActive ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-white/60",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <button
      type="button"
      className={classes}
      onClick={() => ctx.setValue(value)}
      aria-selected={isActive}
      {...props}
    />
  )
}

interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
}

export function TabsContent({ className = "", value, ...props }: TabsContentProps) {
  const ctx = React.useContext(TabsContext)
  if (!ctx) {
    throw new Error("TabsContent must be used within <Tabs>")
  }

  if (ctx.value !== value) {
    return null
  }

  const classes = ["mt-2", className].filter(Boolean).join(" ")
  return <div className={classes} {...props} />
}



