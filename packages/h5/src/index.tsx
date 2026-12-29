import * as React from 'react'
import {Button} from './button'
export * from './button'
export * from './badge'
export * from './input'
export * from './textarea'
export * from './card'
export * from './skeleton'
export * from './table'

export function Paw({size=18}:{size?:number}){
 return <svg className="jp-paw" aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="currentColor">
   <ellipse cx="5" cy="13" rx="3.3" ry="4.3" transform="rotate(-25 5 13)"/>
   <ellipse cx="12" cy="7" rx="3.4" ry="4.5" transform="rotate(-12 12 7)"/>
   <ellipse cx="21" cy="7" rx="3.4" ry="4.5" transform="rotate(12 21 7)"/>
   <ellipse cx="27" cy="14" rx="3.3" ry="4.3" transform="rotate(25 27 14)"/>
   <path d="M6 24C6 21 12 14 16 14S26 21 26 24Q26 30 19 28Q16 27 13 28Q6 30 6 24"/>
 </svg>
}
export function Companion({kind='cat'}:{kind?:'dog'|'cat'}){
 const dog=kind==='dog'
 return <svg className="jp-friend" aria-hidden="true" viewBox="0 0 144 118">
  <ellipse cx="73" cy="107" rx="54" ry="6" fill="#422b1914"/>
  <g className="jp-nod" stroke="#422e24" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
   {dog?<><path fill="#d28b58" d="M39 30Q63 8 101 27Q127 37 126 72Q125 104 72 104Q17 104 17 71Q17 44 39 30Z"/>
    <path fill="#865031" d="M44 24C29 13 4 46 6 65Q12 83 28 68Z"/><path className="jp-ear" fill="#865031" d="M97 23C118 14 143 53 137 65Q133 78 117 70Z"/>
    <path fill="#fff3dc" stroke="none" d="M65 22Q71 18 81 22L84 54Q90 64 99 69Q116 91 74 102Q28 99 42 72L60 56Z"/></>:<>
    <path fill="#ffcc75" d="M19 54L22 14Q23 7 30 11L55 29Q72 24 90 29L113 12Q123 6 123 19L125 56Q140 102 73 104Q7 105 19 54Z"/>
    <path fill="#ffa487" stroke="none" d="M31 24L45 35L29 43Z M113 25L114 44L99 35Z"/>
    <path fill="none" d="M63 30l2 8m8-10v12m10-10l-2 8M10 68l17 2M9 80l17-4m92-6l16-3m-15 9l16 4"/>
   </>}
   <g fill="#422e24" className="jp-eyes"><ellipse cx="48" cy="60" rx="2.2" ry="4.2"/><ellipse cx="95" cy="60" rx="2.2" ry="4.2"/></g>
   <g stroke="none" fill="#ed9073"><ellipse cx="39" cy="72" rx="8" ry="4"/><ellipse cx="105" cy="72" rx="8" ry="4"/></g>
   <path fill="#422e24" d="M67 67Q72 65 77 67L72 71Z"/>
   <path fill="none" d="M72 71Q68 82 61 76M72 71Q76 82 83 76"/>
   {dog&&<path fill="#ff9982" d="M68 78Q73 94 79 79"/>}
   <g fill="#ffefce"><rect x="25" y="91" width="28" height="17" rx="8"/><rect x="91" y="91" width="28" height="17" rx="8"/></g>
  </g>
 </svg>
}
export function EmptyState({title,hint}:{title:string,hint?:string}){
 return <div className="jp-empty" role="status"><Companion/><b>{title}</b>{hint&&<small>{hint}</small>}</div>
}
export function Stepper({value,min=1,max,onChange}:{value:number,min?:number,max:number,onChange:(n:number)=>void}){
 return <div className="jp-count"><Button type="button" variant="ghost" size="icon" disabled={value<=min} onClick={()=>onChange(value-1)} aria-label="减少数量">−</Button>
 <output key={value}>{value}</output>
 <Button type="button" variant="ghost" size="icon" disabled={value>=max} onClick={()=>onChange(value+1)} aria-label="增加数量">+</Button></div>
}
export function Queue({items,value,onChange}:{items:[string,string,number][],value:string,onChange?:(key:string)=>void}){
 return <>{items.map(([k,label,count])=><Button key={k} type="button" onClick={()=>onChange?.(k)} variant="ghost" aria-pressed={value===k} data-queue={k}>{label}<b key={count}>{count}</b></Button>)}</>
}
