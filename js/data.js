export const MEDIA = [
 {id:'comics',label:'漫畫',en:'COMICS',tone:'#7d344a'},
 {id:'mcu',label:'MCU 真人影視',en:'MCU',tone:'#3e526e'},
 {id:'films',label:'其他真人電影',en:'OTHER FILMS',tone:'#735a44'},
 {id:'games',label:'電玩遊戲',en:'GAMES',tone:'#32615f'}
];
export const mediaInfo = id => MEDIA.find(m=>m.id===id) || {id,label:'其他媒介',en:'OTHER',tone:'#414e66'};
export const designation = u => u.designations?.[0]?.value || '未有已知編號';
export const detailURL = u => 'universe.html?id='+encodeURIComponent(u.id);
const normalize = s => String(s??'').normalize('NFKC').toLowerCase().trim().replace(/[‐‑–—]/g,'-');
const statusOK = u=>['verified','disputed'].includes(u?.verification?.status);
const getArray = async name=>{
 const response = await fetch(new URL('../data/'+name+'.json',import.meta.url));
 if(!response.ok) throw new Error(name+' HTTP '+response.status);
 const value=await response.json();if(!Array.isArray(value))throw new Error('Invalid '+name);return value;
};
export async function loadData(){
 const [allU,allR]=await Promise.all([getArray('universes'),getArray('relationships')]);
 const universes=allU.filter(statusOK);
 const byId=new Map(universes.map(u=>[u.id,u]));
 const relationships=allR.filter(r=>statusOK(r)&&byId.has(r.source_universe_id)&&byId.has(r.target_universe_id)&&r.source_universe_id!==r.target_universe_id);
 return {universes,relationships,byId};
}
export function matching(universes,q='',media='all'){
 const needle=normalize(q);
 return universes.filter(u=>{
   if(media!=='all'&&u.media!==media)return false;
   const ds=(u.designations||[]).map(d=>normalize(d.value));
   if(!needle)return true;
   // Numeric / Earth-number queries return exact designations rather than 616 also matching 6160.
   const num=needle.match(/^(?:earth[\s-]*)?(\d+[a-z]?)$/);
   if(num)return ds.some(d=>d.replace(/^earth[\s-]*/, '')===num[1])||(u.aliases||[]).some(a=>normalize(a)===needle);
   const words=[u.name_zh,u.name_en,...ds,...(u.aliases||[]),...(u.characters||[]),...(u.works||[])].map(normalize);
   return words.some(w=>w.includes(needle));
 });
}
export const related = (data,id)=>data.relationships.filter(r=>r.source_universe_id===id||r.target_universe_id===id).map(r=>({relation:r,other:data.byId.get(r.source_universe_id===id?r.target_universe_id:r.source_universe_id),outgoing:r.source_universe_id===id}));
export function safeExternal(raw){
 try{const url=new URL(raw);return ['https:','http:'].includes(url.protocol)?url.href:null;}catch{return null}
}
export function safeImage(raw){
 try{const url=new URL(raw,document.baseURI);return ['https:','http:'].includes(url.protocol)?url.href:null;}catch{return null}
}
