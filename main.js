import {loadData,MEDIA,related,safeExternal} from './data.js';
import {node,universeCard,link,external,state} from './ui.js';
import {initSearch} from './search.js';
import {initUniverse} from './universe.js';
import {DEMO_URL,REPO_URL} from './config.js';
function initLinks(){
 const demo=safeExternal(DEMO_URL),repo=safeExternal(REPO_URL);
 if(repo)document.querySelector('#repo-link').append(external(repo,'GitHub Repository'));
 else document.querySelector('#repo-link').textContent='GitHub 連結待補';
 if(demo&&document.querySelector('#demo-action')){
  document.querySelector('#demo-status').textContent='觀看三分鐘內的專案介紹與操作示範。';
  document.querySelector('#demo-action').append(external(demo,'觀看 YouTube Demo ↗','primary-button'));
 }
}
function home(data){
 const stats=document.querySelector('#stats');stats.replaceChildren();
 for(const [n,label] of [[data.universes.length,'已收錄宇宙'],[data.relationships.length,'宇宙關聯'],[new Set(data.universes.map(u=>u.media)).size,'已收錄媒介']]){
  const s=node('div','stat');s.append(node('strong','',n),node('span','',label));stats.append(s);
 }
 const media=document.querySelector('#media-grid');
 for(const m of MEDIA){
  const a=link('explore.html?media='+m.id,'','media-card');a.style.setProperty('--accent',m.tone);
  const foot=node('div','media-bottom');foot.append(node('b','',data.universes.filter(u=>u.media===m.id).length+' 個宇宙'),node('span','','↗'));
  a.append(node('span','media-en',m.en),node('h3','',m.label),foot);media.append(a)
 }
 const list=[...data.universes].sort((a,b)=>related(data,b.id).length-related(data,a.id).length).slice(0,3);
 const featured=document.querySelector('#featured');featured.replaceChildren(...list.map(u=>universeCard(data,u)));
 if(!list.length)featured.append(state('尚未收錄宇宙','請先新增已查核資料。'));
}
function about(data){
 document.querySelector('#about-stats').textContent='目前已收錄 '+data.universes.length+' 個宇宙與 '+data.relationships.length+' 項關聯；優先收錄重複登場與關聯重要的宇宙。';

}
initLinks();
try{
 const data=await loadData();
 switch(document.body.dataset.page){case 'home':home(data);break;case 'explore':initSearch(data);break;case 'universe':initUniverse(data);break;case 'about':about(data);break;}
}catch(error){
 console.error(error);
 const host=document.querySelector('#detail,#results,#featured,#about-stats');
 if(host)host.replaceChildren(state('無法讀取資料','請確認使用 HTTP 服務或 GitHub Pages，且 data 資料夾已完整上傳。'));
 const stats=document.querySelector('#stats');if(stats)stats.textContent='資料讀取失敗';
 const count=document.querySelector('#result-count');if(count)count.textContent='無法讀取資料';
}
