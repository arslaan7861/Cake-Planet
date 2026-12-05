import * as React from "react"
import { cn } from "cn"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        data-slot="textarea"
        className={cn(
          "flex min-h-[100px] w-full rounded-2xl bg-surface-container-lowest p-4 font-sans text-[15px] text-cocoa-solid placeholder:text-cocoa-dust/60 border border-parchment-border-focus outline-none transition-all duration-200 focus:border-primary-container focus:ring-4 focus:ring-primary-container/10 resize-y disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }

