import * as React from 'react'
import * as U from './index'
import { demo, timing } from './shared'
const { initial, sequence, options, tabs, series } = demo

export function MotionPreview({
  motion,
  setMotion,
  theme,
  choose,
}: {
  motion: boolean
  setMotion: (m: boolean) => void
  theme: U.ThemeName
  choose: (key: U.ThemeName) => void
}) {
  const [state, set] = React.useState(initial)
  const [playing, play] = React.useState(false)
  const timers = React.useRef<number[]>([])
  const clear = React.useCallback(() => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }, [])
  function stop() {
    clear()
    play(false)
    set((prev) => (prev.status === 'idle' ? prev : { ...prev, status: 'idle' }))
  }
  React.useEffect(() => {
    const hide = () => {
      if (document.hidden) stop()
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      clear()
      document.removeEventListener('visibilitychange', hide)
    }
  }, [clear])
  function change(next: Partial<typeof initial>) {
    stop()
    set((prev) => ({ ...prev, ...next }))
  }
  function start() {
    stop()
    if (playing || !motion) return
    set(initial)
    play(true)
    timers.current = sequence.map((next, i) =>
      window.setTimeout(
        () => {
          set((prev) => ({ ...prev, ...next }))
          if (i === sequence.length - 1) play(false)
        },
        demo.start + i * demo.interval,
      ),
    )
  }
  function save() {
    change({ status: 'loading' })
    timers.current = [
      window.setTimeout(
        () => set((s) => ({ ...s, status: 'success' })),
        demo.save,
      ),
      window.setTimeout(stop, demo.reset),
    ]
  }
  function confirm() {
    change({ panel: '' })
    U.toast('操作成功', {
      className: 'ui-notice',
      icon: <U.Paw />,
      duration: timing.toast,
    })
  }
  const {
    done,
    remind,
    choice,
    liked,
    quantity,
    grams,
    score,
    tab,
    expanded,
    panel,
    status,
    code,
    nickname,
    error,
  } = state
  const validate = () =>
    change({ error: nickname.trim().length < 2 ? '昵称至少需要两个字' : '' })
  const radios = (
    <U.RadioGroup
      orientation="horizontal"
      aria-label="选择服务"
      className="ui-radios"
      value={String(choice)}
      onValueChange={(s) => change({ choice: +s })}
    >
      {options.map((name, i) => (
        <U.Label key={name}>
          <U.RadioGroupItem value={String(i)} />
          {name}
        </U.Label>
      ))}
    </U.RadioGroup>
  )
  const actions = (
    <div className="ui-pair">
      <U.Button variant="secondary" onClick={() => change({ panel: '' })}>
        取消
      </U.Button>
      <U.Button onClick={confirm}>确定</U.Button>
    </div>
  )
  return (
    <div data-motion-preview="" className="ui-lab">
      <section className="ui-primary">
        <div className="ui-line">
          <h1>基础组件动效</h1>
          <U.Label>
            动效
            <U.Switch
              aria-label="界面动效"
              checked={motion}
              onCheckedChange={(on) => {
                stop()
                setMotion(on)
              }}
            />
          </U.Label>
        </div>
        <div className="ui-pair">
          <U.Button variant="secondary" onClick={() => change(initial)}>
            重置
          </U.Button>
          <U.Button disabled={!motion} onClick={start}>
            {playing ? '停止播放' : '播放一轮'}
          </U.Button>
        </div>
        <U.Card className="ui-panel">
          <div className="ui-pair">
            <U.Button
              loading={status === 'loading'}
              success={status === 'success'}
              onClick={save}
            >
              {status === 'idle' ? (
                <>
                  <U.Paw />
                  保存
                </>
              ) : status === 'loading' ? (
                '保存中'
              ) : (
                '已保存'
              )}
            </U.Button>
            <U.Dialog
              open={panel === 'dialog'}
              onOpenChange={(open) => change({ panel: open ? 'dialog' : '' })}
            >
              <U.DialogTrigger asChild>
                <U.Button variant="outline">打开弹窗</U.Button>
              </U.DialogTrigger>
              <U.DialogContent showCloseButton={false} className="ui-pop">
                <U.DialogTitle>确认保存？</U.DialogTitle>
                <U.DialogDescription>
                  确认后会展示一条成功提示。
                </U.DialogDescription>
                {actions}
              </U.DialogContent>
            </U.Dialog>
          </div>
          <div className="ui-line">
            <U.Label>
              <U.Checkbox
                checked={done}
                onCheckedChange={(v) => change({ done: v === true })}
              />
              勾选
            </U.Label>
            <U.Switch
              aria-label="开关"
              checked={remind}
              onCheckedChange={(remind) => change({ remind })}
            />
            <div className="ui-like">
              <U.Favorite
                checked={liked}
                onChange={(liked) => change({ liked })}
              />
              <U.MotionNumber minDigits={3} value={liked ? 100 : 99} />
            </div>
          </div>
          {radios}
          <U.Tabs
            value={String(tab)}
            onValueChange={(s) => change({ tab: +s })}
          >
            <U.TabsList className="ui-tabs">
              {tabs.map((t, i) => (
                <U.TabsTrigger value={String(i)} key={t}>
                  {t}
                </U.TabsTrigger>
              ))}
            </U.TabsList>
          </U.Tabs>
          <div className="ui-line">
            份数
            <U.Stepper
              value={quantity}
              onChange={(quantity) => change({ quantity })}
            />
          </div>
          <U.ValueSlider
            label="每份克数"
            step={5}
            value={grams}
            onStart={stop}
            onChange={(grams) => change({ grams })}
          />
          <div className="ui-line">
            进度
            <span>
              <U.MotionNumber value={score} minDigits={3} /> %
            </span>
          </div>
          <U.Progress paw value={score} aria-label="进度" />
          <U.Button
            variant="secondary"
            onClick={() => change({ score: score === 100 ? 0 : score + 25 })}
          >
            {score === 100 ? '清空进度' : '增加 25%'}
          </U.Button>
        </U.Card>
        <div className="ui-line ui-palette">
          <h2>{U.themes[theme].name}</h2>
          <U.ThemePicker value={theme} onChange={choose} />
        </div>
      </section>
      <section className="ui-secondary">
        <U.Card className="ui-panel">
          <div className="ui-line">
            <h2>文本输入</h2>
            <U.Badge
              key={error ? 'error' : nickname ? 'ok' : 'empty'}
              variant="secondary"
              data-status={error ? 'alert' : nickname ? 'positive' : 'plain'}
            >
              {error ? '请检查' : nickname ? '已输入' : '未填写'}
            </U.Badge>
          </div>
          <U.FloatingInput
            label="宠物昵称"
            value={nickname}
            error={error}
            onFocus={stop}
            onChange={(nickname) => change({ nickname, error: '' })}
            onConfirm={validate}
          />
          <U.Button variant="outline" onClick={validate}>
            校验昵称
          </U.Button>
          <small>试填六位数字，查看逐格输入和完成反馈。</small>
          <U.CodeInput
            label="六位数字"
            value={code}
            onChange={(code) => change({ code })}
          />
        </U.Card>
        <U.Card className="ui-panel">
          <div className="ui-line">
            <h2 className="ui-like">
              <U.PetIcon name="chart" animated />
              活动记录
            </h2>
            <U.Avatar className="size-13">
              <U.AvatarFallback>
                <U.Companion kind={done ? 'dog' : 'cat'} />
              </U.AvatarFallback>
            </U.Avatar>
          </div>
          <small>点击柱子查看选中状态。</small>
          <U.ActivityChart compact key={tab} series={series[tab]} />
          <U.Drawer
            open={panel === 'drawer'}
            onOpenChange={(open) => change({ panel: open ? 'drawer' : '' })}
          >
            <U.DrawerTrigger asChild>
              <U.Button>打开底部抽屉</U.Button>
            </U.DrawerTrigger>
            <U.DrawerContent className="ui-pop">
              <U.DrawerTitle>选择服务</U.DrawerTitle>
              <U.DrawerDescription className="sr-only">
                单选一项服务
              </U.DrawerDescription>
              {radios}
              {actions}
            </U.DrawerContent>
          </U.Drawer>
          <U.Collapsible
            open={expanded}
            onOpenChange={(expanded) => change({ expanded })}
          >
            <U.CollapsibleTrigger className="ui-line w-full font-semibold">
              加载与空状态<span>{expanded ? '−' : '＋'}</span>
            </U.CollapsibleTrigger>
            <U.CollapsibleContent>
              <div className="ui-line">
                加载中
                <U.PawSpinner />
              </div>
              <U.Skeleton className="mb-2 h-7" />
              <U.Skeleton className="h-7 w-2/3" />
              <U.Empty>
                <U.Companion />
                <U.EmptyTitle>还没有相片</U.EmptyTitle>
                <U.EmptyDescription>记录在小岛的第一天</U.EmptyDescription>
              </U.Empty>
            </U.CollapsibleContent>
          </U.Collapsible>
        </U.Card>
        <small>仅演示组件状态，不提交数据。</small>
      </section>
    </div>
  )
}
