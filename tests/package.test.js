import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8')

test('published metadata is complete and not private', () => {
  assert.equal(pkg.name, '@let5sne/dsh-input-predict')
  assert.equal(pkg.private, undefined)
  assert.equal(pkg.license, 'MIT')
  assert.equal(pkg.publishConfig.access, 'public')
  assert.ok(pkg.repository?.url.includes('let5sne/dsh-input-predict'))
})

test('the DSH 0.3 range starts at the verified rc.3 build and does not pin one prerelease', () => {
  assert.equal(pkg.engines.dsh, '^0.3.0-rc.3')
  for (const [name, range] of Object.entries(pkg.peerDependencies)) {
    if (!name.startsWith('@deepseek-ai/dsh-')) continue
    assert.equal(range, '^0.3.0-rc.3', `${name} must match the DSH 0.3 runtime`)
  }
})

test('the changelog leads with the package version', () => {
  const first = changelog.match(/^## (\d+\.\d+\.\d+) — /m)
  assert.equal(first?.[1], pkg.version)
})
