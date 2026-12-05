import * as React from "react"
import { View, type ViewProps } from "react-native"
import { cn } from "../../lib/utils"

interface SeparatorProps extends ViewProps {
  orientation?: "horizontal" | "vertical"
  variant?: "default" | "gold"
  className?: string
}

function Separator({
  orientation = "horizontal",
  variant = "default",
  className,
  ...props
}: SeparatorProps) {
  return (
    <View
      className={cn(
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        variant === "default" && "bg-[rgba(69,52,41,0.08)]",
        variant === "gold" && "bg-[rgba(181,136,45,0.25)]",
        className
      )}
      {...props}
    />
  )
}

export { Separator }

