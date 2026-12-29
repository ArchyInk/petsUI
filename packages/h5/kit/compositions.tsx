'use client'
import * as React from 'react'
import { zhCN } from 'date-fns/locale'
import { format } from 'date-fns'
import { ChevronDown, CalendarDays, ArrowDown, Check, Copy } from 'lucide-react'
import { Button } from './button'
import { Popover, PopoverTrigger, PopoverContent } from './popover'
import { Calendar } from './calendar'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
} from './table'
import { Input } from './input'
import { Progress } from './progress'
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from './collapsible'
import { RadioGroup, RadioGroupItem } from './radio-group'
import { DirectionProvider } from './direction'
import { ChartContainer } from './chart'
import { Toaster, toast } from 'sonner'
import { cn } from './cn'
export { toast, ChartContainer as Chart }
export function Toast(props: React.ComponentProps<typeof Toaster>) {
  return (
    <Toaster
      position="bottom-center"
      closeButton
      toastOptions={{
        style: {
          background: 'var(--card)',
          color: 'var(--foreground)',
          borderColor: 'var(--border)',
          borderRadius: 18,
        },
      }}
      {...props}
    />
  )
}
export function Direction({
  dir,
  children,
}: {
  dir: 'ltr' | 'rtl'
  children: React.ReactNode
}) {
  return (
    <DirectionProvider dir={dir}>
      <div dir={dir}>{children}</div>
    </DirectionProvider>
  )
}
export function DatePicker({
  value,
  onChange,
  disabled,
  placeholder = '选择日期',
}: {
  value?: Date
  onChange: (date: Date) => void
  disabled?: React.ComponentProps<typeof Calendar>['disabled']
  placeholder?: string
}) {
  const [open, setOpen] = React.useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <CalendarDays />
          {value ? format(value, 'yyyy 年 M 月 d 日') : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          locale={zhCN}
          mode="single"
          required
          selected={value}
          defaultMonth={value}
          disabled={disabled}
          onSelect={(date) => {
            onChange(date)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
type Column<T> = {
  key: keyof T & string
  title: string
  render?: (item: T) => React.ReactNode
}
export function DataTable<T>({
  rows,
  columns,
  getKey,
  pageSize = 5,
}: {
  rows: T[]
  columns: Column<T>[]
  getKey: (row: T) => React.Key
  pageSize?: number
}) {
  const [search, setSearch] = React.useState(''),
    [offset, setOffset] = React.useState(0)
  const [sort, setSort] = React.useState<{ key: keyof T; desc: boolean }>()
  const data = React.useMemo(() => {
    const result = rows.filter((r) =>
      columns.some((c) =>
        String(r[c.key] ?? '')
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    )
    if (sort)
      result.sort((a, b) => {
        const x = a[sort.key],
          y = b[sort.key]
        return (
          (sort.desc ? -1 : 1) *
          (typeof x === 'number' && typeof y === 'number'
            ? x - y
            : String(x).localeCompare(String(y), 'zh', { numeric: true }))
        )
      })
    return result
  }, [rows, columns, search, sort])
  const size = Math.max(1, Math.floor(pageSize)),
    pages = Math.max(1, Math.ceil(data.length / size)),
    page = Math.min(offset, pages - 1)
  return (
    <div className="grid min-w-0 gap-3" data-slot="data-table">
      <Input
        type="search"
        aria-label="筛选记录"
        placeholder="搜索记录…"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setOffset(0)
        }}
      />
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((c) => (
              <TableHead
                key={c.key}
                aria-sort={
                  sort?.key === c.key
                    ? sort.desc
                      ? 'descending'
                      : 'ascending'
                    : 'none'
                }
              >
                <button
                  type="button"
                  onClick={() => {
                    setOffset(0)
                    setSort({
                      key: c.key,
                      desc: sort?.key === c.key && !sort.desc,
                    })
                  }}
                >
                  {c.title}{' '}
                  {sort?.key === c.key ? (sort.desc ? '↓' : '↑') : '↕'}
                </button>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.slice(page * size, (page + 1) * size).map((r) => (
            <TableRow key={getKey(r)}>
              {columns.map((c) => (
                <TableCell key={c.key}>
                  {c.render ? c.render(r) : String(r[c.key] ?? '')}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {!data.length && (
            <TableRow>
              <TableCell colSpan={columns.length}>没有匹配记录</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between text-xs">
        <Button
          size="sm"
          variant="outline"
          disabled={!page}
          onClick={() => setOffset(page - 1)}
        >
          上一页
        </Button>
        {page + 1} / {pages} · {data.length} 条
        <Button
          size="sm"
          variant="outline"
          disabled={page >= pages - 1}
          onClick={() => setOffset(page + 1)}
        >
          下一页
        </Button>
      </div>
    </div>
  )
}
export function CodeBlock({
  code,
  language = 'text',
}: {
  code: string
  language?: string
}) {
  const [state, set] = React.useState('')
  return (
    <div
      data-slot="code-block"
      className="rounded-xl bg-foreground p-4 text-background"
    >
      <div className="flex items-center justify-between text-xs">
        {language}
        <button
          type="button"
          className="flex items-center gap-1"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code)
              set('已复制')
            } catch {
              set('请手动复制')
            }
          }}
        >
          {state === '已复制' ? <Check size={14} /> : <Copy size={14} />}
          <span aria-live="polite">{state || '复制'}</span>
        </button>
      </div>
      <pre className="mt-3 overflow-auto text-sm">
        <code>{code}</code>
      </pre>
    </div>
  )
}
export function MessageScroller({
  children,
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const ref = React.useRef<HTMLDivElement>(null),
    pinned = React.useRef(true)
  const [below, setBelow] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current!
    const resize = () => {
      if (pinned.current) el.scrollTop = el.scrollHeight
      else setBelow(el.scrollHeight - el.clientHeight - el.scrollTop > 8)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    observer.observe(el.firstElementChild!)
    resize()
    return () => observer.disconnect()
  }, [])
  return (
    <div className="relative" data-slot="message-scroller">
      <div
        role="log"
        tabIndex={0}
        {...props}
        ref={ref}
        className={cn('max-h-56 overflow-auto overscroll-contain', className)}
        onScroll={(e) => {
          const el = e.currentTarget
          pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight <= 8
          setBelow(!pinned.current)
          props.onScroll?.(e)
        }}
      >
        <div className="grid gap-3">{children}</div>
      </div>
      {below && (
        <Button
          size="sm"
          className="absolute bottom-2 left-1/2 -translate-x-1/2"
          onClick={() => {
            const el = ref.current!
            el.scrollTop = el.scrollHeight
            el.focus()
          }}
        >
          <ArrowDown />
          最新消息
        </Button>
      )}
    </div>
  )
}
export function Trace({
  steps,
}: {
  steps: {
    title: string
    detail: React.ReactNode
    status: 'done' | 'pending' | 'error'
  }[]
}) {
  return (
    <ol data-slot="trace" className="grid gap-2">
      {steps.map(({ title, detail, status }, i) => (
        <li key={i}>
          <Collapsible>
            <CollapsibleTrigger className="flex w-full items-center gap-2 text-sm">
              <span
                className={
                  status === 'error'
                    ? 'text-destructive'
                    : 'text-muted-foreground'
                }
              >
                {{ done: '✓ 完成', pending: '… 等待', error: '! 失败' }[status]}
              </span>
              {title}
              <ChevronDown className="ml-auto size-4" />
            </CollapsibleTrigger>
            <CollapsibleContent className="p-2 text-xs text-muted-foreground">
              {detail}
            </CollapsibleContent>
          </Collapsible>
        </li>
      ))}
    </ol>
  )
}
export function Questionnaire({
  questions,
  onComplete,
}: {
  questions: { label: string; options: string[] }[]
  onComplete: (answers: string[]) => void
}) {
  const [step, move] = React.useState(0),
    [answers, set] = React.useState<string[]>([])
  const q = questions[step]
  if (!q)
    return (
      <Button
        variant="secondary"
        onClick={() => {
          set([])
          move(0)
        }}
      >
        重新填写
      </Button>
    )
  return (
    <div data-slot="questionnaire" className="grid gap-4">
      <Progress value={(step * 100) / questions.length} />
      <b aria-live="polite">
        {step + 1}. {q.label}
      </b>
      <RadioGroup
        key={step}
        aria-label={q.label}
        value={answers[step] ?? ''}
        onValueChange={(v) => {
          const next = answers.slice()
          next[step] = v
          set(next)
        }}
      >
        {q.options.map((o) => (
          <label className="flex items-center gap-2" key={o}>
            <RadioGroupItem value={o} />
            {o}
          </label>
        ))}
      </RadioGroup>
      <div className="flex gap-2">
        <Button
          variant="outline"
          disabled={!step}
          onClick={() => move(step - 1)}
        >
          上一步
        </Button>
        <Button
          disabled={!answers[step]}
          onClick={() => {
            if (step === questions.length - 1) onComplete(answers)
            move(step + 1)
          }}
        >
          {step === questions.length - 1 ? '完成' : '下一题'}
        </Button>
      </div>
    </div>
  )
}
export function Typography({
  as: Tag = 'p',
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'small' | 'blockquote'
}) {
  return (
    <Tag
      {...props}
      data-slot="typography"
      className={cn(
        {
          h1: 'text-4xl font-bold tracking-tight',
          h2: 'text-2xl font-bold',
          h3: 'text-lg font-semibold',
          p: 'leading-7',
          small: 'text-sm text-muted-foreground',
          blockquote: 'border-l-4 border-primary pl-4 italic',
        }[Tag],
        className,
      )}
    />
  )
}
