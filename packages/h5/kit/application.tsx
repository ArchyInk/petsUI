'use client'
import { demo } from './shared'
import { MotionNumber } from './motion'
import * as React from 'react'
import {
  Footprints,
  Plus,
  Pencil,
  Sun,
  Heart,
  Check,
  Utensils,
  Leaf,
  Sparkles,
} from 'lucide-react'
import { PetIcon } from './pet-icon'
import { Companion } from '../src/index'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from './dialog'
import { Button } from './button'
import { Checkbox } from './checkbox'
import { Input } from './input'
import { Label } from './label'
import { Progress } from './progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select'
import { Tabs, TabsList, TabsTrigger } from './tabs'
import { DatePicker, toast } from './compositions'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from './chart'
import { BarChart, Bar, XAxis, CartesianGrid } from 'recharts'
import { format, startOfToday } from 'date-fns'

const initial = [
  {
    name: '奶糖',
    kind: 'cat' as const,
    about: '橘猫 · 2 岁 · 4.5 kg',
    done: [true, true, false, false],
    visits: ['周六  10:30  ·  基础洗护'],
  },
  {
    name: '布丁',
    kind: 'dog' as const,
    about: '比格犬 · 3 岁 · 9.2 kg',
    done: [true, false, false, false],
    visits: [] as string[],
  },
]
const tasks = [
  ['早餐与鲜水', '08:00', Utensils],
  ['午后梳毛', '14:00', Sparkles],
  ['一起玩耍', '17:30', Footprints],
  ['晚安巡查', '21:00', Heart],
] as const
export function ActivityChart({
  compact = false,
  series = [22, 36, 28, 44, 34, 52, 39],
}: {
  series?: number[]
  compact?: boolean
}) {
  const [active, setActive] = React.useState(-1)
  if (compact)
    return (
      <div className="ui-bars">
        {series.map((value, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={active === i}
            onClick={() => setActive(active === i ? -1 : i)}
          >
            <span>{value}</span>
            <i
              style={{
                height: (76 * value) / Math.max(1, ...series),
                animationDelay: i * 45 + 'ms',
              }}
            />
            {demo.days[i] ?? i + 1}
          </button>
        ))}
      </div>
    )
  return (
    <ChartContainer
      className="h-48 w-full"
      config={{ minutes: { label: '活动分钟', color: 'var(--primary)' } }}
    >
      <BarChart
        data={series.map((minutes, i) => ({
          day: '一二三四五六日'[i],
          minutes,
        }))}
        margin={{ left: 0, right: 0, top: 10, bottom: 0 }}
      >
        <CartesianGrid vertical={false} strokeDasharray="4 5" />
        <XAxis
          tick={{ fill: 'var(--muted-foreground)' }}
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />
        <ChartTooltip
          cursor={{ fill: 'var(--muted)' }}
          content={<ChartTooltipContent />}
        />
        <Bar
          key={series.join('-')}
          dataKey="minutes"
          maxBarSize={32}
          radius={[10, 10, 4, 4]}
          fill="var(--color-minutes)"
          isAnimationActive={false}
        />
      </BarChart>
    </ChartContainer>
  )
}
export function Meadow({ dog = false }: { dog?: boolean }) {
  return (
    <div className="meadow" aria-hidden="true">
      <div className="hill" />
      <Sun className="sunny" />
      <Sparkles className="stars" />
      <Leaf className="leaf" />
      <div className="pets" key={String(dog)}>
        <Companion kind={dog ? 'dog' : 'cat'} />
        <Companion kind={dog ? 'cat' : 'dog'} />
      </div>
    </div>
  )
}
function Booking({ add }: { add: (text: string) => void }) {
  const [open, set] = React.useState(false),
    [date, pick] = React.useState<Date>(),
    [service, choose] = React.useState('基础洗护')
  return (
    <Dialog open={open} onOpenChange={set}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus />
          预约
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>预约到店</DialogTitle>
        <DialogDescription>
          选择项目和日期，记录会保留在本次预览中。
        </DialogDescription>
        <Select value={service} onValueChange={choose}>
          <SelectTrigger aria-label="服务项目">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {['基础洗护', '指甲修剪', '日间寄养'].map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <DatePicker
          value={date}
          onChange={pick}
          disabled={{ before: startOfToday() }}
        />
        <Button
          disabled={!date}
          onClick={() => {
            if (date) {
              add(format(date, 'yyyy/MM/dd') + ' · ' + service)
              set(false)
              pick(undefined)
              toast.success('已添加到日程')
            }
          }}
        >
          确认预约
        </Button>
      </DialogContent>
    </Dialog>
  )
}
export function ApplicationPreview({
  active = true,
}: { active?: boolean } = {}) {
  const [pets, update] = React.useState(initial),
    [i, select] = React.useState(0),
    [edit, editing] = React.useState(false)
  const p = pets[i],
    count = p.done.filter(Boolean).length
  const change = (patch: Partial<typeof p>) =>
    update((prev) =>
      prev.map((pet, j) => (j === i ? { ...pet, ...patch } : pet)),
    )
  const [period, setPeriod] = React.useState('本周')
  const series = (
    i ? [42, 35, 60, 39, 48, 74, 57] : [22, 36, 28, 44, 34, 52, 39]
  ).map((x) => (period === '本周' ? x : x - 8))
  return (
    <div data-slot="application-preview" className="paw-app">
      <section className="welcome">
        <Meadow dog={!!i} />
        <div className="relative">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest">
            <Sun size={17} /> 今日小岛　 / 　{format(new Date(), 'MM.dd')}
          </div>
          <h1>{p.name}，你好呀！</h1>
          <p>
            {count === 4
              ? '今天的照护全部完成啦。'
              : `今天还有 ${4 - count} 件小事，等你一起完成。`}
          </p>
          <div className="mt-6 flex gap-2">
            {pets.map((pet, j) => (
              <Button
                key={j}
                aria-pressed={i === j}
                variant={i === j ? 'default' : 'outline'}
                onClick={() => select(j)}
              >
                <PetIcon name={pet.kind} size={20} />
                {pet.name}
              </Button>
            ))}
          </div>
        </div>
      </section>
      <div className="paw-dashboard">
        <section className="surface tasks">
          <div className="line">
            <h2>
              <Check />
              今日照护
            </h2>
            <b>
              <MotionNumber value={count} /> / 4
            </b>
          </div>
          <Progress
            aria-label="照护进度"
            value={count * 25}
            className="my-5 h-3"
          />
          {tasks.map(([title, time, Icon], j) => (
            <label className="task" key={j}>
              <span>
                <Icon size={19} />
              </span>
              <div className="grow">
                <b
                  className={
                    p.done[j] ? 'line-through text-muted-foreground' : ''
                  }
                >
                  {title}
                </b>
                <small>{time}</small>
              </div>
              <Checkbox
                className="size-6"
                checked={p.done[j]}
                onCheckedChange={(v) => {
                  change({
                    done: p.done.map((x, k) => (j === k ? v === true : x)),
                  })
                  if (v)
                    toast.success(
                      count === 3 ? '今日照护全部完成！' : title + '已完成',
                    )
                }}
              />
            </label>
          ))}
        </section>
        <section className="surface">
          <div className="line">
            <h2>
              <Footprints />
              活动记录
            </h2>
            <Tabs value={period} onValueChange={setPeriod}>
              <TabsList>
                {['本周', '上周'].map((s) => (
                  <TabsTrigger key={s} value={s}>
                    {s}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <div className="my-5">
            <strong className="text-3xl">
              <MotionNumber value={series.reduce((a, b) => a + b, 0)} />
            </strong>{' '}
            分钟 <small> · 每日活动时长</small>
          </div>
          {active && <ActivityChart series={series} />}
        </section>
        <div className="grid min-w-0 gap-5">
          <section className="surface">
            <div className="line">
              <h2>
                <Heart />
                伙伴档案
              </h2>
              <Dialog open={edit} onOpenChange={editing}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="编辑昵称">
                    <Pencil />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>编辑昵称</DialogTitle>
                  <DialogDescription>
                    给伙伴取一个好记的名字。
                  </DialogDescription>
                  <form
                    className="grid gap-4"
                    onSubmit={(e) => {
                      e.preventDefault()
                      const name = String(
                        new FormData(e.currentTarget).get('name'),
                      ).trim()
                      if (name) {
                        change({ name })
                        editing(false)
                        toast('昵称已更新')
                      }
                    }}
                  >
                    <Label htmlFor="nickname">昵称</Label>
                    <Input
                      id="nickname"
                      name="name"
                      required
                      pattern=".*\S.*"
                      maxLength={8}
                      defaultValue={p.name}
                    />
                    <Button type="submit">保存</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Companion kind={p.kind} />
              <div>
                <b>{p.name}</b>
                <small>{p.about}</small>
              </div>
            </div>
          </section>
          <section className="surface">
            <div className="line">
              <h2>
                <PetIcon name="calendar" />
                近期日程
              </h2>
              <Booking add={(s) => change({ visits: [s, ...p.visits] })} />
            </div>
            {!p.visits.length && <small className="mt-5">还没有预约</small>}
            {p.visits.map((s, j) => (
              <div
                key={j}
                className="mt-3 rounded-xl bg-muted px-3 py-2 text-sm"
              >
                {s}
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}
