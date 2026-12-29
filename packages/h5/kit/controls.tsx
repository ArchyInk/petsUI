'use client'
import * as React from 'react'
import { Heart, Minus, Plus, X } from 'lucide-react'
import { Paw } from '../src/index'
import { Input } from './input'
import { Toggle } from './toggle'
import { Slider } from './slider'
import { MotionNumber } from './motion'
import { InputOTP, InputOTPGroup, InputOTPSlot } from './input-otp'

type TextProps = {
  value: string
  onChange: (value: string) => void
  label: string
  disabled?: boolean
}
export function FloatingInput({
  value,
  onChange,
  label,
  disabled,
  error,
  maxLength = 40,
  onConfirm,
  onFocus,
}: TextProps & {
  error?: string
  maxLength?: number
  onConfirm?: () => void
  onFocus?: () => void
}) {
  const id = React.useId(),
    ref = React.useRef<HTMLInputElement>(null)
  return (
    <div className="ui-field" data-invalid={!!error}>
      <div className="ui-box">
        <Input
          ref={ref}
          id={id}
          value={value}
          maxLength={maxLength}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? id + '-error' : undefined}
          onFocus={onFocus}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (onConfirm && e.key === 'Enter' && !e.nativeEvent.isComposing) {
              e.preventDefault()
              onConfirm()
            }
          }}
        />
        <label htmlFor={id} data-raised={!!value}>
          {label}
        </label>
        {value && !disabled && (
          <button
            type="button"
            aria-label="清空"
            onClick={() => {
              onChange('')
              ref.current?.focus()
            }}
          >
            <X size={17} />
          </button>
        )}
      </div>
      {error && (
        <div role="alert" id={id + '-error'}>
          {error}
        </div>
      )}
    </div>
  )
}
export function Stepper({
  value,
  min = 1,
  max = 99,
  disabled,
  onChange,
}: {
  value: number
  min?: number
  max?: number
  disabled?: boolean
  onChange: (next: number, delta: 1 | -1) => void
}) {
  const previous = React.useRef(value)
  React.useLayoutEffect(() => {
    previous.current = value
  }, [value])
  return (
    <div className="ui-step" role="group" aria-label="份数">
      <button
        type="button"
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1, -1)}
        aria-label="减少数量"
      >
        <Minus size={17} />
      </button>
      <output
        key={value}
        data-increase={value > previous.current}
        style={{ minWidth: Math.max(3, String(max).length) + 'ch' }}
      >
        {value}
      </output>
      <button
        type="button"
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1, 1)}
        aria-label="增加数量"
      >
        <Plus size={17} />
      </button>
    </div>
  )
}
export function Favorite({
  checked,
  onChange,
  disabled,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  disabled?: boolean
}) {
  return (
    <Toggle
      className="ui-favorite"
      disabled={disabled}
      aria-label="收藏"
      pressed={checked}
      onPressedChange={onChange}
    >
      <Heart className="size-6" />
    </Toggle>
  )
}
export function ValueSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  onStart,
}: {
  label: string
  value: number
  onChange: (n: number) => void
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  onStart?: () => void
}) {
  const id = React.useId()
  const [draft, preview] = React.useState<number | null>(null)
  const current = draft ?? value
  return (
    <div className="ui-value-slider">
      <div className="ui-line">
        <span id={id}>{label}</span>
        <b>
          <MotionNumber value={current} minDigits={3} />
        </b>
      </div>
      <Slider
        aria-labelledby={id}
        value={[current]}
        onPointerDownCapture={() => {
          if (!disabled) onStart?.()
        }}
        onValueChange={([n]) => preview(n)}
        onValueCommit={([n]) => {
          preview(null)
          onChange(n)
        }}
        onPointerUp={() => preview(null)}
        onPointerCancel={() => preview(null)}
        onBlur={() => preview(null)}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
      />
    </div>
  )
}
export function PawSpinner({ label = '加载中' }: { label?: string }) {
  return (
    <span className="ui-walk" role="status" aria-label={label}>
      <Paw />
      <Paw />
      <Paw />
    </span>
  )
}
export function CodeInput({ value, label, disabled, onChange }: TextProps) {
  return (
    <InputOTP
      aria-label={label}
      value={value}
      disabled={disabled}
      onChange={onChange}
      maxLength={6}
      inputMode="numeric"
      pattern="[0-9]*"
      containerClassName="w-full"
    >
      <InputOTPGroup className="ui-code" data-filled={value.length === 6}>
        {Array.from({ length: 6 }, (_, i) => (
          <InputOTPSlot
            key={i}
            index={i}
            style={{ '--i': i } as React.CSSProperties}
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}
