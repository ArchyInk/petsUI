import { drawings, type IconName } from './icon-data.js'
export { iconList, type IconName } from './icon-data.js'
export type IconVariant = 'standard' | 'thin' | 'solid'
export type IconProps = {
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
