const fs = require('node:fs')
const ts = require('typescript')
const { buildSync } = require('esbuild')
const read = (p) => fs.readFileSync(p, 'utf8')
function examples() {
  const ast = ts.createSourceFile(
    'preview.tsx',
    read('kit/preview.tsx'),
    ts.ScriptTarget.Latest,
    true,
  )
  const refs = new Map(),
    examples = {}
  let boards
  for (const stmt of ast.statements) {
    if (ts.isFunctionDeclaration(stmt)) refs.set(stmt.name.text, stmt)
    if (ts.isVariableStatement(stmt))
      for (const d of stmt.declarationList.declarations) {
        if (d.name.text === 'boards') boards = d.initializer
        else refs.set(d.name.text, stmt)
      }
  }
  for (const group of boards.elements)
    for (const item of group.elements[1].elements) {
      const [en, , node] = item.elements
      const deps = new Set(),
        names = new Set()
      function walk(n) {
        if (ts.isIdentifier(n)) {
          names.add(n.text)
          const ref = refs.get(n.text)
          if (ref && !deps.has(ref)) {
            deps.add(ref)
            walk(ref)
          }
        }
        ts.forEachChild(n, walk)
      }
      walk(node)
      const imports = ["import * as U from '@petsui/h5/kit'"]
      if (names.has('React')) imports.push("import * as React from 'react'")
      for (const stmt of ast.statements.filter(ts.isImportDeclaration)) {
        if (
          !['lucide-react', 'date-fns/locale'].includes(
            stmt.moduleSpecifier.text,
          )
        )
          continue
        const used = stmt.importClause.namedBindings.elements
          .filter((e) => names.has(e.name.text))
          .map((e) => e.name.text)
        if (used.length)
          imports.push(
            'import { ' +
              used.join(', ') +
              " } from '" +
              stmt.moduleSpecifier.text +
              "'",
          )
      }
      const snippet = node.getText().replace(/\n        /g, '\n')
      examples[en.text.replaceAll(' ', '')] = [
        ...imports,
        '',
        ...ast.statements.filter((s) => deps.has(s)).map((s) => s.getText()),
        '',
        'export function Example() {',
        '  return (',
        '    ' + snippet.replaceAll('\n', '\n    '),
        '  )',
        '}',
      ].join('\n')
    }
  return examples
}
function native(platform) {
  const base = '../../examples/' + platform
  const demo = read(base + '/pages/motion/index.' + (platform === 'douyin' ? 'ttml' : 'wxml'))
  const result = {}
  for (const [tag, component] of Object.entries(
    require('../../design/controls.json').components,
  )) {
    const id =
      { FloatingInput: 'Input', PawSpinner: 'Spinner', ActivityChart: 'Chart' }[
        component
      ] || component
    const src = read(base + '/ui/' + tag + '/index.js')
    let def
    new Function('Component', 'require', src)(
      (c) => {
        def = c
      },
      require('node:module').createRequire(
        require.resolve(base + '/ui/' + tag + '/index.js'),
      ),
    )
    const attributes = Object.entries(def.properties).map(([k, v]) => [
      k,
      (v.type || v).name,
      String(
        v.value ??
          { Boolean: false, Number: 0, String: "''", Array: '[]' }[v.name] ??
          '—',
      ),
    ])
    const snippet = demo.match(
      new RegExp('<jp-' + tag + ' [^>]*?(?:/>|>[\\s\\S]*?</jp-' + tag + '>)'),
    )?.[0]
    if (!snippet) throw Error(tag)
    result[id] = {
      tag,
      attributes,
      snippet,
      events: [
        ...new Set(
          Array.from(
            (src + Object.values(def.methods || {}).join(' ')).matchAll(
              /triggerEvent\(\s*['"]([^'"]+)/g,
            ),
            (m) => m[1],
          ),
        ),
      ],
    }
  }
  return result
}
module.exports = (css, notices) => {
  css += '\n' + read('kit/docs.css')
  const data = { examples: examples(), native: native('wechat'), douyin: native('douyin') }
  const js = buildSync({
    entryPoints: ['kit/docs.tsx'],
    bundle: true,
    format: 'iife',
    jsx: 'automatic',
    minify: true,
    write: false,
    legalComments: 'inline',
    define: { 'process.env.NODE_ENV': '"production"' },
  }).outputFiles[0].text
  const dir = '../../docs'
  fs.mkdirSync(dir, { recursive: true })
  const escape = (s) => s.replace(/<\/script/gi, '<\\/script')
  fs.writeFileSync(
    dir + '/index.html',
    `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PetsUI · 组件文档</title><style>${css}</style></head><body><div id="root"></div><script type="application/json" id="examples">${escape(JSON.stringify(data))}</script><script type="text/plain" id="licenses">${escape([...notices].join('\n'))}</script><script>${escape(js)}</script></body></html>`,
  )
}
