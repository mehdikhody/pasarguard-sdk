// Starts the e2e panel and makes sure its owner admin exists. Safe to re-run.
import { execFileSync } from 'node:child_process'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

import { PANEL_PASSWORD, PANEL_URL, PANEL_USERNAME } from './env.js'

const cwd = dirname(fileURLToPath(import.meta.url))
const compose = (...args) => execFileSync('docker', ['compose', ...args], { cwd, encoding: 'utf8' })

const login = () =>
  fetch(`${PANEL_URL}/api/admin/token`, {
    method: 'POST',
    body: new URLSearchParams({ username: PANEL_USERNAME, password: PANEL_PASSWORD }),
  }).then(r => r.status)

compose('up', '-d')

let up = false
for (let i = 0; i < 60 && !up; i++) {
  up = await fetch(`${PANEL_URL}/docs`).then(
    r => r.ok,
    () => false
  )
  if (!up) await new Promise(r => setTimeout(r, 1000))
}
if (!up) throw new Error(`panel did not come up at ${PANEL_URL}`)

if ((await login()) !== 200) {
  // A fresh panel has no admin: create the owner through a one-time setup key.
  const key = compose('exec', '-T', 'panel', 'python', 'pasarguard-cli.py', 'generate-temp-key').match(
    /Temp key: *([0-9a-f-]+)/
  )?.[1]
  if (!key) throw new Error('could not generate a setup key')

  const res = await fetch(`${PANEL_URL}/api/setup/owner`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ key, username: PANEL_USERNAME, password: PANEL_PASSWORD }),
  })
  if (res.status !== 201) throw new Error(`owner setup failed: ${res.status} ${await res.text()}`)
  if ((await login()) !== 200) throw new Error('owner created but login failed')
}

console.log(`panel ready at ${PANEL_URL}`)
