import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none transition-all overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-neon-cyan text-cyber-black",
        secondary:
          "border-transparent bg-cyber-grid text-cyber-light",
        destructive:
          "border-transparent bg-destructive text-white",
        outline:
          "border-cyber-grid text-cyber-light bg-transparent hover:bg-cyber-grid/50",
        cyan:
          "border-neon-cyan/50 text-neon-cyan bg-neon-cyan/10",
        magenta:
          "border-neon-magenta/50 text-neon-magenta bg-neon-magenta/10",
        purple:
          "border-neon-purple/50 text-neon-purple bg-neon-purple/10",
        yellow:
          "border-neon-yellow/50 text-neon-yellow bg-neon-yellow/10",
        green:
          "border-neon-green/50 text-neon-green bg-neon-green/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
