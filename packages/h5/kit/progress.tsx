// Adapted locally from shadcn/ui (MIT). See ../LICENSE.shadcn.md and upstream.json.
'use client'

import * as React from 'react'
import { Paw } from '../src/index'
import { cn } from './cn'
import { Progress as ProgressPrimitive } from 'radix-ui'

function Progress({
  className,
  value,
  max = 100,
  paw = false,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & { paw?: boolean }) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100
  const current =
    value == null || !Number.isFinite(value)
      ? null
      : Math.min(limit, Math.max(0, value))
  const percent = (100 * (current ?? 0)) / limit
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-paw={paw || undefined}
      value={current}
      max={limit}
      className={cn(
        'relative h-2 w-full overflow-hidden rounded-full bg-primary/20',
        className,
      )}
      {...props}
    >
      <div className="ui-fill-track">
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="h-full w-full flex-1 bg-primary transition-all"
          style={{
            transform: `translateX(-${100 - (100 * (current ?? 0)) / limit}%)`,
          }}
        />
      </div>
      {paw && (
        <span
          aria-hidden="true"
          className="ui-marker"
          style={{ left: percent + '%', transform: 'translateX(-' + percent + '%)' }}
        >
          {percent > 0 && (
            <span key={percent}>
              <Paw size={12} />
            </span>
          )}
        </span>
      )}
      {paw && percent === 100 && (
        <span aria-hidden="true" className="ui-spray">
          {[-75, -52, -30, 0, 30, 52, 75].map((angle, i) => (
            <i key={angle} style={{ transform: 'rotate(' + angle + 'deg)' }}>
              <b style={{ animationDelay: 340 + i * 22 + 'ms' }} />
            </i>
          ))}
        </span>
      )}
    </ProgressPrimitive.Root>
  )
}

export { Progress }
