// Checks every page: front-matter, internal links, anchor headings, TODO placeholders, and secrets.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const docs = join(root, 'src/content/docs')

function walk(dir, exts) {
  const out = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) out.push(...walk(full, exts))
    else if (exts.some((e) => name.endsWith(e))) out.push(full)
  }
  return out
}

const files = walk(docs, ['.md', '.mdx'])

const pages = new Set(
  files.map((f) => {
    const p = '/' + relative(docs, f).replace(/\.mdx?$/, '')
    return p === '/index' ? '/' : p.replace(/\/index$/, '') + '/'
  }),
)

const anchorsOf = (text) =>
  new Set(
    [...text.matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) =>
      m[1]
        .toLowerCase()
        .replace(/`/g, '')
        .replace(/[^\p{L}\p{N}\s-]/gu, '')
        .trim()
        .replace(/\s+/g, '-'),
    ),
  )

const byPage = new Map(
  files.map((f) => [
    '/' + relative(docs, f).replace(/\.mdx?$/, '').replace(/\/index$/, '') + '/',
    readFileSync(f, 'utf8'),
  ]),
)

const SECRET = [
  [/\b[0-9a-f]{64}\b/, 'a 64-character hex string (a key, hash or token)'],
  [/\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\./, 'a JSON web token'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'a private key'],
  [/\b(postgres(ql)?|redis):\/\/[^\s:@]+:[^\s@]+@(?!localhost|127\.0\.0\.1)/, 'a connection string with a password'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'an AWS key'],
]

let problems = 0
const fail = (file, msg) => {
  problems++
  console.error(`${relative(root, file)}: ${msg}`)
}

for (const file of files) {
  const text = readFileSync(file, 'utf8')
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text)
  if (!fm) fail(file, 'missing front-matter')
  else {
    if (!/^title:/m.test(fm[1])) fail(file, 'front-matter has no title')
    if (!/^description:/m.test(fm[1])) fail(file, 'front-matter has no description')
  }
  for (const [re, what] of SECRET) if (re.test(text)) fail(file, `looks like ${what}`)

  for (const m of text.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const [path, anchor] = m[1].split('#')
    const target = path === '/' ? '/' : path.endsWith('/') ? path : path + '/'
    if (!pages.has(target) && !/\.(svg|png|ico|txt)$/.test(path)) fail(file, `broken link ${m[1]}`)
    else if (anchor && byPage.has(target) && !anchorsOf(byPage.get(target)).has(anchor)) {
      fail(file, `link ${m[1]}: no heading "${anchor}" on that page`)
    }
  }
  if (/(^|[^`])\bTODO\b([^`]|$)/.test(text.replace(/`[^`]*`/g, ''))) fail(file, 'contains TODO')
}

if (problems) {
  console.error(`\n${problems} problem(s).`)
  process.exit(1)
}
console.log(`Checked ${files.length} pages: front-matter, links and secrets are clean.`)
