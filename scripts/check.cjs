const fs = require('node:fs')
const pkg = require(process.cwd() + '/package.json')
for (const file of [
  ...(pkg.name === '@petsui/icons'
    ? ['dist/index.js', 'dist/svg.js', 'miniprogram/icon/index.js', 'style.css']
    : [
        'docs/index.html',
        'docs/paw-preview.html',
        ...(pkg.miniprogram
          ? ['preview/app.js', 'dist/icon/index.js']
          : ['dist/kit.mjs', 'dist/kit.css', 'dist/types/kit/index.d.ts']),
      ]),
]) {
  if (!fs.existsSync(file))
    throw Error(
      'Missing ' + file + '. Run npm run verify at the workspace root.',
    )
}
