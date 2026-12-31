// Run from the consuming project. Read package data only, never execute its JS.
const fs = require('node:fs')
const path = require('node:path')
const [target, query = ''] = process.argv.slice(2)
const read = file => fs.readFileSync(file, 'utf8')
function fail(message) {
  console.error(message)
  process.exit(1)
}
if (!['h5', 'wechat', 'douyin', 'icons'].includes(target))
  fail('Usage: node lookup.cjs h5|wechat|douyin|icons [name]')
function findPackage(pkg) {
  for (let dir = process.cwd(); ; dir = path.dirname(dir)) {
    for (const sub of ['node_modules/@petsui', 'packages', '']) {
      const base = sub ? path.join(dir, sub, pkg) : dir
      const file = path.join(base, 'package.json')
      if (fs.existsSync(file)) {
        const meta = JSON.parse(read(file))
        if (meta.name === '@petsui/' + pkg) return { base, meta }
      }
    }
    if (dir === path.dirname(dir)) break
  }
}
const pkg = findPackage(target) || (target === 'icons' && (findPackage('h5') || findPackage('wechat') || findPackage('douyin')))
if (!pkg) fail('Run from a project with the requested PetsUI package installed.')
const { base, meta } = pkg
console.log(meta.name, meta.version)
if (target === 'icons' && ['@petsui/wechat', '@petsui/douyin'].includes(meta.name)) {
  const source = read(path.join(base, 'dist/icon/drawings.js'))
  const data = source.match(/module\.exports\s*=\s*(\{[\s\S]*\})\s*;?\s*$/)
  if (!data) fail('Unknown Mini program icon format. Check dist/icon/drawings.js.')
  const codes = Object.keys(JSON.parse(data[1])).filter(k => k.includes(query.toLowerCase()))
  if (!codes.length) fail('Mini program bundles English icon codes only. Try icons cat.')
  console.log(codes.join(' '))
} else if (target === 'icons') {
  const dir = meta.name === '@petsui/icons' ? base :
    path.dirname(require.resolve('@petsui/icons/package.json', { paths: [fs.realpathSync(base)] }))
  const file = path.join(dir, 'dist/icon-data.d.ts')
  if (!fs.existsSync(file)) fail('Cannot locate icon-data.d.ts. Check the installed @petsui/icons package.')
  const rows = [...read(file).matchAll(/readonly code: "([^"]+)";\s*readonly name: "([^"]+)";\s*readonly category: "([^"]+)"/g)]
    .map(m => m.slice(1).join('  ')).filter(row => row.toLowerCase().includes(query.toLowerCase()))
  if (!rows.length) fail('No matching icon. Check the iconList declaration.')
  console.log(rows.join('\n'))
} else {
  const file = [path.join(base, 'docs/index.html'), path.resolve(base, '../../docs/index.html')]
    .find(f => fs.existsSync(f))
  if (!file) fail('No bundled documentation. Consult installed declarations or native component files.')
  const block = read(file).match(/<script[^>]*id="examples"[^>]*>([\s\S]*?)<\/script>/)
  if (!block) fail('Unknown documentation format. Inspect the installed package.')
  const docs = JSON.parse(block[1])
  const data = target === 'h5' ? docs.examples : target === 'douyin' ? docs.douyin || docs.native : docs.native
  // Earlier packages shipped a standalone preview without tt-npm exports.
  if (target === 'douyin' && !docs.douyin) {
    const demo = read(path.join(base, 'preview/pages/motion/index.ttml'))
    for (const item of Object.values(data)) {
      const tag = item.tag
      if (!/^[a-z0-9-]+$/.test(tag)) fail('Invalid component tag')
      item.snippet = demo.match(new RegExp('<jp-' + tag + ' [^>]*?(?:/>|>[\\s\\S]*?</jp-' + tag + '>)'))?.[0]
      if (!item.snippet) fail('Missing TTML sample for ' + tag)
    }
  }
  const names = Object.keys(data)
  const norm = s => s.replace(/[-_\s]/g, '').toLowerCase()
  const key = names.find(k => norm(k) === norm(query) ||
    (target !== 'h5' && norm(data[k].tag) === norm(query)))
  if (!query) console.log(names.join(' '))
  else if (!key) fail('No example for ' + query + '. Available: ' + names.join(' '))
  else if (target === 'h5') console.log(data[key])
  else {
    const item = data[key]
    if (target === 'douyin' && (meta.miniprogramType !== 'tt-npm' || !meta.exports?.components?.[item.tag]))
      fail('Upgrade @petsui/douyin to >=0.4.4 and rebuild npm in Douyin IDE.')
    console.log(JSON.stringify({ usingComponents: {
      ['jp-' + item.tag]: target === 'douyin' ? 'ext://@petsui/douyin/' + item.tag : '@petsui/wechat/' + item.tag + '/index'
    }, ...item }, null, 2))
  }
}
