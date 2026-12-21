import {mediaInfo,designation,detailURL,related,safeExternal,safeImage} from './data.js';
export function node(tag,cls='',value){const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e}
export function link(href,label,cls=''){const a=node('a',cls,label);a.href=href;return a}
export function external(raw,label,cls=''){const href=safeExternal(raw);if(!href)return node('span',cls,label);const a=link(href,label,cls);a.target='_blank';a.rel='noopener noreferrer';return a}
export function cover(u) {
 const e=node('div','cover');e.style.setProperty('--tone',mediaInfo(u.media).tone);
 const d=designation(u);const label=node('div','cover-label',d.startsWith('Earth-')?'EARTH':'UNIVERSE');
 label.append(node('span','cover-number',d.startsWith('Earth-')?d.slice(6):'—'));e.append(label);
 const url=u.image&&safeImage(u.image.src);
 if(url){const img=node('img');img.alt=u.image.alt||u.name_zh;img.addEventListener('error',()=>img.remove(),{once:true});img.src=url;img.loading='lazy';e.append(img)}
 else e.setAttribute('aria-hidden','true');
 return e;
}
export function mediaTag(u){return node('span','media-tag',mediaInfo(u.media).label)}
export function warningTag(u){return u.verification?.status==='disputed'?node('span','warning-tag','編號／資料差異'):null}
export function universeCard(data,u){
 const a=link(detailURL(u),'','universe-card');a.append(cover(u));
 const body=node('div','card-content'),top=node('div','card-top');top.append(mediaTag(u));const warning=warningTag(u);if(warning)top.append(warning);
 body.append(top,node('h3','',u.name_zh),node('p','en-name',designation(u)+' · '+u.name_en),node('p','summary',u.summary));
 const foot=node('div','card-footer');foot.append(node('span','',related(data,u.id).length+' 項關聯'),node('span','','探索 →'));body.append(foot);a.append(body);return a;
}
export function state(title,desc,action){const e=node('div','state');e.append(node('h2','',title),node('p','',desc));if(action)e.append(action);return e}
export function sourceList(sources){
 const list=node('ul','source-list');
 for(const s of sources||[]){const li=node('li');li.append(node('span','tier',s.tier),external(s.url,s.title),node('p','',s.citation));if(s.accessed_at)li.append(node('small','','查閱日期：'+s.accessed_at));list.append(li)}
 return list;
}
export function panel(title,content,cls=''){const e=node('section','info-panel '+cls);e.append(node('h2','',title));if(content)e.append(content);return e}
export function itemList(values){const e=node('ul','content-list');for(const val of values||[])e.append(node('li','',val));return e}
