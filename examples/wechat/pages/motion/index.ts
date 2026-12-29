import { themes, demo, timing } from './shared'
const palettes = Object.entries(themes).map(([key, t]) => ({
  key,
  name: t.name,
  color: t.primary,
}))
const { initial, sequence, tabs, options, days, series } = demo
type Change<T> = { detail: { value: T } }
type Tap = { currentTarget: { dataset: { index: number } } }
// Isolate the demo timeline when two instances of this page are on the navigation stack.
const playback = new WeakMap<object, ReturnType<typeof setTimeout>[]>()
function clear(page: object) {
  playback.get(page)?.forEach((id) => clearTimeout(id))
  playback.delete(page)
}
Page({
  data: {
    ...initial,
    toastDuration: timing.toast,
    palettes,
    palette: palettes[0],
    reduced: false,
    playing: false,
    tabs,
    options,
    days,
    series,
  },
  choose(e: Tap) {
    const palette = palettes[e.currentTarget.dataset.index]
    if (palette) this.setData({ palette })
  },
  enable(e: Change<boolean>) {
    this.stop()
    this.setData({ reduced: !e.detail.value })
  },
  stop() {
    clear(this)
    if (this.data.playing || this.data.status !== 'idle')
      this.setData({ playing: false, status: 'idle' })
  },
  onHide() {
    this.stop()
  },
  onUnload() {
    clear(this)
  },
  reset() {
    this.stop()
    this.setData(initial)
  },
  play() {
    if (this.data.playing) {
      this.stop()
      return
    }
    if (this.data.reduced) return
    this.stop()
    this.setData({ ...initial, playing: true })
    playback.set(
      this,
      sequence.map((state, i) =>
        setTimeout(
          () => {
            this.setData(state)
            if (i === sequence.length - 1) this.stop()
          },
          demo.start + i * demo.interval,
        ),
      ),
    )
  },
  save() {
    this.stop()
    this.setData({ status: 'loading' })
    playback.set(this, [
      setTimeout(() => this.setData({ status: 'success' }), demo.save),
      setTimeout(() => this.setData({ status: 'idle' }), demo.reset),
    ])
  },
  like(e: Change<boolean>) {
    this.stop()
    this.setData({ liked: e.detail.value })
  },
  check(e: Change<boolean>) {
    this.stop()
    this.setData({ done: e.detail.value })
  },
  remind(e: Change<boolean>) {
    this.stop()
    this.setData({ remind: e.detail.value })
  },
  period(e: Change<number>) {
    this.stop()
    this.setData({ tab: e.detail.value })
  },
  count(e: Change<number>) {
    this.stop()
    this.setData({ quantity: e.detail.value })
  },
  slide(e: Change<number>) {
    this.stop()
    this.setData({ grams: e.detail.value })
  },
  collect() {
    this.stop()
    this.setData({ score: this.data.score === 100 ? 0 : this.data.score + 25 })
  },
  expand(e: Change<boolean>) {
    this.stop()
    this.setData({ expanded: e.detail.value })
  },
  code(e: Change<string>) {
    this.stop()
    this.setData({ code: e.detail.value })
  },
  name(e: Change<string>) {
    this.stop()
    this.setData({ nickname: e.detail.value, error: '' })
  },
  validate() {
    this.stop()
    this.setData({
      error: this.data.nickname.trim().length < 2 ? '昵称至少需要两个字' : '',
    })
  },
  dialog() {
    this.stop()
    this.setData({ panel: 'dialog' })
  },
  drawer() {
    this.stop()
    this.setData({ panel: 'drawer' })
  },
  select(e: Change<number>) {
    this.stop()
    this.setData({ choice: e.detail.value })
  },
  close() {
    this.setData({ panel: '' })
  },
  confirm() {
    this.close()
    this.selectComponent('#feedback')?.show()
  },
})
