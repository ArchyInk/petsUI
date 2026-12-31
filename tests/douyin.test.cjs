const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname, '../examples/douyin')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const app = JSON.parse(read('app.json'))
const pagePath = app.pages[0]
const { usingComponents } = JSON.parse(read(pagePath+'.json'))
const definitions = {}
let page
global.Page = def => { page = def }
require(path.join(root, pagePath))
for (const [tag, entry] of Object.entries(usingComponents)) {
  global.Component = def => { definitions[tag.slice(3)] = def }
  require(path.join(root, entry))
}
delete global.Page
delete global.Component

test('All WeChat components registered, used and identical to the standalone library', () => {
  assert.deepEqual(usingComponents, require('../examples/wechat/app.json').usingComponents)
  assert.equal(Object.keys(definitions).length, 24)
  for (const [tag, entry] of Object.entries(usingComponents)) {
    assert.ok(read(pagePath+'.ttml').includes('<'+tag+' '))
    assert.equal(JSON.parse(read(entry+'.json')).component, true)
    for (const ext of ['js','ttml','ttss']) assert.ok(read(entry+'.'+ext))
  }
  const dist = path.join(__dirname, '../packages/douyin/dist')
  for (const file of fs.readdirSync(dist, {recursive:true})) {
    if (fs.statSync(path.join(dist,file)).isFile())
      assert.equal(read('ui/'+file), fs.readFileSync(path.join(dist,file),'utf8'),file)
  }
})

test('Douyin npm aliases cover every preview component and point to complete files', () => {
  const pkg = require('../packages/douyin/package.json')
  assert.equal(pkg.miniprogramType, 'tt-npm')
  assert.ok(pkg.files.includes(pkg.main))
  assert.ok(pkg.files.includes('dist'))
  const aliases = pkg.exports.components
  assert.deepEqual(Object.keys(aliases).sort(), Object.keys(definitions).sort())
  for (const [tag, entry] of Object.entries(aliases)) {
    assert.equal(entry, 'dist/' + tag + '/index')
    for (const ext of ['json','ttml','ttss','js']) {
      const file = path.join(__dirname, '../packages/douyin', entry + '.' + ext)
      assert.equal(fs.readFileSync(file,'utf8'), read(usingComponents['jp-'+tag] + '.' + ext))
    }
  }
})

test('TTML tags, attribute syntax, bindings and TTSS imports', () => {
  for (const file of fs.readdirSync(root,{recursive:true})) {
    if (file.endsWith('.ttss')) {
      const css = read(file)
      assert.doesNotMatch(css, /\.wxss/)
      for (const [,ref] of css.matchAll(/@import\s+["']([^"']+)/g))
        assert.ok(read(path.join(path.dirname(file),ref)))
      require('lightningcss').transform({filename:file,code:Buffer.from(css)})
    }
    if (!file.endsWith('.ttml')) continue
    const markup = read(file)
    assert.doesNotMatch(markup,/wx:|\.wxml/)
    const host = file.endsWith('common.ttml') ? null :
      file.startsWith('pages') ? page : definitions[file.split(path.sep)[1]].methods || {}
    const stack = []
    for (const [,close,tag,attrs,end] of markup.matchAll(/<(\/?)([\w-]+)((?:[^"<>]|"[^"]*")*?)(\/?)>/g)) {
      if (close) { assert.equal(stack.pop(),tag,file); continue }
      if (!end) stack.push(tag)
      if (tag.startsWith('jp-')) assert.ok(usingComponents[tag],tag)
      assert.equal(attrs.replace(/\s+[\w:-]+(?:="[^"]*")?/g,'').trim(),'',file)
      if (host) for (const [,handler] of attrs.matchAll(/\s(?:catch|bind)\w+="(\w+)"/g))
        assert.equal(typeof host[handler],'function',file+' '+handler)
    }
    assert.deepEqual(stack,[],file)
  }
})

function mount(name, props, handlers={}) {
  const def = definitions[name]
  const instance = {
    data: {...structuredClone(def.data), ...props}, ...def.methods,
    setData(patch,cb) { Object.assign(this.data,patch); cb?.() },
    triggerEvent(event,detail) { handlers[event]?.({detail}) },
    detach() { def.lifetimes?.detached?.call(this) },
  }
  for (const [keys,fn] of Object.entries(def.observers||{}))
    fn.call(instance,...keys.split(',').map(k=>instance.data[k.trim()]))
  return instance
}
page.setData = function(patch) {Object.assign(this.data,patch)}
const tap = index => ({currentTarget:{dataset:{index}}})
test('Radio, slider, stepper, OTP and theme changes reach preview state', () => {
  assert.equal(page.data.palettes.length,5)
  for (let i=0;i<5;i++) {
    page.choose(tap(i))
    assert.ok(read('ui/theme.ttss').includes('.jp-'+page.data.palette.key+'{'))
  }
  const change = key => ({change:page[key].bind(page)})
  mount('radio-group',{items:['A','B'],value:0},change('select')).select(tap(1))
  assert.equal(page.data.choice,1)
  const slider = mount('slider',{min:0,max:100,value:20},change('slide'))
  slider.drag({detail:{value:55}})
  assert.equal(slider.data.percent,55)
  slider.commit({detail:{value:60}})
  assert.equal(page.data.grams,60)
  assert.equal(slider.data.moving,false)
  mount('stepper',{min:1,max:99,value:2},change('count')).step({currentTarget:{dataset:{delta:1}}})
  assert.equal(page.data.quantity,3)
  mount('input-otp',{value:''},change('code')).input({detail:{value:'12a34567'}})
  assert.equal(page.data.code,'123456')
  page.enable({detail:{value:false}})
  page.play()
  assert.equal(page.data.playing,false)
  page.enable({detail:{value:true}})
  page.play()
  assert.equal(page.data.playing,true)
  page.onUnload()
  page.reset()
})
test('Dialog and drawer confirm using asynchronous toast lookup', async () => {
  const toast = mount('toast',{duration:1000})
  page.selectComponent = (id,cb) => {
    assert.equal(id,'#feedback')
    queueMicrotask(()=>cb(toast))
  }
  for (const name of ['dialog','drawer']) {
    page[name]()
    assert.equal(page.data.panel,name)
    const panel = mount(name,{open:true},{confirm:page.confirm.bind(page)})
    assert.equal(panel.data.mounted,true)
    panel.accept()
    await Promise.resolve()
    assert.equal(page.data.panel,'')
    assert.equal(toast.data.visible,true)
    panel.detach()
  }
  assert.equal(toast.data.serial,2)
  toast.detach()
})
test('Every icon resolves in three styles and both colour modes', () => {
  const drawings = require('../examples/douyin/ui/icon/drawings')
  assert.ok(Object.keys(drawings).length >= 300)
  for (const [name,assets] of Object.entries(drawings))
    for (const [i,variant] of ['standard','thin','solid'].entries())
      for (const mono of [true,false]) {
        const icon = mount('icon',{name,variant,mono})
        const payload = assets[2*i+Number(mono)]
        assert.equal(icon.data.src,'data:image/svg+xml;base64,'+payload)
        assert.match(Buffer.from(payload,'base64').toString(),/<svg/)
      }
})
