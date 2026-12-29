import * as React from 'react'
import {createRoot} from 'react-dom/client'
import {flushSync} from 'react-dom'
import {Table,TableHeader,TableBody,TableRow,TableHead,TableCell,Button,Input,Badge,Card,CardHeader,CardTitle,CardDescription,CardContent,CardFooter,Companion,Paw,Queue,Stepper,EmptyState,Skeleton} from './index'

const roots=new WeakMap()
export function mount(node,view){
 let root=roots.get(node)
 if(typeof view==='string'){
   if(root){root.unmount();roots.delete(node)}
   node.innerHTML=view
   return
 }
 if(!root){root=createRoot(node);roots.set(node,root)}
 flushSync(()=>root.render(view))
}
export function text(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
export const badge=(label,tone='plain')=><Badge variant={tone}>{label}</Badge>
export const empty=(title,hint)=><EmptyState title={title} hint={hint}/>
export const queue=(node,items,value)=>mount(node,<Queue items={items} value={value}/>)
// Legacy action cells are pre-escaped by the admin adapter. Public React consumers use TableCell children.
export function table(label,columns,rows,blank='暂无数据'){
 if(!rows.length)return empty(blank,'调整筛选条件，或稍后再来看看。')
 const cls=i=>'jp-'+(columns[i][1]||'value')
 return <Table aria-label={label} key={label}><TableHeader><TableRow>{columns.map(([name],i)=><TableHead key={i} scope="col" className={cls(i)}>{name}</TableHead>)}</TableRow></TableHeader>
 <TableBody>{rows.map(({key,cells},index)=><TableRow key={key??index} data-open={key}>
 {cells.map((html,i)=>React.isValidElement(html)?<TableCell key={i} className={cls(i)}>{html}</TableCell>:<TableCell key={i} className={cls(i)} dangerouslySetInnerHTML={{__html:String(html??'')}}/>)}
 </TableRow>)}</TableBody></Table>
}
export function drawer(node,title,content){
 node.classList.add('jp-drawer')
 node.setAttribute('aria-label',title)
 node.innerHTML='<div class="jp-drawer-head"><h2>'+text(title)+'</h2><button type="button" aria-label="关闭详情">关闭 ×</button></div><div class="jp-body">'+content+'</div>'
 const clear=()=>{if(!node.open)node.replaceChildren()}
 node.onclose=clear
 node.querySelector('button').onclick=()=>{node.close();clear()}
 node.showModal()
 node.scrollTop=0
}
export function loading(node){
 mount(node,<div className="jp-loading" role="status" aria-label="正在加载">{[1,2,3].map(i=><Skeleton key={i}/>)}</div>)
}
export function stamp(node){mount(node,<Paw size={21}/>)}
export function gallery(){
 const $=s=>document.querySelector(s)
 const data=[['#8216','配送异常','同城配送','鲜鸡肉全价猫粮','alert'],['#8215','待接单','到店自提','冻干鸡肉粒','waiting'],['#8214','备货中','全国快递','豆腐猫砂','positive']]
 let filter='',term=''
 function refresh(){
   const result=data.filter(r=>(!filter||r[1]===filter)&&r.join(' ').includes(term))
   queue($('#tabs'),[['','全部',3],...data.map(r=>[r[1],r[1],1]),['售后','售后',0]],filter)
   mount($('#rows'),table('门店任务',[['订单号'],['状态'],['履约方式'],['商品'],['操作','actions']],result.map(r=>({key:r[0],cells:[r[0],badge(r[1],r[4]),r[2],r[3],<Button size="sm" variant="outline">查看详情</Button>]})),filter==='售后'?'当前没有售后申请':'没有匹配的订单'))
 }
 $('#tabs').onclick=e=>{const btn=e.target.closest('button');if(btn){filter=btn.dataset.queue;refresh()}}
 $('#rows').onclick=e=>{const tr=e.target.closest('[data-open]');if(!tr)return;const r=data.find(x=>x[0]===tr.dataset.open);drawer($('#drawer'),'订单 '+r[0],'<h3>'+r[3]+'</h3><p>'+r[1]+' · '+r[2]+'</p><p>示例订单，关闭详情保留列表筛选。</p>')}
 mount($('#search'),<Input type="search" aria-label="搜索订单" placeholder="搜索订单或商品" onInput={e=>{term=e.currentTarget.value.trim();refresh()}}/>)
 refresh()
 const notify=t=>{$('#message').textContent=t;$('#message').animate?.([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:document.documentElement.dataset.motion==='off'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?0:185})}
 function Cart(){
   const [manage,setManage]=React.useState(false),[n,setN]=React.useState(1)
   return <Card><CardHeader><CardTitle>购物车</CardTitle><Button variant="ghost" size="sm" onClick={()=>flushSync(()=>setManage(!manage))}>{manage?'完成':'管理'}</Button></CardHeader>
   <CardContent><div className="jp-product"><div className="jp-tile"><Companion kind="dog"/></div><div><b>鲜鸡肉全价犬粮</b><CardDescription>成犬配方 · 5 kg</CardDescription></div></div>
   <div className="jp-pair"><strong>¥329</strong><Stepper value={n} max={3} onChange={setN}/></div></CardContent>
   <CardFooter className="bar">{manage?<><Button variant="secondary" onClick={()=>notify('示例 · 移入收藏')}>移入收藏</Button><Button variant="destructive" onClick={()=>notify('示例 · 删除前需要确认')}>删除 ({n})</Button></>:<><b>合计 ¥{n*329}</b><Button onClick={()=>notify('示例 · 已选 '+n+' 袋')}><Paw/>去结算</Button></>}</CardFooter></Card>
 }
 mount($('#cart'),<Cart/>)
 function Demo(){
   const [waiting,setWaiting]=React.useState(false),[saved,setSaved]=React.useState(false)
   return <Card><CardHeader><CardTitle>常购清单</CardTitle><Badge variant="waiting">剩余 2 件</Badge></CardHeader>
   <CardContent>{waiting?<><Skeleton/><Skeleton/></>:<div className="jp-product"><div className="jp-tile peach"><Companion/></div><div><b>金枪鱼主食罐</b><CardDescription>85 g × 6 罐</CardDescription></div></div>}
   <p className="jp-note">缺货的规格会保留在上次购买记录中。</p></CardContent>
   <CardFooter><Button variant="outline" onClick={()=>setSaved(!saved)} aria-pressed={saved}>{saved?'♥ 已收藏':'♡ 收藏'}</Button>
   <Button disabled={waiting} onClick={()=>{setWaiting(true);setTimeout(()=>{setWaiting(false);notify('主食罐已加入购物车 · 演示')},850)}}><Paw/>{waiting?'正在加入':'再次加购'}</Button></CardFooter></Card>
 }
 mount($('#repeat'),<Demo/>)
 mount($('#friends'),<><Companion kind="dog"/><Companion/></>)
 mount($('#variants'),<><Button><Paw/>主要操作</Button><Button variant="secondary">次要操作</Button><Button variant="outline">描边按钮</Button><Button variant="destructive">删除</Button><Button disabled>不可用</Button></>)
}
