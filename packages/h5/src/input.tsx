// Adapted from shadcn/ui (MIT). See upstream.json and LICENSE.shadcn.md.
import * as React from "react"
import { cn } from "./cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn("jp-input", className)}
      {...props}
    />
  )
}

export { Input }

