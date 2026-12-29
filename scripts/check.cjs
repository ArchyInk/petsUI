const fs = require('node:fs')
for (const file of [
  'docs/index.html',
  'docs/paw-preview.html',
  ...(require(process.cwd() + '/package.json').miniprogram
    ? ['preview/app.js', 'dist/icon/index.js']
    : ['dist/kit.mjs', 'dist/kit.css', 'dist/types/kit/index.d.ts']),
]) {
  if (!fs.existsSync(file))
    throw Error(
      'Missing ' + file + '. Run npm run verify at the workspace root.',
    )
}
