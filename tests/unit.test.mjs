import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { test } from 'node:test'
import { provideMultiStepForm } from '../layers/localzet/composables/multi-step-form.ts'
import { stripHtmlComments } from '../layers/localzet/modules/purge-comments.ts'

test('HTML comments are removed across lines and an unclosed comment removes the remainder', () => {
  assert.equal(stripHtmlComments('<p>keep</p><!-- first\nsecond -->tail<!--open').code, '<p>keep</p>tail')
})

test('comment removal repeats when deleting a comment forms another comment opener', () => {
  const result = stripHtmlComments('<!<!--remove-->--')

  assert.equal(result.code, '')
  assert.ok(result.ranges.length > 0)
})

test('comment removal returns original source ranges suitable for sourcemaps', () => {
  const source = 'before<!--one-->middle<!--two-->after'
  const result = stripHtmlComments(source)
  let rebuilt = source

  for (const range of result.ranges.toReversed()) {
    rebuilt = rebuilt.slice(0, range.start) + rebuilt.slice(range.end)
  }

  assert.equal(rebuilt, result.code)
  assert.equal(result.code, 'beforemiddleafter')
})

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
