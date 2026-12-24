import { readFileSync, writeFileSync } from 'node:fs'
import { createHash, verify } from 'node:crypto'
import { build } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

await build()
await build({build:{ssr:'src/Root.jsx', outDir:'dist-server'}})
const {default:App, registry} = await import('./dist-server/Root.js')
const {entries,size,context_tokens} = registry
function pin(key, format = 'SHA-384') {
  const entry = entries.find(e => e.key === key)
  if (entry?.format !== format) throw Error('Invalid or missing ' + key)
  return entry.value
}
const models = ['qwen','muse','qwen-mmproj','muse-mmproj','draft']
const components = Object.fromEntries(models.map(key => [key,pin(key)]))
const bundle = createHash('sha384').update('ama-dual/v1\0')
for (const value of Object.values(components)) bundle.update(Buffer.from(value,'hex'))
if (bundle.digest('hex') !== pin('weights')) throw Error('Model bundle mismatch')
for (const key of ['ark','ask','vcek']) pin(key)
const pins = {
  weights:pin('weights'), size, measurement:pin('measurement'), context_tokens,
  boot:pin('boot','REPORT_ID'), chip:pin('chip'), tcb:pin('tcb','TCB'),
  vcek_key:pin('vcek_key'), image:pin('image'), worker:pin('worker'), components
}

const release = readFileSync('public/release.json')
const signer = readFileSync('public/release.pub')
function checkDigest(key, bytes) {
  if (createHash('sha384').update(bytes).digest('hex') !== pin(key)) throw Error('Digest mismatch for '+key)
}
checkDigest('signer',signer)
checkDigest('release',release)
const publicKey = {key:Buffer.concat([Buffer.from('302a300506032b6570032100','hex'),signer]),type:'spki',format:'der'}
if (!verify(null,release,publicKey,readFileSync('public/release.sig'))) throw Error('Invalid release signature')
const manifest = JSON.parse(release)
if (!manifest.policy.allowed_measurements.includes(pins.measurement) ||
    manifest.context_each !== context_tokens || manifest.size !== size || manifest.model_sha384 !== pins.weights)
  throw Error('Guest profile mismatch')
for (const [key,value] of Object.entries(components))
  if (manifest.components[key] !== value) throw Error('Model mismatch for '+key)
for (const [label,value] of Object.entries(manifest.artifacts))
  if (!entries.some(e=>e.label===label && e.value===value)) throw Error('Artifact mismatch for '+label)
for (const e of entries.filter(e=>e.group==='Boot events'))
  if (!manifest.policy.platform_tables[e.key]?.includes(e.value)) throw Error('Boot event mismatch for '+e.key)
const json = data => JSON.stringify(data,null,2)+'\n'
writeFileSync('dist/pins.json',json(pins))
writeFileSync('dist/registry.json',json(registry))
const html = readFileSync('dist/index.html','utf8')
const markup = renderToString(createElement(App))
if (!html.includes('<div id="root"></div>') || !markup.includes(pins.measurement)) throw Error('SSR failed')
writeFileSync('dist/index.html',html.replace('<div id="root"></div>',()=>'<div id="root">'+markup+'</div>'))
