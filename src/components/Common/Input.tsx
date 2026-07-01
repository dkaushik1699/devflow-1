import * as React from "react"

import { cn } from "@/lib/utils"

interface InputProps extends React.ComponentProps<"input"> {
  label?: string
  error?: string
}

function Input({
  className,
  type,
  label,
  placeholder,
  error,
  id,
  ...props
}: InputProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-foreground-muted"
        >
          {label}
        </label>
      )}

      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        data-slot="input"
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "w-full min-w-0 rounded-base border border-input-border bg-input-bg/60 px-4 py-2.5 text-sm text-foreground placeholder:text-foreground-subtle transition-all duration-200 outline-none hover:border-border focus:border-primary focus:bg-input-bg focus:ring-4 focus:ring-primary/10 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error/60 aria-invalid:ring-4 aria-invalid:ring-error/10",
          className
        )}
        {...props}
      />

      {error && (
        <p id={errorId} className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  )
}

export { Input }