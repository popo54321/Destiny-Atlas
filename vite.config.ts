/// <reference types="vitest/config" />
import { execSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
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
 * Puts the stamp in index.html, not in a script: a script's name comes from its content, so a time
 * inside one gives every file that imports it a new name, and people download them all again.
 */
const stampInPage = (stamp: Stamp): Plugin => ({
  name: 'stamp-in-page',
  apply: 'build',
  transformIndexHtml: () => [{ tag: 'script', children: `var __BUILD__=${JSON.stringify(stamp)}`, injectTo: 'head-prepend' }],
})

/**
 * Writes version.json next to index.html (HANDOVER "App and updates", "Android app"): the build's
 * stamp, the app version, the oldest Android app it runs in, about how much a phone downloads for
 * all of it, and every file with its size and fingerprint. "Check for a new version" compares the
 * stamp; the Android app and the offline worker (public/sw.js) download the files whose fingerprint
 * changed and keep the rest.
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
      rmSync(join(outDir, 'importmap.json'), { force: true }) // index.html holds it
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
      let zipped = 0
      const entries = list.map((f) => {
        const body = readFileSync(join(outDir, f))
        zipped += /\.(png|woff2)$/.test(f) ? body.length : gzipSync(body).length
        return { path: f, size: body.length, hash: createHash('sha256').update(body).digest('hex').slice(0, 16) }
      })
      const manifest = { ...stamp, version: pkg.version, minNative: pkg.config.minNativeVersion, zipped, files: entries }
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
  build: {
    // A map in index.html says which file each part of the app is, so a changed file gives no new name to
    // the files that import it. Without it a changed word made people download 200 files again. Browsers
    // that don't know such maps (Safari before 16.4) couldn't start the app before either.
    chunkImportMap: true,
    // The libraries change far less often than the app's own code around them.
    // The styles are one sheet, in the order of src/styles.ts: split, a shared part's sheet came before index.css and lost to it.
    rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'styles', test: /\.css$/ }, { name: 'libs', test: /node_modules[\\/](react-dom|lunar-typescript|astronomy-engine|suriyayatra)[\\/]/ }] } } },
  },
  plugins: [react(), stampInPage(stamp), versionFile(stamp)],
  // Workers are modules (they are started as such), so an art that loads on its own is a file of its own there too.
  worker: { format: 'es' },
  css: { postcss: { plugins: [phoneFixRules()] } },
  // Several Thai and golden tests read hundreds of charts. On the 4-core CI runner they take
  // about 5 s, right at Vitest's default limit, so they failed by chance. 30 s gives room.
  // The clock's zone is world time on every machine; tests about other zones set their own.
  test: { testTimeout: 30_000, setupFiles: ['./src/testSetup.ts'], env: { TZ: 'UTC' } },
})
