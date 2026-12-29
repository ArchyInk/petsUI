import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PetIcon, iconList } from '@petsui/icons'
import { iconSvg } from '@petsui/icons/svg'
import { PetIcon as ComponentIcon } from '@petsui/h5'
test('H5 reuses the public icons entry and renders accessible icons', () => {
  assert.equal(PetIcon, ComponentIcon)
  assert.equal(iconList.length, 132)
  assert.match(
    renderToStaticMarkup(
      createElement(PetIcon, { name: 'cat', label: '猫咪' }),
    ),
    /aria-label="猫咪"/,
  )
  assert.match(iconSvg({ name: 'cat', animated: true }), /<animate/)
  assert.doesNotMatch(iconSvg({ name: 'cat' }), /<animate/)
})
test('the standalone mini program icon matches the native package', () => {
  for (const file of [
    'index.js',
    'index.wxml',
    'index.wxss',
    'index.json',
    'drawings.js',
  ]) {
    assert.ok(
      readFileSync('packages/icons/miniprogram/icon/' + file).equals(
        readFileSync('packages/wechat/dist/icon/' + file),
      ),
      file,
    )
  }
})
