const fs = require('node:fs')
const crypto = require('node:crypto')
const { execFileSync } = require('node:child_process')
const registry = 'https://registry.npmjs.org/'
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

async function inspect(pkg, attempt = 0) {
  const res = await fetch(registry + pkg.name.replace('/', '%2f') + '?t=' + Date.now(),
    { signal: AbortSignal.timeout(30000) })
  // New packages need an initial authenticated publish from this run's artifact.
  if (res.status === 404 && process.argv[2] === '--publish' && attempt < 30) {
    if (!attempt) console.log(pkg.name, 'waiting for initial npm registration')
    await wait(20000)
    return inspect(pkg, attempt + 1)
  }
  if (!res.ok) throw Error(pkg.name + ' registry HTTP ' + res.status)
  const data = await res.json()
  const latest = data['dist-tags'].latest
  const compare = (a, b) => {
    const x = a.split('.').map(Number), y = b.split('.').map(Number)
    return x[0]-y[0] || x[1]-y[1] || x[2]-y[2]
  }
  if (compare(latest, pkg.version) > 0) throw Error(pkg.name + ' newer version exists')
  const existing = data.versions[pkg.version]
  if (!existing) return false
  if (existing.dist.integrity !== pkg.hash) throw Error(pkg.name + ' different published file, choose a new version')
  return true
}

async function main() {
  const version = require('../package.json').version
  const packages = ['icons', 'h5', 'wechat', 'douyin'].map(id => {
    const file = './artifacts/petsui-' + id + '-' + version + '.tgz'
    const hash = 'sha512-' + crypto.createHash('sha512').update(fs.readFileSync(file)).digest('base64')
    const meta = JSON.parse(execFileSync('tar', ['-xOf', file, 'package/package.json']))
    if (meta.name !== '@petsui/' + id || meta.version !== version ||
        (id === 'h5' && meta.dependencies['@petsui/icons'] !== version)) throw Error(file)
    return { file, hash, name: meta.name, version }
  })
  const ready = await Promise.all(packages.map(pkg => inspect(pkg)))
  for (const [index, pkg] of packages.entries()) {
    console.log(pkg.name, version, ready[index] ? 'verified' : 'pending')
    if (!ready[index] && process.argv[2] === '--publish') {
      execFileSync('npm', ['publish', pkg.file, '--ignore-scripts', '--access', 'public', '--registry', registry], { stdio: 'inherit' })
    }
  }
  if (process.argv[2] !== '--publish') return
  for (let attempt = 0; attempt < 30; attempt++) {
    const verified = await Promise.all(packages.map(pkg => inspect(pkg)))
    if (verified.every(Boolean)) return
    await wait(20000)
  }
  throw Error('npm processing incomplete. Check registry before retrying.')
}
main().catch(error => { console.error(error); process.exitCode = 1 })
