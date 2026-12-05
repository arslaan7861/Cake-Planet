import * as React from "react"
import { Pressable, Text, type PressableProps } from "react-native"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "flex-row items-center justify-center rounded-full active:opacity-90 transition-all",
  {
    variants: {
      variant: {
        default:
          "bg-[#B8324F] active:bg-[#971739] shadow-sm",
        secondary:
          "bg-[#F2ECE1] active:bg-[#E8DFD0]",
        outline:
          "border-[1.5px] border-[#453429] bg-transparent",
        pistachio:
          "bg-[#3C6848] active:bg-[#244f32]",
        gold:
          "bg-[#B5882D] active:bg-[#855e00]",
        ghost:
          "bg-transparent active:bg-[#F8F4EC]",
        destructive:
          "bg-[#ba1a1a] active:bg-[#93000a]",
      },
      size: {
        default: "h-[50px] px-7",
        sm: "h-[38px] px-4",
        lg: "h-[56px] px-9",
        icon: "w-[50px] h-[50px] p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const buttonTextVariants = cva(
  "font-sans font-semibold tracking-wider uppercase text-center",
  {
    variants: {
      variant: {
        default: "text-white",
        secondary: "text-[#2A1E17]",
        outline: "text-[#2A1E17]",
        pistachio: "text-white",
        gold: "text-white",
        ghost: "text-[#2A1E17]",
        destructive: "text-white",
      },
      size: {
        default: "text-[13px]",
        sm: "text-[11px]",
        lg: "text-[14px]",
        icon: "text-[13px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends PressableProps,
    VariantProps<typeof buttonVariants> {
  className?: string
  children?: React.ReactNode
}

const Button = React.forwardRef<React.ElementRef<typeof Pressable>, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <Pressable
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {typeof children === "string" ? (
          <Text className={cn(buttonTextVariants({ variant, size }))}>
            {children}
          </Text>
        ) : (
          children
        )}
      </Pressable>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants, buttonTextVariants }

