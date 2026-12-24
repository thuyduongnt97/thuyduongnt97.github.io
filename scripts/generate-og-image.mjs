// Tạo public/og-image.png (1200×630) từ scripts/og-image.html bằng Edge/Chrome headless.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = join(root, 'scripts', 'og-image.html')
const output = join(root, 'public', 'og-image.png')
const executable = [
  process.env.CV_BROWSER,
  process.env['ProgramFiles(x86)'] && join(process.env['ProgramFiles(x86)'], 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  process.env.ProgramFiles && join(process.env.ProgramFiles, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  process.env.ProgramFiles && join(process.env.ProgramFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
].find((candidate) => candidate && existsSync(candidate))
if (!executable) throw new Error('Install Chrome/Edge or set CV_BROWSER, then run npm run og:image.')

const profile = mkdtempSync(join(tmpdir(), 'portfolio-og-'))
const result = spawnSync(executable, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', `--user-data-dir=${profile}`,
  '--window-size=1200,630', '--virtual-time-budget=4000', `--screenshot=${output}`, pathToFileURL(source).href,
], { stdio: 'ignore', timeout: 60000 })
try { rmSync(profile, { recursive: true, force: true }) } catch { /* profile may still be locked */ }
if (result.status !== 0 || !existsSync(output)) throw new Error('Browser could not capture the OG image.')
console.log(`Created public/og-image.png (${Math.round(statSync(output).size / 1024)} KB).`)
