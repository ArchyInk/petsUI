const fs = require('node:fs')
const path = require('node:path')
module.exports = function generateIcons(emit) {
  const root = path.resolve(__dirname, '../design/pet-icons/motion')
  const catalog = require(path.join(root, 'icons.json'))
  const meta = [],
    web = {},
    wx = {}
  for (const icon of catalog) {
    const { code, name, category, action } = icon
    if (!/^[a-z][a-z-]*$/.test(code) || web[code]) throw Error(code)
    meta.push({ code, name, category, action })
    web[code] = []
    wx[code] = []
    for (const style of [icon, icon.thin, icon.solid]) {
      for (const file of [style.color, style.mono]) {
        const svg = fs.readFileSync(path.join(root, file), 'utf8').trim()
        if (
          !svg.startsWith('<svg ') ||
          /<script|<foreignObject|\son\w+=|href="(?!#)/i.test(svg)
        )
          throw Error(file)
        web[code].push(svg)
        const still = svg
          .replace(/<animate[^>]*\/>/g, '')
          .replace(/<g[^>]*><\/g>/g, '')
        wx[code].push(Buffer.from(still).toString('base64'))
      }
    }
  }
  emit(
    'packages/icons/src/icon-data.ts',
    [
      '// Generated from design/pet-icons/motion',
      'export const iconList = ' + JSON.stringify(meta) + ' as const',
      'export type IconName = typeof iconList[number]["code"]',
      'export const drawings:Record<IconName,string[]> = ' +
        JSON.stringify(web),
    ].join('\n'),
  )
  emit(
    'packages/wechat/native/icon/drawings.js',
    '// Generated from design/pet-icons/motion\nmodule.exports=' +
      JSON.stringify(wx),
  )
}
