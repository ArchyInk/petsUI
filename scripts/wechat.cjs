const fs = require('node:fs')
const { nativeTheme } = require('./controls.cjs')
const motion = require('../design/motion.json'),
  tokens = require('../design/tokens.json')
const read = (p) => fs.readFileSync(p, 'utf8')
const variables = (target, scale, unit) =>
  target +
  '{' +
  Object.entries({
    ...tokens,
    ...Object.fromEntries(
      Object.entries(motion).map(([k, v]) => [
        k,
        typeof v === 'number' ? v + 'ms' : v,
      ]),
    ),
  })
    .map(
      ([k, v]) =>
        '--jp-' +
        k +
        ':' +
        (typeof v === 'number' ? v * scale + unit : v) +
        ';',
    )
    .join('') +
  '}\n'
const icons =
  '.jp-root{' +
  ['paw', 'dog', 'cat']
    .map(
      (name) =>
        '--jp-' +
        name +
        ':url("data:image/svg+xml;base64,' +
        Buffer.from(read('design/art/' + name + '.svg')).toString('base64') +
        '");',
    )
    .join('') +
  '}\n'
const root = 'packages/wechat/'
fs.cpSync(root + 'native', root + 'dist', { recursive: true })
fs.cpSync('design/art', root + 'dist/assets', { recursive: true })
fs.writeFileSync(
  root + 'dist/theme.wxss',
  variables('.jp-root', 2, 'rpx') +
    nativeTheme +
    icons +
    read(root + 'theme.wxss'),
)
fs.writeFileSync(
  root + 'dist/ui.wxss',
  variables('page', 2, 'rpx') + read(root + 'components.wxss'),
)
fs.copyFileSync(root + 'components.wxml', root + 'dist/common.wxml')
fs.cpSync(root + 'dist', 'examples/wechat/ui', { recursive: true })
fs.cpSync('examples/wechat', root + 'preview', {
  recursive: true,
  filter: (p) => !p.endsWith('.ts') && !p.includes('private.config'),
})
