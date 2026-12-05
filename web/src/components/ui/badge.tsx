import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const badgeVariants = cva(
  "inline-flex items-center justify-center font-sans font-bold tracking-[0.08em] uppercase rounded-full transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-primary-container text-on-primary",
        secondary:
          "bg-surface-container text-cocoa-espresso",
        eggless:
          "bg-dietary-eggless-bg text-dietary-eggless border border-dietary-eggless/25 before:mr-1.5 before:size-1.5 before:rounded-full before:bg-dietary-eggless",
        egg:
          "bg-dietary-egg-bg text-dietary-egg border border-dietary-egg/25 before:mr-1.5 before:size-1.5 before:rounded-full before:bg-dietary-egg",
        gold:
          "bg-dietary-gold-bg text-dietary-gold border border-dietary-gold-border",
        fulfillment:
          "bg-logistics-transit-bg text-logistics-transit font-medium tracking-normal",
        eco:
          "bg-dietary-eggless-bg text-dietary-eggless border border-dietary-eggless/25 before:mr-1.5 before:size-1.5 before:rounded-full before:bg-dietary-eggless",
        deal:
          "bg-dietary-gold-bg text-dietary-gold border border-dietary-gold-border",
        outline:
          "border border-parchment-border-focus text-cocoa-espresso bg-transparent",
        destructive:
          "bg-error-container text-on-error-container",
      },
      size: {
        default: "h-[28px] px-3 text-[11px]",
        sm: "h-[22px] px-2 text-[10px]",
        lg: "h-[32px] px-4 text-[12px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }

