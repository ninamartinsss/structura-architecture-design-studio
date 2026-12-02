'use client';
import {useEffect,useState} from 'react';
import {ReactFlow,Background,Controls,MiniMap,applyNodeChanges,applyEdgeChanges,addEdge} from '@xyflow/react';
import {initial,restore,serialize,requirement,decision,required,type Workspace,type Requirement,type Decision} from '../lib/model';
const KEY='structura.workspace.v1';
export default function Page(){
 const [w,setW]=useState<Workspace>(initial);
 const [ready,setReady]=useState(false);
 const [notice,setNotice]=useState('');
 const [label,setLabel]=useState('');
 const [title,setTitle]=useState('');
 const [kind,setKind]=useState<Requirement['kind']>('Functional');
 const [adr,setAdr]=useState('');
 const [context,setContext]=useState('');
 const [choice,setChoice]=useState('');
 const [status,setStatus]=useState<Decision['status']>('Proposed');
 useEffect(()=>{try{setW(restore(localStorage.getItem(KEY)));}catch{setNotice('Storage unavailable');}setReady(true);},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,serialize(w));}catch{setNotice('Unable to save locally; export a backup.');}},[w,ready]);
 function action(fn:()=>void){try{fn();setNotice('');}catch(e){setNotice(String(e));}}
 function download(){const url=URL.createObjectURL(new Blob([serialize(w)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='structura.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <main><header><div><small>ENGINEERING WORKSPACE</small><h1>STRUCTURA</h1><p>Architecture Design Studio</p></div><button onClick={download}>Export JSON</button></header>
 <div className="stats"><span>{w.requirements.length} requirements</span><span>{w.decisions.length} decisions</span><span>{w.nodes.length} components</span></div>
 <p role="status">{notice}</p>
 <section><h2>System diagram</h2><form onSubmit={e=>{e.preventDefault();action(()=>{const name=required(label);const id=crypto.randomUUID();setW(s=>({...s,nodes:[...s.nodes,{id,position:{x:80+s.nodes.length*35,y:220},data:{label:name}}]}));setLabel('');});}}><input aria-label="Component name" placeholder="API, database, queue…" value={label} onChange={e=>setLabel(e.target.value)} required/><button>Add component</button></form>
 <div className="canvas"><ReactFlow nodes={w.nodes} edges={w.edges} onNodesChange={changes=>setW(s=>{const nodes=applyNodeChanges(changes,s.nodes);const ids=new Set(nodes.map(n=>n.id));return {...s,nodes,edges:s.edges.filter(e=>ids.has(e.source)&&ids.has(e.target))};})} onEdgesChange={changes=>setW(s=>({...s,edges:applyEdgeChanges(changes,s.edges)}))} onConnect={c=>setW(s=>({...s,edges:addEdge(c,s.edges)}))} fitView><Background/><Controls/><MiniMap/></ReactFlow></div></section>
 <div className="columns"><section><h2>Requirements</h2><form onSubmit={e=>{e.preventDefault();action(()=>{const item=requirement(crypto.randomUUID(),title,kind);setW(s=>({...s,requirements:[...s.requirements,item]}));setTitle('');});}}><input aria-label="Requirement title" placeholder="Requirement" value={title} onChange={e=>setTitle(e.target.value)} required/><select aria-label="Requirement type" value={kind} onChange={e=>setKind(e.target.value as Requirement['kind'])}><option>Functional</option><option>Non-functional</option></select><button>Add requirement</button></form>{w.requirements.map(x=><article key={x.id}><small>{x.kind}</small><h3>{x.title}</h3><button onClick={()=>setW(s=>({...s,requirements:s.requirements.filter(i=>i.id!==x.id)}))}>Remove</button></article>)}</section>
 <section><h2>Architecture decisions</h2><form onSubmit={e=>{e.preventDefault();action(()=>{const item=decision(crypto.randomUUID(),adr,context,choice,status);setW(s=>({...s,decisions:[...s.decisions,item]}));setAdr('');setContext('');setChoice('');});}}><input aria-label="Decision title" placeholder="ADR title" value={adr} onChange={e=>setAdr(e.target.value)} required/><textarea aria-label="Context" placeholder="Context and trade-offs" value={context} onChange={e=>setContext(e.target.value)} required/><textarea aria-label="Decision" placeholder="Decision" value={choice} onChange={e=>setChoice(e.target.value)} required/><select aria-label="Decision status" value={status} onChange={e=>setStatus(e.target.value as Decision['status'])}><option>Proposed</option><option>Accepted</option><option>Superseded</option></select><button>Add ADR</button></form>{w.decisions.map(x=><article key={x.id}><small>{x.status}</small><h3>{x.title}</h3><p>{x.context}</p><p>{x.decision}</p><button onClick={()=>setW(s=>({...s,decisions:s.decisions.filter(i=>i.id!==x.id)}))}>Remove</button></article>)}</section></div></main>;
}
