'use client'
import { drawings, type IconName } from './icon-data'
export { iconList, type IconName } from './icon-data'
export type IconVariant = 'standard' | 'thin' | 'solid'
type IconProps = {
  name: IconName
  variant?: IconVariant
  mono?: boolean
  animated?: boolean
  size?: number
  label?: string
  className?: string
}
export function iconSvg({
  name,
  variant = 'standard',
  mono = false,
  animated = false,
}: IconProps) {
  const svg =
    drawings[name][
      (variant === 'thin' ? 2 : variant === 'solid' ? 4 : 0) + Number(mono)
    ]
  return animated ? svg : svg.replace(/<animate[^>]*\/>/g, '')
}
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
