const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const read = (p) => fs.readFileSync(p, 'utf8')
const path = require('node:path')
function lookup(cwd, ...args) {
  return require('node:child_process').execFileSync(process.execPath,
    [path.resolve('skills/petsui/scripts/lookup.cjs'), ...args],
    { cwd, encoding: 'utf8' }).split('\n').slice(1).join('\n').trim()
}
test('Skill resolves React examples, WeChat event bindings and icon names', () => {
  assert.match(lookup('.', 'h5', 'Dialog'), /U\.Dialog/)
  const stepper = JSON.parse(lookup('.', 'wechat', 'stepper'))
  assert.equal(stepper.usingComponents['jp-stepper'], '@petsui/wechat/stepper/index')
  assert.ok(stepper.events.includes('change'))
  assert.match(lookup('.', 'icons', '猫'), /\bcat\b/)
})
test('Douyin docs use page registrations, actual TTML snippets and native bindings', () => {
  const demo = read('examples/douyin/pages/motion/index.ttml')
  const { usingComponents } = require('../examples/douyin/pages/motion/index.json')
  const { douyin } = JSON.parse(read('docs/index.html').match(/id="examples">([\s\S]*?)<\/script>/)[1])
  assert.equal(Object.keys(douyin).length, Object.keys(usingComponents).length)
  for (const { tag, snippet } of Object.values(douyin)) {
    assert.equal(usingComponents['jp-' + tag], '/ui/' + tag + '/index')
    assert.ok(demo.includes(snippet), tag)
    assert.doesNotMatch(snippet, /bind:|wx:/)
  }
  const stepper = JSON.parse(lookup('.', 'douyin', 'stepper'))
  assert.equal(stepper.usingComponents['jp-stepper'], 'ext://@petsui/douyin/stepper')
  assert.match(stepper.snippet, /bindchange="count"/)
  assert.ok(stepper.events.includes('change'))
})
test('Skill can list bundled icons in a WeChat-only project', (t) => {
  const cwd = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'petsui-skill-'))
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }))
  const dest = path.join(cwd, 'node_modules/@petsui/wechat')
  fs.mkdirSync(path.join(dest, 'dist/icon'), { recursive: true })
  for (const file of ['package.json', 'dist/icon/drawings.js'])
    fs.copyFileSync('packages/wechat/' + file, path.join(dest, file))
  assert.ok(lookup(cwd, 'icons', 'cat').split(' ').includes('cat'))
})
test('native stepper respects limits and busy buttons suppress presses', () => {
  function component(name) {
    let result
    new Function(
      'Component',
      read('packages/wechat/dist/' + name + '/index.js'),
    )((c) => (result = c))
    return result.methods
  }
  const events = []
  const ctx = {
    data: { min: 0, max: 3, value: 3 },
    triggerEvent: (name, detail) => events.push([name, detail]),
  }
  const step = (delta) =>
    component('stepper').step.call(ctx, {
      currentTarget: { dataset: { delta } },
    })
  step(1)
  ctx.data.value = 1
  step(-1)
  ctx.data.value = 0
  step(-1)
  ctx.data.disabled = true
  step(1)
  const press = () => component('button').press.call(ctx)
  press()
  ctx.data = { loading: true }
  press()
  ctx.data.loading = false
  press()
  assert.deepEqual(events, [
    ['change', { value: 0, delta: -1 }],
    ['press', undefined],
  ])
})

function nativeDefinition(name) {
  const file = require.resolve('../examples/wechat/ui/' + name + '/index.js')
  let definition
  new Function('Component', 'require', read(file))((value) => {
    definition = value
  }, require('node:module').createRequire(file))
  return definition
}

test('WeChat motion page exercises all native components in both build roots', () => {
  const app = require('../examples/wechat/app.json')
  assert.ok(app.pages.includes('pages/motion/index'))
  const demo = read('examples/wechat/pages/motion/index.wxml')
  assert.equal(Object.keys(app.usingComponents).length, 24)
  for (const [tag, path] of Object.entries(app.usingComponents)) {
    assert.ok(demo.includes('<' + tag + ' '), tag)
    const def = nativeDefinition(tag.slice(3))
    assert.ok(def.properties.reduced && def.properties.theme, tag)
    for (const ext of ['wxml', 'wxss', 'js', 'json']) {
      const expected = read(
        'packages/wechat/native/' + path.slice(4) + '.' + ext,
      )
      for (const dir of ['examples/wechat', 'packages/wechat/preview'])
        assert.equal(read(dir + path + '.' + ext), expected)
    }
  }
})
test('WeChat touch controls stay controlled and skip disabled or invalid changes', () => {
  const events = []
  const ctx = {
    data: { checked: true, items: ['日', '月'], value: 0 },
    triggerEvent: (event, detail) => events.push([event, detail.value]),
  }
  for (const name of ['toggle', 'checkbox', 'switch']) {
    const { flip } = nativeDefinition(name).methods
    ctx.data.disabled = false
    flip.call(ctx)
    ctx.data.disabled = true
    flip.call(ctx)
    assert.equal(ctx.data.checked, true)
  }
  ctx.data.disabled = false
  for (const name of ['tabs', 'radio-group']) {
    const { select } = nativeDefinition(name).methods
    for (const index of [0, 1, -1, 2])
      select.call(ctx, { currentTarget: { dataset: { index } } })
  }
  assert.deepEqual(
    events,
    [false, false, false, 1, 1].map((v) => ['change', v]),
  )
})
test('WeChat progress bounds and interrupted overlay exits', async () => {
  const ctx = {
    data: {},
    setData(delta) {
      Object.assign(this.data, delta)
    },
  }
  const progress = nativeDefinition('progress').observers['value,max']
  for (const [v, m, n] of [
    [-1, 100, 0],
    [7, 4, 100],
    [2, 4, 50],
    [1, 0, 0],
  ]) {
    progress.call(ctx, v, m)
    assert.equal(ctx.data.percent, n)
  }
  const render = nativeDefinition('dialog').observers['open,reduced']
  render.call(ctx, true, false)
  render.call(ctx, false, false)
  assert.equal(ctx.data.mounted, true)
  render.call(ctx, true, false)
  await new Promise((resolve) => setTimeout(resolve, 240))
  assert.equal(ctx.data.mounted, true)
  render.call(ctx, false, true)
  assert.equal(ctx.data.mounted, false)
})
test('WeChat motion preview cancels playback on interaction and page hide', () => {
  let page
  const entry = require.resolve('../examples/wechat/pages/motion/index.js')
  new Function('Page', 'require', 'exports', read(entry))(
    (p) => {
      page = p
    },
    require('node:module').createRequire(entry),
    {},
  )
  page.setData = (patch) => Object.assign(page.data, patch)
  page.play()
  assert.equal(page.data.playing, true)
  page.like({ detail: { value: true } })
  assert.equal(page.data.playing, false)
  assert.equal(page.data.liked, true)
  page.play()
  page.onHide()
  assert.equal(page.data.playing, false)
  page.enable({ detail: { value: false } })
  page.play()
  assert.equal(page.data.playing, false)
  page.onUnload()
})

function motionHost(data = {}) {
  return {
    data,
    events: [],
    queries: [],
    triggerEvent(type, detail) {
      this.events.push([type, detail])
    },
    setData(patch, next) {
      Object.assign(this.data, patch)
      next?.()
    },
    createSelectorQuery() {
      const queue = this.queries
      return {
        select() {
          return this
        },
        boundingClientRect(cb) {
          queue.push(cb)
          return this
        },
        exec() {},
      }
    },
  }
}

test('native ripple follows the last touch without delaying presses', () => {
  const ctx = motionHost()
  const { press } = nativeDefinition('button').methods
  for (const clientX of [35, 94])
    press.call(ctx, { changedTouches: [{ clientX, clientY: 50 }] })
  assert.equal(ctx.events.length, 2)
  const rect = { left: 10, top: 20, width: 120, height: 50 }
  ctx.queries[1](rect)
  ctx.queries[0](rect)
  const wave = ctx.data.waves[0]
  assert.equal(wave.x + wave.size / 2, 84)
  assert.equal(wave.y + wave.size / 2, 30)
  ctx.data.reduced = true
  press.call(ctx)
  assert.equal(ctx.queries.length, 2)
  assert.equal(ctx.events.length, 3)
})

test('slider preview cancels cleanly and only commits on release', () => {
  const ctx = motionHost({ min: 10, max: 50, value: 20 })
  const { drag, commit, cancel } = nativeDefinition('slider').methods
  drag.call(ctx, { detail: { value: 30 } })
  assert.equal(ctx.data.percent, 50)
  drag.call(ctx, { detail: { value: 40 } })
  cancel.call(ctx)
  assert.equal(ctx.data.shown, 20)
  assert.equal(ctx.data.moving, false)
  assert.deepEqual(
    ctx.events.map(([name]) => name),
    ['start'],
  )
  commit.call(ctx, { detail: { value: 45 } })
  assert.deepEqual(ctx.events.at(-1), ['change', { value: 45 }])
})

test('collapsible ignores stale measurements and allows reduced motion', () => {
  const def = nativeDefinition('collapsible')
  const ctx = motionHost({ ...def.data })
  const update = def.observers['open,reduced']
  update.call(ctx, true, false)
  update.call(ctx, false, false)
  update.call(ctx, true, false)
  ctx.queries[2]({ height: 180 })
  ctx.queries[1]({ height: 80 })
  ctx.queries[0]({ height: 90 })
  assert.equal(ctx.data.height, '180px')
  update.call(ctx, false, true)
  assert.equal(ctx.data.mounted, false)
  assert.equal(ctx.data.height, '0px')
  def.lifetimes.detached.call(ctx)
})

test('native input reports explicit clearing and ignores disabled edits', () => {
  const ctx = motionHost()
  const { edit, clear, confirm } = nativeDefinition('input').methods
  edit.call(ctx, { detail: { value: '奶糖' } })
  clear.call(ctx)
  ctx.data.disabled = true
  clear.call(ctx)
  confirm.call(ctx, { detail: { value: '布丁' } })
  assert.deepEqual(ctx.events, [
    ['change', { value: '奶糖' }],
    ['change', { value: '' }],
  ])
})

test('native playback follows the common sequence and feedback timings', () => {
  const { demo, timing } = require('../design/controls.json')
  const entry = require.resolve('../examples/wechat/pages/motion/index.js')
  const jobs = []
  let page
  new Function(
    'Page',
    'require',
    'exports',
    'setTimeout',
    'clearTimeout',
    read(entry),
  )(
    (p) => {
      page = p
    },
    require('node:module').createRequire(entry),
    {},
    (fn, delay) => jobs.push({ fn, delay }),
    () => {},
  )
  page.setData = (patch) => Object.assign(page.data, patch)
  assert.equal(page.data.toastDuration, timing.toast)
  page.play()
  assert.equal(jobs.length, demo.sequence.length)
  demo.sequence.forEach((step, i) => {
    assert.equal(jobs[i].delay, demo.start + i * demo.interval)
    jobs[i].fn()
    for (const [key, val] of Object.entries(step))
      assert.equal(page.data[key], val)
  })
  assert.equal(page.data.playing, false)
  page.save()
  assert.deepEqual(
    jobs.slice(-2).map((job) => job.delay),
    [demo.save, demo.reset],
  )
  page.onUnload()
})

test('native pet icons select the requested style and fall back on unknown names', () => {
  const choose = nativeDefinition('icon').observers['name,variant,mono']
  const data = require('../examples/wechat/ui/icon/drawings.js')
  const host = {
    setData({ src }) {
      this.src = src
    },
  }
  for (const [name, variant, mono, key, index] of [
    ['cat', 'standard', false, 'cat', 0],
    ['dog', 'solid', true, 'dog', 5],
    ['bowl', 'thin', false, 'bowl', 2],
    ['unknown', 'standard', true, 'paw', 1],
  ]) {
    choose.call(host, name, variant, mono)
    assert.equal(host.src, 'data:image/svg+xml;base64,' + data[key][index])
  }
})

test('default native icon is drawable before property observers run', () => {
  const icon = nativeDefinition('icon')
  const drawings = require('../examples/wechat/ui/icon/drawings')
  assert.equal(icon.data.src, 'data:image/svg+xml;base64,' + drawings.paw[0])
})

test('native inputs reset focus on disable and OTP keeps leading zeroes', () => {
  for (const name of ['input', 'input-otp']) {
    const def = nativeDefinition(name)
    const ctx = motionHost({ disabled: true, focused: true, value: '000013' })
    def.observers.disabled.call(ctx, true)
    def.methods.focus.call(ctx)
    assert.equal(ctx.data.focused, false)
    if (name === 'input-otp') {
      const input = () => def.methods.input.call(ctx, { detail: { value: '00x12345' } })
      assert.equal(input(), '000013')
      assert.equal(ctx.events.length, 0)
      ctx.data.disabled = false
      assert.equal(input(), '001234')
      assert.equal(ctx.events.length, 1)
    }
  }
})

test('slider uses the active theme unless given a custom color', () => {
  const def = nativeDefinition('slider')
  const ctx = motionHost({})
  const { themes } = require('../design/controls.json')
  for (const [theme, palette] of Object.entries(themes)) {
    def.observers['theme,color'].call(ctx, theme, '')
    assert.equal(ctx.data.activeColor, palette.primary)
  }
  def.observers['theme,color'].call(ctx, 'sea', '#123456')
  assert.equal(ctx.data.activeColor, '#123456')
})

test('tabs and radio support repeated labels and stepper starts inside bounds', () => {
  const stepper = nativeDefinition('stepper').properties
  assert.equal(stepper.value.value, stepper.min.value)
  for (const name of ['tabs','radio-group']) {
    const ctx = motionHost({})
    nativeDefinition(name).observers.items.call(ctx, ['同名', '同名'])
    assert.deepEqual(ctx.data.options, [{id:0,label:'同名'}, {id:1,label:'同名'}])
  }
})

test('WeChat component styles avoid tag and attribute selectors', () => {
  const dir = 'examples/wechat/ui/'
  for (const f of fs.readdirSync(dir, {recursive: true})) {
    if (!f.endsWith('.wxss') || f === 'ui.wxss') continue
    const css = read(dir + f).replace(/\/\*[\s\S]*?\*\//g, '')
    for (const [, selectors] of css.matchAll(/([^{}]+)\{/g)) {
      if (selectors.trim().startsWith('@')) continue
      assert.doesNotMatch(selectors, /\[|(?:^|[\s,>+~])(?:view|image|button|text|input|slider)\b/, f)
    }
  }
})

test('forwarded native input and slider events stop at the inner control', () => {
  for (const [name, events] of Object.entries({
    input: ['focus', 'blur', 'confirm'],
    slider: ['change'],
  })) {
    const markup = read('examples/wechat/ui/' + name + '/index.wxml')
    for (const event of events) {
      // Otherwise both the bubbling event and triggerEvent reach the page.
      assert.ok(markup.includes('catch' + event + '='), name + ' ' + event)
      assert.ok(!markup.includes('bind' + event + '='))
    }
  }
})
