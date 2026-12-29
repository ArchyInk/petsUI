const fs = require('node:fs')
const { buildSync } = require('esbuild')
process.chdir(__dirname)
buildSync({
  entryPoints: ['kit/index.ts'],
  bundle: true,
  packages: 'external',
  format: 'esm',
  jsx: 'automatic',
  outfile: 'dist/kit.mjs',
  banner: {
    js: '"use client";\n/*! Adapted from shadcn/ui, MIT. See LICENSE.shadcn.md. */',
  },
})
const { outputFiles, metafile } = buildSync({
  entryPoints: ['kit/start.tsx'],
  bundle: true,
  format: 'iife',
  jsx: 'automatic',
  minify: true,
  write: false,
  metafile: true,
  legalComments: 'inline',
  define: { 'process.env.NODE_ENV': '"production"' },
})
if (
  Object.keys(metafile.inputs).some((s) =>
    /node_modules\/(@shadcn|shadcn)\//.test(s),
  )
)
  throw Error('Unexpected shadcn runtime')
const js = outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const css = fs.readFileSync('dist/kit.css', 'utf8')
const notices = new Set([fs.readFileSync('LICENSE.shadcn.md', 'utf8')])
for (const source of Object.keys(metafile.inputs)) {
  const match = source.match(/^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//)
  if (!match) continue
  for (const file of [
    'LICENSE',
    'LICENSE.md',
    'LICENSE.txt',
    'LICENSE.MIT',
    'LICENSE-MIT',
  ]) {
    const path = match[1] + '/' + file
    if (fs.existsSync(path) && fs.statSync(path).isFile()) {
      notices.add(fs.readFileSync(path, 'utf8'))
      break
    }
  }
}
const out = '../../docs/paw-preview.html'
fs.mkdirSync('../../docs', { recursive: true })
fs.writeFileSync(
  out,
  `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>悦宠岛 · Paw Prints</title><style>${css}</style><body><div id="root"></div><script type="text/plain" id="licenses">${[...notices].join('\n').replace(/<\/script/gi, '<\\/script')}</script><script>${js}</script></body></html>`,
)

require('./build-docs.cjs')(css,notices)
