import * as React from "react"
import { View, Text, type ViewProps } from "react-native"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const badgeVariants = cva(
  "flex-row items-center justify-center rounded-full",
  {
    variants: {
      variant: {
        default:
          "bg-[#B8324F]",
        secondary:
          "bg-[#F2ECE1]",
        eggless:
          "bg-[#E8F5EE] border border-[#1E7E4E]/30",
        egg:
          "bg-[#FEF3EB] border border-[#C46210]/30",
        gold:
          "bg-[#FFF9EB] border border-[#B5882D]/40",
        fulfillment:
          "bg-[#EEF2F6]",
        outline:
          "border border-[#453429]/20 bg-transparent",
        destructive:
          "bg-[#ffdad6]",
      },
      size: {
        default: "h-[28px] px-3",
        sm: "h-[22px] px-2",
        lg: "h-[32px] px-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const badgeTextVariants = cva(
  "font-sans font-bold tracking-widest uppercase text-center",
  {
    variants: {
      variant: {
        default: "text-white",
        secondary: "text-[#453429]",
        eggless: "text-[#1E7E4E]",
        egg: "text-[#C46210]",
        gold: "text-[#B5882D]",
        fulfillment: "text-[#4A607A] normal-case tracking-normal",
        outline: "text-[#453429]",
        destructive: "text-[#93000a]",
      },
      size: {
        default: "text-[11px]",
        sm: "text-[10px]",
        lg: "text-[12px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends ViewProps,
    VariantProps<typeof badgeVariants> {
  className?: string
  children?: React.ReactNode
}

function Badge({ className, variant, size, children, ...props }: BadgeProps) {
  return (
    <View
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    >
      {variant === "eggless" && (
        <View className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#1E7E4E]" />
      )}
      {variant === "egg" && (
        <View className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#C46210]" />
      )}
      {typeof children === "string" ? (
        <Text className={cn(badgeTextVariants({ variant, size }))}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  )
}

export { Badge, badgeVariants, badgeTextVariants }

