import assert from 'node:assert/strict'
import { test } from 'node:test'
import { provideMultiStepForm } from '../layers/localzet/composables/multi-step-form.ts'

test('multi-step forms require at least one step', () => {
  assert.throws(
    () => provideMultiStepForm({ initialState: {}, steps: [] }),
    /A multi-step form must define at least one step\./,
  )
})
