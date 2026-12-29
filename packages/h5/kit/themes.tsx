'use client'
import * as React from 'react'
import { Check } from 'lucide-react'
import { themes } from './shared'
export { themes }
export type ThemeName = keyof typeof themes
export function themeVars(name: ThemeName) {
  const t = themes[name],
    dark = name === 'berry'
  return {
    '--primary': t.primary,
    '--primary-foreground': t.onPrimary,
    '--foreground': t.ink,
    '--background': t.canvas,
    '--card': t.surface,
    '--muted': t.soft,
    '--muted-foreground': t.subtle,
    '--accent': t.accent,
    '--ring': t.ring,
    '--extra': t.extra,
    '--destructive': dark ? '#fda4af' : '#af3032',
    '--border': t.border,
    colorScheme: dark ? 'dark' : 'light',
  } as React.CSSProperties
}
// Apply at document level so portalled dialogs and menus inherit the same palette.
export function ThemeProvider({
  theme,
  children,
  motion = true,
}: {
  theme: ThemeName
  children: React.ReactNode
  motion?: boolean
}) {
  React.useLayoutEffect(() => {
    const el = document.documentElement,
      vars = themeVars(theme)
    const old = Object.keys(vars).map((k) => [k, el.style.getPropertyValue(k)])
    const oldScheme = el.style.colorScheme,
      oldMotion = el.dataset.pawMotion,
      oldTheme = el.dataset.pawTheme
    Object.entries(vars).forEach(([k, v]) => {
      if (k.startsWith('--')) el.style.setProperty(k, String(v))
    })
    el.style.colorScheme = vars.colorScheme!
    el.dataset.pawTheme = theme
    el.dataset.pawMotion = motion ? 'on' : 'off'
    return () => {
      for (const [k, v] of old) el.style.setProperty(k, v)
      el.style.colorScheme = oldScheme
      if (oldMotion) el.dataset.pawMotion = oldMotion
      else delete el.dataset.pawMotion
      if (oldTheme) el.dataset.pawTheme = oldTheme
      else delete el.dataset.pawTheme
    }
  }, [theme, motion])
  return <>{children}</>
}
export function ThemePicker({
  value,
  onChange,
}: {
  value: ThemeName
  onChange: (theme: ThemeName) => void
}) {
  return (
    <div role="group" aria-label="选择主题" className="paw-colors">
      {(Object.keys(themes) as ThemeName[]).map((key) => (
        <button
          key={key}
          type="button"
          title={themes[key].name}
          aria-label={themes[key].name}
          aria-pressed={key === value}
          style={{ background: themes[key].primary }}
          onClick={() => onChange(key)}
        >
          {value === key && <Check size={16} strokeWidth={3} />}
        </button>
      ))}
    </div>
  )
}
