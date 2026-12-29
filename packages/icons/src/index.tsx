'use client'
import { iconSvg, type IconProps } from './svg.js'
export * from './svg.js'
export function PetIcon({
  size = 24,
  label = '',
  className = '',
  ...props
}: IconProps) {
  const url = (animated: boolean) =>
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(iconSvg({ ...props, animated }))
  return (
    <span
      className={'jp-icon ' + className}
      style={{ width: size, height: size }}
      data-slot="pet-icon"
      aria-hidden={!label}
      aria-label={label || undefined}
      role={label ? 'img' : undefined}
    >
      <img alt="" draggable={false} src={url(false)} />
      {props.animated && <img alt="" draggable={false} src={url(true)} />}
    </span>
  )
}
