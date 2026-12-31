const fs = require('node:fs')
for (const pkg of ['h5', 'wechat', 'douyin']) {
  const dir = 'packages/' + pkg + '/docs'
  fs.mkdirSync(dir, { recursive: true })
  for (const name of ['index.html', 'paw-preview.html'])
    fs.copyFileSync('docs/' + name, dir + '/' + name)
}
