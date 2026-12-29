const fs = require('node:fs'),
  path = require('node:path')
process.chdir(__dirname)
const paths = [
  __dirname,
  ...(process.env.JP_UI_MODULES ? [process.env.JP_UI_MODULES] : []),
]
const resolve = (name) => require.resolve(name, { paths })
const esbuild = require(resolve('esbuild'))
const nodePaths = paths.map((d) => path.resolve(d, 'node_modules'))
const licences = [
  'LICENSE.shadcn.md',
  ...['react', 'react-dom', 'scheduler'].map((n) =>
    path.join(path.dirname(resolve(n + '/package.json')), 'LICENSE'),
  ),
]
const notice = licences.map((f) => fs.readFileSync(f, 'utf8')).join('\n')
esbuild.buildSync({
  entryPoints: ['src/index.tsx'],
  outdir: 'dist',
  outExtension: { '.js': '.mjs' },
  format: 'esm',
  bundle: true,
  external: ['react', 'react-dom'],
  jsx: 'automatic',
  nodePaths,
})
esbuild.buildSync({
  entryPoints: ['src/browser.jsx'],
  outfile: 'components.js',
  bundle: true,
  minify: true,
  format: 'iife',
  globalName: 'JoyUI',
  jsx: 'automatic',
  nodePaths,
  define: { 'process.env.NODE_ENV': '"production"' },
  banner: { js: '/*!\n' + notice + '\n*/' },
})
// Keep React's internal script probe safe for inline HTML consumers.
fs.writeFileSync(
  'components.js',
  fs
    .readFileSync('components.js', 'utf8')
    .replaceAll('<script>', '\\x3cscript>'),
)
const hash = require('node:crypto').createHash('sha256')
for (const f of fs.readdirSync('src').sort())
  hash.update(fs.readFileSync('src/' + f, 'utf8').replaceAll('\r\n', '\n'))
fs.writeFileSync('dist/source.sha256', hash.digest('hex'))

const tokens = require('../../design/tokens.json'),
  motion = require('../../design/motion.json')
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
fs.writeFileSync(
  'dist/theme.css',
  variables(':root', 1, 'px') + fs.readFileSync('components.css', 'utf8'),
)
