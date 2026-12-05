import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'

test('the installer leaves a non-empty target untouched', { skip: process.platform === 'win32' }, async () => {
  const target = await mkdtemp(join(tmpdir(), 'triangle-installer-test-'))
  const marker = join(target, 'keep.txt')

  try {
    await writeFile(marker, 'user data', 'utf8')

    const result = spawnSync('/bin/bash', [resolve('install.sh'), target], {
      encoding: 'utf8',
      timeout: 10_000,
    })

    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /Target directory must be empty/)
    assert.equal(await readFile(marker, 'utf8'), 'user data')
  }
  finally {
    await rm(target, { recursive: true, force: true })
  }
})
