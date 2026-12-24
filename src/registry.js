import sheet from '../MEASUREMENT.md?raw'

const entries = []
let group
for (const line of sheet.split('\n')) {
  if (line.startsWith('## ')) group = line.slice(3)
  if (!line.startsWith('|') || line.startsWith('|---') || line.startsWith('| Artifact |')) continue
  const cells = line.split('|').slice(1,-1).map(cell => cell.trim().replace(/^`|`$/g, ''))
  const [artifact,key,format,value] = cells
  const link = artifact.match(/^\[([^\]]+)\]\((https:\/\/(?:huggingface\.co|github\.com\/amadeusprotocol\/measure\/releases\/download)\/[^)]+)\)$/)
  const label = link ? link[1] : artifact
  if (artifact.startsWith('[') && !link) throw Error('Invalid download ' + key)
  if (!group || !label || !key || cells.length !== 4 || entries.some(e => e.key === key)
    || !/^[0-9a-f]+$/.test(value) || format !== 'SHA-384' || value.length !== 96)
    throw Error('Invalid registry row ' + line)
  entries.push({group,label,key,format,value,download:link?.[2]})
}
export const registry = {entries}
