import sheet from '../MEASUREMENT.md?raw'

const guest = Number(sheet.match(/Guest (\d+) · AMD Genoa SEV-SNP · SSH enabled · Unsigned registry/)[1])

const snapshot = sheet.match(/^Snapshot: (\d{4}-\d\d-\d\d)/m)[1]
const context_tokens = Number(sheet.match(/^Context tokens: (\d+)/m)[1])
const size = Number(sheet.match(/^Bundle bytes: (\d+)/m)[1])
const lengths = {'SHA-384':96, 'SHA-256':64, REPORT_ID:64, TCB:16}
const entries = []
let group
for (const line of sheet.split('\n')) {
  if (line.startsWith('## ')) group = line.slice(3)
  if (!line.startsWith('|') || line.startsWith('|---') || line.startsWith('| Artifact |')) continue
  const cells = line.split('|').slice(1,-1).map(cell => cell.trim().replace(/^`|`$/g, ''))
  const [label,key,format,value] = cells
  if (!group || !label || !key || cells.length !== 4 || entries.some(e => e.key === key)
    || !/^[0-9a-f]+$/.test(value) || value.length !== lengths[format])
    throw Error('Invalid registry row ' + line)
  entries.push({group,label,key,format,value})
}
export const registry = {snapshot, guest, ssh:true, signed:false, context_tokens, size, entries}
