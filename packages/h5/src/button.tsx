// Adapted from shadcn/ui (MIT). See upstream.json and LICENSE.shadcn.md.
import * as React from "react"
import {cn} from "./cn"

type Variant = "default"|"outline"|"secondary"|"destructive"|"ghost"|"link"
type Options = {variant?:Variant;className?:string;size?:"sm"|"default"|"icon"|"lg"}
const buttonVariants = ({variant="default",className,size="default"}:Options={}) => cn("jp-button", "jp-"+variant, "jp-size-"+size,className)

function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: React.ComponentProps<"button"> & Options) {
  const Comp = "button"

  return (
    <Comp
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

