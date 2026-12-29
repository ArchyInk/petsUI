// Adapted from shadcn/ui (MIT). See upstream.json and LICENSE.shadcn.md.
import * as React from "react"
import {cn} from "./cn"

type Variant = "default"|"plain"|"positive"|"alert"|"waiting"|"secondary"|"outline"
type Options = {variant?:Variant;className?:string}
const badgeVariants = ({variant="default",className}:Options={}) => cn("jp-badge", "jp-"+variant,className)

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & Options) {
  const Comp = "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }

