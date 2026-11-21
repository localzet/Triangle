import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { test } from 'node:test'

test('the production server renders the starter page over HTTP', async (t) => {
  const server = spawn(process.execPath, [resolve('app/.output/server/index.mjs')], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      HOST: '127.0.0.1',
      NITRO_HOST: '127.0.0.1',
      NITRO_PORT: '0',
      PORT: '0',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let output = ''
  let port
  const captureOutput = (chunk) => {
    output += chunk
    const match = output.match(/Listening on http:\/\/127\.0\.0\.1:(\d+)/)
    if (match) {
      port = Number(match[1])
    }
  }

  server.stdout.setEncoding('utf8').on('data', captureOutput)
  server.stderr.setEncoding('utf8').on('data', captureOutput)

  t.after(async () => {
    if (server.exitCode === null) {
      server.kill('SIGTERM')
      await Promise.race([
        new Promise(resolve => server.once('exit', resolve)),
        delay(3_000),
      ])
    }
  })

  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (server.exitCode !== null) {
      assert.fail(`Production server exited before becoming ready. ${output}`)
    }

    if (port) {
      break
    }

    await delay(250)
  }

  assert.ok(port, `Production server did not report its bound port. ${output}`)

  const response = await fetch(`http://127.0.0.1:${port}/`, {
    signal: AbortSignal.timeout(10_000),
  })
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type') ?? '', /text\/html/i)

  const html = await response.text()
  assert.match(html, /Triangle Quick Starter/)
})
