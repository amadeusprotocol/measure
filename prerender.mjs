import { readFileSync, writeFileSync } from 'node:fs'
import { createHash, verify } from 'node:crypto'
import { build } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

await build()
await build({build:{ssr:'src/Root.jsx', outDir:'dist-server'}})
const {default:App, registry} = await import('./dist-server/Root.js')
const {entries} = registry
function pin(key, format = 'SHA-384') {
  const entry = entries.find(e => e.key === key)
  if (entry?.format !== format) throw Error('Invalid or missing ' + key)
  return entry.value
}
const models = ['qwen','muse','qwen-mmproj','muse-mmproj','draft']
const components = Object.fromEntries(models.map(key => [key,pin(key)]))
const bundle = createHash('sha384').update('ama-dual/v1\0')
for (const value of Object.values(components)) bundle.update(Buffer.from(value,'hex'))
const release = readFileSync('public/release.json')
const signer = readFileSync('public/release.pub')
const expected = '37fbc5ec8dcb6a28768a88ddf070b9444f72b27841d92ff01ce0c4b45b429c53e6faf786db2b347629b4a44ba67a6acb'
if (createHash('sha384').update(signer).digest('hex') !== expected) throw Error('Unexpected release signer')
const publicKey = {key:Buffer.concat([Buffer.from('302a300506032b6570032100','hex'),signer]),type:'spki',format:'der'}
if (!verify(null,release,publicKey,readFileSync('public/release.sig'))) throw Error('Invalid release signature')
const manifest = JSON.parse(release)
const pool = JSON.parse(readFileSync('public/pool.json'))
const snapshot = JSON.parse(readFileSync('public/pins.json'))
if (Object.keys(pool).sort().join(',') !== 'measurement,weights'
    || pool.measurement !== manifest.policy.allowed_measurements[0]
    || pool.weights !== manifest.model_sha384
    || snapshot.measurement !== pool.measurement || snapshot.weights !== pool.weights
    || snapshot.image !== manifest.artifacts['initrd.gz']
    || snapshot.worker !== manifest.artifacts['root/ama-worker'])
  throw Error('Pool or client pins differ from the signed release')
if (bundle.digest('hex') !== manifest.model_sha384) throw Error('Model bundle mismatch')
for (const key of models)
  if (manifest.components[key] !== pin(key)) throw Error('Model mismatch for '+key)
for (const key of ['vmlinuz','stage0.igvm'])
  if (manifest.artifacts[key] !== pin(key)) throw Error('Boot file mismatch for '+key)
if (!entries.some(e => e.group === 'Official guest images') || entries.some(e => !e.download))
  throw Error('Missing image or download')
const json = data => JSON.stringify(data,null,2)+'\n'
writeFileSync('dist/registry.json',json(registry))
const html = readFileSync('dist/index.html','utf8')
const markup = renderToString(createElement(App))
if (!html.includes('<div id="root"></div>') || !entries.every(e => markup.includes(e.value))) throw Error('SSR failed')
writeFileSync('dist/index.html',html.replace('<div id="root"></div>',()=>'<div id="root">'+markup+'</div>'))
