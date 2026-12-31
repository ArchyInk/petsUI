const fs = require('node:fs')
const manifest = require('../package.json')
const lock = require('../package-lock.json')
const requested = process.argv[2]
const next = requested || manifest.version
if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(next)) throw Error('Expected X.Y.Z')
const files = { 'package.json': manifest, 'package-lock.json': lock }
function sync(obj, key, label) {
  if (!requested && obj[key] !== next) throw Error(label + ' must be ' + next)
  obj[key] = next
}
sync(manifest, 'version', 'root')
sync(lock, 'version', 'lock')
sync(lock.packages[''], 'version', 'lock root')
for (const name of ['icons', 'h5', 'wechat', 'douyin']) {
  const dir = 'packages/' + name
  const file = dir + '/package.json'
  const pkg = require('../' + file)
  if (pkg.name !== '@petsui/' + name) throw Error(file)
  files[file] = pkg
  for (const meta of [pkg, lock.packages[dir]]) {
    sync(meta, 'version', dir)
    if (name === 'h5') sync(meta.dependencies, '@petsui/icons', 'H5 icons dependency')
  }
}
if (requested) for (const [file, data] of Object.entries(files))
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n')
console.log(next)
