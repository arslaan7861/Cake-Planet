"use client"

import * as React from "react"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "cn"

interface SeparatorProps extends SeparatorPrimitive.Props {
  variant?: "default" | "gold"
}

function Separator({
  className,
  orientation = "horizontal",
  variant = "default",
  ...props
}: SeparatorProps) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      className={cn(
        "shrink-0",
        variant === "default" && "bg-parchment-border",
        variant === "gold" && "bg-dietary-gold-border",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className
      )}
      {...props}
    />
  )
}

export { Separator }

