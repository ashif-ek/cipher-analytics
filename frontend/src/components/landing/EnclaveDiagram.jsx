import { Database, ChartNoAxesCombined, LockKeyhole } from 'lucide-react';

const face = 'M-171 -10 L-19 -93 Q0 -103 19 -93 L171 -10 Q190 0 171 10 L19 93 Q0 103 -19 93 L-171 10 Q-190 0 -171 -10Z';

function Layer({ y, top, edge, children }) {
  return <g transform={`translate(320 ${y})`}>
    <path d="M-180 0v19q0 5 9 10l152 83q19 10 38 0l152-83q9-5 9-10V0Z" fill={edge} stroke="#243a58"/>
    <path d={face} fill={top} stroke="#455d80"/>
    <path d={face} transform="scale(.94)" fill="none" stroke="white" opacity=".72"/>
    {children}
  </g>;
}

export default function EnclaveDiagram() {
  return (
    <svg className="enclave" viewBox="0 0 640 540" role="img" aria-label="Encrypted records pass through protected computation to produce aggregate results">
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="#7186aa" opacity=".45"/>
        </pattern>
        <radialGradient id="mist">
          <stop stopColor="#c5d6f8"/><stop offset="1" stopColor="#e8eff9" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="glass" x2=".8" y2="1">
          <stop stopColor="white"/><stop offset=".5" stopColor="#e7efff"/><stop offset="1" stopColor="#a4bbdf"/>
        </linearGradient>
        <linearGradient id="metal">
          <stop stopColor="#516888"/><stop offset=".48" stopColor="#233859"/><stop offset=".52" stopColor="#101f38"/><stop offset="1" stopColor="#354e76"/>
        </linearGradient>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
      </defs>
      <ellipse cx="320" cy="270" rx="320" ry="270" fill="url(#mist)"/>
      <rect width="640" height="540" fill="url(#dots)"/>
      <g stroke="#7488a6" fill="none">
        <path strokeDasharray="4 5" d="M27 217 406 10M232 525 614 317M27 335 394 535M248 6 610 204M140 177V360M500 177V360M320 65V476"/>
        <path d="M0 383l97-53 74 40M469 171l74 40 97-53M33 411l66-36 72 39M472 136l68 37 71-39"/>
      </g>
      <path d={face} transform="translate(320 393)" fill="#203555" opacity=".28" filter="url(#soft)"/>
      <Layer y={353} top="#405a82" edge="url(#metal)">
        {Array.from({length:16}, (_,i)=><path key={i} d={`M${-151+i*6} ${24+i*3.28}v10`} stroke="#aabbd4" strokeWidth="2"/>)}
        {[0,1,2].map(i=><circle key={i} cx={125+i*11} cy={41-i*6} r="3" fill="#cddfff"/>)}
      </Layer>
      <Layer y={316} top="url(#glass)" edge="#91aace">
        <g transform="matrix(1 .545 -1 .545 0 0)">
          {Array.from({length:11},(_,i)=><path key={i} d={`M-75 ${i*15-75}h150M${i*15-75} -75v150`} stroke="#667fa4" fill="none"/>)}
        </g>
      </Layer>
      <g transform="translate(320 264)">
        <path d={face} fill="#608cff" filter="url(#soft)" opacity=".6"/>
        <path d="M-117 0v34L0 98l117-64V0" fill="#254d9a"/>
        <path d="M-117 0 0 64v34l-117-64" fill="#3965bb"/>
        <path d="M-117 0 0-64 117 0 0 64Z" fill="#7098e9"/>
        {Array.from({length:13},(_,i)=><path key={i} d={`M-117 ${i*2.5}l117 64 117-64`} fill="none" stroke="#afc8ff" opacity=".65"/>)}
      </g>
      <Layer y={183} top="url(#glass)" edge="url(#metal)">
        <g transform="matrix(1 .545 -1 .545 0 0)">
          <rect x="-66" y="-66" width="132" height="132" rx="28" fill="none" stroke="#819ecc" strokeDasharray="3 4"/>
          <rect x="-50" y="-50" width="100" height="100" rx="20" fill="url(#metal)" stroke="white" strokeWidth="2"/>
          <LockKeyhole x="-27" y="-28" size="54" color="white" strokeWidth="1.8"/>
        </g>
      </Layer>
      {[[24,262,<Database size="22" color="#315a9e"/>,'Private data'],[456,72,<ChartNoAxesCombined size="22" color="#315a9e"/>,'Insights']].map(([x,y,icon,label])=>
        <g key={label} transform={`translate(${x} ${y})`}>
          <rect y="4" width="152" height="46" rx="10" fill="#203858" opacity=".09"/>
          <rect width="152" height="46" rx="10" fill="white" stroke="#c8d3e4"/>
          <g transform="translate(15 12)">{icon}</g>
          <text x="47" y="29" fill="#162949" fontSize="16" fontWeight="600">{label}</text>
        </g>)}
      {[ [97,330],[543,211],[99,375],[540,173] ].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="#436abd" stroke="white" strokeWidth="2"/>)}
    </svg>
  );
}
