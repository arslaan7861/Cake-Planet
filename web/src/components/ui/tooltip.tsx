"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "cn"

const TooltipProvider = TooltipPrimitive.Provider
const Tooltip = TooltipPrimitive.Root
const TooltipTrigger = TooltipPrimitive.Trigger
const TooltipPortal = TooltipPrimitive.Portal

function TooltipContent({
  className,
  sideOffset = 4,
  side,
  align,
  ...props
}: TooltipPrimitive.Popup.Props & {
  sideOffset?: number
  side?: any
  align?: any
}) {
  return (
    <TooltipPortal>
      <TooltipPrimitive.Positioner sideOffset={sideOffset} side={side} align={align}>
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            "z-50 rounded-lg bg-cocoa-solid px-3 py-1.5 font-sans text-xs text-surface shadow-md outline-none select-none",
            className
          )}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPortal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
