const token=process.env.STORYBLOK_MANAGEMENT_TOKEN?.trim()
if(!token) throw Error('Missing STORYBLOK_MANAGEMENT_TOKEN')
const base='https://mapi.storyblok.com/v1/spaces/297525135507248/components'
async function api(path='',method='GET',component){
  await new Promise(resolve=>setTimeout(resolve,1500))
  const response=await fetch(base+path,{method,redirect:'error',headers:{Authorization:token,'Content-Type':'application/json'},body:component?JSON.stringify({component}):undefined})
  if(!response.ok)throw Error(method+' components '+path+' returned '+response.status)
  return response.json()
}
const text={type:'text',required:true},area={type:'textarea',required:true}
const list={heading:text,lines:{...area,description:'One item per line'}}
const definitions={
 case_chapter:['Section intro',{heading:text,text:area}],
 case_steps:['Numbered list',list],
 case_findings:['Bullet list',list],
 case_quote:['Quote',{text:area,credit:{type:'text'}}],
 case_facts:['Project details',{lines:{...area,description:'One row per line, for example Role | Product Designer'}}],
 case_compare:['Two text columns',{left_heading:text,left_text:area,right_heading:text,right_text:area}],
 case_gallery:['Media gallery',{layout:{type:'option',options:[['Equal columns','even'],['Wide left','wide'],['Wide right','tall'],['Three columns','three'],['Full width stack','stack']].map(([name,value])=>({name,value}))},items:{type:'bloks',restrict_components:true,component_whitelist:['media'],required:true,minimum:1}}],
 case_media_left:['Media left, text right',{heading:text,text:area,asset:{type:'asset',filetypes:['images','videos'],required:true},alt:text,caption:{type:'text'}}],
 case_metric:['Featured result',{value:text,label:text}]
}
const get=async()=> (await api('?per_page=100')).components
const components=await get()
const root=components.find(c=>c.name==='case_study')
if(root?.schema.body?.type!=='bloks'||!components.some(c=>c.name==='media'))throw Error('Missing case_study body or media')
for(const [name,[display_name,schema]] of Object.entries(definitions)){
 const existing=components.find(c=>c.name===name)
 if(existing){
   if(!existing.is_nestable||Object.keys(schema).some(k=>existing.schema[k]?.type!==schema[k].type))throw Error('Incompatible '+name)
   continue
 }
 await api('','POST',{name,display_name,schema,is_root:false,is_nestable:true})
 console.log('Created',name)
}
const {component}=await api('/'+root.id)
const body=component.schema.body
if(body.restrict_components){
 const allowed=body.component_whitelist||[]
 if(!allowed.includes('media'))throw Error('Review case body restrictions')
 const names=[...new Set([...allowed,...Object.keys(definitions)])]
 if(names.length!==allowed.length){
   body.component_whitelist=names
   await api('/'+root.id,'PUT',{name:component.name,schema:component.schema,is_root:true})
 }
}
const updated=await get()
const field=updated.find(c=>c.name==='case_study').schema.body
for(const name of Object.keys(definitions)){
 if(!updated.some(c=>c.name===name&&c.is_nestable)||(field.restrict_components&&!field.component_whitelist.includes(name)))throw Error('Not available: '+name)
}
console.log('Verified all nine case blocks')
