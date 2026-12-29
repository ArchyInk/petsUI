'use client'
import {timing} from './shared'
import * as React from 'react'

// Keep visual effects independent of activation, focus and Radix state.
export function ripple(event: React.MouseEvent<HTMLElement>) {
  const el = event.currentTarget
  if (
    !el.animate ||
    typeof KeyframeEffect === 'undefined' ||
    !('pseudoElement' in KeyframeEffect.prototype) ||
    el.closest('[data-paw-motion="off"]') ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
    el.hasAttribute('data-day')
  )
    return
  const rect = el.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const x = event.detail ? ((event.clientX - rect.left) / rect.width) * 100 : 50
  const y = event.detail ? ((event.clientY - rect.top) / rect.height) * 100 : 50
  const clip = (r: number) => `circle(${r}% at ${x}% ${y}%)`
  el.animate(
    [
      { clipPath: clip(0), opacity: 0.56 },
      { clipPath: clip(70), opacity: 0.22, offset: 0.65 },
      { clipPath: clip(145), opacity: 0 },
    ],
    { duration: timing.ripple, easing: 'ease-out', pseudoElement: '::before' },
  )
}

// One shared highlight follows pointer, keyboard and programmatic selection.
// Measurement is local to the list, including vertical lists and RTL layouts.
export function TabHighlight() {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useLayoutEffect(() => {
    const bar = ref.current!,
      list = bar.parentElement!
    if (typeof ResizeObserver === 'undefined') return
    function sync() {
      const active = list.querySelector<HTMLElement>(
        ':scope > [data-slot="tabs-trigger"][data-state="active"]',
      )
      if (!active || !active.offsetWidth) {
        delete list.dataset.sliding
        return
      }
      Object.assign(bar.style, {
        width: active.offsetWidth + 'px',
        height: active.offsetHeight + 'px',
        transform: `translate3d(${active.offsetLeft}px,${active.offsetTop}px,0)`,
      })
      list.dataset.sliding = 'true'
    }
    const sizes = new ResizeObserver(sync)
    function observe() {
      sizes.disconnect()
      sizes.observe(list)
      for (const el of list.children) if (el !== bar) sizes.observe(el)
      sync()
    }
    const state = new MutationObserver((changes) => {
      if (changes.some((c) => c.type === 'childList')) observe()
      else sync()
    })
    state.observe(list, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-state', 'dir', 'data-orientation'],
      childList: true,
    })
    observe()
    return () => {
      delete list.dataset.sliding
      state.disconnect()
      sizes.disconnect()
    }
  }, [])
  return <span aria-hidden="true" ref={ref} className="paw-tab-highlight" />
}

// Animate just the changing glyphs. Assistive technology always gets the final value.
export function MotionNumber({
  value,
  minDigits,
}: {
  value: number
  minDigits?: number
}) {
  const text = String(value)
  return (
    <span
      className="paw-number"
      style={minDigits ? { minWidth: minDigits + 'ch' } : undefined}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text, (digit, i) => (
          <span
            data-digit={/^[0-9]$/.test(digit) ? '' : undefined}
            key={text.length - i + '-' + digit}
          >
            {digit}
          </span>
        ))}
      </span>
    </span>
  )
}
