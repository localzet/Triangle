import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { test } from 'node:test'
import { provideMultiStepForm } from '../layers/localzet/composables/multi-step-form.ts'

test('multi-step forms require at least one step', () => {
  assert.throws(
    () => provideMultiStepForm({ initialState: {}, steps: [] }),
    /A multi-step form must define at least one step\./,
  )
})

test('the published layer declares runtime imports and Nuxt host peers', async () => {
  const manifest = JSON.parse(await readFile(resolve('layers/localzet/package.json'), 'utf8'))

  assert.ok(manifest.dependencies['@vueuse/core'])
  assert.ok(manifest.dependencies.defu)

  for (const peer of ['@nuxt/kit', '@nuxt/schema', 'vue', 'vue-router']) {
    assert.ok(manifest.peerDependencies[peer], `Missing peer dependency: ${peer}`)
  }
})
