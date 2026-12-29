const fs = require('node:fs')
fs.mkdirSync('miniprogram/icon', { recursive: true })
for (const file of [
  'index.js',
  'index.json',
  'index.wxml',
  'index.wxss',
  'drawings.js',
]) {
  fs.copyFileSync('../wechat/native/icon/' + file, 'miniprogram/icon/' + file)
}
