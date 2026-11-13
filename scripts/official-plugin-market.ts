/** Generate or validate the fork's Discover index for public DeepSeek Harness bundles. */

import assert from 'node:assert/strict'
import { globSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { main } from '../apps/plugin-market-generator/src/cli.ts'
import { marketInstallTarget, parseMarketIndex } from '../packages/util/plugin-market-index/src/index.ts'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = join(root, 'website/public/plugin-index/index.json')
const packages = globSync('packages/*/*/package.json', { cwd: root }).flatMap((path) => {
  const manifest = JSON.parse(readFileSync(join(root, path), 'utf8')) as {
    name: string
    private?: boolean
    dsh?: { bundle?: { patch?: string | string[] } }
  }
  return manifest.name.startsWith('@deepseek-ai/dsh-') && manifest.private !== true && manifest.dsh?.bundle?.patch !== undefined
    ? [manifest.name]
    : []
}).sort()

assert(packages.length > 0, 'No public DeepSeek Harness bundles found')

if (process.argv[2] !== '--check') {
  const scratch = mkdtempSync(join(tmpdir(), 'dsh-official-market-'))
  try {
    const input = join(scratch, 'packages.txt')
    writeFileSync(input, `${packages.join('\n')}\n`)
    const status = await main([
      '--input', input, '--output', output,
      '--title', 'DeepSeek Official', '--description', 'Official DeepSeek Harness bundles published on npm.',
      '--concurrency', '2',
    ])
    assert.equal(status, 0, 'DeepSeek Official index generation failed')
  } finally {
    rmSync(scratch, { recursive: true, force: true })
  }
}

const index = parseMarketIndex(JSON.parse(readFileSync(output, 'utf8')), 'https://example.com/plugin-index/index.json')
assert.deepEqual(index.plugins.map(({ name }) => name).sort(), packages, 'DeepSeek Official index must cover every public bundle')
let versions = 0
for (const plugin of index.plugins) {
  assert(plugin.versions.length > 0, `${plugin.name} must have a published version`)
  for (const version of plugin.versions) {
    assert.equal(version.source.type, 'npm')
    assert.deepEqual(marketInstallTarget(plugin.name, version), { spec: `${plugin.name}@${version.version}` })
    versions++
  }
}
console.log(`Validated ${index.plugins.length} official bundles and ${versions} npm versions`)
