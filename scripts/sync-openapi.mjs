import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import openapiTS, { astToString } from 'openapi-typescript'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const OPENAPI_DIR = path.join(ROOT_DIR, 'openapi')
const SPEC_PATH = path.join(OPENAPI_DIR, 'openapi.json')
const META_PATH = path.join(OPENAPI_DIR, 'meta.json')
const GENERATED_DIR = path.join(ROOT_DIR, 'src', 'schema')
const OPENAPI_DTS_PATH = path.join(GENERATED_DIR, 'openapi.d.ts')

const HTTP_METHODS = ['get', 'post', 'put', 'patch', 'delete', 'head']
const HEADER_COMMENT = '// Auto-generated from openapi/openapi.json by scripts/sync-openapi.mjs — DO NOT EDIT.\n\n'
const EXPORT_PY =
  "import os, json, importlib; os.environ['ROLE']='all-in-one'; print(json.dumps(importlib.import_module('app.app_factory').create_app().openapi()))"

function parseArgs(argv) {
  let local = false
  let check = false
  let tag = null
  let image = null
  let customUrl = null
  let positionalTagSet = false

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--local') {
      local = true
    } else if (arg === '--check') {
      check = true
    } else if (arg === '--tag') {
      const next = argv[++i]
      if (!next) throw new Error('Missing value for --tag')
      tag = next
    } else if (arg === '--image') {
      const next = argv[++i]
      if (!next) throw new Error('Missing value for --image')
      image = next
    } else if (arg === '--url') {
      const next = argv[++i]
      if (!next) throw new Error('Missing value for --url')
      customUrl = next
    } else if (!arg.startsWith('-') && !positionalTagSet) {
      tag = arg
      positionalTagSet = true
    } else {
      throw new Error(`Unknown argument: ${arg}`)
    }
  }

  return { local, check, tag, image, customUrl }
}

function normalizeEol(text) {
  return text.replace(/\r\n/g, '\n')
}

function collectOperations(spec) {
  const ops = new Set()
  const paths = spec.paths ?? {}
  for (const [routePath, pathItem] of Object.entries(paths)) {
    if (!pathItem || typeof pathItem !== 'object') continue
    for (const method of HTTP_METHODS) {
      if (pathItem[method]) {
        ops.add(`${method.toUpperCase()} ${routePath}`)
      }
    }
  }
  return ops
}

function collectSchemas(spec) {
  const schemas = spec.components?.schemas ?? {}
  return new Set(Object.keys(schemas))
}

function computeStats(spec) {
  return {
    openapiVersion: String(spec.openapi ?? 'unknown'),
    apiVersion: String(spec.info?.version ?? 'unknown'),
    pathCount: Object.keys(spec.paths ?? {}).length,
    operationCount: collectOperations(spec).size,
    schemaCount: collectSchemas(spec).size,
  }
}

function diffSpecs(oldSpec, newSpec) {
  const oldOps = collectOperations(oldSpec)
  const newOps = collectOperations(newSpec)
  const oldSchemas = collectSchemas(oldSpec)
  const newSchemas = collectSchemas(newSpec)

  return {
    addedOps: [...newOps].filter(op => !oldOps.has(op)).sort(),
    removedOps: [...oldOps].filter(op => !newOps.has(op)).sort(),
    addedSchemas: [...newSchemas].filter(s => !oldSchemas.has(s)).sort(),
    removedSchemas: [...oldSchemas].filter(s => !newSchemas.has(s)).sort(),
  }
}

function printDiffList(label, items) {
  if (items.length === 0) return
  console.log(`  ${label} (${items.length}):`)
  for (const item of items.slice(0, 20)) {
    console.log(`    - ${item}`)
  }
  if (items.length > 20) {
    console.log(`    ... and ${items.length - 20} more`)
  }
}

async function resolveLatestTag() {
  const res = await fetch('https://api.github.com/repos/PasarGuard/panel/releases/latest', {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'pasarguard-sdk-sync-script' },
  })
  if (!res.ok) {
    throw new Error(`Failed to resolve latest PasarGuard/panel release: HTTP ${res.status} ${res.statusText}`)
  }
  const data = await res.json()
  if (typeof data?.tag_name !== 'string' || !data.tag_name) {
    throw new Error('Latest release response did not include tag_name. Pass --tag or --image explicitly.')
  }
  return data.tag_name
}

async function loadRemoteSpec(args) {
  if (args.customUrl) {
    console.log(`Fetching OpenAPI spec from ${args.customUrl} ...`)
    const response = await fetch(args.customUrl, {
      headers: { Accept: 'application/json', 'User-Agent': 'pasarguard-sdk-sync-script' },
    })
    if (!response.ok) {
      throw new Error(`Failed to fetch OpenAPI spec: HTTP ${response.status} ${response.statusText}`)
    }
    return { spec: await response.json(), source: args.customUrl, tag: args.tag }
  }

  const tag = args.image ? args.tag : (args.tag ?? (await resolveLatestTag()))
  const image = args.image ?? `pasarguard/panel:${tag}`
  console.log(`Exporting OpenAPI spec from Docker image ${image} ...`)
  const stdout = execFileSync('docker', ['run', '--rm', '--entrypoint', 'python', image, '-c', EXPORT_PY], {
    encoding: 'utf8',
    maxBuffer: 50 * 1024 * 1024,
  })
  return { spec: JSON.parse(stdout), source: image, tag }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  let spec
  let diffReport = null

  if (args.local) {
    if (!existsSync(SPEC_PATH)) {
      throw new Error(`Missing local OpenAPI snapshot at ${SPEC_PATH}. Run npm run sync:api first.`)
    }
    spec = JSON.parse(await readFile(SPEC_PATH, 'utf8'))
  } else {
    const loaded = await loadRemoteSpec(args)
    spec = loaded.spec

    if (existsSync(SPEC_PATH)) {
      const previousSpec = JSON.parse(await readFile(SPEC_PATH, 'utf8'))
      diffReport = diffSpecs(previousSpec, spec)
    }

    if (!args.check) {
      const stats = computeStats(spec)
      const meta = {
        source: loaded.source,
        tag: loaded.tag,
        ...stats,
        syncedAt: new Date().toISOString(),
      }
      await mkdir(OPENAPI_DIR, { recursive: true })
      await writeFile(SPEC_PATH, `${JSON.stringify(spec, null, 2)}\n`, 'utf8')
      await writeFile(META_PATH, `${JSON.stringify(meta, null, 2)}\n`, 'utf8')
    }
  }

  const ast = await openapiTS(spec)
  const dtsContent = normalizeEol(`${HEADER_COMMENT}${astToString(ast)}`)
  const stats = computeStats(spec)

  if (args.check) {
    const currentDts = existsSync(OPENAPI_DTS_PATH) ? normalizeEol(await readFile(OPENAPI_DTS_PATH, 'utf8')) : null
    if (currentDts !== dtsContent) {
      console.error(`Generated OpenAPI file is out of date: ${path.relative(ROOT_DIR, OPENAPI_DTS_PATH)}`)
      console.error('Run `npm run generate:api` to regenerate it.')
      process.exitCode = 1
      return
    }
    console.log(
      `OpenAPI check passed (${stats.pathCount} paths, ${stats.operationCount} operations, ${stats.schemaCount} schemas).`
    )
    return
  }

  await mkdir(GENERATED_DIR, { recursive: true })
  await writeFile(OPENAPI_DTS_PATH, dtsContent, 'utf8')

  console.log(
    `Generated OpenAPI types: ${stats.pathCount} paths, ${stats.operationCount} operations, ${stats.schemaCount} schemas.`
  )

  if (diffReport) {
    const totalChanges =
      diffReport.addedOps.length +
      diffReport.removedOps.length +
      diffReport.addedSchemas.length +
      diffReport.removedSchemas.length
    if (totalChanges === 0) {
      console.log('Diff vs previous snapshot: no added/removed operations or schemas.')
    } else {
      console.log('Diff vs previous snapshot:')
      printDiffList('Added operations', diffReport.addedOps)
      printDiffList('Removed operations', diffReport.removedOps)
      printDiffList('Added schemas', diffReport.addedSchemas)
      printDiffList('Removed schemas', diffReport.removedSchemas)
    }
  }
}

main().catch(err => {
  console.error(err instanceof Error ? err.message : err)
  process.exitCode = 1
})
