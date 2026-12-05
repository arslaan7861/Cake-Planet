import * as React from "react"
import { cn } from "cn"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        data-slot="input"
        className={cn(
          "flex h-[50px] w-full rounded-full bg-surface-container-lowest px-5 font-sans text-[15px] text-cocoa-solid placeholder:text-cocoa-dust/60 border border-parchment-border-focus outline-none transition-all duration-200 focus:border-primary-container focus:ring-4 focus:ring-primary-container/10 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }

