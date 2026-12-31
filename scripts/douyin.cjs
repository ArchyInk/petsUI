// Local native port. Use the checked-in WeChat preview so no release build is needed.
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const root = path.resolve(__dirname, '..')
const source = path.join(root, 'examples/wechat')
const out = path.join(root, 'examples/douyin')
const lib = path.join(root, 'packages/douyin')
const json = data => JSON.stringify(data, null, 2) + '\n'

function write(file, body) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, body)
}
function convert(file, body) {
  if (file === 'app.json') {
    const app = JSON.parse(body)
    delete app.style
    delete app.usingComponents
    return json(app)
  }
  if (file === 'pages/motion/index.json') {
    const { usingComponents } = require('../examples/wechat/app.json')
    return json({ ...JSON.parse(body), usingComponents })
  }
  if (file.endsWith('.wxss')) {
    return body.replaceAll('.wxss', '.ttss')
  }
  if (file.endsWith('.wxml')) {
    return body.replace(/\bwx:/g, 'tt:').replaceAll('.wxml', '.ttml')
      .replace(/\b(bind|catch):(\w+)=/g, '$1$2=')
      .replace('activeColor=', 'active-color=')
      .replace('(!disabled&&focused)||value', '!disabled&&focused||value')
      .replace('" paw loading=', '" paw="{{true}}" loading=')
      .replace('" animated/>', '" animated="{{true}}"/>')
      // The shop templates should work without a WeChat dev server or host assets.
      .replace('http://127.0.0.1:3721/api/images/{{cover}}/thumb', '{{cover}}')
      .replace('/assets/products.jpg', '/ui/assets/cat.svg')
      .replace('/assets/i{{index===0?11:index===1?12:10}}.svg', "/ui/assets/{{index===0?'dog':index===1?'cat':'paw'}}.svg")
      .replace('/assets/i2.svg', '/ui/assets/paw.svg')
  }
  if (file.endsWith('.ts') || (file.endsWith('.js') && /(\?\.|\?\?)/.test(body))) {
    if (file === 'pages/motion/index.ts') {
      const expression = "this.selectComponent('#feedback')?.show()"
      if (!body.includes(expression)) throw Error('Check the Douyin toast adapter')
      body = body.replace(expression, "this.selectComponent('#feedback', toast => toast?.show())")
    }
    return ts.transpileModule(body, {
      compilerOptions: { target: ts.ScriptTarget.ES2018, module: ts.ModuleKind.CommonJS, newLine: ts.NewLineKind.LineFeed },
    }).outputText
  }
  return body
}
for (const entry of fs.readdirSync(source, { recursive: true })) {
  const file = entry.replaceAll('\\', '/')
  if (!/^(app\.(js|json|wxss)|(?:pages|ui)\/.*\.(js|ts|json|wxml|wxss|svg))$/.test(file)) continue
  if (file.endsWith('.js') && fs.existsSync(path.join(source, file.slice(0, -3) + '.ts'))) continue
  const dest = file.replace(/\.wxml$/, '.ttml').replace(/\.wxss$/, '.ttss').replace(/\.ts$/, '.js')
  const body = convert(file, fs.readFileSync(path.join(source, file), 'utf8'))
  write(path.join(out, dest), body)
  write(path.join(lib, 'preview', dest), body)
  if (dest.startsWith('ui/')) write(path.join(lib, 'dist', dest.slice(3)), body)
}
for (const name of ['NOTICE.md', 'LICENSE.shadcn.md'])
  fs.copyFileSync(path.join(root, 'packages/wechat', name), path.join(lib, name))
// Keep the developer's own AppID and IDE preferences across subsequent builds.
const config = path.join(out, 'project.config.json')
const defaults = json({
  appid: 'testAppId',
  projectname: 'PetsUI', miniprogramRoot: './', setting: { es6: true }
})
if (!fs.existsSync(config)) write(config, defaults)
write(path.join(lib, 'preview/project.config.json'), defaults)
console.log('PetsUI Douyin preview:', out)
