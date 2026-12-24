const ticks = Array.from({length:17}, (_,i)=>i*8+7)
export default function Chip(){
  return <svg className="chip" viewBox="0 0 510 254" aria-hidden="true">
    <defs>
      <linearGradient id="face" x2="1" y2="1">
        <stop stopColor="#fff"/><stop offset="1" stopColor="#d8ceff"/>
      </linearGradient>
      <linearGradient id="edge">
        <stop stopColor="#a793fd"/><stop offset=".49" stopColor="#8064ee"/>
        <stop offset=".5" stopColor="#5136b7"/><stop offset="1" stopColor="#7d5bfa"/>
      </linearGradient>
      <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 16V0H16" fill="none" stroke="#b6a7f6"/></pattern>
      <g id="board">
        <path d="M-137 0v10L0 80l137-70V0" fill="url(#edge)" stroke="#6746da"/>
        <path d="M-137 0 0-70 137 0 0 70Z" fill="url(#face)" stroke="#8263ef"/>
        <path d="M-126 0 0-64 126 0 0 64Z" fill="none" stroke="#ae9afa"/>
      </g>
      <g id="traces" fill="none" stroke="#aa94ff">
        {[-2,-1,0,1,2].map((i)=> <g key={i} transform={`translate(${i*14} ${-7*i})`}>
          <path d="M70 35l62 31h48l37 19"/><circle cx="217" cy="85" r="3" fill="#fff"/>
        </g>)}
        <path d="M110 0h65l42 21h42M166 0l50-25h40"/><circle cx="216" cy="-25" r="3" fill="#7453ee"/>
      </g>
    </defs>
    <g transform="translate(255 125)">
      <use href="#traces"/><use href="#traces" transform="scale(-1 1)"/>
      <use href="#traces" transform="rotate(180)"/><use href="#traces" transform="scale(1 -1)"/>
      <use href="#board" y="38"/>
      <use href="#board" y="12"/>
      <g transform="translate(0 -20)">
        <use href="#board"/>
        <g transform="matrix(.84 .43 -.84 .43 0 -61)">
          <rect width="142" height="142" fill="url(#grid)"/>
          {ticks.map(t=><path key={t} d={`M${t} 2v18M${t} 122v18M2 ${t}h18M122 ${t}h18`} stroke="#7351ec" strokeWidth="2"/>)}
          <rect x="15" y="15" width="112" height="112" rx="8" fill="#4931ad"/>
        </g>
        <path d="M-90 0v-18L0 28l90-46V0L0 46Z" fill="url(#edge)"/>
        <path d="M-90-18 0-64 90-18 0 28Z" fill="#7250f3" stroke="#5231ce"/>
        <path d="M-80-18 0-59 80-18 0 23Z" fill="none" stroke="#b1a2ff"/>
        <path d="M-32-18 0-34 32-18 0-2Z M-32-11 0 5 32-11" fill="none" stroke="white" strokeWidth="4"/>
        <path d="M-18-18 0-27 18-18 0-9Z" fill="white"/>
      </g>
    </g>
  </svg>
}
