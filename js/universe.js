import {designation,detailURL,related,safeExternal} from './data.js';
import {node,link,cover,mediaTag,warningTag,state,sourceList,panel,itemList,external} from './ui.js';
const kinds={official:'官方使用',common:'通用編號',other:'其他用法'};
const types={character:'角色關聯',event:'事件關聯',branch:'歷史分支',adaptation:'作品改編',other:'其他關聯'};
function metaRow(label,value,note){const d=node('div','meta-item'),dd=node('dd','',value);if(note)dd.append(node('small','',note));d.append(node('dt','',label),dd);return d}
function relationItem(r,id){
 const {relation,other,outgoing}=r;const wrap=node('article','relation-wrap');
 const a=link(detailURL(other),'','relation-card');
 const type=relation.direction==='undirected'?'雙向關聯':outgoing?'由本宇宙出發':'由相關宇宙而來';
 a.append(node('span','media-tag',types[relation.type]+' · '+type),node('div','relation-number',designation(other)),node('h3','',other.name_zh),node('p','',relation.description));
 if(relation.note)a.append(node('p','verification-note',relation.note));
 a.append(node('span','relation-arrow','查看宇宙 →'));wrap.append(a);
 const evidence=node('details','relation-evidence');evidence.append(node('summary','','關聯來源（'+relation.sources.length+'）'),sourceList(relation.sources));wrap.append(evidence);return wrap;
}
export function initUniverse(data){
 const target=document.querySelector('#detail'),id=new URLSearchParams(location.search).get('id'),u=data.byId.get(id);
 if(!u){target.replaceChildren(state('找不到這個宇宙','可能尚未收錄，或連結識別碼有誤。',link('explore.html','返回宇宙索引','primary-button')));return}
 document.title=designation(u)+' | '+u.name_zh+' | Marvel Multiverse Navigator';document.querySelector('#current-crumb').textContent=designation(u);
 const hero=node('section','detail-hero'),copy=node('div','detail-copy'),top=node('div','card-top');top.append(mediaTag(u));const warning=warningTag(u);if(warning)top.append(warning);
 copy.append(top,node('h1','',designation(u).toUpperCase()),node('h2','',u.name_zh),node('p','en-name',u.name_en));hero.append(copy,cover(u));
 const grid=node('div','detail-grid'),left=node('div'),right=node('div');
 const intro=panel('宇宙簡介',node('p','',u.summary));left.append(intro);
 const meta=node('dl','meta-list');
 for(const d of u.designations||[])meta.append(metaRow(kinds[d.kind]+' · 宇宙編號',d.value,d.note));
 if(!(u.designations||[]).length)meta.append(metaRow('宇宙編號','未有已知編號'));
 if(u.first_appearance)meta.append(metaRow('首次登場',u.first_appearance.title+(u.first_appearance.year?'（'+u.first_appearance.year+'）':''),u.first_appearance.note));
 meta.append(metaRow('更新日期',u.updated_at));
 const metadata=panel('基本資訊',meta);
 if(u.verification?.note)metadata.append(node('p',u.verification.status==='disputed'?'notice':'verification-note',u.verification.note));
 if(u.image?.credit)metadata.append(node('p','verification-note','圖片：'+u.image.credit+' · '+u.image.license));
 right.append(metadata);
 if(u.characters?.length)left.append(panel('主要角色',itemList(u.characters)));
 if(u.events?.length)left.append(panel('核心事件',itemList(u.events)));
 if(u.works?.length)right.append(panel('重要作品',itemList(u.works)));
 grid.append(left,right);const rs=related(data,u.id),relGrid=node('div','relation-grid');
 if(rs.length)for(const r of rs)relGrid.append(relationItem(r,u.id));else relGrid.append(node('p','muted','目前沒有已收錄的關聯。'));
 const sources=panel('資料來源',sourceList(u.sources),'detail-section');
 sources.append(node('p','verification-note','來源分級：S 原始／官方資料；A 專門百科；B 編輯媒體。'));
 target.replaceChildren(hero,grid,panel('關聯宇宙',relGrid,'detail-section'),sources);
}
