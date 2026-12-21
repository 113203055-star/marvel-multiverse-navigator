import {MEDIA,matching} from './data.js';
import {node,universeCard,state} from './ui.js';
export function initSearch(data){
 const input=document.querySelector('#query'),filters=document.querySelector('#filters'),results=document.querySelector('#results'),count=document.querySelector('#result-count'),reset=document.querySelector('#reset');
 const p=new URLSearchParams(location.search);input.value=p.get('q')||'';
 let media=MEDIA.some(m=>m.id===p.get('media'))?p.get('media'):'all';
 const buttons=new Map();
 for(const m of [{id:'all',label:'全部'},...MEDIA]){
   const b=node('button','filter-button',m.label);b.type='button';b.dataset.media=m.id;
   b.addEventListener('click',()=>{media=m.id;render()});filters.append(b);buttons.set(m.id,b)
 }
 function clear(){input.value='';media='all';render();input.focus()}
 function render(){
   for(const [id,b] of buttons)b.setAttribute('aria-pressed',String(media===id));
   const matches=matching(data.universes,input.value,media);
   count.textContent=matches.length+' 個宇宙'+(input.value.trim()?' · 搜尋「'+input.value.trim()+'」':'');
   const q=new URLSearchParams();if(input.value.trim())q.set('q',input.value.trim());if(media!=='all')q.set('media',media);history.replaceState(null,'',location.pathname+(q.size?'?'+q.toString():''));
   results.replaceChildren(...matches.map(u=>universeCard(data,u)));
   if(!matches.length){const b=node('button','primary-button','重設搜尋');b.type='button';b.onclick=clear;results.append(state('找不到符合條件的宇宙','請更換關鍵字或媒介；未收錄的宇宙會在後續擴充。',b))}
 }
 input.addEventListener('input',render);document.querySelector('#index-search').addEventListener('submit',e=>{e.preventDefault();render()});reset.addEventListener('click',clear);render()
}
