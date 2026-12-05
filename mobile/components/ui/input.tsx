import * as React from "react"
import { TextInput, type TextInputProps } from "react-native"
import { cn } from "../../lib/utils"

const Input = React.forwardRef<React.ElementRef<typeof TextInput>, TextInputProps & { className?: string }>(
  ({ className, placeholderTextColor = "rgba(120, 101, 87, 0.6)", ...props }, ref) => {
    return (
      <TextInput
        ref={ref}
        placeholderTextColor={placeholderTextColor}
        className={cn(
          "h-[50px] w-full rounded-full bg-white px-5 font-sans text-[15px] text-[#2A1E17] border border-[rgba(69,52,41,0.14)]",
          className
        )}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }

