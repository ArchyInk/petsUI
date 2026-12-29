import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement as h } from 'react'
import { renderToStaticMarkup as render } from 'react-dom/server'
import * as kit from 'joypets-ui-h5/kit'
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')

test('66 components are available from the public kit entry and present in the catalog', () => {
  const names =
    `Accordion Alert AlertDialog AspectRatio Attachment Avatar Badge Breadcrumb Bubble Button ButtonGroup Calendar Card Carousel Chart Checkbox CodeBlock Collapsible Combobox Command ContextMenu DataTable DatePicker Dialog Direction Drawer DropdownMenu Empty Field HoverCard Input InputGroup InputOTP Item Kbd Label Marker Menubar Message MessageScroller NativeSelect NavigationMenu Pagination Popover Progress Questionnaire RadioGroup ResizablePanelGroup ScrollArea Select Separator Sheet Sidebar Skeleton Slider Spinner Switch Table Tabs Textarea Toast Toggle ToggleGroup Tooltip Trace Typography`.split(
      ' ',
    )
  assert.equal(new Set(names).size, 66)
  const preview = read('./kit/preview.tsx').replace(/\s+/g, '')
  for (const name of names) {
    assert.ok(kit[name], name)
    assert.ok(
      preview.includes(
        "'" + (name === 'ResizablePanelGroup' ? 'Resizable' : name) + "'",
      ),
      name,
    )
  }
  assert.equal(Object.keys(JSON.parse(read('./kit/upstream.json'))).length, 58)
  assert.doesNotMatch(
    read('../../package-lock.json'),
    /"(?:node_modules\/)?(?:@shadcn\/|shadcn")/,
  )
  assert.doesNotMatch(read('./dist/kit.mjs'), /from ["']@?shadcn/)
})
test('theme tokens maintain readable body, label and primary button contrast', () => {
  const lum = (hex) =>
    hex
      .slice(1)
      .match(/../g)
      .reduce((acc, s, i) => {
        const n = parseInt(s, 16) / 255
        return (
          acc +
          [0.2126, 0.7152, 0.0722][i] *
            (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
        )
      }, 0)
  assert.equal(Object.keys(kit.themes).length, 5)
  for (const name of Object.keys(kit.themes)) {
    const vars = kit.themeVars(name)
    for (const [fg, bg] of [
      ['foreground', 'background'],
      ['muted-foreground', 'card'],
      ['primary-foreground', 'primary'],
    ]) {
      const a = lum(vars['--' + fg]),
        b = lum(vars['--' + bg])
      assert.ok(
        (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5,
        name + ' ' + fg,
      )
    }
  }
})
test('progress semantics match custom bounds', () => {
  const html = render(h(kit.Progress, { max: 4, value: 3 }))
  assert.match(html, /aria-valuenow="3"/)
  assert.match(html, /translateX\(-25%\)/)
  assert.match(
    render(h(kit.Progress, { max: 4, value: 7 })),
    /aria-valuenow="4"/,
  )
})
test('table paginates and safely displays untrusted labels', () => {
  const html = render(
    h(kit.DataTable, {
      columns: [{ key: 'name', title: '伙伴' }],
      rows: [{ name: '<b>小橘</b>' }, { name: '布丁' }],
      getKey: (r) => r.name,
      pageSize: 1,
    }),
  )
  assert.match(html, /&lt;b&gt;小橘/)
  assert.doesNotMatch(html, /布丁/)
})
test('application composes the local primitives', () => {
  const html = render(h(kit.ApplicationPreview))
  for (const slot of [
    'application-preview',
    'chart',
    'progress',
    'checkbox',
    'tabs',
  ])
    assert.ok(html.includes('data-slot="' + slot + '"'), slot)
})

test('MotionNumber reserves the same width across digit boundaries', () => {
  for (const value of [0, 99, 100]) {
    const html = render(h(kit.MotionNumber, { value, minDigits: 3 }))
    assert.match(html, /min-width:3ch/)
    assert.equal(html.match(/data-digit=/g)?.length, String(value).length)
  }
})
test('dialog entry preserves the positioning translate and digits only move vertically', () => {
  const css = read('./kit/motion.css')
  const frames = (name) =>
    css.split('@keyframes ' + name + ' {')[1].split('@keyframes')[0]
  assert.doesNotMatch(frames('paw-grow'), /(?:translate|transform)\s*:/)
  assert.doesNotMatch(frames('paw-digit'), /rotate|translateX|translate3d/)
})

test('Paw Prints pairs every native control with a public H5 export and shared design values', () => {
  const spec = JSON.parse(read('../../design/controls.json'))
  const registered = JSON.parse(
    read('../../examples/wechat/app.json'),
  ).usingComponents
  const wx = read('../wechat/dist/theme.wxss')
  const css = read('./kit/shared.css')
  assert.deepEqual(kit.themes, spec.themes)
  assert.deepEqual(
    Object.keys(registered)
      .filter((k) => k.startsWith('jp-'))
      .sort(),
    Object.keys(spec.components)
      .map((k) => 'jp-' + k)
      .sort(),
  )
  for (const [tag, name] of Object.entries(spec.components)) {
    assert.ok(kit[name], name)
    assert.equal(registered['jp-' + tag], '/ui/' + tag + '/index')
  }
  for (const [k, t] of Object.entries(spec.themes)) {
    assert.ok(
      wx.includes('.jp-root.jp-' + k + '{--jp-brand:' + t.primary + ';'),
      k,
    )
    assert.equal(kit.themeVars(k)['--primary'], t.primary)
  }
  assert.equal(
    read('./kit/shared.ts'),
    read('../../examples/wechat/pages/motion/shared.ts'),
  )
  for (const [k, v] of Object.entries(spec.dimensions)) {
    assert.ok(css.includes('--ui-' + k + ':' + v + 'px;'), k)
    assert.ok(wx.includes('--ui-' + k + ':' + 2 * v + 'rpx;'), k)
  }
  for (const [k, v] of Object.entries(spec.timing)) {
    for (const style of [css, wx])
      assert.ok(style.includes('--ui-' + k + '-time:' + v + 'ms;'), k)
  }
})
test('paired controls expose busy, limits, validation and completion states', () => {
  const busy = render(h(kit.Button, { loading: true }, '保存中'))
  assert.match(busy, /aria-busy="true"/)
  assert.match(busy, /disabled/)
  assert.match(render(h(kit.Stepper, { value: 1, onChange() {} })), /disabled/)
  assert.match(
    render(
      h(kit.FloatingInput, {
        label: '昵称',
        value: '',
        error: '必填',
        onChange() {},
      }),
    ),
    /aria-invalid="true"/,
  )
  assert.match(render(h(kit.Progress, { value: 100, paw: true })), /ui-spray/)
  assert.doesNotMatch(
    render(h(kit.Progress, { value: 50, paw: true })),
    /ui-spray/,
  )
})

test('icon variants use the original artwork on H5 and matching stills in WeChat', () => {
  const catalog = JSON.parse(
    read('../../design/pet-icons/motion/icons.json'),
  )
  const native = JSON.parse(
    read('../wechat/native/icon/drawings.js').split('module.exports=')[1],
  )
  assert.equal(kit.iconList.length, 132)
  assert.equal(Object.keys(native).length, 132)
  for (const icon of catalog) {
    for (const [i, variant] of ['standard', 'thin', 'solid'].entries()) {
      for (const mono of [false, true]) {
        const props = { name: icon.code, variant, mono }
        const path = (i ? icon[variant] : icon)[mono ? 'mono' : 'color']
        assert.equal(
          kit.iconSvg({ ...props, animated: true }),
          read('../../design/pet-icons/motion/' + path).trim(),
        )
        const still = kit.iconSvg(props)
        assert.doesNotMatch(still, /<animate/)
        assert.equal(
          Buffer.from(
            native[icon.code][2 * i + Number(mono)],
            'base64',
          ).toString(),
          still.replace(/<g[^>]*><\/g>/g, ''),
        )
      }
    }
  }
})
test('all documentation examples typecheck against the distributed kit', async () => {
  const ts = (await import('typescript')).default
  const html = read('../../docs/index.html')
  const data = JSON.parse(html.split('id="examples">')[1].split('</script>')[0])
  const info = read('./kit/docs-info.ts')
  assert.equal(Object.keys(data.examples).length, 69)
  assert.equal(Object.keys(data.native).length, 24)
  for (const key of Object.keys(data.native)) assert.ok(data.examples[key], key)
  const opts = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    skipLibCheck: true,
    strict: true,
    noEmit: true,
  }
  const host = ts.createCompilerHost(opts)
  const source = host.getSourceFile.bind(host)
  const files = new Map(
    Object.entries(data.examples).map(([key, code]) => {
      assert.ok(info.includes(key + '|'), key)
      return ['doc-' + key + '.tsx', code]
    }),
  )
  host.getSourceFile = (path, ...args) =>
    files.has(path)
      ? ts.createSourceFile(path, files.get(path), opts.target, true)
      : source(path, ...args)
  const program = ts.createProgram([...files.keys()], opts, host)
  const errors = ts.getPreEmitDiagnostics(program)
  assert.equal(errors.length, 0, ts.formatDiagnostics(errors, host))
})
