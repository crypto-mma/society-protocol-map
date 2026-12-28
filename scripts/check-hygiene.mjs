import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { homedir, userInfo } from 'node:os'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { CLAIM_RULES, SAFETY_RULES, violations } from './hygiene-rules.mjs'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))

const BINARY = new Set(['.png', '.woff', '.woff2'])
// These two spell out the forbidden wording in order to detect it.
const RULE_FILES = new Set(['scripts/hygiene-rules.mjs', 'tests/hygiene.test.ts'])
const READER_FACING = /^(?:README\.md|index\.html|src\/|dist\/index\.html)/

const repoFiles = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8' })
  .split('\0')
  .filter((file) => file && existsSync(file))
const distFiles = existsSync('dist')
  ? readdirSync('dist', { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => join(entry.parentPath, entry.name))
  : []

// Read from this machine at run time, so the names never appear in the repository.
const user = userInfo().username
const home = homedir()
const machineRules = [
  { name: 'this machine home path', test: (text) => (text.includes(home) ? home : null) },
  {
    name: 'this machine username',
    test: (text) => new RegExp(`\\b${user.replace(/\W/g, '\\$&')}\\b`, 'i').exec(text)?.[0] ?? null,
  },
]

const problems = []
let checked = 0
for (const file of [...repoFiles, ...distFiles]) {
  // PNG text chunks and font names can carry paths too, so binaries get the machine rules.
  const binary = BINARY.has(extname(file))
  const text = readFileSync(file, binary ? 'latin1' : 'utf8')
  const rules = [...machineRules]
  if (!binary && !RULE_FILES.has(file)) rules.push(...SAFETY_RULES)
  if (!binary && READER_FACING.test(file)) rules.push(...CLAIM_RULES)
  for (const problem of violations(text, rules)) problems.push(`${file}: ${problem}`)
  checked++
}

if (distFiles.length === 0) problems.push('dist/ is missing. Run npm run build first.')

if (problems.length > 0) {
  console.error(`Hygiene check failed:\n${problems.map((p) => `  ${p}`).join('\n')}`)
  process.exit(1)
}
console.log(`Hygiene check passed: ${checked} files (${repoFiles.length} in the repository, ${distFiles.length} in dist).`)
