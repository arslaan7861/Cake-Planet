import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-sans font-semibold tracking-[0.04em] uppercase transition-all duration-200 select-none outline-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary-container hover:bg-primary text-on-primary shadow-cocoa-card hover:shadow-raspberry-glow",
        secondary:
          "bg-surface-container hover:bg-surface-container-high text-cocoa-solid",
        outline:
          "border-[1.5px] border-cocoa-espresso bg-transparent text-cocoa-solid hover:bg-surface-container",
        pistachio:
          "bg-secondary hover:bg-on-secondary-container text-on-secondary shadow-cocoa-card",
        gold:
          "bg-dietary-gold hover:bg-tertiary-container text-on-primary shadow-cocoa-card",
        ghost:
          "text-cocoa-solid hover:bg-surface-container-low",
        destructive:
          "bg-destructive hover:bg-on-error-container text-destructive-foreground",
        link:
          "text-primary-container underline-offset-4 hover:underline lowercase tracking-normal font-normal normal-case",
      },
      size: {
        default: "h-[50px] px-7 text-[13px] rounded-full",
        xs: "h-[32px] px-3 text-[10px] rounded-full",
        sm: "h-[38px] px-4 text-[11px] rounded-full",
        lg: "h-[56px] px-9 text-[14px] rounded-full",
        icon: "size-[50px] rounded-full p-0",
        "icon-xs": "size-[32px] rounded-full p-0",
        "icon-sm": "size-[38px] rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends ButtonPrimitive.Props,
    VariantProps<typeof buttonVariants> {}

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }

