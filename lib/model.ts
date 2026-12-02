import type { Node, Edge } from '@xyflow/react';
export type Requirement = {id:string; title:string; kind:'Functional'|'Non-functional'};
export type Decision = {id:string; title:string; context:string; decision:string; status:'Proposed'|'Accepted'|'Superseded'};
export type Workspace = {version:1; requirements:Requirement[]; decisions:Decision[]; nodes:Node[]; edges:Edge[]};
export function initial():Workspace {return {version:1,requirements:[],decisions:[],nodes:[{id:'client',position:{x:40,y:100},data:{label:'Client'}},{id:'api',position:{x:300,y:100},data:{label:'API'}}],edges:[{id:'client-api',source:'client',target:'api'}]};}
export function required(value:string):string {const clean=value.trim();if(!clean)throw new Error('Required field');return clean;}
export function requirement(id:string,title:string,kind:Requirement['kind']):Requirement {return {id,title:required(title),kind};}
export function decision(id:string,title:string,context:string,choice:string,status:Decision['status']):Decision {return {id,title:required(title),context:required(context),decision:required(choice),status};}
export function serialize(workspace:Workspace):string{return JSON.stringify(workspace,null,2);}
export function restore(raw:string|null):Workspace {try{if(!raw)return initial();const w=JSON.parse(raw);if(w.version!==1||!['requirements','decisions','nodes','edges'].every(k=>Array.isArray(w[k])))return initial();return w;}catch{return initial();}}
