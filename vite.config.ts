/// <reference types="vitest/config" />
import { execSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { phoneFixRules } from './scripts/phoneFixRules.ts'

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string
  /** The oldest Android app (APK) these files run in. Raise it when android/ or a Capacitor plugin changes. */
  config: { minNativeVersion: string }
}

interface Stamp {
  /** When the build was made, as an ISO time. */
  time: string
  /** The commit's short id, or "dev". */
  commit: string
  /** time and commit as one name that sorts by time, such as 20261217T095204-f775d11. The Android app keeps each build's files in a folder of this name. */
  build: string
}

/** When and from which commit this build was made: shown in "App and updates", and compared with version.json. */
function buildStamp(): Stamp {
  let commit = (process.env.GITHUB_SHA ?? '').slice(0, 7)
  if (!commit) {
    try {
      commit = execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
    } catch {
      commit = 'dev'
    }
  }
  const time = new Date().toISOString()
  return { time, commit, build: `${time.replace(/[-:]/g, '').slice(0, 15)}-${commit}` }
}

/**
 * Writes version.json next to index.html (HANDOVER "App and updates", "Android app"): the build's
 * stamp, the app version, the oldest Android app it runs in, and every file with its size and
 * fingerprint. "Check for a new version" compares the stamp; the Android app downloads the files
 * whose fingerprint changed and copies the rest from the files it already has.
 */
function versionFile(stamp: Stamp): Plugin {
  let outDir = 'dist'
  return {
    name: 'version-file',
    apply: 'build',
    configResolved(c) {
      outDir = resolve(c.root, c.build.outDir)
    },
    closeBundle() {
      const files: string[] = []
      const walk = (dir: string) => {
        for (const name of readdirSync(dir)) {
          const p = join(dir, name)
          if (statSync(p).isDirectory()) walk(p)
          else files.push(relative(outDir, p).split('\\').join('/'))
        }
      }
      walk(outDir)
      const list = files.filter((f) => f !== 'version.json' && !f.endsWith('.map')).sort()
      const manifest = {
        ...stamp,
        version: pkg.version,
        minNative: pkg.config.minNativeVersion,
        files: list.map((f) => {
          const body = readFileSync(join(outDir, f))
          return { path: f, size: body.length, hash: createHash('sha256').update(body).digest('hex').slice(0, 16) }
        }),
      }
      writeFileSync(join(outDir, 'version.json'), JSON.stringify(manifest) + '\n')
    },
  }
}

const stamp = buildStamp()

// https://vite.dev/config/
// base './' keeps asset paths relative, so the build works on GitHub Pages
// (served from /Destiny-Atlas/) and on any other static host.
export default defineConfig({
  base: './',
  define: { __BUILD__: JSON.stringify(stamp) },
  plugins: [react(), versionFile(stamp)],
  // Workers are modules (they are started as such), so an art that loads on its own is a file of its own there too.
  worker: { format: 'es' },
  css: { postcss: { plugins: [phoneFixRules()] } },
  // Several Thai and golden tests read hundreds of charts. On the 4-core CI runner they take
  // about 5 s, right at Vitest's default limit, so they failed by chance. 30 s gives room.
  test: { testTimeout: 30_000, setupFiles: ['./src/testSetup.ts'] },
})
