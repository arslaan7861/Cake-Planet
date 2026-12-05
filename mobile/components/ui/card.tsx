import * as React from "react"
import { View, Text, type ViewProps, type TextProps } from "react-native"
import { cn } from "../../lib/utils"

function Card({ className, ...props }: ViewProps & { className?: string }) {
  return (
    <View
      className={cn(
        "flex-col bg-[#F8F4EC] rounded-[16px] border border-[rgba(69,52,41,0.08)] overflow-hidden shadow-sm",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cn("flex-col gap-1.5 p-5 pb-2", className)} {...props} />
}

function CardTitle({ className, ...props }: TextProps & { className?: string }) {
  return (
    <Text
      className={cn("font-serif text-xl font-semibold text-[#2A1E17]", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: TextProps & { className?: string }) {
  return (
    <Text
      className={cn("font-sans text-sm text-[#786557] leading-relaxed", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cn("p-5 pt-0 font-sans", className)} {...props} />
}

function CardFooter({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cn("flex-row items-center gap-3 p-5 pt-0", className)} {...props} />
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }

