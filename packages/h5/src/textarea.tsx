// Adapted from shadcn/ui (MIT). See upstream.json and LICENSE.shadcn.md.
import * as React from "react"
import { cn } from "./cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn("jp-textarea", className)}
      {...props}
    />
  )
}

export { Textarea }

