// Adapted from shadcn/ui (MIT). See upstream.json and LICENSE.shadcn.md.
import { cn } from "./cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("jp-skeleton", className)}
      {...props}
    />
  )
}

export { Skeleton }

