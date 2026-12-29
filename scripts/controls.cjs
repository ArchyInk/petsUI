// Emit the same typed demo and design values before either platform compiles.
const fs = require('node:fs'),
  path = require('node:path')
const root = path.join(__dirname, '..')
const {
  themes,
  demo,
  dimensions,
  timing,
  components,
} = require('../design/controls.json')
const { positive, positiveBg } = require('../design/tokens.json')
const motion = require('../design/motion.json')
const emit = (file, body) => {
  const target = path.join(root, file)
  if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== body)
    fs.writeFileSync(target, body)
}
const source =
  '// Generated from design/controls.json.\n' +
  Object.entries({ themes, demo, timing, components })
    .map(
      ([key, v]) =>
        'export const ' + key + ' = ' + JSON.stringify(v, null, 2) + '\n',
    )
    .join('')
function vars(values) {
  return Object.entries(values)
    .map(([key, v]) => '--' + key + ':' + v + ';')
    .join('')
}
function common(scale, unit) {
  return vars(
    Object.fromEntries([
      ...Object.entries(dimensions).map(([k, n]) => [
        'ui-' + k,
        n * scale + unit,
      ]),
      ...Object.entries(timing).map(([k, n]) => [
        'ui-' + k + '-time',
        n + 'ms',
      ]),
      ['ui-ease', motion.ease],
      ['ui-spring', motion.spring],
    ]),
  )
}
const t = themes.honey
const defaults = vars({
  positive,
  'positive-bg': positiveBg,
  background: t.canvas,
  foreground: t.ink,
  card: t.surface,
  primary: t.primary,
  'primary-foreground': t.onPrimary,
  muted: t.soft,
  'muted-foreground': t.subtle,
  accent: t.accent,
  ring: t.ring,
  border: t.border,
  extra: t.extra,
  destructive: '#af3032',
})
const nativeTheme =
  '.jp-root{' +
  common(2, 'rpx') +
  '}\n' +
  Object.entries(themes)
    .map(([key, p]) => {
      const values = {
        brand: p.primary,
        ink: p.ink,
        soft: p.soft,
        canvas: p.canvas,
        surface: p.surface,
        subtle: p.subtle,
        honey: p.accent,
        line: p.border,
        onPrimary: p.onPrimary,
      }
      return (
        (key === 'honey' ? '.jp-root,' : '') +
        '.jp-root.jp-' +
        key +
        '{' +
        vars(
          Object.fromEntries(
            Object.entries(values).map(([k, v]) => ['jp-' + k, v]),
          ),
        ) +
        '}'
      )
    })
    .join('\n') +
  '\n'
function generate() {
  require('./pet-icons.cjs')(emit)
  emit('examples/wechat/pages/motion/shared.ts', source)
  emit('packages/h5/kit/shared.ts', source)
  emit(
    'packages/h5/kit/shared.css',
    '/* Generated from design/controls.json */\n:root{' +
      common(1, 'px') +
      defaults +
      '}\n',
  )
}
if (require.main === module) generate()
module.exports = { generate, nativeTheme }
