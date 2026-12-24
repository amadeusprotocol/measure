import {useState} from 'react'
import {ArrowUpRight, BookOpen, Cpu, Boxes, Layers, Copy, Search, X, Check, Download} from 'lucide-react'
import {globalState, setGlobalState, wireUpGlobalState} from './state'
import {registry} from './registry'
import Chip from './Chip'
export {registry}

const source = 'https://github.com/amadeusprotocol/measure/blob/main/MEASUREMENT.md'
const groups = [...new Set(registry.entries.map(e=>e.group))]
const icons = {'Official guest images':Layers,'Boot files':Cpu,Models:Boxes}
let feedback
async function copy(entry){
  try {
    await navigator.clipboard.writeText(entry.value)
    setGlobalState({copied:entry.key, error:false})
  } catch {
    setGlobalState({copied:entry.key, error:true})
  }
  clearTimeout(feedback)
  feedback = setTimeout(()=>setGlobalState({copied:null}),1800)
}

function Entry({entry}){
  const active = globalState.copied === entry.key
  return <div className="entry" id={entry.key}>
    <div className="name"><span title={entry.label}>{entry.label}</span>{entry.download && <a className="model-link" href={entry.download} title={"Download "+entry.label} aria-label={'Download '+entry.label}><Download/></a>}</div>
    <small>{entry.format}</small>
    <code title={entry.value}>{entry.value}</code>
    <button className={active?'active':''} onClick={()=>copy(entry)} aria-label={'Copy '+entry.label} title="Copy value">
      {active ? <><span role="status">{globalState.error?'Select manually':'Copied'}</span><Check/></> : <Copy/>}
    </button>
  </div>
}

export default function Root(){
  const [state,set] = useState(globalState)
  wireUpGlobalState(state,set)
  const {query,category} = state
  const visible = registry.entries.filter(e=>(category==='All'||category===e.group)
    && Object.values(e).join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <header><nav>
      <img width="29" height="29" alt="" src="/mark.svg"/>Amadeus <i>/</i><span>Measure</span>
      <a href={source}>GitHub <ArrowUpRight/></a>
      <a className="download" href="/registry.json" download><Download/>Registry JSON</a>
    </nav></header>
    <main>
      <section className="hero">
        <div><b>AMADEUS REGISTRY</b>
          <h1>Measurements &amp; hashes</h1>
          <p>{registry.entries.length} reference values</p>
          <a href="https://github.com/amadeusprotocol/measure/blob/main/DEPLOY.md"><BookOpen/>Deploy a guest</a>
          <a href={source+'#verification'}>Verification guide <ArrowUpRight/></a>
        </div>
        <Chip/>
      </section>
      <div className="search"><Search/>
        <input type="search" aria-label="Search measurements" placeholder="Search by name, hash or identifier" value={query} onChange={e=>setGlobalState({query:e.target.value})}/>
        {query && <button aria-label="Clear search" onClick={()=>setGlobalState({query:''})}><X/></button>}
      </div>
      <div className="tabs">{['All',...groups].map(name=><button key={name} aria-pressed={name===category} onClick={()=>setGlobalState({category:name})}>{name}</button>)}</div>
      {groups.map(group=>{
        const rows=visible.filter(e=>e.group===group)
        const Icon=icons[group]||Layers
        return rows.length>0 && <section className="sheet" key={group}>
          <h2><Icon/>{group}<span>{rows.length}</span></h2>
          {group==='Official guest images' && <p className="note">Includes Cloud Hypervisor and boot files. <strong>Weights are separate.</strong> Attach <span>weights.raw</span> read-only or build it from the five model downloads. <a href="https://github.com/amadeusprotocol/measure/blob/main/DEPLOY.md">Setup guide <ArrowUpRight/></a></p>}
          {rows.map(entry=><Entry entry={entry} key={entry.key}/>)}
        </section>
      })}
      {!visible.length && <p>No matching measurements. <button onClick={()=>setGlobalState({query:'',category:'All'})}>Clear filters</button></p>}
      <footer><a href="/release.json">Signed manifest</a><a href={source}>MEASUREMENT.md <ArrowUpRight/></a></footer>
    </main>
  </>
}
