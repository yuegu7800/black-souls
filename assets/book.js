'use strict';
const SVG={
 home:'M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10',
 map:'M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16',
 pin:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1114 0ZM14.5 10a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0Z',
 compass:'M21 12a9 9 0 11-18 0 9 9 0 0118 0ZM16 8l-2 6-6 2 2-6Z',
 road:'M7 17a2.5 2.5 0 110 4 2.5 2.5 0 010-4ZM16 4a2.5 2.5 0 114 0 2.5 2.5 0 01-4 0ZM8 19h8a3.5 3.5 0 000-7H8a3.5 3.5 0 010-7h7',
 person:'M16 7a4 4 0 11-8 0 4 4 0 018 0ZM4 20v-2c0-6 16-6 16 0v2H4Zm13-16c5 0 5 7 1 7m0 3q4 1 4 5',
 choice:'M12 21v-6q0-4-6-5V4m-3 3 3-3 3 3m3 8q0-4 6-5V4m-3 3 3-3 3 3',
 cell:'M4 21V10a8 8 0 0116 0v11H4Zm4-1V4m8 16V4M4 10h16M4 16h16',
 bag:'M7 3h10l-1 4c9 7 6 14-1 14H9C2 21-1 14 8 7ZM6 7h12M10 13h4m-2-2v6',
 sword:'M20 3l-5 1L6 14l4 4 10-10ZM4 12l8 8M3 21l5-5',
 wand:'m3 21 11-11m-3-4 4-1 2-3 1 4 4 1-3 3v4l-4-2-4 1 1-4Zm-6 0v4M3 8h4m11 9v4m-2-2h4',
 helm:'M4 18V9a8 8 0 0116 0v9l-5 3v-6l3-3-6 1-6-1 3 3v6ZM12 2v9',
 shield:'M12 3q4 3 9 3-1 12-9 15Q4 18 3 6q6 0 9-3Zm0 4v10',
 award:'M7 3h10v5q0 7-5 8-5-1-5-8ZM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 5v4m-4 1h8',
 shop:'M3 9l2-6h14l2 6a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0ZM5 12v8h14v-8m-9 8v-5h4v5',
 forge:'m3 18 9-9 3 3-9 9-3-3ZM9 4l3-2 10 9-4 4-5-6-4-1-4 2q1-4 4-6Z',
 ring:'M19 14a7 7 0 11-14 0 7 7 0 0114 0ZM9 6 7 3h10l-2 3m-5 6q2-2 4 0',
 book:'M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2Zm0 0v15',
 shelf:'M3 4h4v16H3zm7 0h4v16h-4zm6 1 3-1 3 15-3 1zM3 8h4m3 8h4',
 fog:'M3 14q-1-5 4-5 1-8 8-5 3 1 3 5 6 0 3 5M2 17h15M8 21h12M8 13h4',
 pic:'M3 4h18v16H3zM3 18l6-6 4 4 3-3 5 5M17 9a2 2 0 11-4 0 2 2 0 014 0Z',
 room:'M2 9h20L12 3zM5 11v6m5-6v6m4-6v6m5-6v6M3 20h18',
 chat:'M4 4h16v13H9l-5 4ZM8 9h8m-8 4h5',
 save:'M4 3h12l4 4v14H4zM8 3v6h8V3m0 18v-7H8v7',
 mark:'M6 3h12v18l-6-4-6 4Z', note:'m15 4 3-2 4 4-3 3L9 19l-6 2 2-6Zm0 0 4 5',
 file:'M5 2h9l5 5v15H5zM14 2v6h5m-11 4h8m-8 4h5',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',menu:'M3 5h18M3 12h18M3 19h18',
 search:'M17 10A7 7 0 113 10a7 7 0 0114 0Zm-2 5 6 6',
 fire:'M12 2q2 6-4 10l-1-5q-7 9 3 14-3-5 4-9-1 4 1 5l2-3q2 5-2 7 13-7-3-19Z',
 arrow:'M4 12h16m-6-6 6 6-6 6',left:'M20 12H4m6 6-6-6 6-6',right:'m9 5 7 7-7 7',back:'m15 5-7 7 7 7',
 zoom:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
 close:'M5 5l14 14M5 19 19 5',check:'M4 12l5 5L20 6',more:'M5 9l7 7 7-7',
 download:'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',ext:'M13 4h7v7m-8 1 8-8m-10 1H4v15h15v-6',
 info:'M21 12a9 9 0 11-18 0 9 9 0 0118 0ZM12 11v5m0-9v1',
 star:'m12 2 2.5 7L22 12l-7.5 3L12 22l-3-7-7-3 7-3Z',
 up:'M12 20V4M5 11l7-7 7 7',clock:'M21 12a9 9 0 11-18 0 9 9 0 0118 0ZM12 7v5l4 3',
 key:'M12 9a5 5 0 111 3l-9 9-2-3 2-2h3v-3h2ZM16 6v.1',
 lens:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm13 0a3 3 0 11-6 0 3 3 0 016 0Z',
 target:'M19 12a7 7 0 11-14 0 7 7 0 0114 0ZM12 2v5m0 10v5M2 12h5m10 0h5M12 12h.1',
 swap:'M3 7h16l-4-4m4 14H3l4 4',layers:'m2 8 10-5 10 5-10 5Zm0 4 10 5 10-5M2 16l10 5 10-5',
 type:'M3 19 9 4l6 15M5 14h8m3-4q6-2 6 2v7m0-5q-8 0-5 4 2 2 5-1',
 list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12'
};
const I=(n,s=18,cls='')=>`<svg class="ico ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${SVG[n]||SVG.star}"/></svg>`;
const emblem=`<svg class="emblem" width="38" height="45" viewBox="0 0 40 48" stroke="currentColor" stroke-width="1.3" fill="none"><path d="M1 24Q2 40 20 45Q38 40 39 24M20 0V10m-3-4h6M5 20 4 14l-2 3m33 3 1-6 2 3M2 31l8 1M4 37l10-1m24-5-8 1m6 5-10-1M5 26q7-1 15 6 8-7 15-6l-3 10q-6 0-12 5-6-5-12-5ZM20 32v9"/><path d="M19 9c5 9-3 8-3 14l-2-5q-4 9 6 11-3-4 2-7-1 4 2 5 8-7-5-18Z" fill="currentColor" stroke="none"/></svg>`;

const D=bsBookData,AT=D.atlas,Z=AT.zones,M=AT.maps,X=AT.links,T=D.items,E=D.ev,N=D.npc,Q=D.choices,Y=D.photos,
  $$=(s,root=document)=>Array.from(root.querySelectorAll(s)), $=(s,root=document)=>root.querySelector(s),
  vals=Object.values, entries=Object.entries, uniq=a=>Array.from(new Set(a)),by=(a,k='id')=>Object.fromEntries(a.map(x=>[x[k],x])),
  qs=by(Q),acts=by(D.ach,'code'),battles=by(D.battles),books=by(D.books),endlist=[...E.main,...E.personal],ends=by(endlist),shelves=by(E.room),shops=by(D.shops),walks=by(AT.ways),loot=by(D.loot),roads=by(D.roads,'key'),talks=by(D.recs),cell=by(D.prison),roster=by(E.personal,'n');
const main=$('#page'),nav=$('#nav'),bar=$('#bar'),finder=$('#finder'),viewer=$('#viewer'),collator=new Intl.Collator('zh-Hans-CN',{numeric:true});
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
 norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/飛/g,'飞').replace(/龍/g,'龙').replace(/劍/g,'剑').replace(/飛龍の剣|飞龙(之|の)剑/g,'飞龙剑').replace(/[ \n\r\t【】（）()，,。·・、.「」《》\-_·:；~'"]/g,''),
 fmt=n=>Number(n).toLocaleString('zh-CN'),sign=n=>n>0?'+'+n:String(n),pad=(n,k=2)=>String(n).padStart(k,'0'),
 to=r=>'#'+r.split('/').map(encodeURIComponent).join('/'),rootUrl=(r,name,cl='',a='')=>`<a href="${h(to(r))}" class="${cl}" ${a}>${name}</a>`,
 A=(r,title,cl='',i='')=>rootUrl(r,(i?I(i,16):'')+h(title),cl),
 rel=s=>s.split('/').map(encodeURIComponent).join('/'),
 ext=(url,title,cl='linebtn')=>`<a class="${cl}" href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(title)} ${I('ext',14)}</a>`,
 btn=(act,lab,ic='',data='',cl='linebtn')=>`<button type="button" class="${cl}" data-act="${act}" data-v="${h(data)}">${ic?I(ic,16):''}${h(lab)}</button>`,
 iconBtn=(act,ic,lab,data='',cl='iconBtn')=>`<button type="button" class="${cl}" title="${h(lab)}" aria-label="${h(lab)}" data-act="${act}" data-v="${h(data)}">${I(ic,19)}</button>`,
 badge=(s,c='')=>`<span class="tag ${c}">${h(s)}</span>`,
 head=(title,link='',sub='')=>`<div class="section-head"><h2>${h(title)}${sub?`<small>${h(sub)}</small>`:''}</h2>${link}</div>`,
 box=(name,body,more='',cl='')=>`<section class="panel ${cl}">${name?head(name,more):''}${body}</section>`,
 stack=(ls,cl='stack')=>`<div class="${cl}">${ls.filter(Boolean).join('')}</div>`,
 row=ls=>stack(ls,'row'),num=(n,s)=>`<span class="num">${fmt(n)}</span> ${h(s||'')}`,
 none=(s='没有相符的记录。试试更短的词。')=>`<div class="empty">${I('compass',26)}<span>${h(s)}</span></div>`,
 paras=(vs,cl='')=>vs.map(t=>`<p class="${cl}">${h(t)}</p>`).join(''),
 tips=(v,title='')=>`<div class="notice">${I('info')}<div>${title?`<strong>${h(title)} </strong>`:''}${h(v)}</div></div>`,
 ol=(l,cl='steps')=>`<ol class="${cl}">${l.map((s,i)=>`<li><span>${pad(i+1)}</span><div>${s}</div></li>`).join('')}</ol>`,
 arrow=(r,name='查看全部')=>rootUrl(r,h(name)+I('arrow',16),'arrow'),
 section=(title,b,more='')=>`<section class="section">${head(title,more)}${b}</section>`,
 biglink=(r,title,sub='',ic='',extra='')=>rootUrl(r,`${ic?`<span class="boxicon">${I(ic,20)}</span>`:''}<span class="grow"><b>${h(title)}</b>${sub?`<small>${h(sub)}</small>`:''}</span>${extra}${I('right',16)}`,'biglink'),
 details=(title,content,isOpen=false,sub='')=>`<details class="fold" ${isOpen?'open':''}><summary>${h(title)}${sub?`<small>${h(sub)}</small>`:''}${I('more',16)}</summary><div class="inset">${content}</div></details>`,
 cards=a=>stack(a,'cards'), tabular=(heads,rs,cl='')=>`<div class="scrolltab ${cl}"><table><thead><tr>${heads.map(t=>`<th>${h(t)}</th>`).join('')}</tr></thead><tbody>${rs.map(r=>`<tr>${r.map(t=>`<td>${t??''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
 meter=(a,b)=>`<div class="meter"><i style="width:${b?Math.min(100,100*a/b):0}%"></i></div>`;
const PICREF=n=>'photos/'+Number(n)+'.webp';
function img(n,cl='',pre=false){return Y[n]?`<img class="${cl}" alt="${h(Y[n].c)}" src="${PICREF(n)}" loading="${pre?'eager':'lazy'}" width="640" height="480">`:''}
function photo(n,c='',cl=''){return Y[n]?`<button type="button" class="photo ${cl}" data-pic="${+n}" aria-label="${h(c||Y[n].c)}"><span>${img(n)}</span></button>`:''}
function gallery(ids,cl='',caps=[]){let valid=(ids||[]).filter(n=>Y[n]);return valid.length?stack(valid.map((n,i)=>photo(n,caps[i]||'')),'gallery '+cl):''}
const shot=(n,t='')=>btn('pic',t||'图 '+pad(n,4),'pic',n,'chip'),
 gps=(p,full=true)=>(full?M[p[0]].n+' ':'')+'('+p[1]+', '+p[2]+')',
 mapurl=p=>'map/'+p.join('/'),pos=(p,txt,cl='chip')=>A(mapurl(p),txt||gps(p),cl,'pin'),
 loc=(m,txt,cl='chip')=>A('map/'+m,txt||M[m].n,cl,'map'),
 locs=ms=>row(uniq(ms).filter(k=>M[k]).map(k=>loc(k))),
 npclink=w=>N[w]?A('person/'+w,w,'chip','person'):h(w),
 item=(k,lab='',cl='chip')=>T[k]?A('item/'+k,lab||T[k].n,cl):'',
 refs=ids=>row(uniq(ids||[]).map(k=>item(k))),jumpEnd=w=>'ending/'+(roster[w]?.id||w),
 notePara=(txt,cl='')=>`<p class="${cl}">${h(txt).replace(/\n/g,'<br>')}</p>`,
 graph=(l,n)=>n?l.replace(/#N#/g,String(n)):l;
const cats={i:['道具','bag'],w:['武器','sword'],a:['防具与戒指','shield'],s:['魔法与特技','wand'],e:['敌人','helm'],t:['状态','star'],c:['职业与同伴','person']};
const groups=[
 ['',[['home','首页','home'],['opening','开局指南','compass'],['world','世界地图','map'],['routes','路线攻略','road'],['collect','收集清单','check']]],
 ['人物与故事',[['people','人物志','person'],['choices','选择与后果','choice'],['stories','结局与白雾','fog'],['memories','回想与对白','chat']]],
 ['物品与战斗',[['catalog','道具与装备','bag'],['skills','魔法与特技','wand'],['forge','武器强化','forge'],['shops','商店与兑换','shop'],['boss','首领与敌人','helm']]],
 ['旅人手册',[['tales','童话书架','shelf'],['achieve','Steam 成就','award'],['feedback','问题反馈','chat'],['support','救济穷人','ring'],['files','版本与来源','file']]]];
const navs=Object.fromEntries(groups.flatMap(([s,ls])=>ls.map(v=>[v[0],v])));
const parent={fieldwork:'opening',origins:'opening',gifts:'opening',dragon:'opening',help:'files',trials:'choices',inputs:'choices',fires:'world',zone:'world',map:'world',path:'world',road:'routes',person:'people',q:'choices',frog:'people',cell:'choices',ending:'stories',mist:'stories',room:'memories',dialog:'memories',tale:'tales',store:'shops',fight:'boss',ach:'achieve',sources:'files',saves:'files',ring:'stories',compare:'catalog',enemy:'boss'};
let route='home',parts=[],kind='home',currentTitle='',here='home',didInit=false,cleaners=[],allLists={},activePics=[],pictureIndex=-1,activeMap=null,localSearch='',backScroll=new Map(),storeOK=true;
const handlers={},views={},K='blacksouls.traveller.0-2';
const initial=()=>({marks:{},notes:{},checks:{},size:0,last:[],history:[],flags:{},compact:false,pathway:0,reading:0,feedback:[],maps:{},lastMap:0,look:"land",layers:{}});
function readState(){try{return {...initial(),...JSON.parse(localStorage.getItem(K)||'{}')}}catch{storeOK=false;return initial()}}
let pref=readState();
function writePref(){try{localStorage.setItem(K,JSON.stringify(pref));storeOK=true}catch(e){storeOK=false}}
function flash(s){const u=$('#notice');u.textContent=s;u.classList.add('on');clearTimeout(flash.id);flash.id=setTimeout(()=>u.classList.remove('on'),2400)}
const track=(id,lab='已核对')=>`<label class="check"><input type="checkbox" data-check="${h(id)}" ${pref.checks[id]?'checked':''}><span>${h(lab)}</span></label>`;
function jump(v){if(v===route){window.scrollTo(0,0);return}location.hash=to(v)}
function decode(a){try{return decodeURIComponent(a)}catch{return a}}
function readHash(){return decode(location.hash.slice(1))||'home'}
function toolPage(kt){return kt==='s'||kt==='c'||kt==='t'?'skills':kt==='e'?'boss':'catalog'}
function partOf(k){return k==='item'?toolPage(parts[1]?.[0]):k==='catalog'&&parts[1]?toolPage(parts[1]):parent[k]||k}
function favbutton(){return btn('bookmark',pref.marks[route]?'已收藏':'收藏','mark','',pref.marks[route]?'linebtn marked':'linebtn')}
function title(t,cap='',txt='',tools='',ic=''){
 currentTitle=t;
 return `<div class="title-wrap"><div class="title-left">${cap?`<div class="overline">${ic?I(ic,17):''}${h(cap)}</div>`:''}<h1>${h(t)}</h1>${txt?`<p class="lead">${h(txt)}</p>`:''}</div><div class="title-tools">${tools}${kind==="desk"?"":favbutton()+noteButton()}</div></div>`;
}
function navHTML(){
 return rootUrl('home',emblem+'<div><b>BLACK SOULS</b><small>百 科 全 书</small></div>','brand')+`<nav aria-label="主导航">${groups.map(([s,ls])=>`${s?`<div class="navgroup">${h(s)}</div>`:''}${ls.map(([rt,n,ic])=>rootUrl(rt,I(ic,18)+`<span>${n}</span>`+(rt==='achieve'?'<small>65</small>':rt==='tales'?'<small>32</small>':''),'navitem','data-nav="'+rt+'"')).join('')}`).join('')}</nav>`+rootUrl('desk',I('mark')+'<span>我的笔记</span><small id="favnum"></small>','navitem footnote','data-nav="desk"')
}
function setNav(){
 for(let x of $$('.navitem',nav))if(x.dataset.nav===here)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');
 $('#favnum').textContent=Object.keys(pref.marks).length||'';
 const lab=navs[here]?.[1]||'我的笔记';
 const crumbs=here==='home'?`<div class="homeCrumb">${I('star',15)} 一代 · 中文版</div>`:`<div class="crumb">${rootUrl('home',I('home',17),'', 'aria-label="首页"')}${I('right',14)}${A(here,lab)}${lab!==currentTitle?I('right',14)+`<span>${h(currentTitle)}</span>`:''}</div>`;
 bar.innerHTML=iconBtn('menu','menu','目录','','iconBtn navToggle')+crumbs+`<button data-act="search" class="searchButton">${I('search',17)}<span>搜索百科</span><kbd>Ctrl K</kbd></button>`+iconBtn('size','type','切换字号')+rootUrl('desk',I('mark',19),'iconBtn','aria-label="我的笔记" title="我的笔记"');
 headerActions();document.title=(kind==='home'?'':currentTitle+' · ')+'BLACK SOULS 百科全书';
 let current=$('.navitem[aria-current]',nav);
 if(current&&innerWidth>900){let s=$('nav',nav),r=current.getBoundingClientRect(),f=s.getBoundingClientRect();if(r.bottom>f.bottom)s.scrollTop+=r.bottom-f.bottom+12;if(r.top<f.top)s.scrollTop-=f.top-r.top+12}
}
function selopts(values,current){return values.map(([v,t])=>`<option value="${h(v)}" ${String(current)===String(v)?'selected':''}>${h(t)}</option>`).join('')}
const select=(id,values,current,label='筛选')=>`<select aria-label="${h(label)}" id="${id}">${selopts(values,current)}</select>`;
function tabs(vs,active){return row(vs.map(([r,n,i])=>A(r,n,active===r?'tab on':'tab',i)))}
const uiFilters={};
function listView(id,arr,formatter,opts={}){
 let size=opts.size||24,cache=uiFilters[id]||{word:'',facet:'',pages:1};
 const rec={arr,formatter,opts,size,cache};allLists[id]=rec;uiFilters[id]=cache;
 const fields=opts.facets?uniq(arr.flatMap(v=>[].concat(opts.facets(v)))).filter(Boolean):[];
 const options=opts.choices||fields;
 return `<div class="filterPanel" data-list="${id}"><div class="filters"><label class="filterinput">${I('search',16)}<input type="search" data-filter="${id}" placeholder="${h(opts.hint||'在这页中查找')}" aria-label="${h(opts.hint||'页内查找')}" value="${h(cache.word)}"></label>${options.length?`<select aria-label="分类过滤" data-facet="${id}">${selopts([['',opts.all||'所有分类'],...options.map(q=>[q,q])],cache.facet)}</select>`:''}${opts.extra||''}<small class="total" data-total="${id}"></small></div><div id="results-${id}"></div></div>`
}
function showList(id){
 const {arr,formatter,opts,size,cache:c}=allLists[id],s=norm(c.word);
 let ls=arr.filter(v=>(!s||norm(opts.search?opts.search(v):v.n||v.name).includes(s))&&(!c.facet||[].concat(opts.facets(v)).includes(c.facet))&&(!opts.keep||opts.keep(v)));
 const view=ls.slice(0,size*c.pages);
 $('[data-total="'+id+'"]').textContent=fmt(ls.length)+' 条';
 $('#results-'+id).innerHTML=(view.length?opts.draw?opts.draw(view):stack(view.map((v,i)=>formatter(v,i)),opts.cls||'gridlist'):none())+(ls.length>view.length?`<div class="load">${btn('load','再看 '+Math.min(ls.length-view.length,size)+' 条','more',id)}<small>${view.length} / ${ls.length}</small></div>`:'');
 if(opts.done)opts.done(ls,view)
}
handlers.load=id=>{allLists[id].cache.pages++;showList(id)};
function invalidate(id,clear=false){if(!allLists[id])return;let c=allLists[id].cache;c.pages=1;if(clear){c.word=c.facet='';$('[data-filter="'+id+'"]').value='';let el=$('[data-facet="'+id+'"]');if(el)el.value=''}showList(id)}
function render(refresh=false){
 if(finder.open)finder.close();if(viewer.open)viewer.close();if(noteForm.open)noteForm.close();
 for(let fn of cleaners.splice(0))fn();activeMap=null;allLists={};hideNav();
 let prev=route,oldY=scrollY;
 if(!refresh)backScroll.set(prev,oldY);
 route=readHash();parts=route.split('/');kind=parts[0];here=partOf(kind);currentTitle=navs[here]?.[1]||'百科全书';
 beforePage(prev,refresh);let fn=localPage?hiddenView:Object.hasOwn(views,kind)?views[kind]:null;
 if(!fn){main.innerHTML=title('没有找到这页')+biglink('home','返回首页','重新查询','home')}
 else main.innerHTML=fn(...parts.slice(1));
 main.dataset.kind=kind;
 Object.keys(allLists).forEach(showList);
 setNav();
 if(!localPage&&!unlocked()&&kind!=='home'&&kind!=='desk'&&kind!=='feedback'){
  pref.last=[{r:route,n:currentTitle,from:here},...pref.last.filter(x=>x.r!==route)].slice(0,18);writePref()
 }
 main.dispatchEvent(new CustomEvent('mounted'));finalPage();
 if(!refresh)main.focus({preventScroll:true});
 window.scrollTo(0,refresh?oldY:0);
 if(!refresh&&backScroll.has(route)&&goBack){window.scrollTo(0,backScroll.get(route));goBack=false}
}
function later(fn){main.addEventListener('mounted',fn,{once:true})}
function on(el,ev,fn,opts){el.addEventListener(ev,fn,opts);cleaners.push(()=>el.removeEventListener(ev,fn,opts))}
function hideNav(){document.body.classList.remove('navOpen');$('#veil').hidden=true}
handlers.menu=()=>{document.body.classList.toggle('navOpen');$('#veil').hidden=!document.body.classList.contains('navOpen')};
handlers.size=()=>{pref.size=(pref.size+1)%3;document.documentElement.dataset.size=pref.size;writePref();flash(['标准字号','大字号','特大字号'][pref.size])};
handlers.bookmark=(_,el)=>{
 if(pref.marks[route])delete pref.marks[route];else pref.marks[route]=currentTitle;
 writePref();if(el)el.outerHTML=favbutton();setNav();flash(pref.marks[route]?'已收藏到我的笔记':'已移出收藏');
};
function setCheck(el){
 let key=el.dataset.check;if(el.checked)pref.checks[key]=1;else delete pref.checks[key];
 $$('input[data-check]').filter(q=>q.dataset.check===key).forEach(q=>q.checked=el.checked);
 writePref();main.dispatchEvent(new CustomEvent('checked',{detail:key}))
}
let goBack=false;


// The edition is self-contained. No game process or account is needed.
const origins=['未指定','骑士','盗贼','魔术师'],modes=['初次游玩','常规攻略','全知模式'];
const origin=()=>+pref.pathway||0,mode=()=>+pref.reading||0;
const introMaps=[97,98,99,100,10,15,11,13,14,18,19,16,20,21,22,23,35,36,37,38,1,3,5,24,25,26];
const nearZone=new Set(introMaps.map(i=>M[i].z));
const listblock=ls=>stack(ls,'gridlist'),progressChecks=(type,keys)=>keys.filter(k=>pref.checks[type+k]).length;
const tableRef=()=>'',subfocus=(t,d,r,ic)=>biglink(r,t,d,ic),choiceLink=q=>biglink('q/'+q.id,q.n,gps(q.at),'choice');
const noteButton=()=>iconBtn('quickNote','note',pref.notes[route]?'查看本页笔记':'记一笔',route,'linebtn quickNote'+(pref.notes[route]?' marked':''));
const noteForm=$('#memoPanel'),layer=$('#pop');
let revealed='',resetIndex=()=>{},localPage=false,readingPage=0;
function blocked(r){
 let [k,x]=r.split('/'),level=mode();
 if(level===2)return 0;if(k==='frog')return level===0?2:0;if(level===0&&k==='map'&&r.endsWith('/field')&&[...E.frog.trails.early,...E.frog.trails.powder].some(t=>trackHref(t)===r))return 2;
 if(['ending','dialog','ring','mist','memories','stories','room','cell','ach','achieve'].includes(k))return 2;
 if(k==='q'&&level===0&&firstQuestion(qs[x]))return 0;
 if(k==='q'&&['地下室'].includes(qs[x]?.kind))return 2;
 if(k==='fight'&&M[battles[x]?.m]?.z===25)return 2;
 if(k==='item'&&/^e/.test(x||'')&&T[x]?.place?.some(p=>M[p[0]]?.z===25))return 2;
 if(k==='path'&&((M[x]?.z===25||M[r.split('/')[2]]?.z===25)||walks[x]?.steps?.some(i=>[X[i].d,X[i].m].some(m=>M[m].z===25))))return 2;
 if(k==='store'&&M[shops[x]?.p?.[0]]?.z===25)return 2;
 if(k==='map'&&M[x]?.z===25||k==='zone'&&+x===25)return 2;
 if(level===1)return 0;
 if(k==='map')return !x||introMaps.includes(+x)?0:1;
 if(k==='zone')return nearZone.has(+x)?0:1;
 if(k==='item')return noviceItem(x)?0:1;
 if(k==='person')return starterPeople().includes(x)?0:1;
 if(k==='road'&&['start','forest','pasture','dragon'].includes(x))return 0;
 if(k==='store'&&x==='10-2')return 0;
 if(k==='path'||k==='fires')return 0;
 return ['home','opening','fieldwork','routes','dragon','origins','gifts','desk','support','help','feedback','credits','world','people','catalog','skills','collect','shops','boss','choices','files','sources','item'].includes(k)?0:1
}
const unlocked=()=>route===revealed&&revealed!=='',isNew=()=>mode()===0&&!unlocked(),isOpen=()=>mode()===2||unlocked();
const viewable=m=>isOpen()||m?.z!==25&&(!isNew()||introMaps.includes(m?.id));
function hiddenView(){
 let n=blocked(route);
 currentTitle='阅读提示';
 return `<section class="guardCard"><div class="overline">${I('shield',18)} 正在使用${modes[mode()]}</div><h1>${n===2?'这一页包含剧情结果':'这一页超出了开局范围'}</h1><p>${n===2?'可能看到人物结局、重大选择或后期剧情。':'可能看到其他地区、首领与收集条件。'}可以单独打开这一页，离开后自动恢复。</p>${row([btn('revealHere','只看这一页','book','','goldbtn'),btn('modePicker','更改阅读模式','layers'),btn('backToBook','返回','back')])}</section>`
}
handlers.revealHere=()=>{revealed=route;render(true);window.scrollTo(0,0)};
handlers.hideHere=()=>{revealed='';render(true);window.scrollTo(0,0)};
handlers.backToBook=()=>{if(lastBook&&lastBook!==route)jump(lastBook);else jump('home')};
let lastBook='';
function beforePage(prev,refresh){
 if(!refresh&&prev!==route){lastBook=prev;revealed='';resetIndex()}
 if(layer.open)layer.close();
 localPage=blocked(route)>0&&!unlocked();
 
 document.documentElement.dataset.reading=mode();
 document.body.classList.toggle('mapMode',kind==='map'&&!localPage);
 document.body.classList.toggle('newMode',isNew());
 if(localPage)currentTitle='阅读提示'
}
function finalPage(){
 if(unlocked())main.insertAdjacentHTML('afterbegin',`<div class="peek">${I('shield',16)} 临时展开这一页，离开后会收起。${btn('hideHere','现在收起','close','','chip')}</div>`);
 if(!storeOK) main.insertAdjacentHTML('afterbegin',tips('浏览器未允许保存本地数据。当前记录仅在本次打开期间可用，请及时导出。'));
 if(!localPage&&kind==='map'&&fieldState) rememberMap(fieldState);
 if(!localPage&&kind==='map'&&fieldState?.sel&&innerWidth<=760){
  let field=fieldState;
  requestAnimationFrame(()=>{if(fieldState===field&&scrollY<10)revealSmallSpot(field)})
 }
 if(!localPage&&kind!=='feedback'&&kind!=='support')main.insertAdjacentHTML('beforeend',`<div class="endAsk"><span>${I('chat',17)} 这一页和你的游戏对得上吗？</span>${btn('feedback','反馈这页','note','','chip')}</div>`)
}
function pop(body,focus,cls=''){
 hideNav();if(finder.open)finder.close();if(viewer.open)viewer.close();
 layer.className=cls;layer.innerHTML=`<div class="popInside">${body}</div>`;
 if(!layer.open)layer.showModal();layer.scrollTop=0;
 if(focus)$(focus,layer)?.focus({preventScroll:true})
}
const poptitle=(t,k='阅读设置')=>`<div class="spread"><span class="overline">${h(k)}</span>${iconBtn('popClose','close','关闭')}</div><h2>${h(t)}</h2>`;
handlers.popClose=()=>layer.close();
layer.addEventListener('click',e=>{if(e.target===layer){let b=layer.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)layer.close()}});
handlers.modePicker=()=>pop(poptitle('按你想知道的程度阅读')+stack(modes.map((v,j)=>`<button data-act="setReading" data-v="${j}" class="optBlock ${mode()===j?'on':''}">${I(['shield','book','fog'][j],23)}<span><b>${v}</b><small>${['只看开局地区和基础物品。后期人物、敌人名字与选择后果默认收起。','开放常规地区、图鉴和选择，单独展开结局、回想与关键分歧。','显示所有章节与完整选项。含故事结局和涉及伤害的情节。'][j]}</small></span>${I(mode()===j?'check':'right',17)}</button>`))+notePara('设置只保存在当前浏览器中。不会读取你的游戏或推测剧情进度。','fine'));
function changeOptions(){
 revealed='';resetIndex();if(layer.open)layer.close();if(finder.open)finder.close();
 for(let k of Object.keys(uiFilters))delete uiFilters[k];
 writePref();render(true);if(localPage)window.scrollTo(0,0)
}
handlers.setReading=v=>{if(!modes[v])return;pref.reading=+v;changeOptions();flash('已切换至'+modes[v])};
handlers.pickOrigin=()=>pop(poptitle('选择你的出身','本地偏好')+stack(origins.map((v,j)=>`<button class="optBlock ${origin()===j?'on':''}" data-act="setOrigin" data-v="${j}">${I(['layers','shield','sword','wand'][j],23)}<span><b>${v}</b><small>${['并列查看三种奖励，适合对照。','骑士之剑 · 击溃对手的攻防','盗贼短刀 · 两次攻击与额外 1,000 魂','魔术师之杖 · 魂之矢与省魔效果'][j]}</small></span>${I(origin()===j?'check':'right',17)}</button>`))+notePara('切换后会同时更新地图、宝箱和新手攻略。不会改变已勾选的地点。','fine')+arrow('origins','比较起始数值'));
handlers.setOrigin=v=>{if(!origins[v])return;pref.pathway=+v;changeOptions();flash(origin()?'已按'+origins[v]+'更新':'并列展示三种出身')};
const modeBtn=()=>btn('modePicker',modes[mode()],['shield','book','fog'][mode()],'','topChip modeTag');
const clsBtn=()=>btn('pickOrigin',origin()?origins[origin()]:'选出身',['person','shield','sword','wand'][origin()],'','topChip clsTag');
function headerActions(){
 let c=$('.searchButton',bar);if(!c)return;
 c.insertAdjacentHTML('beforebegin',`<div class="ctx">${clsBtn()}${modeBtn()}</div>`);
 bar.insertAdjacentHTML('beforeend',btn('feedback','反馈','chat','','topChip sendHead'));
 if(unlocked())document.title='临时阅读 · BLACK SOULS 百科全书'
}
function origSwitch(){
 return `<div class="origins barswitch" role="group" aria-label="当前出身">${origins.map((v,j)=>`<button type="button" aria-pressed="${j===origin()}" data-act="setOrigin" data-v="${j}">${j?v:'看全部'}</button>`).join('')}</div>`
}
function chestFor(m,x,y){return D.chests.find(c=>c.m===+m&&c.x===+x&&c.y===+y)}
function awardAt(c,o=origin()){return c.class===o?c.other:c.weapon}
function chestItem(c){
 let v=origin();
 return v?bname(awardAt(c,v)):bname(c.weapon)+' / '+bname(c.other)
}
function getCaveat(p,k){
 let c=chestFor(...p);
 if(!c)return '';
 let t=k===c.other?'仅'+origins[c.class]:'除'+origins[c.class]+'以外';
 if(origin()&&awardAt(c)!==k)t+='，当前可拿'+bname(awardAt(c));
 return t
}
function chestExplain(c){
 let j=c.class;
 return `<div class="chestInfo"><strong>${origin()?origins[origin()]+'拿到'+bname(awardAt(c)):'奖励随出身变化'}</strong><p>${origins[j]}拿到${item(c.other)}，其他两种出身拿到${item(c.weapon)}。</p><small>同一只箱子只领一种奖励。三种出身均已实测。</small>${origSwitch()}${chestProof(c)}</div>`
}
function sectionNav(r,prev,next){return `<div class="nextPages">${prev?A(r+prev[0],prev[1],'linebtn','back'):''}${next?A(r+next[0],next[1],'linebtn','arrow'):''}</div>`}
const safeFaces=['祈祷主','莉耶芙','贞德','灰心丧气的勇者','圣女护卫奥克斯','圣女护卫贝利欧尔','会说话的花','商人（暴风之律）','逃避追杀的伤者','黑之教戒师艾兹瓦尔德'];
function starterPeople(){return safeFaces.filter(w=>N[w])}
function noviceItem(k){
 const t=T[k];if(!t)return false;
 if(['w101','w112','w167','w255','a59','a79','i47','i49','i8','i16','i28','c1','c2','c3','s12','s13','s14','s160','s161','s1','s2','e116','e115'].includes(k))return true;
 if(k.startsWith('w')&&t.series&&['w101','w112','w167','w255'].includes(t.series[0]))return true;
 if(k.startsWith('i')&&(+k.slice(1)<=50||k==='i53'))return true;
 if(t.get?.some(([p,c,d])=>introMaps.includes(p[0])&&['闪光','宝箱'].includes(d))&&!t.book&&!/遗灰|遗骸/.test(t.n))return true;
 return t.shop?.some(([p])=>p[0]===10&&p[1]===17)||['s151','s234','s105','s106','s94','s95'].includes(k)
}
const earlyPinBy=(c)=>['pick',c.m,c.x,c.y].join('-');
function pinKey(mid,p){return 'pick'+mid+'-'+p.x+'-'+p.y}
const collected=(m,p)=>!!pref.checks[pinKey(m.id,p)],hasDrop=p=>p.l.some(t=>t.t==='loot'||t.t==='reward');
function bodyTag(k,s){return `<span class="tag ${k}">${h(s)}</span>`}

function firstQuestion(q){
 return !!q&&([97,100].includes(q.at[0])||['q15-6-1-6','q15-11-1-6'].includes(q.id))
}
function chestProof(c){
 let o=origin();
 return row(c.tests.flatMap(([got,pic],i)=>!o||o===i+1?[shot(pic,o?'查看开箱实拍':origins[i+1]+'实拍')]:[]))
}


const catalogKeys=Object.keys(T),forgeStarts=catalogKeys.filter(k=>T[k].series&&!T[k].prev),itemsByName={};
for(let k of catalogKeys)(itemsByName[norm(T[k].n)]??=[]).push(k);
const setFilter={};
const secondary=t=>t.src==='条目',bname=k=>T[k]?.n||k;
const cleanrefs=ls=>uniq(ls).filter(k=>T[k]);
const IT=(k,r)=>item(k,r), backItem=k=>A('item/'+k,T[k].n,'inlineLink');
function sourceTag(v){return badge(secondary(v)?'仅参数':v.src,['实战','实拾'].includes(v.src)?'ok':v.candy?'g':'')}
function itemTags(k){
 let v=T[k];return uniq([v.g,v.src,secondary(v)?'仅参数':'',v.candy?'糖果兑换':'',v.shop?.length?'商店':'',v.fought?.length?'实战':'',v.drop?.length?'战斗掉落':'',v.prev?'强化后':'',v.taught?.length?'事件习得':'',v.owner?'可用角色':'',v.learnBy?.length?'升级获得':'',v.via?.some(d=>d[0]==='i')?'道具关联':'',v.via?.some(d=>d[0]==='w')?'武器关联':'',v.hit?.[1]||''].filter(x=>x&&x!=='条目'))
}
function kitSearch(k){
 const v=T[k];return [k,v.n,v.g,v.alias,v.base,v.d,...v.f||[],...itemTags(k),...v.drop?.map(bname)||[],...v.via?.map(bname)||[],...v.ref?.map(bname)||[],...v.drops?.map(([x])=>bname(x))||[],...v.get?.map(([p])=>M[p[0]].n)||[],...v.place?.map(([m])=>M[m].n)||[],...v.roam?.map(m=>M[m].n)||[]].join(' ')
}
function shortSpecs(k){
 const v=T[k],a=k[0];
 if(a==='e')return ['HP '+fmt(v.st[0]),'基础魂 '+fmt(v.gain[0]),v.place?.length?M[v.place[0][0]].n:v.roam?.length?M[v.roam[0]].n:''].filter(Boolean).join('　');
 if(a==='w'||a==='a'){
  let z=v.st.map((v,i)=>v?D.stat[i]+sign(v):'').filter(Boolean);return [...z,...v.f||[]].slice(0,3).join('　')||v.d?.split('\n')[0]||'';
 }
 if(a==='s')return [(v.cost[0]||v.cost[1])?'MP '+v.cost[0]+(v.cost[1]?'　TP '+v.cost[1]:''):'无 MP、TP 消耗',v.act[0],v.hit?.[1],v.hit?.[0]].filter(Boolean).join('　');
 if(a==='t')return v.f?.slice(0,3).join('　')||v.d?.split('\n')[0]||'查看持续及解除方式';
 if(a==='c')return '习得记录 '+v.learn.length+' 项'+(v.initial?.length?'　初装 '+v.initial.map(bname).join('、'):'');
 return v.f?.slice(0,2).join('　')||v.d?.split('\n')[0]||'查看详情'
}
function libraryEntry(k){
 let v=T[k],mini=[v.candy?'糖果 × '+v.candy:'',v.shop?'商店 '+fmt(v.shop[0][1])+' 魂':'',v.series&&!v.prev?'最高 +'+T[v.series.at(-1)].lv:''].filter(Boolean);
 return rootUrl('item/'+k,`<span class="libIcon">${I(cats[k[0]][1],21)}</span><div class="grow"><div class="entryName"><b>${h(v.n)}</b>${badge(v.g)}</div><small>${h(shortSpecs(k))}</small></div>${mini.length?`<span class="entryExtra">${h(mini[0])}</span>`:''}${sourceTag(v)}${I('right',16)}`,'biglink libEntry')
}
function catalogTabs(k){
 return tabs((['s','c','t'].includes(k)?['s','c','t']:['i','w','a']).map(t=>['catalog/'+t,cats[t][0],cats[t][1]]),'catalog/'+k)
}
views.skills=()=>views.catalog('s');
views.enemy=()=>views.catalog('e');
views.catalog=(k='i')=>{
 if(!cats[k])k='i';
 const id='cat-'+k,all=catalogKeys.filter(v=>v[0]===k),equipped=['w','a'].includes(k),got=all.filter(x=>!secondary(T[x])).length;
 let f=setFilter[id]??={all:false,tier:false,order:'normal'};
 let intro={i:'查使用效果、实拾与消耗地点。魔书、圣书还可以跳到具体招式。',w:'同一武器的各级放在一起。数据库的武器系别和中文名称可能不同，按名称查找最直接。',a:'防具、戒指和宠爱一起查。留心固定增减和倍率，后者会影响角色最终数值。',s:'从魔书、职业或武器找技能。敌方同名招式可能有不同消耗与目标，请看条目编号。',t:'查持续时间、行动限制和解除条件，也可以反查会附加这种状态的招式。',c:'初始出身、同伴的基础属性与学习表。技能等级表和供魂实测记录分开列出。',e:'同名的不同形态分条登记。HP、基础魂、掉落分母与敌方行动权重取自本机数据。'}[k];
 let filters=(got<all.length?`<label class="check"><input type="checkbox" id="showUnused" ${f.all?'checked':''}><span>含仅参数 ${all.length-got} 项</span></label>`:'')+(k==='w'?`<label class="check"><input type="checkbox" id="showTiers" ${f.tier?'checked':''}><span>展开强化等级</span></label>`:'');
 let sorts=[['normal','编号顺序'],['name','按名称']];
 if(equipped||k==='e')sorts.push(['0','HP 从高到低'],['2','攻击从高到低'],['3','防御从高到低'],['4','魔力从高到低'],['6','速度从高到低']);
 if(k==='e')sorts.push(['gold','基础魂从高到低']);if(k==='s')sorts.push(['mp','MP 消耗从低到高']);
 let field=()=>fmt(all.length)+' 项　·　'+cats[k][0];
 let comp=(a,b)=>f.order==='normal'?Number(a.slice(1))-Number(b.slice(1)):f.order==='name'?collator.compare(T[a].n,T[b].n):f.order==='gold'?T[b].gain[0]-T[a].gain[0]:f.order==='mp'?T[a].cost[0]-T[b].cost[0]:T[b].st[+f.order]-T[a].st[+f.order];
 all.sort(comp);
 later(()=>{
  let ui=$('#showUnused'),tier=$('#showTiers');
  if(ui)on(ui,'change',()=>{f.all=ui.checked;invalidate(id)});
  if(tier)on(tier,'change',()=>{f.tier=tier.checked;invalidate(id)});
  on($('#catSort'),'change',ev=>{f.order=ev.target.value;all.sort(comp);invalidate(id)});
  on($('[data-facet="'+id+'"]'),'change',ev=>{if(ev.target.value==='仅参数'&&ui)ui.checked=f.all=true;if(ev.target.value==='强化后'&&tier)tier.checked=f.tier=true;invalidate(id)});
 });
 let introNav=k==='e'?tabs([['boss','实战记录','helm'],['catalog/e','敌人图鉴','list']],'catalog/e'):catalogTabs(k);
 let special=k==='i'?row([item('i47'),item('i49'),item('i53'),A('tales','32 本童话','chip','book'),A('shops','哪里能买','chip','shop')]):k==='a'?refs(['a105','a131','a104','a87','a110']):k==='w'?refs(['w255','w261','w244','w112','w134']):k==='s'?refs(['s297',...catalogKeys.filter(t=>t[0]==='s'&&['内在潜力','魂之巨矢连射','冰结的魔弹','弹反'].includes(T[t].n)&&T[t].src==='习得')]):'';
 return title(k==='i'?'道具与装备':k==='e'?'敌人图鉴':cats[k][0],field(),intro,equipped?A(k==='w'?'compare/w255/w260':'compare/a87/a105','比较装备','linebtn','swap'):'')
 +introNav+`<div class="catPrefs">${special}${row([filters,select('catSort',sorts,f.order,'排序')])}</div>`
 +listView(id,all,libraryEntry,{size:36,hint:k==='e'?'敌人、所在地点或掉落物':'名称、效果、获取方式或编号',all:'全部类型',facets:itemTags,search:kitSearch,keep:t=>(f.all||!secondary(T[t]))&&(k!=='w'||f.tier||!T[t].prev||!!norm(uiFilters[id]?.word))})
 +`<div class="mt">${tips('仅参数表示本版有名称和数值，尚未确认正常取得或使用途径。暂不把这类条目列作收集目标。')}</div>`
};
function statGrid(s,delta=false){
 return `<div class="statGrid">${s.map((x,i)=>`<div><small>${D.stat[i]}</small><b class="${delta&&x<0?'bad':delta&&x>0?'mint':''}">${delta?(x?sign(x):'—'):fmt(x)}</b></div>`).join('')}</div>`
}
function propLines(arr){return `<ul class="effectList">${arr.map(v=>`<li>${h(v)}</li>`).join('')}</ul>`}
function statsActive(v){
 let z=v.act,a=[];
 if(v.cost)a.push(['消耗',`MP ${v.cost[0]}　TP ${v.cost[1]}`],['使用后获得 TP',v.cost[2]]);
 if(z)a.push(['对象',z[0]],['可用时间',z[1]],['命中类型',z[2]],['基础成功率',z[3]+'%'],['重复次数',z[4]],['行动速度',sign(z[5])]);
 if(v.hit)a.push(['效果',v.hit[0]],['属性',v.hit[1]],['浮动',v.hit[2]+'%'],['可暴击',v.hit[3]?'是':'否']);
 if(v.need?.length)a.push(['需要武器系别',v.need.join(' 或 ')]);
 if(v.duration){
  let [when,l,u,last,damage,ch,walk,steps,restriction]=v.duration;
  a.push(['行动限制',['无','攻击敌方','攻击任一方','攻击友军','无法行动'][restriction]||'其他'],['自动解除',['无','行动结束','回合结束'][when]],['持续回合',when?(l===u?l:l+' 至 '+u):'—'],['战斗结束解除',last?'是':'否'],['受击解除',damage?ch+'%':'否'],['行走解除',walk?steps+' 步':'否']);
 }
 return a.length?`<dl class="propList">${a.map(([x,y])=>`<div><dt>${h(x)}</dt><dd>${h(y)}</dd></div>`).join('')}</dl>`:''
}
function stageShopFor(p){return D.shops.find(q=>q.p.join()===p.join())}
function vendorList(k,v){
 const out=[];
 if(v.candy){
  let e=E.exchange.find(q=>q.k===k);
  out.push(`<div class="spread">${A('store/89-4','后院兑换','chip','shop')}${num(v.candy,'颗糖果')}${shot(e.photo)}</div>`)
 }
 if(v.shop)out.push(...v.shop.map(([p,c,stage])=>{let s=stageShopFor(p);return `<div class="shopRow"><div class="spread">${A('store/'+s.id,s.n,'inlineLink')}<span>${num(c,'魂')}</span></div><small>${h(M[p[0]].n)} ${h(stage)}</small></div>`}));
 return out.length?box('购买与兑换',stack(out)):'' 
}
function enemySummary(k){
 const v=T[k];return bname(k)+(v.st?' · '+fmt(v.st[0])+' HP':'')+(secondary(v)?' · 仅参数':'')
}
function supply(k,v){
 let info=[];
 if(v.prev){
  let [a,n,c]=v.prev;
  info.push(box('本级配方',row([item(a),'+',item(n,bname(n)+' × '+c)])+'<hr>'+arrow('forge/'+k,'累计计算材料')))
 }
 if(v.initialFor)info.push(box('初始装备',refs(v.initialFor)+notePara('记录初始配置，不保证可卸下转交给主角。','fine')));
 if(v.get)info.push(box('获得地点',listblock(v.get.map(([p,c,t,why,ne])=>{
  let caveat=getCaveat(p,k);let r=loot[p[0]+'-'+ne],ok=v.seen?.includes(p[0]+'-'+ne),site=AT.maps[p[0]];
  return `<div class="lineItem"><div class="grow">${pos(p)}<small>${h([t+' × '+c,why,caveat].filter(Boolean).join('　·　'))}</small></div>${ok?badge('实拾','ok'):badge('条件事件')}</div>`
 }))+notePara('同一处可能列出多种前置或奖励，不能把互斥结果相加。','fine')));
 if(v.drop?.length)info.push(box('可能掉落的敌人',listblock(v.drop.slice().sort((x,y)=>+secondary(T[x])-+secondary(T[y])).map(t=>{
  let a=T[t],ch=a.drops.filter(z=>z[0]===k);return biglink('item/'+t,enemySummary(t),ch.map(([k,d])=>d===1?'基础必掉':'基础概率 1/'+d).join('，'),'helm')
 }))));
 if(v.spent)info.push(box('消耗或交付地点',stack(v.spent.map(([p,c,w])=>row([pos(p),badge('× '+c),w?h(w):''])))));
 if(v.redeem)info.push(box('可兑换物品',refs(v.redeem),arrow('store/89-4','看价格')));
 if(v.forge?.length)info.push(box('用于强化',row(uniq(v.forge.map(t=>T[t].series?.[0]||t)).map(t=>A('forge/'+t,bname(t),'chip','forge')))));
 if(v.taught)info.push(box('事件习得',listblock(v.taught.map(([p,w])=>biglink(mapurl(p),gps(p),w||'依事件进度','pin')))));
 if(v.learnBy?.length)info.push(box('随等级习得',listblock(v.learnBy.map(([t,l])=>biglink('item/'+t,bname(t),`等级 ${l}${secondary(T[t])?' · 仅参数职业':''}`,'person')))));
 if(v.via?.length)info.push(box('提供或关联此效果',refs(v.via.slice(0,24))+(v.via.length>24?details('查看更多关联',refs(v.via.slice(24))):'')));
 if(v.foes?.length)info.push(box('使出这招的敌人',refs(v.foes.slice(0,18))+(v.foes.length>18?details('查看更多敌人',refs(v.foes.slice(18))):'')));
 return info
}
function enemyFields(k,v){
 let info=[];
 if(v.drops?.length){
  let count={};for(let [d,ch]of v.drops)count[d+'|'+ch]=(count[d+'|'+ch]||0)+1;
  info.push(box('掉落表',tabular(['物品','单栏基础概率','栏数'],entries(count).map(([id,n])=>{let [t,ch]=id.split('|');return [item(t),ch==='1'?'100%':'1 / '+ch,n]}))+notePara('同一物品可能占多个掉落栏。变身前后不能直接把两张表相加。','fine')))
 }
 if(v.moves?.length)info.push(box('行动与条件',tabular(['招式','评分','出现条件'],v.moves.map(([s,a,c])=>[item(s),a,h(c||'无特别条件')]))+notePara('评分是挑选行动时用的权重依据。它不能直接换算成出招百分比。','fine')));
 if(v.place?.length)info.push(box('事件所在位置',row(v.place.map(p=>pos(p)))+(v.phase?.length?notePara('包含战斗中的变化形态。','fine'):'')+notePara('图上标的是事件的初始格，走动的敌人可能出现在附近。','fine')));
 if(v.roam?.length)info.push(box('区域遇敌',locs(v.roam)));
 return info
}
function seriesView(k){
 let v=T[k],ids=v.series,base=ids[0];return box('同一武器的其他等级',row(ids.map(a=>A('item/'+a,'+'+T[a].lv,'chip '+(a===k?'marked':''))))+row([A('forge/'+k,'计算强化材料','linebtn','forge'),A('compare/'+k+'/'+(k===ids.at(-1)?base:ids.at(-1)),'比较数值','linebtn','swap')]))
}
views.item=k=>{
 if(!Object.hasOwn(T,k))return views.catalog();
 let v=T[k],t=k[0],enemy=t==='e',gear=['a','w'].includes(t),cls=t==='c',magic=t==='s',usable=t==='i'&&v.act[1]!=='不可直接使用';
 let main=[],aside=[],inf=[v.g,secondary(v)?'仅参数':v.src,k.toUpperCase()];
 if(v.tip)main.push(tips(v.tip,'查考'));if(v.checkweb)aside.push(biglink('sources','本机与公开资料对读','查看核对到的出处和差异','file'));
 if(secondary(v))main.push(tips('已确认本机的名称和数值。常规流程中的取得、出现或使用途径仍待确认。'));
 if(['e115','e116','w255'].includes(k))main.unshift(biglink('dragon','序章与长阶的两场飞龙战','战斗时机、弹反与防御','sword'));if(starterKeys.includes(k))main.unshift(biglink('origins','比较三种出身','初始面板、赠礼和三只差异宝箱','person'));if(v.book)main.push(biglink('tale/'+v.book,'归架与取得路线',books[v.book].spot,'book'));
 if(v.st)main.push(box(enemy?'基础属性':'装备数值',statGrid(v.st,gear)+(enemy?row([badge('战斗魂 '+fmt(v.gain[0]),'g'),badge('经验 '+fmt(v.gain[1]))]):'')));
 if(v.curve)main.push(box('基础成长',tabular(['等级',...D.stat],v.curve.map((r,i)=>[[1,50,99][i],...r.map(fmt)]),'nwrap')+notePara('取职业表中的三个等级点。装备、状态、供魂等实际变化另算。','fine')));
 if(v.act&& (magic||usable)||v.duration)main.push(box(t==='t'?'持续与解除':'使用参数',statsActive(v)));
 if(v.f?.length)main.push(box(enemy?'属性倍率与抗性':'效果',propLines(v.f)+((enemy||gear)&&v.f.some(x=>x.includes('生效率')||x.includes('攻击附加'))?notePara('生效率与抗性按倍率处理。状态附加率还会受到目标抗性的影响。','fine'):'')));
 if(v.learn?.length)main.push(box('升级习得',tabular(['等级','技能','使用目标'],v.learn.map(([lv,s])=>[lv,item(s),h(T[s]?.act?.[0])]))));
 if(v.owner){
  if(N[v.owner])aside.push(biglink('person/'+v.owner,'人物路线',v.owner,'person'));
  if(v.initial)aside.push(box('初始装备',refs(v.initial)));
  let readings=D.levels.filter(r=>r.name===v.owner);
  if(readings.length)aside.push(box('供魂记录',stack(readings.map(t=>details('本次升至 '+t.lv+' 级',notePara(t.what)+'')))));
 }
 if(v.series)main.push(seriesView(k));
 if(v.shop||v.candy)aside.push(vendorList(k,v));
 if(v.fought)aside.push(box('我们实际遇到的战斗',listblock(v.fought.map(q=>biglink('fight/'+q,battles[q].name,battles[q].part,'sword')))));
 if(enemy)main.push(...enemyFields(k,v));
 else aside.push(...supply(k,v));
 if(v.ref)main.push(box('关联条目',refs(v.ref)));
 let sameName=(itemsByName[norm(v.n)]||[]).filter(x=>x!==k);
 if(sameName.length)aside.push(box('同名条目',row(sameName.map(id=>item(id,(id[0]==='e'?enemySummary(id):T[id].g)+' · '+id)))));
 if(t==='i'||gear)aside.push(box('条目信息',stack([row([badge(v.g),v.type?badge(v.type):'',t==='i'?badge(usable?(v.cons?'使用消耗':'可重复使用'):'不能直接使用'):'']),notePara('数据表基准价 '+fmt(v.p)+' 魂。实际售价请以具体商店为准。','fine'),gear?A('compare/'+k+'/'+(k==='w255'?'w260':t==='a'?'a105':'w255'),'与另一件比较','linebtn','swap'):''])));
 let ids=Q.filter(a=>a.options.some(o=>o.paths.some(p=>p.ref.includes(k))));
 if(ids.length)main.push(box('相关选择',listblock(ids.slice(0,6).map(choiceLink))+(ids.length>6?details('其余 '+(ids.length-6)+' 组',listblock(ids.slice(6).map(choiceLink))):'')));
 let catalogLink=A('catalog/'+t,cats[t][0],'linebtn',cats[t][1]);
 if(!aside.length)aside.push(box('继续查询',row([catalogLink,btn('search','搜全书','search')])));
 if(!main.length)main.push(box('收录说明',notePara(v.d||'从关联位置查阅取得方式与使用条件。')));
 return title(v.n,inf.join('　·　'),v.d||'',catalogLink)+`<div class="split"><div class="stack">${main.join('')}</div><div class="stack">${aside.join('')}</div></div>`
};

function diffStats(first,second){
 let a=T[first],b=T[second];
 return tabular(['固定数值',a.n,b.n,'变化'],D.stat.map((s,i)=>{
  let d=b.st[i]-a.st[i];return [s,fmt(a.st[i]),fmt(b.st[i]),`<b class="${d<0?'bad':d>0?'mint':'muted'}">${d?sign(d):'—'}</b>`]
 }),'diffTable')
}
function gearEffects(a,b){
 const A=T[a].f||[],B=T[b].f||[],minus=A.filter(q=>!B.includes(q)),plus=B.filter(q=>!A.includes(q)),same=A.filter(q=>B.includes(q));
 return stack([minus.length?`<div class="effMinus"><h4>换下 · ${h(bname(a))}</h4>${propLines(minus)}</div>`:'',plus.length?`<div class="effPlus"><h4>换上 · ${h(bname(b))}</h4>${propLines(plus)}</div>`:'',same.length?`<div><h4>相同效果</h4>${propLines(same)}</div>`:'',A.length+B.length?'':notePara('两件装备都没有额外的效果条目。')])
}
views.compare=(a='w255',b='w260')=>{
 if(!T[a]?.st||!['a','w'].includes(a[0]))a='w255';
 const k=a[0],isW=k==='w';
 if(!T[b]?.st||b[0]!==k)b=isW?'w260':'a105';
 let values=catalogKeys.filter(t=>t[0]===k).map(t=>[t,bname(t)+' · '+T[t].g+(secondary(T[t])?'（仅参数）':'')]);
 later(()=>{for(let s of $$('.compareTop select'))on(s,'change',()=>jump('compare/'+$('#pickA').value+'/'+$('#pickB').value))});
 function pick(t,id,lab){return `<div><label for="${id}">${lab}</label>${select(id,values,t,lab)}<div class="spread">${backItem(t)}${T[t].series?A('forge/'+t,'查强化','chip','forge'):sourceTag(T[t])}</div>${notePara(T[t].d||'','fine')}</div>`}
 let sw=A('compare/'+b+'/'+a,'对调','linebtn','swap');
 return title('比较装备',cats[k][0]+'　/　替换前后','变化取右侧减左侧。固定数值和倍率在不同阶段生效，面板最终值还与角色、状态和其他装备有关。',A('catalog/'+k,'返回图鉴','linebtn','bag'))
 +tabs([['compare/w255/w260','武器','sword'],['compare/a87/a105','防具与戒指','shield']],isW?'compare/w255/w260':'compare/a87/a105')
 +`<div class="panel compareTop">${pick(a,'pickA','原装备')}${sw}${pick(b,'pickB','替换为')}</div>`
 +((!isW&&T[a].g!==T[b].g)?tips('两件装备所在的部位不同。可对照属性，实际配装请看装备栏。'):'')
 +`<div class="split mt">${box('属性对照',diffStats(a,b))}${box('特殊效果',gearEffects(a,b))}</div>`
};
function forgePlan(base,from,toLevel){
 let vs=T[base].series,items={},total=0,extra=0;
 const rows=vs.slice(from,toLevel).map(t=>{
  let [next,k,c]=T[t].next;
  items[k]=(items[k]||0)+c;
  return [A('item/'+t,'+'+T[t].lv,'inlineLink')+' → '+A('item/'+next,'+'+T[next].lv,'inlineLink'),item(k,bname(k)+' × '+c),shortSpecs(next)?h(shortSpecs(next)):'—']
 });
 const amounts=entries(items).map(([k,c])=>{
  let f=T[k],cost=f.shop?.find(t=>t[0][0]===10)?.[1];
  if(cost)total+=cost*c;if(f.candy)extra+=f.candy*c;
  return `<div class="material">${item(k)}<b>× ${c}</b><small>${cost?fmt(cost*c)+' 魂':f.candy?(f.candy*c)+' 颗糖果':'看取得方式'}</small></div>`
 });
 const a=vs[from],b=vs[toLevel];
 return `<div class="split mt"><div class="stack">${box('所需材料',stack(amounts,'materialList')+`<div class="spread forgeCost"><span>若全部购买</span><b>${[total?fmt(total)+' 魂':'',extra?extra+' 颗糖果':''].filter(Boolean).join(' ＋ ')}</b></div>`+notePara('材料按黑兔子阶段足够时的售价估算，原盘按后院糖果兑换。未扣除已有库存。','fine')+row([A('store/10-2','黑兔子','chip','shop'),A('store/89-4','查兑换','chip','bag')]))}
 ${box('逐级配方',tabular(['强化','消耗','强化后主要数值'],rows,'recipe'))}</div>
 <div class="stack">${box('从 +'+from+' 到 +'+toLevel,diffStats(a,b)+`<div class="mt">${gearEffects(a,b)}</div>`,arrow('compare/'+a+'/'+b,'单独对照'))}${box('起点与成品',listblock([libraryEntry(a),libraryEntry(b)]))}</div></div>`
}
views.forge=(id='w255',argStart,argEnd)=>{
 if(!T[id]?.series)id='w255';
 let vs=T[id].series,base=vs[0],last=vs.length-1;
 let start=argStart==null?(T[id].lv<last?T[id].lv:0):Math.min(last-1,Math.max(0,parseInt(argStart)||0)),end=Math.min(last,Math.max(start+1,parseInt(argEnd)||last));
 const levels=vs.map((t,i)=>[i,'+'+i]);
 later(()=>{
  const s=$('#forgeA'),d=$('#forgeB');
  on($('#forgeWeapon'),'change',e=>jump('forge/'+e.target.value));
  function change(){start=+s.value;end=Math.max(start+1,+d.value);d.innerHTML=selopts(levels.slice(start+1),end);$('#forgePlan').innerHTML=forgePlan(base,start,end);replaceRoute('forge/'+base+'/'+start+'/'+end,'强化 '+bname(base)+'　+'+start+' → +'+end)}
  on(s,'change',change);on(d,'change',change)
 });
 return title('武器强化',forgeStarts.length+' 个系列　/　'+D.up.length+' 张配方','选武器和等级即可累计用料。飞龙剑到 +5，其余十七个系列到 +10。点击材料可以查拾取、掉落和售价。',A('person/锻冶屋罗布斯','锻冶屋罗布斯','linebtn','forge'))
 +`<div class="forgeSelect panel"><label>选择武器${select('forgeWeapon',forgeStarts.map(k=>[k,T[k].n+' （最高 +'+T[k].series.map(a=>T[a].lv).at(-1)+'）']),base,'选择武器')}</label><label>当前等级${select('forgeA',levels.slice(0,last),start,'当前等级')}</label>${I('arrow')}<label>目标等级${select('forgeB',levels.slice(start+1),end,'目标等级')}</label>${pos(N['锻冶屋罗布斯'].pts[0],'铁匠位置')}</div><div id="forgePlan" aria-live="polite">${forgePlan(base,start,end)}</div>`+section('其他可强化武器',row(forgeStarts.filter(v=>v!==base).map(k=>A('forge/'+k,bname(k),'chip'))))
};
function replaceRoute(r,n){
 if(route===r)return;let old=route;route=r;parts=r.split('/');history.replaceState(null,'',to(r));currentTitle=n||currentTitle;
 if(pref.last[0]?.r===old){pref.last[0]={r,n:currentTitle,from:here};writePref()}
 if($('.title-tools [data-act=bookmark]'))$('.title-tools [data-act=bookmark]').outerHTML=favbutton();
 if($('.title-tools .quickNote'))$('.title-tools .quickNote').outerHTML=noteButton();
 setNav()
}
function shopIntro(a){return biglink('store/'+a.id,a.n,M[a.p[0]].n+' · '+a.ls.length+' 项'+(a.id==='10-2'?'，进度解锁':a.id==='89-4'?'，用糖果兑换':''),'shop')}
views.shops=()=>title('商店与兑换','15 处货架　/　按地点查价','同一位商人可能在不同地点出现。列表按交易事件的位置登记，具体能否交易还看对话与剧情。')
 +`<div class="split shopFront">${box('黑兔子卖万能钥匙吗？',notePara('卖。圣森中央从第 1 阶段起卖万能钥匙，每把 1,000 魂。第 7 阶段起卖糖果，每颗 5,000 魂。')+row([A('store/10-2','对照进度与货架','linebtn','shop'),shot(E.rabbit[0],'看标价')]))}${box('后院 · 糖果怎么花？',notePara('两把武器各 15 颗，呼扭呼扭 5 颗。我们在兑换窗口逐项翻了 15 种商品，可以按图核对。')+row([A('store/89-4','算糖果预算','linebtn','bag'),item('i49')]))}</div>`
 +section('逐店查看',listView('shopList',D.shops,shopIntro,{hint:'搜商品、商人或所在地图',search:s=>[s.n,M[s.p[0]].n,...s.ls.map(([k])=>bname(k))].join(' '),facets:s=>s.id==='89-4'?'糖果':s.id==='10-2'?'分阶段':'普通商店',cls:'shopList'}));
const priceStage=s=>Number(s?.match(/\d+/)?.[0])||0;
let shopStage=7,candyFunds=15,candyCart=new Set();
function rabbitTable(a,stage){
 let ys=a.ls.filter(t=>priceStage(t[2])<=stage).sort((a,b)=>priceStage(a[2])-priceStage(b[2]));
 return `<div class="spread shopStatus"><b>阶段 ${stage}　·　${ys.length} 项</b>${row([badge('万能钥匙 '+(stage>=1?'1,000 魂':'还未上架'),stage>=1?'ok':''),badge('糖果 '+(stage>=7?'5,000 魂':'还未上架'),stage>=7?'ok':'')])}</div>`+tabular(['商品','单价（魂）','上架进度','用途或主要效果'],ys.map(([k,p,s])=>[item(k),fmt(p),priceStage(s)===stage?badge(s,'g'):h(s),h(shortSpecs(k))]),'wares')
}
function candyTotal(){return shops['89-4'].ls.reduce((s,[k,c])=>s+(candyCart.has(k)?c:0),0)}
function updateCandy(){
 const total=candyTotal(),balance=candyFunds-total;
 $('#candySum').innerHTML=row([badge('已选 '+candyCart.size+' 件'),badge('共 '+total+' 颗','g'),badge(balance>=0?'还剩 '+balance+' 颗':'还缺 '+(-balance)+' 颗',balance>=0?'ok':'rust')])+(balance<0?notePara('若已解锁黑兔子的糖果，补齐约需 '+fmt(-balance*5000)+' 魂。','fine'):'');
 for(let el of $$('[data-sweet]')){
  let t=el.dataset.sweet,selected=candyCart.has(t);
  el.checked=selected;
  let short=T[t].candy-balance;
  let b=$('[data-budget="'+t+'"]');b.textContent=selected?'已选':short>0?'差 '+short+' 颗':'可换';b.className=selected?'gold':short>0?'muted':'mint'
 }
}
handlers.clearCandy=()=>{candyCart.clear();updateCandy()};
views.store=id=>{
 if(!Object.hasOwn(shops,id))return views.shops();
 let a=shops[id],rabbit=id==='10-2',sweet=id==='89-4';
 let body=title(a.n,M[a.p[0]].n+'　·　'+a.ls.length+' 项',rabbit?'从进度 0 起查看每一批新增货物。阶段 7 已包含之前全部商品。':sweet?'勾选想兑换的物品，每种按一件试算。查看图号可以核对商品名称和糖果消耗。':'记录这个位置出现过的商品。交易前先看人物是否已移动、离开或进入其他事件。',pos(a.p,'地图 '+gps(a.p,false),'linebtn'));
 if(rabbit){
  later(()=>on($('#rabbitNum'),'change',ev=>{$('#rabbitTable').innerHTML=rabbitTable(a,shopStage=+ev.target.value)}));
  body+=box('选择商店进度',`<div id="rabbitTable">${rabbitTable(a,shopStage)}</div>`,select('rabbitNum',Array.from({length:8},(_,i)=>[i,'阶段 '+i+(i===7?' 或更高':'')]),shopStage,'选择商店进度'))
  +section('店内实拍',gallery(E.rabbit))
  +section('哪些战斗会推进商店？',notePara('下列 11 组事件中有增加进度的指令。地点和形态可能互斥，同组只列一次。请以货架上实际出现的物品判断当前阶段。')+tabular(['事件组','相关地点','对应敌人或形态'],D.progress.map(q=>[h(q.n),row(uniq(q.loc.map(t=>t[0])).map(m=>pos(q.loc.find(x=>x[0]===m),M[m].n))),refs(q.ref)])))
 }else if(sweet){
  later(()=>{
   let input=$('#candyFunds');
   on(input,'input',()=>{candyFunds=Math.max(0,Math.min(9999,Math.floor(+input.value||0)));updateCandy()});
   on(input,'change',()=>input.value=candyFunds);for(let el of $$('[data-sweet]'))on(el,'change',()=>{if(el.checked)candyCart.add(el.dataset.sweet);else candyCart.delete(el.dataset.sweet);updateCandy()});updateCandy()
  });
  body+=box('',`<div class="candyBox"><label>手里的糖果 <input type="number" min="0" max="9999" id="candyFunds" value="${candyFunds}"> 颗</label><div id="candySum" aria-live="polite" class="grow"></div>${btn('clearCandy','清空选择','back')}</div>`)
  +`<div class="mt">${tabular(['加入','商品','糖果','预算','主要效果','原图'],a.ls.map(([k,p,s,n])=>[`<input type="checkbox" data-sweet="${k}" aria-label="选择${h(T[k].n)}">`,item(k),num(p,''),`<span data-budget="${k}"></span>`,h(shortSpecs(k)),shot(n)]),'wares candyTable')}</div>`
  +section('糖果来源',row([item('i49'),A('store/10-2','黑兔子 · 第 7 阶段起出售','chip','shop')]))
 }else body+=tabular(['商品','单价（魂）','类型','用途或主要效果'],a.ls.map(([k,p])=>[item(k),fmt(p),h(T[k].g),h(shortSpecs(k))]),'wares');
 const who=N[a.n]?a.n:rabbit&&N['黑兔子']?'黑兔子':'';
 return body+section('接着查',row([A('shops','其他商店','chip','shop'),who?npclink(who):'',...D.shops.filter(s=>s.id!==id&&s.n===a.n).map(s=>A('store/'+s.id,'同一商人 · '+M[s.p[0]].n,'chip','pin'))]))
};

const fightLink=b=>biglink('fight/'+b.id,b.name,[M[b.m].n,'Lv. '+b.level,b.n+' 次行动'].join('　·　'),'helm',badge(b.part,b.part==='王座复核'?'g':''));
const achLink=a=>biglink('ach/'+a.code,a.n,a.d,'award');
function extrasAch(q){
 const x=q.extra;
 return x?box(x.how,`<div class="prose">${paras(x.body)}</div>${gallery(x.pics)}`,badge(x.where,'ok')):''
}
views.boss=()=>{
 let ls=[...D.battles],id='fightList';
 return title('首领与敌人',ls.length+' 场实战　·　'+catalogKeys.filter(k=>k[0]==='e').length+' 条敌方数据','战报按实战留档顺序排列，记录了当时的等级、行动和战后余血。点进敌人图鉴可查具体形态的属性、掉落和招式。',A('achieve','战斗成就','linebtn','award'))
 +tabs([['boss','实战记录','helm'],['catalog/e','敌人图鉴','list']],'boss')
 +`<div class="mt">${row([A('ach/AKAZUKIN','小红帽与魄罗的两种开局','chip','award'),A('ach/VIRUTO','维鲁托 · 从人到魔兽','chip','award'),A('frog','王座分支实测','chip','choice')])}</div>`
 +listView(id,ls,fightLink,{hint:'首领、地点、掉落或打法',facets:b=>[b.part,b.code?'对应成就':'其他战报'],size:24,search:b=>[b.name,b.code,M[b.m].n,b.tip,b.abilities.join(' '),...b.refs.map(bname),...b.refs.flatMap(k=>T[k].drops?.map(([t])=>bname(t))||[])].join(' ')})
};
function abilityLink(n){
 const ls=(itemsByName[norm(n)]||[]).filter(k=>['i','s'].includes(k[0])&&!secondary(T[k]));
 return ls.length===1?backItem(ls[0]):h(n)
}
views.fight=id=>{
 let b=battles[id];if(!b?.refs)return views.boss();
 let ach=acts[b.code],freq={},others=D.battles.filter(q=>q.id!==id&&q.refs.some(s=>b.refs.includes(s)));
 for(let action of b.seq)freq[action]=(freq[action]||0)+1;
 let enemies=b.refs.map(k=>{
  let v=T[k],drops=uniq(v.drops?.map(q=>q[0])||[]);
  return `<div class="foeKit">${biglink('item/'+k,v.n,'HP '+fmt(v.st[0])+'　·　基础魂 '+fmt(v.gain[0])+'　·　'+k.toUpperCase(),'helm')}${drops.length?refs(drops):''}</div>`
 });
 const counts=entries(freq).sort((a,b)=>b[1]-a[1]);
 let p=b.xy&&b.xy.length===2?[b.m,...b.xy]:null;
 const report=box('这一战',`<div class="battleNums">${[['主角等级',b.level],['战后 HP',b.endhp],['行动记录',b.n]].map(([n,v])=>`<div><small>${n}</small><b>${fmt(v)}</b></div>`).join('')}</div>${notePara(b.tip)}${b.pics.length?gallery(b.pics):''}`);
 let aView=box('行动明细',stack(counts.map(([n,c])=>`<div class="spellBar"><div>${abilityLink(n)}</div>${meter(c,counts[0][1])}<b>× ${c}</b></div>`),'spellBars')+details('按顺序查看 '+b.n+' 次记录',`<div class="seq">${b.seq.map((n,i)=>`<div><small>${pad(i+1)}</small>${abilityLink(n)}</div>`).join('')}</div>`)+notePara('按战斗记录中的操作排列。行动记录数与回合数可能不同。','fine'));
 let meta=box('发生地点',row([p?pos(p):loc(b.m),''])+notePara('坐标取自战斗记录中的我方位置，事件的起始格可在敌人条目查看。','fine'));
 let exact=box('开战时的敌方记录',tabular(['名称','HP'],b.foes.map(v=>[h(v.name),fmt(v.hp)])));
 let base=box('关联形态与掉落',stack(enemies,'foeSet')+notePara('按名称、血量和事件匹配本机敌人表。各形态列出的物品为可能掉落，实际取得请看战后记录。','fine'));
 return title(b.name,b.part+'　·　'+M[b.m].n,'',ach?A('ach/'+ach.code,'对应成就','linebtn','award'):A('boss','其他实战','linebtn','helm'))
 +`<div class="split">${stack([report,b.part==='王座复核'?biglink('frog','回到王座分支实测','看这场战斗前后等级、誓约与童话的差异','choice'):'',ach?.extra?extrasAch(ach):'',aView])}${stack([meta,exact,base,others.length?box('相关实战',listblock(others.map(fightLink))):'',ach?box('成就记录',achLink(ach)):''])}</div>`
};
let achOnly=false,achSort='original';
function achieveSummary(){
 let count=progressChecks('ach',D.ach.map(a=>a.code));return `<div class="spread"><h3>我的复走清单</h3><span>${num(count)} / 65</span></div>${meter(count,65)}`
}
function achRow(a){
 const b=battles[a.fight];let desc= [a.d,b?M[b.m].n:a.end?.length===1?'主线结局':'个人结局'].filter(Boolean).join('　·　');
 return `<div class="achRow">${biglink('ach/'+a.code,a.n,desc,'award',a.extra?badge('补完实录','g'):badge(a.type))}${track('ach'+a.code,'已复走')}</div>`
}
views.achieve=()=>{
 let rows=D.ach.slice(),id='achList';
 function sortAch(){if(achSort==='original')rows.splice(0,rows.length,...D.ach);else rows.sort((a,b)=>a.time.localeCompare(b.time))}
 sortAch();
 later(()=>{
  on($('#achOnly'),'change',e=>{achOnly=e.target.checked;invalidate(id)});
  on($('#achOrder'),'change',e=>{achSort=e.target.value;sortAch();invalidate(id)});
  on(main,'checked',e=>{if(e.detail.startsWith('ach')){$('#achSum').innerHTML=achieveSummary();if(achOnly)showList(id)}})
 });
 let fx=`<label class="check"><input type="checkbox" id="achOnly" ${achOnly?'checked':''}><span>未复走</span></label>`+select('achOrder',[['original','收录顺序'],['time','解锁次序']],achSort,'成就顺序');
 return title('Steam 成就','BLACK SOULS　/　65 项','编写时实测 65 / 65，其中 51 项关联战斗，14 项关联结局。下面的勾选单独记录你准备重走的进度，只保存在本地浏览器。',A('desk','查看我的进度','linebtn','mark'))
 +`<div class="panel" id="achSum">${achieveSummary()}</div>`
 +listView(id,rows,achRow,{size:65,extra:fx,facets:a=>[a.type,a.extra?'补完实录':'',a.end?.length>1?'个人结局':a.end?'主线结局':''],search:a=>[a.n,a.d,a.code,a.extra?.how,a.fight?M[battles[a.fight].m].n:''].join(' '),hint:'成就、首领、地点或编号',keep:a=>!achOnly||!pref.checks['ach'+a.code]})
};
views.ach=code=>{
 let a=acts[code];if(!a?.code)return views.achieve();
 let b=battles[a.fight],goal=a.end?ends[roster[a.end]?.id||a.end]:null;
 let link=goal?biglink(jumpEnd(a.end),goal.title||a.n,goal.summary||'查看白雾前置、结局正文和原图','fog'):b?fightLink(b):'';
 let bb=b?box('战斗要点',notePara(b.tip)+refs(b.refs)+(b.pics?.length&&!a.extra?gallery(b.pics):'')):goal?box('结局与路线',row([A('mist','白雾条件核对','chip','fog'),A('stories','全部结局','chip','book'),N[a.end]?npclink(a.end):''])+gallery(goal.pics||[],'six')):'';
 let proof=(a.pic?photo(a.pic):'')+`<dl class="propList"><div><dt>本次解锁次序</dt><dd>${h(a.time)}</dd></div><div><dt>内部编号</dt><dd>${h(a.code)}</dd></div></dl>`+notePara('顺序仅作路线参考，勾选不会改变 Steam 成就。','fine');
 return title(a.n,a.type+'成就　/　已解锁',a.d,A('achieve','全部成就','linebtn','award'))+`<div class="split">${stack([box('查看对应'+(b?'实战':'结局'),link),extrasAch(a),bb])}${stack([box('解锁记录',proof),box('本地清单',track('ach'+a.code,'我已复走这项成就'))])}</div>`
};


const surfMap={d:'伤害地形',w:'水域',l:'梯子',g:'草地',s:'壁面',b:'栈道',r:'道路',t:'杂地',f:'构筑物',v:'虚空'},
  pinHues={fire:'#ffad55',exit:'#90dfec',boat:'#85c5ff',shop:'#ffda78',npc:'#a3eec3',mark:'#d0d4ce',lock:'#fac6a1',move:'#bcb4ff',enemy:'#ff8d7a',loot:'#ffe88c',shelf:'#e6c699',room:'#eda1cc',q:'#cca6ff',reward:'#b8e999'},
  pinChars={fire:'焰',exit:'出',boat:'舟',shop:'店',npc:'人',mark:'!',lock:'锁',move:'跃',enemy:'战',loot:'物',shelf:'书',room:'忆',q:'?',reward:'赠'},
  tilePaint={d:'#b56b54',w:'#397385',l:'#f1d8a3',g:'#83a77e',s:'#a4aaa0',b:'#be9560',r:'#cbbd98',t:'#b1a083',f:'#b6b3a7',v:'#aab6b2'},
  shadowPaint={d:'#442e2a',w:'#245668',l:'#373a37',g:'#283e34',s:'#293537',b:'#554538',r:'#303c3d',t:'#313b36',f:'#263335',v:'#111c20'},
  pictFont='"Microsoft YaHei UI","PingFang SC","Noto Sans SC",sans-serif',titleFont='"Noto Serif SC","SimSun",serif',
  allM=Z.flatMap(z=>z.ms),shelfPin=(t)=>t.tag||AT.kinds[t.t],
  fixedTitle=(s,k)=>s.length>k?s.slice(0,k-1)+'…':s;
const canvasNew=(w,h)=>{let c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c},
 pointKey=(x,y)=>x+','+y,clamp=(a,x,y)=>Math.min(y,Math.max(x,a)),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),
 within=(m,x,y)=>x>=0&&x<m.w&&y>=0&&y<m.h&&Number.isInteger(x)&&Number.isInteger(y),mx=(m,x,y)=>x+y*m.w,unmx=(m,i)=>[i%m.w,Math.floor(i/m.w)],
 hasXY=(arr,x,y)=>arr.some(a=>a[0]===x&&a[1]===y),pointRec=(m,x,y)=>m.pins.find(a=>a.x===x&&a.y===y),
 exitsOf=m=>(m.ex||[]).map(v=>X[v]),countryName=z=>pad(z.id+1)+' · '+z.n,regionURL=z=>'maps/'+pad(z.id+1)+' '+z.n+'.png',
 printLink=z=>btn('saveChart',z?'保存地区简图':'保存地图','download',z?z.id:'world','linebtn');
function rBox(ctx,x,y,w,h,r,fill,stroke='',size=1){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);
 if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.lineWidth=size;ctx.strokeStyle=stroke;ctx.stroke()}
}
function cvText(c,s,x,y,size=16,col='#f0e3c6',align='center',bold=500,family=pictFont){
 c.font=bold+' '+size+'px '+family;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)
}
function strokeSeg(c,x,y,a,b,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
function circle(c,x,y,r,fill,stroke='',line=1){c.beginPath();c.arc(x,y,r,0,2*Math.PI);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}}
function diamond(c,x,y,r,col,stroke='',w=1){c.save();c.translate(x,y);c.rotate(Math.PI/4);rBox(c,-r*.7,-r*.7,r*1.4,r*1.4,1.6,col,stroke,w);c.restore()}
let worldPaper=null;
function loadPaper(){
 if(worldPaper)return worldPaper;
 const sample=document.createElement('span');sample.className='worldPaper';document.body.append(sample);
 let url=getComputedStyle(sample).backgroundImage.slice(5,-2);sample.remove();
 let im=new Image();worldPaper=new Promise((res,rej)=>{im.onload=()=>res(im);im.onerror=rej;im.src=url});return worldPaper
}
async function worldChart(density=2){
 let {w,h:hg,xy,lines}=D.chart,pic=canvasNew(w*density,hg*density),ctx=pic.getContext('2d'),touch=[];
 ctx.scale(density,density);ctx.drawImage(await loadPaper(),0,0,w,hg);
 for(let [a,b,x,y,tx,ty] of lines){
  let [sx,sy]=xy[a],[ex,ey]=xy[b],sea=[18,10,21,22].includes(b)||a===18,dx=ex-sx,dy=ey-sy;
  let inVert=Math.abs(dy)>Math.abs(dx)*.77;
  if(inVert){
   if(dy<0){sx+=41;sy-=3;x=sx+7;y=sy-34;ty=ey+36;tx=ex+17}else{ey-=46;ex-=25;tx=ex-14;ty=ey-14}
  }
  ctx.lineCap='round';ctx.setLineDash([6,6]);
  ctx.beginPath();ctx.moveTo(sx,sy);ctx.bezierCurveTo(x,y,tx,ty,ex,ey);
  ctx.strokeStyle=sea?'#ead4a37e':'#fcf1ca99';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle=sea?'#275465':'#914128';ctx.lineWidth=2.65;ctx.stroke();
 }
 ctx.setLineDash([]);
 for(let i=0;i<xy.length;i++){
  const [x,y]=xy[i],z=Z[i],name=z.n,s=i?19:21;
  ctx.font='700 '+s+'px '+pictFont;
  let wid=ctx.measureText(name).width+24;
  let start=x-wid/2;
  ctx.save();ctx.shadowColor='#3b302c36';ctx.shadowBlur=6;ctx.shadowOffsetY=2;
  rBox(ctx,start,y-12,wid,31,5,i===0?'#683927':'#253230',i?'#d6b773':'#fff0b4',1.5);ctx.restore();
  cvText(ctx,name,x,y+3,s,'#fff3cf','center',650);
  touch.push({x:start-6,y:y-52,w:wid+12,h:76,route:'zone/'+i,label:name+' · '+z.ms.length+' 个场景',id:i});
 }
 cvText(ctx,'BLACK  SOULS',38,159,17,'#303c39','left',650,'Georgia');
 cvText(ctx,'世  界  地  图',41,185,17,'#263b3a','left',700,titleFont);
 rBox(ctx,469,835,445,40,5,'#edd7a8e8','#84694b80');
 let k=491;for(let [s,col] of [['地区相通','#914128'],['乘船与海路','#275465']]){
  ctx.setLineDash([5,5]);strokeSeg(ctx,k,855,k+32,855,col,2.5);ctx.setLineDash([]);cvText(ctx,s,k+40,855,16,'#362e26','left');k+=s.length*16+67
 }
 cvText(ctx,'方位示意',k,855,16,'#554735','left');
 return {pic,w,h:hg,touch}
}
const terrainStore=new Map();
function terrain(m,detail=false){
 const key=m.id+':'+detail;
 if(terrainStore.has(key))return terrainStore.get(key);
 let k=detail?Math.max(7,Math.min(26,Math.floor(2850/Math.max(m.w,m.h)))):Math.min(12,Math.max(4,Math.floor(720/Math.max(m.w,m.h))));
 const pic=canvasNew(m.w*k,m.h*k),c=pic.getContext('2d'),road=Uint8Array.from(m.g,ch=>parseInt(ch,16)),t=m.t;
 let water=m.water?atob(m.water):m.id===86&&M[85].water?atob(M[85].water):'',bounds=[m.w,m.h,0,0];
 c.fillStyle='#132024';c.fillRect(0,0,pic.width,pic.height);
 for(let y=0,i=0;y<m.h;y++)for(let x=0;x<m.w;x++,i++){
  let a=t[i],ok=road[i],sea=water&&water.charCodeAt(i),u=k*x,v=k*y;
  let shade=(((x*1427+y*2311+i*151+57)^(x*y*11))%7);
  let col=ok?tilePaint[a]:sea?'#39778b':shadowPaint[a];
  c.fillStyle=col;c.fillRect(u,v,k,k);
  if(ok||sea){
   bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);bounds[2]=Math.max(bounds[2],x+1);bounds[3]=Math.max(bounds[3],y+1)
  }
  if(shade<=3&&a!=='v'){c.fillStyle=shade<2?'#071b2020':'#fff3c60e';c.fillRect(u,v,k,k)}
  if(detail&&k>=7){
   if(a==='w'||sea){if(shade%2)strokeSeg(c,u+k*.19,v+k*.6,u+k*.74,v+k*.56,'#a3d4eb62',Math.max(.8,k*.08))}
   else if(ok&&a==='g'&&shade%2){strokeSeg(c,u+k*.3,v+k*.35,u+k*.47,v+k*.74,'#3b554b88',k*.08);strokeSeg(c,u+k*.52,v+k*.74,u+k*.71,v+k*.22,'#38534677',k*.07)}
   else if(ok&&a==='d'&&shade===1){circle(c,u+k*.66,v+k*.31,k*.12,'#693c32b0');circle(c,u+k*.29,v+k*.67,k*.08,'#f7b28aa0')}
   else if(ok&&(a==='b'||a==='l')){for(let line of [.15,.58])strokeSeg(c,u,v+k*line,u+k,v+k*line,'#62472988',k*.07)}
  }
 }
 for(let y=0,i=0;y<m.h;y++)for(let x=0;x<m.w;x++,i++){
  let b=road[i];if(!b)continue;
  let u=x*k,v=y*k,r=u+k,d=v+k,sz=detail?Math.max(1.2,k*.103):Math.max(.9,k*.12);
  if(!y||!(b&8)||!(road[i-m.w]&1))strokeSeg(c,u,v,r,v,'#152126',sz);
  if(y===m.h-1||!(b&1)||!(road[i+m.w]&8))strokeSeg(c,u,d,r,d,'#152126',sz);
  if(!x||!(b&2)||!(road[i-1]&4))strokeSeg(c,u,v,u,d,'#152126',sz);
  if(x===m.w-1||!(b&4)||!(road[i+1]&2))strokeSeg(c,r,v,r,d,'#152126',sz);
 }
 if(!bounds[2])bounds=[0,0,m.w,m.h];
 let out={pic,bounds,road,water,k};terrainStore.set(key,out);
 while(terrainStore.size>18)terrainStore.delete(terrainStore.keys().next().value);return out
}
function labelPin(c,t,x,y,r,text='',isSelected=false){
 let b=pinHues[t],outer=isSelected?'#fff1d4':'#10181b',small=r<8.3;
 c.save();c.lineJoin='round';c.lineCap='round';
 if(isSelected)circle(c,x,y,r+4,null,'#fff4dc',1.7);
 if(t==='loot'||t==='reward'){
  diamond(c,x,y,r*1.12,b,outer,Math.max(1.55,r*.19));
  if(!small){strokeSeg(c,x-r*.36,y,x+r*.36,y,outer,1.8);strokeSeg(c,x,y-r*.36,x,y+r*.36,outer,1.8)}
 }else if(t==='exit'){
  rBox(c,x-r*.9,y-r*.85,r*1.8,r*1.7,r*.33,b,outer,Math.max(1.6,r*.18));
  if(r>5){strokeSeg(c,x-r*.48,y,x+r*.41,y,outer,r*.18);strokeSeg(c,x+r*.4,y,x+r*.08,y-r*.33,outer,r*.18);strokeSeg(c,x+r*.4,y,x+r*.08,y+r*.33,outer,r*.18)}
 }else if(t==='fire'){
  circle(c,x,y,r,b,outer,Math.max(1.8,r*.2));c.beginPath();c.moveTo(x-r*.04,y-r*.69);c.bezierCurveTo(x+r*.7,y-r*.22,x+r*.65,y+r*.62,x,y+r*.63);c.bezierCurveTo(x-r*.55,y+r*.7,x-r*.62,y-r*.19,x-r*.39,y-r*.3);c.quadraticCurveTo(x-r*.2,y+r*.13,x-r*.04,y-r*.69);c.fillStyle='#743421';c.fill()
 }else if(t==='enemy'){
  c.beginPath();c.moveTo(x,y-r*1.13);c.lineTo(x+r,y+r*.78);c.lineTo(x-r,y+r*.78);c.closePath();c.fillStyle=b;c.fill();c.strokeStyle=outer;c.lineWidth=Math.max(1.4,r*.19);c.stroke();
  if(!small)cvText(c,'!',x,y+.5,r*1.17,outer,'center',800,'Arial')
 }else{
  circle(c,x,y,r,b,outer,Math.max(1.4,r*.18));if(!small)cvText(c,text||pinChars[t],x,y,r*1.12,'#101c1d','center',700)
 }
 c.restore()
}
function regionChart(z,density=2){
 const maps=z.ms.map(i=>displayMap(M[i])),xx=maps.map(m=>m.x[0]),yy=maps.map(m=>m.x[1]);
 let sx=Math.min(...xx),sy=Math.min(...yy),nw=Math.max(...xx)-sx+1,nh=Math.max(...yy)-sy+1;
 const solo=maps.length===1,cw=solo?1090:nw<=2?478:374,ch=solo?514:nw<=2?330:277;
 const w=Math.round(nw*cw+46),hg=Math.round(nh*ch+167),pic=canvasNew(w*density,hg*density),c=pic.getContext('2d');
 c.scale(density,density);c.fillStyle='#142124';c.fillRect(0,0,w,hg);
 let touch=[],pos={};
 for(let y=104;y<hg-68;y+=22)for(let x=36;x<w-27;x+=22)circle(c,x,y,.82,'#334043');
 rBox(c,10,10,w-20,hg-20,5,null,'#666149',1.4);
 cvText(c,'BLACK SOULS  /  '+pad(z.id+1),39,35,15,'#dfb77c','left',600,'Georgia');
 cvText(c,z.n,38,66,28,'#f8e9cb','left',700,titleFont);
 cvText(c,maps.length+' 个场景   ·   连接示意',w-39,60,16,'#9fb4b4','right');
 strokeSeg(c,38,92,w-38,92,'#42504e');
 for(let m of maps){
  let x=23+cw*(m.x[0]-sx+.5),y=95+ch*(m.x[1]-sy+.5),m2=terrain(m),[a,b,u,v]=m2.bounds;
  let scale=Math.min((cw-77)/(u-a),(ch-87)/(v-b));
  let mw=Math.max(1,(u-a)*scale),mh=Math.max(1,(v-b)*scale);
  let ox=x-mw/2,oy=y-19-mh/2,lab=y+ch/2-27,label=m.s,lw=label.length*20+72;
  pos[m.id]={x,y,ox,oy,mw,mh,lab,label,lw,scale,a,b,u,v};
  touch.push({x:x-(cw-21)*.5,y:y-(ch-20)*.5,w:cw-21,h:ch-20,label:m.n+' · '+m.pins.length+' 个标记位置',route:'map/'+m.id,id:m.id})
 }
 let used=new Set();
 for(let m of maps)for(let e of exitsOf(m)){
  if(!pos[e.d])continue;
  let key=[m.id,e.d].sort().join('-');if(used.has(key))continue;used.add(key);
  let one=pos[m.id],two=pos[e.d],same=exitsOf(M[e.d]).filter(q=>q.d===m.id),real=same.some(t=>t.test)||exitsOf(m).some(t=>t.d===e.d&&t.test);
  let x=one.x,y=one.y-5,tx=two.x,ty=two.y-5,d=dist([x,y],[tx,ty]),u=(tx-x)/d,v=(ty-y)/d,midX=(x+tx)/2,midY=(y+ty)/2;
  let col=real?'#e0b978':'#809692';
  c.setLineDash(real?[]:[6,5]);strokeSeg(c,x,y,tx,ty,col,2.3);c.setLineDash([]);
  function head(u,v){let x=midX+u*8,y=midY+v*8;strokeSeg(c,x,y,x-u*7+5*v,y-v*7-5*u,col,2.4);strokeSeg(c,x,y,x-u*7-5*v,y-v*7+5*u,col,2.4)}
  head(u,v);if(same.length)head(-u,-v)
 }
 for(let m of maps){
  let {x,y,ox,oy,mw,mh,lab,label,lw,scale,a,b,u,v}=pos[m.id],{pic:src,k}=terrain(m);
  c.save();c.shadowColor='#0d181c';c.shadowBlur=16;
  rBox(c,ox-3,oy-3,mw+6,mh+6,3,'#121d20','#4b5957',1.1);c.restore();
  if(!districtImage(c,m,a,b,u,v,ox,oy,mw,mh))c.drawImage(src,a*k,b*k,(u-a)*k,(v-b)*k,ox,oy,mw,mh);
  let mini=(t,px,py,r)=>labelPin(c,t,ox+(px-a+.5)*scale,oy+(py-b+.5)*scale,r);
  if(solo)for(let p of m.pins){let t=p.l[0].t;if(['exit','shop','npc','move','mark','lock'].includes(t))mini(t,p.x,p.y,9)}
  for(let [fx,fy] of m.fires)mini('fire',fx,fy,11);
  rBox(c,x-lw/2,lab-16,lw,32,5,'#1b2c2f',m.fires.length?'#be965a':'#506260');
  cvText(c,pad(m.id,3),x-lw/2+26,lab+.5,15,'#e2b879','center',500,'Consolas');
  cvText(c,label,x+18,lab,19,'#f4ebd6','center',620);
 }
 const by=hg-40;
 strokeSeg(c,38,hg-69,w-38,hg-69,'#435350');strokeSeg(c,41,by,84,by,'#e0b978',2.2);cvText(c,'有实走记录',95,by,16,'#cedbd4','left');
 c.setLineDash([6,5]);strokeSeg(c,213,by,254,by,'#92aaa8',2);c.setLineDash([]);cvText(c,'本机转场',264,by,16,'#cedbd4','left');
 labelPin(c,'fire',373,by,10);cvText(c,'篝火',394,by,16,'#cedbd4','left');
 cvText(c,'各图独立缩放   ·   箭头指向可去的场景',w-39,by,15,'#a9beba','right');
 return {pic,w,h:hg,touch}
}


function regionPoster(z,density=2){
 let a=regionChart(z,density),ls=z.ms.flatMap(i=>exitsOf(M[i])).filter(e=>M[e.d].z!==z.id&&viewable(M[e.d]));
 const w=a.w,b=a.h-10,hg=b+166+ls.length*42;
 let pic=canvasNew(w*density,hg*density),c=pic.getContext('2d');c.scale(density,density);
 c.fillStyle='#142124';c.fillRect(0,0,w,hg);c.drawImage(a.pic,0,0,w,a.h);
 rBox(c,10,b+9,w-20,hg-b-19,5,null,'#666149',1.3);
 cvText(c,z.hint,37,b+42,17,'#f9e5bf','left',550);
 strokeSeg(c,37,b+68,w-37,b+68,'#485450');
 let tab=[38,.31*w,.38*w,.78*w,.90*w];
 for(let [i,txt]of ['本区场景与出口','方向','外区场景与落脚点','条件','记录'].entries())cvText(c,txt,tab[i],b+91,14,'#a8bab8','left');
 for(let i=0;i<ls.length;i++){
  let e=ls[i],m=M[e.m],d=M[e.d],y=b+126+42*i;
  strokeSeg(c,37,y-20,w-37,y-20,'#304244');
  let name=pad(m.id,3)+'  '+m.s+'  ('+e.x+', '+e.y+')';
  cvText(c,name,tab[0],y,16,'#efe4d2','left');
  cvText(c,'→',tab[1]+7,y,20,'#e0b978','left',700);
  cvText(c,pad(d.id,3)+'  '+d.n+'  ('+e.to.join(', ')+')',tab[2],y,16,'#d2dfd7','left');
  cvText(c,dockWay(e)?'船路':exitMethod(e),tab[3],y,15,'#b5c6bf','left');
  cvText(c,e.test?'实走':'待核',tab[4],y,15,e.test?'#9edbc4':'#acb9c0','left',600)
 }
 return {...a,pic,h:hg}
}


function chartControls(label,mode='world'){
 return `<div class="mapStage ${mode}" id="mapStage"><div class="chartCanvas"><canvas id="chartCanvas" tabindex="0" role="img" aria-label="${h(label)}。可拖动，用加减键缩放，方向键移动，文字链接在图下。"></canvas><div class="chartTip" id="chartTip" hidden></div></div><div class="mapButtons">${iconBtn('largerMap','plus','放大')}${iconBtn('smallerMap','minus','缩小')}${iconBtn('resetMap','target','全图')}${iconBtn('expandMap','zoom','全屏看图')}</div><div id="fullSpot" hidden></div><div class="mapStatus"><span id="zoomNum">100%</span><span id="coordNum"></span></div></div>`
}
handlers.largerMap=()=>activeMap?.zoom(1.42);
handlers.smallerMap=()=>activeMap?.zoom(1/1.42);
handlers.resetMap=()=>activeMap?.reset();
handlers.expandMap=()=>{
 let v=activeMap;if(!v)return;v.expanded=!v.expanded;document.body.classList.toggle('chartFull',v.expanded);
 $('#mapStage').classList.toggle('expanded',v.expanded);
 let btn=$('[data-act="expandMap"]'),lab=v.expanded?'退出全屏':'全屏看图';
 btn.innerHTML=I(v.expanded?'close':'zoom',19);btn.title=lab;btn.setAttribute('aria-label',lab);v.resize();v.focus()
};
function mountChart(scene){
 let cn=$('#chartCanvas'),host=cn.parentElement,tip=$('#chartTip'),ctx=cn.getContext('2d'),captured=new Map(),origin=null,pinch=null,hover=null,
 lastRatio=0,frame=0,w=0,hg=0,dpr=1,fit=0,scale=0,px=0,py=0,dx=0,dy=0,dragged=false;
 let ctr={expanded:false,w:scene.w,h:scene.h,scale:0,request:draw,reset,resize,zoom,place,focus:()=>cn.focus({preventScroll:true})};activeMap=ctr;
 function borders(){
  px=scene.w*scale<=w?(w-scene.w*scale)/2:clamp(px,w-scene.w*scale,0);
  py=scene.h*scale<=hg?(hg-scene.h*scale)/2:clamp(py,hg-scene.h*scale,0)
 }
 function draw(){if(!frame)frame=requestAnimationFrame(drawNow)}
 function drawNow(){
  frame=0;if(activeMap!==ctr||!scale)return;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,hg);
  borders();ctr.scale=scale;ctr.fit=fit;ctr.origin=[px,py];ctr.mid=[(w*.5-px)/scale,(hg*.5-py)/scale];ctr.view=[w,hg];
  if(scene.paint)scene.paint(ctx,{w,h:hg,scale,px,py,hover});
  else{
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   ctx.drawImage(scene.pic,px,py,scene.w*scale,scene.h*scale);
   if(hover&&hover.hit){
    let b=hover.hit;
    rBox(ctx,px+b.x*scale,py+b.y*scale,b.w*scale,b.h*scale,5,'#ffdfa617',scene.light?'#773c1c':'#f2c174',2)
   }
  }
  if(lastRatio!==Math.round(100*scale/fit))$('#zoomNum').textContent=(lastRatio=Math.round(100*scale/fit))+'%';
  if(scene.after)scene.after();if(scene.remember)scene.remember(ctr)
 }
 function reset(){scale=fit;px=(w-scene.w*scale)/2;py=(hg-scene.h*scale)/2;hideTip();draw()}
 function resize(){
  let cw=host.clientWidth,ch=host.clientHeight;if(!cw||!ch)return;
  let ratio=fit?scale/fit:1,cx=(w/2-px)/(scale||1),cy=(hg/2-py)/(scale||1);
  dpr=Math.min(2,Math.max(1,window.devicePixelRatio||1));w=cw;hg=ch;cn.width=Math.round(w*dpr);cn.height=Math.round(hg*dpr);
  fit=Math.min(w/scene.w,hg/scene.h);ctr.fit=fit;
  if(ratio<1.015)reset();else place(cx,cy,fit*ratio);draw()
 }
 function place(x,y,newScale=scale){
  scale=clamp(newScale,fit,Math.max(fit*2,scene.max||fit*7));px=w/2-x*scale;py=hg/2-y*scale;hideTip();draw()
 }
 function zoom(f,x=w/2,y=hg/2){
  let s=clamp(scale*f,fit,Math.max(fit*2,scene.max||fit*7));px=x-(x-px)*s/scale;py=y-(y-py)*s/scale;scale=s;hideTip();draw()
 }
 function point(e){let b=cn.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
 function find([x,y],force=false){
  let u=(x-px)/scale,v=(y-py)/scale;
  if(scene.hit)return scene.hit(u,v,scale,force);
  let hit=scene.touch.find(t=>u>=t.x&&u<=t.x+t.w&&v>=t.y&&v<=t.y+t.h);
  return hit?{hit,label:hit.label}:null
 }
 function hideTip(){tip.hidden=true;hover=null;cn.style.cursor=scale>fit?'grab':'default';draw()}
 function move(e){
  let u=point(e);
  if(!captured.has(e.pointerId)){
   if(e.pointerType==='touch')return;
   let hit=find(u);hover=hit;cn.style.cursor=hit?'pointer':scale>fit?'grab':'default';draw();
   if(!hit){tip.hidden=true;return}
   tip.hidden=false;tip.textContent=hit.label;
   tip.style.left=clamp(u[0]+12,4,w-tip.offsetWidth-6)+'px';tip.style.top=clamp(u[1]+19,4,hg-tip.offsetHeight-5)+'px';
   if(hit.coord)$('#coordNum').textContent=hit.coord;return
  }
  captured.set(e.pointerId,u);let points=[...captured.values()];
  if(points.length===2){
   let [a,b]=points,d=dist(a,b)||.1;dragged=true;if(pinch)zoom(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d;return
  }
  if(!origin)return;
  if(dist(u,origin)>5)dragged=true;
  if(dragged){px=dx+u[0]-origin[0];py=dy+u[1]-origin[1];cn.style.cursor='grabbing';draw()}
 }
 function down(e){
  if(e.button>0)return;
  cn.setPointerCapture(e.pointerId);let pt=point(e);captured.set(e.pointerId,pt);hideTip();
  if(captured.size===1){origin=pt;dx=px;dy=py;dragged=false;pinch=null}else {pinch=dist(...captured.values());dragged=true}
 }
 function up(e){
  if(!captured.has(e.pointerId))return;
  captured.delete(e.pointerId);pinch=null;let pt=point(e);
  if(captured.size===1){origin=captured.values().next().value;dx=px;dy=py;return}
  if(!captured.size&&!dragged&&origin&&dist(pt,origin)<8&&e.type==='pointerup'){
   let hit=find(pt,true);if(hit?.hit?.route)jump(hit.hit.route);else if(scene.click&&hit)scene.click(hit);
  }
  origin=null;hideTip()
 }
 on(cn,'pointerdown',down);on(cn,'pointerup',up);on(cn,'pointercancel',up);on(cn,'pointermove',move);on(cn,'pointerleave',()=>{if(!captured.size)hideTip()});
 on(cn,'wheel',e=>{if(!e.ctrlKey&&!e.altKey&&!ctr.expanded&&document.activeElement!==cn)return;e.preventDefault();let [x,y]=point(e);zoom(Math.exp(clamp(-e.deltaY*.002,-.44,.44)),x,y)},{passive:false});
 on(cn,'keydown',e=>{
  if(['+','=','-','0','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault();else return;
  if(e.key==='0')reset();else if(e.key==='-')zoom(.78);else if(e.key==='+'||e.key==='=')zoom(1.28);
  else {px+=e.key==='ArrowLeft'?60:e.key==='ArrowRight'?-60:0;py+=e.key==='ArrowUp'?60:e.key==='ArrowDown'?-60:0;draw()}
 });
 let observer=new ResizeObserver(resize);observer.observe(host);resize();
 cleaners.push(()=>{observer.disconnect();if(frame)cancelAnimationFrame(frame);document.body.classList.remove('chartFull')});
 return ctr
}
function joinChart(z){
 let stage=$('#mapStage');
 if(z){
  let a=regionChart(z);stage.style.setProperty('--ratio',a.w+'/'+a.h);mountChart(a)
 }else worldChart().then(a=>{if(stage.isConnected){a.light=true;mountChart(a)}}).catch(()=>{if(stage.isConnected)stage.innerHTML=none('地图未能绘制，可以使用下方的地区列表或高清原图。')})
}
function zoneLink(z){
 let fs=z.ms.reduce((s,m)=>s+M[m].fires.length,0);
 return rootUrl('zone/'+z.id,`<small>${pad(z.id+1)}</small><div class="grow"><b>${h(z.n)}</b><small>${z.ms.length} 个场景${fs?'　·　'+fs+' 处篝火':''}</small></div>${I('right',15)}`,'zoneLink')
}
const mapSelect=(id,current,lab='场景')=>`<select id="${id}" aria-label="${lab}">${mapPalette().map(z=>`<optgroup label="${h(countryName(z))}">${selopts(z.ms.map(t=>[t,pad(t,3)+' · '+M[t].n]),current)}</optgroup>`).join('')}</select>`;
function zonesSelect(v){return select('whichZone',availableZones().map(z=>[z.id,countryName(z)]),v,'切换地区')}
function mapMenu(which='world',z,m){
 later(()=>{
  const s=$('#whichZone'),f=$('#whichMap');
  if(s)on(s,'change',e=>jump('zone/'+e.target.value));if(f)on(f,'change',e=>jump('map/'+e.target.value))
 });
 return `<div class="mapMenu">${which!=='world'?A('world','世界','chip','map'):''}${z?zonesSelect(z.id):''}${m?select('whichMap',z.ms.filter(i=>viewable(M[i])).map(i=>[i,pad(i,3)+' · '+M[i].s]),m.id,'切换本区场景'):''}${which==='zone'?printLink(z):which==='world'?printLink():A('zone/'+z.id,'地区整图','chip','layers')}<span>${which==='map'?'点标记查详情，拖动看周边':'点名称进入，拖动或双指缩放'}</span></div>`
}
views.world=()=>{
 later(()=>joinChart());
 return title('世界地图','26 个地区　/　138 个场景','从圣森出发。沿棕红虚线看陆路，蓝线标出水路与海上分支。地图按连接关系绘制，图下另列序章与终幕。',row([A('path','查两地走法','goldbtn','road'),A('fires','篝火传送','linebtn','fire')]))
 +mapMenu()+chartControls('世界地图 · 23 个常规地区')
 +section('独立篇章',stack(Z.slice(23).map(zoneLink),'zoneLinks smallZ'))
 +section('按地区打开整图',listView('regions',Z,zoneLink,{size:30,hint:'地区、场景、场景编号或地标',cls:'zoneLinks',search:z=>[z.n,z.hint,...z.ms.flatMap(i=>[M[i].n,pad(i,3)])].join(' ')}))
 +section('查单个场景',listView('mapName',allM.map(i=>M[i]),m=>biglink('map/'+m.id,m.n,'编号 '+pad(m.id,3)+' · '+m.w+' × '+m.h+' 格 · '+m.pins.length+' 处标记','map',m.fires.length?badge('篝火','g'):''),{cls:'shopList',hint:'搜场景、人物、拾取物或篝火',size:16,search:m=>[m.n,m.id,Z[m.z].n,...m.pins.flatMap(p=>p.l.map(t=>t.n))].join(' '),facets:m=>[Z[m.z].n,m.fires.length?'有篝火':'',m.seen?'进过场景':'静态图'],all:'全部场景'}))
};
function fieldLink(m){
 return biglink('map/'+m.id,m.n,`场景 ${pad(m.id,3)} · ${m.w} × ${m.h} 格 · ${m.pins.length} 处标记`,'map',m.fires.length?badge('篝火','g'):'')
}
function exitMethod(e){return e.story?'剧情转场':['经过或靠近','面对或调查','剧情触发'][e.way]||'条件转场'}
function passLine(e){
 const from=[e.m,e.x,e.y],to=[e.d,...e.to];
 return `<div class="passLine"><div class="row">${pos(from)}${I('arrow',16)}${pos(to)}</div><div class="row">${badge(e.test?'实走':'转场数据',e.test?'ok':'')}${badge(exitMethod(e))}${e.note?`<small>${h(e.note)}</small>`:''}</div></div>`
}
views.zone=id=>{
 const z=Z.find(v=>v.id===+id);if(!z)return views.world();
 const ms=z.ms.map(i=>M[i]),out=ms.flatMap(exitsOf).filter(e=>M[e.d].z!==z.id&&viewable(M[e.d])),f=ms.flatMap(m=>m.fires.map(p=>[m.id,...p])),choices=Q.filter(a=>z.ms.includes(a.at[0])),np=entries(N).filter(([w,v])=>v.pts.some(p=>z.ms.includes(p[0]))).map(t=>t[0]);
 later(()=>joinChart(z));
 let arrivals=vals(X).filter(e=>M[e.d].z===z.id&&M[e.m].z!==z.id);
 return title(z.n,'地区 '+pad(z.id+1)+'　/　'+ms.length+' 个场景　·　'+f.length+' 处篝火',z.hint,z.id===0?A('path','查走法','linebtn','road'):z.id===24?A('path/7/10','前往圣森','linebtn','road'):A('path/10/'+(z.id===25?127:ms[0].id),'从圣森来','linebtn','road'))
 +mapMenu('zone',z)+chartControls(z.n+'地区图','zone')
 +`<div class="split mt"><div class="stack">${box('本区场景',listblock(ms.map(fieldLink)))}${out.length?box('通向外区',stack(out.map(passLine))):''}${arrivals.length?details('从相邻地区进入',stack(arrivals.map(passLine))):''}</div>
 <div class="stack">${f.length?box('本区篝火',stack(f.map(p=>pos(p)))):''}${z.links.length?box('相邻地区',row(z.links.map(i=>A('zone/'+i,Z[i].n,'chip','map')))):''}${np.length?box('遇见的人',row(np.map(npclink))):''}${choices.length?box('这里的选择',listblock(choices.slice(0,6).map(choiceLink))+(choices.length>6?details('再看 '+(choices.length-6)+' 组',listblock(choices.slice(6).map(choiceLink))):'')):''}${biglink('world','回到世界地图','按地区找路线','map')}</div></div>`
};


const boatTile=m=>m.water?atob(m.water):m.id===86?atob(M[85].water):'';
const delta4=[[0,-1,8,1,'上'],[1,0,4,2,'右'],[0,1,1,8,'下'],[-1,0,2,4,'左']];
function walkBoard(m,keys=[],mode='foot'){
 const w=m.w,h=m.h,L=w*h,road=Uint8Array.from(m.g,s=>parseInt(s,16)),
   water=boatTile(m),triggers=new Set(),leaps=new Map(),boat=mode==='boat',
   blocked=new Set(m.solid.map(([x,y])=>y*w+x)),locks=[],bridges=new Set();
 for(let e of exitsOf(m))if(e.way===0)for(let [x,y]of e.span)triggers.add(x+y*w);
 for(let p of m.pins)if(p.l.some(t=>t.n==='落穴'))triggers.add(p.x+p.y*w);
 for(let [x,y,u,v,back] of m.jump){
  if(!back||keys.includes('reverse'))leaps.set(x+y*w,u+v*w)
 }
 for(let s of m.sh){
  let opened=keys.includes(s.key);
  for(let [x,y]of s.off)blocked.delete(y*w+x);
  for(let [x,y]of opened?s.on:s.off)blocked.add(y*w+x);
  if(!opened){for(let i of s.region)blocked.add(i);locks.push(s)}
  else{
   for(let i of s.region){road[i]=15;blocked.delete(i)}
   if(s.banks){
    let [[x,y],[u,v]]=s.banks;let count=Math.max(Math.abs(x-u),Math.abs(y-v));
    for(let n=0;n<=count;n++){let i=(x+Math.sign(u-x)*n)+(y+Math.sign(v-y)*n)*w;blocked.delete(i);bridges.add(i);if(!road[i])road[i]=15}
   }
  }
 }
 for(let i of blocked)road[i]=0;
 if(boat){
  for(let i=0;i<L;i++)road[i]=water.charCodeAt(i)===1?15:0;leaps.clear()
 }
 const loopX=!!(m.loop&2),loopY=!!(m.loop&1);
 function nearby(x,y){
  let out=[];for(let [dx,dy]of delta4){let a=x+dx,b=y+dy;if(loopX)a=(a+w)%w;if(loopY)b=(b+h)%h;if(within(m,a,b))out.push(a+b*w)}
  return out
 }
 return {w,h,L,road,triggers,leaps,water,nearby,boat,m,keys,bridges,blocked,loopX,loopY,locks}
}
function walkReach(board,start,avoid=false,adjacent=false){
 let {w,h,L,road,triggers,leaps,m,nearby,loopX,loopY}=board;
 let pred=new Int32Array(L),depth=new Int32Array(L),queue=new Int32Array(L),size=0,idx=0;
 pred.fill(-2);
 let src=mx(m,...start),starts=adjacent||!road[src]?nearby(...start):[src];
 for(let i of starts)if(road[i]&&pred[i]===-2&&(i===src||!triggers.has(i))){queue[size++]=i;pred[i]=-1}
 while(idx<size){
  let i=queue[idx++],r=road[i],x=i%w,y=(i-x)/w;
  if(triggers.has(i)&&pred[i]!==-1)continue;
  for(let t=0;t<4;t++){
   let [dx,dy,a,b]=delta4[t];
   if(!(r&a))continue;
   let u=x+dx,v=y+dy;
   if(loopX)u=(u+w)%w;else if(u<0||u>=w)continue;
   if(loopY)v=(v+h)%h;else if(v<0||v>=h)continue;
   let j=u+v*w;
   if(pred[j]!==-2||!(road[j]&b)||avoid&&m.t[j]==='d')continue;
   queue[size++]=j;pred[j]=i;depth[j]=depth[i]+1
  }
  if(leaps.has(i)){
   let j=leaps.get(i);if(pred[j]===-2&&road[j]&&!(avoid&&m.t[j]==='d')){queue[size++]=j;pred[j]=i;depth[j]=depth[i]+1}
  }
 }
 return {board,pred,depth,src,adjacent,size}
}

function saferReach(board,start){
 const {w,h,L,road,triggers,leaps,m,nearby,loopX,loopY}=board;
 const pred=new Int32Array(L),depth=new Int32Array(L),cost=new Float64Array(L);cost.fill(Infinity);pred.fill(-2);
 const src=mx(m,...start),starts=!road[src]?nearby(...start):[src],heap=[];
 function push(i,c){
  let n=heap.length;while(n>0){
   let p=(n-1)>>1;if(heap[p][1]<=c)break;heap[n]=heap[p];n=p
  }
  heap[n]=[i,c]
 }
 function pop(){
  let first=heap[0],tail=heap.pop();if(!heap.length)return first;
  let n=0;
  while(2*n+1<heap.length){
   let j=2*n+1;if(j+1<heap.length&&heap[j][1]>heap[j+1][1])j++;
   if(heap[j][1]>=tail[1])break;
   heap[n]=heap[j];n=j
  }
  heap[n]=tail;return first
 }
 function visit(i,j){
  let n=cost[i]+1+(m.t[j]==='d'?L:0);
  if(n>=cost[j])return;
  cost[j]=n;pred[j]=i;depth[j]=depth[i]+1;push(j,n)
 }
 for(let i of starts)if(road[i]&&(i===src||!triggers.has(i))){cost[i]=0;pred[i]=-1;push(i,0)}
 while(heap.length){
  let [i,c]=pop();
  if(c>cost[i]||triggers.has(i)&&pred[i]!==-1)continue;
  let r=road[i],x=i%w,y=(i-x)/w;
  for(let [dx,dy,a,b] of delta4){
   if(!(r&a))continue;let u=x+dx,v=y+dy;
   if(loopX)u=(u+w)%w;else if(u<0||u>=w)continue;
   if(loopY)v=(v+h)%h;else if(v<0||v>=h)continue;
   let j=u+v*w;if(road[j]&b)visit(i,j)
  }
  let j=leaps.get(i);if(j!=null&&road[j])visit(i,j)
 }
 return {board,pred,depth,cost,src}
}

function findRouteOnMap(reach,goal,type='auto',span=null){
 const {board,pred,depth,src}=reach,{m,road,triggers,nearby}=board;
 if(!goal||!within(m,...goal))return null;
 const i=mx(m,...goal),actions=pointRec(m,...goal)?.l||[],e=actions.find(q=>q.t==='exit');
 let interaction=type==='touch'||(type==='auto'&&(
  !road[i]||(e?X[e.id]?.way===1:actions.some(v=>!v.encounter&&['fire','npc','shop','shelf','room','lock'].includes(v.t)))));
 let options=[];
 for(let p of span||[goal]){
  if(!within(m,...p))continue;
  let n=mx(m,...p);
  if(!interaction&&pred[n]!==-2)options.push([n,p,false]);
  if(interaction||type==='auto'&&actions.length&&pred[n]===-2){
   let choices=nearby(...p).filter(a=>pred[a]!==-2&&!triggers.has(a));
   for(let j of choices)options.push([j,p,true])
  }
 }
 if(!options.length)return null;
 let rank=reach.cost||depth;options.sort((a,b)=>rank[a[0]]-rank[b[0]]);
 let [end,target,near]=options[0],nodes=[],harm=0,jumps=0,wraps=0,via=[];
 for(let t=end;t>=0;t=pred[t])nodes.unshift(t);
 let steps=[],pts=nodes.map(n=>unmx(m,n));
 for(let index=1;index<nodes.length;index++){
  let j=nodes[index],i=nodes[index-1],a=pts[index-1],b=pts[index],dx=b[0]-a[0],dy=b[1]-a[1];
  if(m.t[j]==='d')harm++;
  if(board.leaps.get(i)===j){jumps++;steps.push({t:(m.id===22?'沿楼梯到 ':'跳至 ')+gps([m.id,...b],false),count:1,jump:1});via.push(index);continue}
  let dr=delta4.find(t=>t[0]===dx&&t[1]===dy);
  if(!dr){wraps++;steps.push({t:'绕回 '+gps([m.id,...b],false),count:1,wrap:1});via.push(index);continue}
  let name=dr[4];if(steps.at(-1)?.t===name)steps.at(-1).count++;else steps.push({t:name,count:1})
 }
 let facing=near?delta4.find(([u,v])=>{let x=pts.at(-1)[0]+u,y=pts.at(-1)[1]+v;return (board.loopX?(x+m.w)%m.w:x)===target[0]&&(board.loopY?(y+m.h)%m.h:y)===target[1]})?.[4]||'':'';
 return {pts,nodes,steps,jumps,stairs:m.id===22&&jumps>0,wraps,harm,near,facing,target,src,via,startNear:nodes[0]!==src}
}
function localPlan(m,start,goal,opts={}){
 if(!start||!goal||!within(m,...start)||!within(m,...goal))return null;
 let board=walkBoard(m,opts.open||[],opts.mode),source=mx(m,...start);
 if(board.boat&&!board.road[source]||!board.road[source]&&!pointRec(m,...start)&&!opts.entrance)return null;
 let reach=opts.avoid&&!board.boat?saferReach(board,start):walkReach(board,start);
 let plan=findRouteOnMap(reach,goal,opts.type||'auto');
 if(plan){
  plan.mode=board.boat?'boat':'foot';
  if(opts.avoid&&!board.boat){
   let original=findRouteOnMap(walkReach(board,start),goal,opts.type||'auto');
   if(original)plan.safety=[original.harm-plan.harm,plan.nodes.length-original.nodes.length]
  }
 }
 return plan
}

const fires=by(AT.fireList),isBurning=f=>!!pref.checks['fire'+f.id],litStops=()=>AT.fireList.filter(isBurning);
const fireControl=f=>track('fire'+f.id,'已点燃「'+f.n+'」');
function fireIntro(f){
 let zone=M[f.id],times=f.log.length;
 const guide=`<div class="spread">${badge('场景 '+pad(f.id,3))}${fireControl(f)}</div>`;
 return box(f.n,stack([guide,notePara('地图显示为「'+zone.n+'」。'+(f.note||'')),row([pos([f.id,...f.fire],'篝火 '+gps([f.id,...f.fire],false)),pos([f.id,...f.to],'落脚 '+gps([f.id,...f.to],false)+' 面朝'+f.face)]),notePara(`菜单编号 ${f.menu}，点燃开关 ${f.on}，地图事件 ${f.num}。${times?'有 '+times+' 次传送到达，坐标和朝向与本地事件一致。':'落点来自本机传送事件，尚无完整的传送到达记录。'}`,'fine'),row([A('path/'+f.id+'/'+(f.id===10?93:10)+'/best/0/0/1','从这里出发','linebtn','road'),A('zone/'+zone.z,'地区整图','chip','map'),f.id===34?A('ring','去拿戒指','chip','ring'):'',f.id===82?A('frog','青蛙公主','chip','choice'):''])]))
}
function fireHistory(f){
 const direct=AT.fireList.map(t=>[t,t.log.filter(r=>r[0]===f.id)]).filter(([,ls])=>ls.length);
 let back=AT.fireList.map(t=>[t,f.log.filter(r=>r[0]===t.id)]).filter(([,ls])=>ls.length);
 const rows=arr=>arr.length?listblock(arr.map(([u,ls])=>biglink('fires/'+u.id,u.n,ls.length+' 次传送','fire'))):notePara('暂时没有完整的传送记录。','fine');
 return box('实测往来',stack([details('从这里传出 · '+direct.length+' 个去处',rows(direct),true),details('传到这里 · '+back.length+' 个来源',rows(back)),tableRef(30,'逐次核对传送记录')]))
}
function firePreview(f){
 return `<div class="stopRow">${biglink('fires/'+f.id,f.n,M[f.id].n+'　·　落脚 '+gps([f.id,...f.to],false),'fire')}${track('fire'+f.id,'已点燃')}</div>`
}
function litCaption(){return '已点燃 '+litStops().length+' / 23'}
function startFireList(){
 on(main,'checked',e=>{
  if(!e.detail.startsWith('fire'))return;
  for(let k of $$('[data-lit]'))k.textContent=litCaption();
  if(allLists.fireTable)showList('fireTable');
  const action=$('#goPath');if(action){action.classList.add('fresh');action.title='按当前选择重新查询';$('#useCamp').checked=true}
 })
}
function arrangeFires(){
 return details('选择已有的篝火',stack([notePara('只把当前进度里已点燃且能使用的地点打勾。选择后点「查路线」，会把传送和普通出口一起比较。','fine'),stack(AT.fireList.map(fireControl),'gridlist'),A('fires','核对菜单名和落脚格','chip','fire')]))
}
views.fires=(id='')=>{
 const f=fires[id];later(startFireList);
 let top=title('篝火与传送','地图　·　23 个传送目的地','菜单名和地图名有时不同。传送后人物会站在火旁边，点「落脚」能查到准确起点。这里的勾选只保存在笔记里。',A('path/10/93/best/0/0/1','规划传送路线','goldbtn','road'));
 if(f)currentTitle='篝火 · '+f.n;
 const panel=f?`<div class="split fireSplit">${fireIntro(f)}${fireHistory(f)}</div>`:
 `<div class="col3">${subfocus('拿戒指选失落帝国城门','「艾翁之砦」会把你送到地下牢。','fires/34','ring')}${subfocus('去茶会选不思议之国','落脚后向北，去爱丽丝的图书室。','fires/107','book')}${subfocus('去山岳选骸骨迷宫','山岳篝火左边一格，落脚后朝右。','fires/75','fire')}</div>`;
 return top+panel+section('按传送菜单查地图',listView('fireTable',AT.fireList,firePreview,{hint:'菜单名、地点、提示或场景编号',search:f=>[f.n,M[f.id].s,M[f.id].n,Z[M[f.id].z].n,f.note,f.id,f.menu].join(' ').replace('牧場','牧场')+' '+f.n,facets:f=>[isBurning(f)?'我已点燃':'我未勾选',f.log.length?'有实测到达':'落点来自事件'],choices:['我已点燃','我未勾选','有实测到达','落点来自事件'],size:25,cls:'shopList'}),`<span data-lit>${litCaption()}</span>`)
 +section('哪些地点能传送',stack([tips('崩坏的圣森仍有休整点，菜单只有「离开」。黑之裁判所推进至特定阶段后，剧情页可能覆盖普通篝火。'),notePara('传送菜单共 23 处。日志能串起选择传送、二次确认和换图落脚的共 301 次，涵盖 117 种有向组合与 21 个目的地。暗黑的入口和黑之裁判所的落点来自本机事件。'),row([pos([128,10,20],'只能休整的篝火'),tableRef(29),tableRef(30)])]))
};
function fireTrip(a,f){
 const pair=f.log.filter(t=>t[0]===a.id);
 return {m:a.id,d:f.id,id:'port-'+a.id+'-'+f.id,fire:true,test:pair.length?1:0,x:a.fire[0],y:a.fire[1],to:f.to,span:[a.fire],story:0,way:1,note:'在「'+a.n+'」选择传送，目标选「'+f.n+'」，确认后面朝'+f.face+'。'+(pair.length?'这条方向有 '+pair.length+' 次实测记录。':'本次按两处篝火都能使用推算。')+(a.id===133?'请确认篝火没有切换到剧情。':'')}
}
const adjMemo=new Map(),roadPairs=new Set(AT.ways.flatMap(a=>a.steps.slice(1).map((v,i)=>a.steps[i]+'|'+v)));
function dockWay(e){return [85,86].includes(e.m)||[85,86].includes(e.d)||[e.m,e.d].sort((a,b)=>a-b).join('-')==='1-10'}
function directBoat(e){return (e.m===1&&e.d===10)||(e.m===10&&e.d===1)}
const atKey=(a,b)=>(a.fire?'inFire'+a.d:a.id)+'|'+(b.fire?'toFire'+b.m:b.id);
function singleLeg(m,start,goal,opts,type){
 let plan=localPlan(m,start,goal,{mode:opts,type});
 if(!plan||plan.startNear)return null;
 return {mode:opts,start,end:goal,dist:plan.nodes.length-1,harm:plan.harm,jumps:plan.jumps,kind:type,quality:'walk'}
}
function switchAtDock(a,b,proof){
 const m=M[b.m],exiting=dockWay(a),points=m.pins.filter(p=>p.l.some(t=>t.t==='boat')),land=m.id===1?[11,13]:[9,14];
 let variants=[];
 for(let pt of points){
  const sea=[pt.x,pt.y];if(Math.abs(pt.x-land[0])+Math.abs(pt.y-land[1])!==1)continue;
  const first=exiting?singleLeg(m,a.to,sea,'boat','step'):singleLeg(m,a.to,land,'foot','step');
  if(!first)continue;
  for(let exit of b.span){
   const last=singleLeg(m,exiting?land:sea,exit,exiting?'foot':'boat',b.way===1?'touch':'step');
   if(last)variants.push({quality:'dock',proof,dist:first.dist+last.dist,legs:[first,last],land,sea,exiting})
  }
 }
 variants.sort((a,b)=>a.dist-b.dist);
 return variants[0]||{quality:'unknown',proof}
}
function transitAt(a,b){
 if(!a)return {quality:'first'};
 const id=atKey(a,b);if(adjMemo.has(id))return adjMemo.get(id);
 let m=M[b.m],proof=roadPairs.has(id);
 if(dockWay(a)!==dockWay(b)){
  let t=switchAtDock(a,b,proof);adjMemo.set(id,t);return t
 }
 let byBoat=dockWay(a)&&dockWay(b),todo=exitsOf(m).filter(c=>!!dockWay(c)===byBoat);
 if(!byBoat&&fires[m.id])todo.push({m:m.id,x:fires[m.id].fire[0],y:fires[m.id].fire[1],way:1,fire:true,span:[fires[m.id].fire]});
 let rs=todo.map(e=>({e,res:{quality:'unknown',proof:roadPairs.has(atKey(a,e))}}));
 let opens=[[],[...m.sh.map(t=>t.key),'reverse']];if(!m.sh.length&&!m.jump.some(v=>v[4]))opens.pop();
 for(let list of opens){
  let board=walkBoard(m,list,byBoat?'boat':'foot');
  if(!board.road[mx(m,...a.to)])continue;
  let r=walkReach(board,a.to);
  for(let obj of rs){
   if(obj.res.quality!=='unknown')continue;
   let e=obj.e,kind=e.way===1?'touch':'step',p=findRouteOnMap(r,[e.x,e.y],kind,e.span);
   if(p)Object.assign(obj.res,{quality:list.length?'opened':'walk',end:p.target,mode:byBoat?'boat':'foot',start:a.to,steps:p.steps.length,dist:p.nodes.length-1,harm:p.harm,jumps:p.jumps,kind})
  }
 }
 for(let t of rs)adjMemo.set(atKey(a,t.e),t.res);
 return adjMemo.get(id)||{quality:'unknown',proof}
}
function trailBetween(from,to,style='best',story=false,fastBoat=false,camps=false,lit=litStops()){
 from=+from;to=+to;if(!M[from]||!M[to]||!viewable(M[from])||!viewable(M[to]))return null;if(from===to)return [];
 let open=[{m:from,score:0,links:[]}],best=new Map(),done=new Set();
 let narrative=story||M[from].z>=23||M[to].z>=23||[120].includes(from)||[120].includes(to);
 let litBy=camps&&lit.length>1?by(lit):{};
 while(open.length){
  open.sort((a,b)=>b.score-a.score);const state=open.pop(),a=state.links.at(-1),key=a?.fire?'inFire'+a.d:a?.id||'@';
  if(done.has(key))continue;done.add(key);
  if(state.m===to)return state.links;
  let todo=exitsOf(M[state.m]);
  if(!a?.fire&&litBy[state.m])for(let f of lit)if(f.id!==state.m)todo.push(fireTrip(litBy[state.m],f));
  for(let e of todo){if(!viewable(M[e.d]))continue;
   let eid=e.fire?'inFire'+e.d:e.id;
   if(done.has(eid)||(!narrative&&e.story)||(!fastBoat&&directBoat(e))||style==='verified'&&!e.test)continue;
   if((e.d===121||e.d===123||e.d===125)&&e.d!==to&&M[to].z<23)continue;
   const inter=transitAt(a,e);
   let gap=inter.quality==='unknown'&&!inter.proof;
   if(gap&&style!=='guess')continue;
   let cost=100+(e.test?0:e.fire?30:style==='short'?0:235)+(e.story?240:0)+(gap?100000:0)+(inter.quality==='opened'?70:0)+(inter.proof?-15:0)+Math.min(30,Math.ceil((inter.dist||0)/6));
   if(style==='short')cost=100000+Math.min(200,cost);
   let score=state.score+cost;
   if(score>=(best.get(eid)??Infinity))continue;
   best.set(eid,score);open.push({m:e.d,score,links:[...state.links,e]})
  }
 }
 return null
}
const ptMap=(m,p)=>mapurl([m,...p]);
function legURL(m,t){
 return ptMap(m,t.end)+'/'+t.start.join('/')+'/'+(t.mode==='boat'?'boat':t.quality==='opened'?'open':'walk')+(t.kind==='touch'?'~t':'~s')
}
function legAnchor(m,t){
 return row([A(legURL(m,t),(t.mode==='boat'?'看船路':'看格子路线')+' · '+t.dist+' 次移动','chip','road'),t.harm?badge('伤害格 '+t.harm,'rust'):'',t.jumps?badge('跳跃 '+t.jumps,'g'):'',t.quality==='opened'?badge('按机关已开启估算','g'):''])
}
function viaLink(a,b,t){
 if(!a)return '';
 if(t.quality==='dock'){
  let from=t.exiting?t.sea:t.land,to=t.exiting?t.land:t.sea,dir=delta4.find(([dx,dy])=>from[0]+dx===to[0]&&from[1]+dy===to[1])?.[4]||'';
  return stack([legAnchor(b.m,t.legs[0]),row([badge(t.exiting?'上岸':'上船','g'),pos([b.m,...from],gps([b.m,...from],false)),h('向'+dir),pos([b.m,...to],gps([b.m,...to],false))]),legAnchor(b.m,t.legs[1])],'dockRide')
 }
 if(t.quality==='unknown')return notePara(t.proof?'此处有连续转场记录。请按实走提示处理剧情或机关。':'这两个出口之间没有找到连通的走法。请换入口、点燃篝火或核对机关。','roadWarn');
 return legAnchor(b.m,t)
}
function trailStep(e,i,ls){
 let a=i?ls[i-1]:null,t=transitAt(a,e),target=t.end||t.legs?.at(-1).end||[e.x,e.y];
 let transport=e.fire?'篝火传送':dockWay(e)?'船路':exitMethod(e);
 return `<div class="roadStep"><div class="spread"><h3>${h(M[e.m].n)} ${I('arrow',15)} ${h(M[e.d].n)}</h3>${row([badge(transport,e.fire?'g':''),badge(e.test?'转场实走':'数据推定',e.test?'ok':'')])}</div>
 <div class="row">${pos([e.m,...target],(e.fire?'篝火 ':e.way===2?'事件 ':'出口 ')+gps([e.m,...target],false))}${pos([e.d,...e.to],'落脚 '+gps([e.d,...e.to],false))}${e.fire?A('fires/'+e.d,'传送菜单','chip','fire'):''}</div>
 ${e.note?notePara(e.note):''}${e.way===2?notePara('这是剧情转场。事件坐标用于查图，触发时间以剧情进度为准。','fine'):viaLink(a,e,t)}</div>`
}
function roadReport(links,from,to,custom){
 if(!links)return box('这组条件下没有连通路线',stack([notePara('某些场景只能单向进入，或由剧情衔接。可以检查篝火是否已点燃，或用「查未接通的出口」定位断点。'),row([loc(from),loc(to),A('fires','查篝火菜单','chip','fire')]),[4,8,12,17,130,132,133,82].includes(+from)?tips('从暗黑的入口回到沼泽下层，不能直接倒跳回大桥上沿。若已能传送，先核对污秽之沼和目的地附近的篝火。'):'']));
 if(!links.length)return box('起终点在同一场景',notePara('请打开单图，选择起点和终点计算格子路线。')+loc(from));
 let seen=links.filter(e=>e.test).length,missing=links.filter((e,i)=>i&&transitAt(links[i-1],e).quality==='unknown'&&!transitAt(links[i-1],e).proof);
 let places=[links[0].m,...links.map(e=>e.d)],Zs=uniq(places.map(n=>M[n].z)),warps=links.filter(e=>e.fire);
 let same=AT.ways.find(q=>q.steps.join('|')===links.map(e=>e.id).join('|'));
 let count=row([badge('换图 '+links.length,'g'),badge('其中实走 '+seen,'ok'),warps.length?badge('含传送 '+warps.length+' 次','g'):'',missing.length?badge('未接通 '+missing.length+' 段','rust'):'',links.some(e=>e.story)?badge('含剧情转场','rust'):'']);
 return box(missing.length?'出口线索 · 含断点':'沿途地区',row(Zs.map(i=>A('zone/'+i,Z[i].n,'chip','map')))+(custom&&same?`<div class="mt">${notePara(same.note)}${arrow('path/'+same.id,'打开这段实走路线')}</div>`:'')+(places.includes(95)&&places.includes(96)?`<div class="mt">${tips('连廊有断路，需要借屋顶绕行。进入屋顶和离开时的楼梯在不同侧。')}</div>`:'')+(missing.length?`<div class="mt">${tips('以下只列出出口的衔接关系。标为未接通的段落无法按这张图直接走通。')}</div>`:''),count)
 +section('逐段查看',ol(links.map(trailStep),'steps pathSteps'))
}
function chooseTrailForm(from,to,style,story,fastBoat,camps=false){
 later(()=>{
  let a=$('#pathFrom'),b=$('#pathTo'),s=$('#pathStyle'),y=$('#allowStory'),f=$('#fastBoat'),c=$('#useCamp');
  const go=()=>{let target='path/'+a.value+'/'+b.value+'/'+s.value+'/'+Number(y.checked)+'/'+Number(f.checked)+(c.checked?'/1':'');
   if(target===route)render(true);else jump(target)};
  on($('#goPath'),'click',go);on($('#pathSwap'),'click',()=>{let v=a.value;a.value=b.value;b.value=v;go()});
  for(let el of [a,b,s,y,f,c])on(el,'change',()=>{$('#goPath').classList.add('fresh');$('#goPath').title='按当前选择重新查询'});
  on(c,'change',()=>{if(c.checked&&litStops().length<2)$('#firePlan details').open=true});startFireList()
 });
 return box('',`<div class="roadForm"><label>从哪里出发${mapSelect('pathFrom',from,'出发场景')}</label><button id="pathSwap" class="iconBtn" aria-label="对调起点和终点">${I('swap')}</button><label>到哪里去${mapSelect('pathTo',to,'到达场景')}</label><button id="goPath" class="goldbtn">${I('road',16)} 查路线</button></div><div class="roadOpts row">${select('pathStyle',[['best','优先实走'],['verified','只走已记录出口'],['short','减少换图'],['guess','查未接通的出口']],style,'规划偏好')}<label class="check"><input type="checkbox" id="allowStory" ${story?'checked':''}><span>含剧情转场</span></label><label class="check"><input type="checkbox" id="fastBoat" ${fastBoat?'checked':''}><span>已开通直达小红帽家的船</span></label><label class="check"><input type="checkbox" id="useCamp" ${camps?'checked':''}><span>含篝火传送</span></label><small data-lit>${litCaption()}</small></div><div id="firePlan">${arrangeFires()}</div>${camps&&litStops().length<2?notePara('至少勾选两处点燃的篝火才能传送。当前只使用常规出口。','fine'):''}`)
}
views.path=(id='10',to='114',style='best',allow='0',fast='0',camp='0')=>{
 let w=Object.hasOwn(walks,id)?walks[id]:null,from=w?X[w.steps[0]].m:Object.hasOwn(M,id)?+id:10;
 to=w?X[w.steps.at(-1)].d:Object.hasOwn(M,to)?+to:114;
 let story=allow==='1',fastBoat=fast==='1',camps=camp==='1';
 let paths=w?w.steps.map(i=>X[i]):trailBetween(from,to,style,story,fastBoat,camps);
 let sub=w?w.note:'先选两张场景图。第一段从标出的出口开始，后续由上一段的落脚格接到下一处出口。实走表示当时走过该转场，开门条件仍要核对。';
 let t=w?w.title:'两地走法',titleLine=w?'编选路线　/　'+w.steps.length+' 次换图':'路线查询　/　'+M[from].n+' 至 '+M[to].n;
 let v=AT.ways.filter(wayAllowed).map(a=>biglink('path/'+a.id,a.title,a.note,'road',badge(a.steps.length+' 段')));
 let top=title(t,titleLine,sub,A('world','世界地图','linebtn','map'));
 if(!w)currentTitle=M[from].n+' → '+M[to].n;
 return top+chooseTrailForm(from,to,style,story,fastBoat,camps)
 +`<div class="mt">${roadReport(paths,from,to,!w)}</div>`
 +section(v.length+' 条常用路线',stack(v,'shopList'),arrow('fires','传送菜单与落脚点'))
 +`<div class="mt">${tips('默认按有向出口规划，不自动使用直达船或篝火。序章、终幕等特殊场景会纳入剧情转场。已点燃的篝火取自你的勾选，存档和游戏状态不会自动同步。')}</div>`
};


let fieldState=null;
function pinBadge(t,label=''){
 return `<span class="pinBadge" style="--pin:${pinHues[t]}"><i class="markPin mp-${t}">${({fire:'◆',exit:'→',loot:'+',enemy:'!',reward:'+'})[t]||pinChars[t]}</i>${h(label||AT.kinds[t])}</span>`
}
function shortPin(m,p){return p.l.map(a=>a.n).filter(Boolean).slice(0,3).join(' · ')}
function pinSummary(p,t){
 const l=p?.l.filter(o=>!t||o.t===t)||[];
 let s=l.map(a=>(a.tag&&a.t==='loot'?a.tag+' · ':'')+a.n);
 return s.slice(0,2).join('　')+(s.length>2?' 等 '+s.length+' 项':'')
}
function walkNote(a){
 if(!a)return '';
 let help=a.mode==='boat'?'沿水面驾驶':a.near?'停在相邻格':'到达目标格';
 let labels=[badge(help,'ok'),a.facing?badge('面朝'+a.facing,'g'):'',a.harm?badge(a.harm+' 格伤害地形','rust'):'',a.jumps?badge(a.jumps+(a.stairs?' 次楼梯换层':' 次跳跃'),'g'):'',a.wraps?badge(a.wraps+' 次跨边界'):''];
 let lines=a.steps.map(t=>`<span class="stepKey ${t.jump||t.wrap?'gold':''}">${h(t.t)}${!t.jump&&!t.wrap?' '+t.count:''}</span>`);
 return `<div class="walkNote"><div class="spread"><b>${a.pts.length-1} 次移动</b>${btn('fitWalk','看整段','target','','chip')}</div><span class="coordLine">${a.pts[0].join(', ')} → ${a.pts.at(-1).join(', ')}</span>${row(labels)}${a.stairs?stairsHelp(a):''}${a.safety?notePara(a.safety[0]>0?'比最短路少走 '+a.safety[0]+' 格伤害地形，多移动 '+a.safety[1]+' 次。':a.harm?'在当前通行条件下，仍要踩到 '+a.harm+' 个伤害格。':'当前路线没有经过伤害格。','fine'):''}${lines.length?details('逐步方向 · '+lines.length+' 段',stack(lines,'walkDirs'),lines.length<9):notePara('你已在合适的位置。','fine')}${a.startNear?notePara('起点被物体占用，路线从它附近的可走格开始。','fine'):''}</div>`
}
function pinDetails(a,f){
 let l=[],secondaryText='',s=a.n,tag=a.tag||AT.kinds[a.t];
 if(a.t==='exit'){
  let e=X[a.id];l.push(viewable(M[e.d])?pos([e.d,...e.to],'落脚 '+gps([e.d,...e.to],false)):btn('modePicker','展开更多地区','shield','','chip'),badge(exitMethod(e)),badge(e.test?'实走':'转场数据',e.test?'ok':''));
  if(e.span.length>1)l.push(badge('入口覆盖 '+e.span.length+' 格'));
  secondaryText=!isOpen()?'':e.note||''
 }
 if(a.t==='fire'&&fires[f.m.id])l.push(A('fires/'+f.m.id,'核对传送','chip','fire'),fireControl(fires[f.m.id]));
 if(a.t==='npc'&&N[a.n])l.push(A('person/'+a.n,'看人物','chip','person'));
 
 if(a.t==='room'&&isOpen()){if(a.ids)l.push(...a.ids.map(k=>A('room/'+k,k+' '+shelves[k].who,'chip','room')));else l.push(A('room/'+a.id,'查这段回想','chip','room'))}
 if(a.t==='shelf'&&isOpen())l.push(A('tale/'+a.id,'看取得步骤','chip','book'));
 if(a.t==='shop')l.push(A(a.id==='forge'?'forge':'store/'+a.id,a.id==='forge'?'算材料':'查看货架','chip','shop'));
 if(a.q&&(!isNew()||firstQuestion(qs[a.q])))l.push(A('q/'+a.q,'选项后果','chip','choice'));
 if(a.ref?.length&&!a.perOrigin)l.push(...a.ref.filter(t=>!isNew()||noviceItem(t)||a.t==='loot').map(t=>item(t)));
 if(a.jump)l.push(pos([f.m.id,...a.jump],a.stairs?'查看楼梯另一端':'去落点'));
 if(a.loot&&loot[a.loot]&&!a.perOrigin&&!isNew()){
  let u=loot[a.loot];l.push(badge('实拾 · '+u.mark,'ok'));secondaryText=[u.time,u.visits?.join(' / '),u.other].filter(Boolean).join('　')
 }
 if(['loot','reward'].includes(a.t))l.push(track('pick'+f.m.id+'-'+f.sel.join('-'),'已收集'));
 if(a.t==='enemy'&&!isNew()){
  let tests=D.battles.filter(b=>b.m===f.m.id&&b.refs.some(x=>a.ref?.includes(x)));for(let t of tests)l.push(A('fight/'+t.id,'实战 · '+t.name,'chip','helm'))
 }
 return `<div class="spotEntry">${extraSpot(a,f)}${pinBadge(a.t,tag)}<div>${h(s)}</div>${a.desc?notePara(a.desc,'fine'):''}${secondaryText?notePara(secondaryText,'fine'):''}${l.length?row(l):''}</div>`
}
function spotlight(f){
 const m=f.m,sel=f.sel,p=sel?pointRec(m,...sel):null,label=sel?gps([m.id,...sel],false):'尚未选点';
 if(!sel)return `<div class="spotSuggest"><h3>在图上选一格</h3><p>点标记看人物、出口或奖励。需要路线时先选起点，再点想去的格子。</p>${row([m.fires.length?btn('pinGo','定位篝火','fire',m.fires[0].join(','),'chip'):'',btn('pinList','查看标记','list','','chip')])}</div>`;
 let n=mx(m,...sel),road=m.g[n]!=='0',blocked=hasXY(m.solid,...sel),sea=boatTile(m).charCodeAt(n)===1,goable=!blocked&&road;
 let desc=sea?'船路':blocked?'固定物体':road?'地形可走':'不可步行';
 let tags=row([badge(surfMap[m.t[n]],m.t[n]==='d'?'rust':''),badge(desc,goable?'ok':''),p?badge(p.l.length+' 项'):'']);
 let a=[btn('markStart','设为起点','pin','','linebtn'),btn('markEnd','设为终点','target','','linebtn')];
 if(m.fires.length&&!f.boat)a.push(btn('fireWalk','从篝火到这里','fire','','chip'));
 if(fires[m.id]&&!f.boat&&fires[m.id].to.join()!=sel.join())a.push(btn('landWalk','传送后到这里','road','','chip'));
 if(p?.l.some(t=>t.t==='boat')&&boatTile(m))a.push(btn('setBoat','从码头出发','road','','chip'));
 let list=p?p.l.slice():[];
 if(f.filter)list.sort((a,b)=>Number(b.t===f.filter)-Number(a.t===f.filter));
 return `<div class="spotTop"><div class="spread"><h3>${h(label)}</h3>${iconBtn('focusSquare','zoom','放大所选位置')}</div>${tags}${row(a)}</div>${stack(list.map(q=>pinDetails(q,f)),'spotList')}`
}
function pathMini(f){
 let text=!f.start?(f.dest?'已选终点，选一个起点。':'点地图选择一格，再设为起点。'):!f.dest?'已设起点，下一次点地图会设为终点。':'';
 if(f.start&&f.dest&&!f.plan){
  text=f.boat?'未接通。船路只支持水格，请确认起终点均位于水面。':'当前条件下未接通。检查是否要先开门、坐船、从另一侧进入或更换起点。';
  
 }
 let tag=p=>p?'('+p.join(', ')+')':'待选';
 return `<div class="spread"><h3>${f.boat?'水路':'格子路线'}</h3>${f.start||f.dest?btn('resetWalk','清空','back','','chip'):''}</div>${f.start||f.dest?`<div class="locTrip">${tag(f.start)} ${I('arrow',15)} ${tag(f.dest)}</div>`:''}${text?notePara(text,f.start&&f.dest?'roadWarn':'fine'):''}${fieldNav(f)}${walkNote(f.plan)}`
}
function pickSquare(x,y,source='list'){
 let f=fieldState;if(!f||!within(f.m,x,y))return flash('这个坐标超出了当前地图');
 f.sel=[x,y];
 if(f.start&&!f.dest&&source!=='start'&&source!=='reset'&&f.start.join()!==[x,y].join()){f.dest=f.sel.slice();calcWalk(f,true)}
 if(source==='list'||source==='jump'||source==='input'){
  activeMap.place(x+.5,y+.5,Math.max(activeMap.scale,Math.min(18,activeMap.fit*6)));$('#mapStation').scrollIntoView({block:'start',behavior:'instant'})
 }
 $('#coordNum').textContent='X '+x+'　Y '+y;
 $('#coordX').value=x;$('#coordY').value=y;
 $('#spot').innerHTML=spotlight(f);$('.mapInfo').scrollTop=0;activeMap.request();mapRoute(f);
 if(activeMap.expanded){
  let p=pointRec(f.m,x,y),name=p?fixedTitle(pinSummary(p,''),45):surfMap[f.m.t[mx(f.m,x,y)]];
  $('#fullSpot').innerHTML=`<span>${h(name)} (${x}, ${y})</span>${btn('expandMap','查看详情','right','','chip')}`;$('#fullSpot').hidden=false
 }
}
function mapRoute(f){
 let m=f.m,r='map/'+m.id,n=m.n;
 if(f.sel){
  r+='/'+f.sel.join('/');let p=pointRec(m,...f.sel);
  n+=' · '+(p?fixedTitle(p.l[0].n,20):gps([m.id,...f.sel],false));
  if(f.start&&f.dest&&f.sel.join()===f.dest.join())r+='/'+f.start.join('/')+'/'+(f.plan?.trial?'field':f.boat?'boat':f.open.length?'g'+f.open.map(a=>a==='reverse'?'r':m.sh.findIndex(s=>s.key===a)).join('.'):'walk')+(f.force==='step'?'~s':f.force==='touch'?'~t':'')+(f.avoid?'!':'')
 }
 replaceRoute(r,n);rememberMap(f);afterSquare(f)
}
function calcWalk(f,focus=false){
 f.plan=f.start&&f.dest?pathForTrial(f)||localPlan(M[f.m.id],f.start,f.dest,{mode:f.boat?'boat':'foot',avoid:f.avoid,open:f.open,entrance:f.entrance,type:f.force}):null;
 $('#walking').innerHTML=pathMini(f);activeMap.request();
 if(focus&&f.plan)handlers.fitWalk();
 if(f.start&&f.dest&&!f.plan&&focus)flash('当前条件下没有接通，请核对地形和机关')
}
handlers.markStart=()=>{let f=fieldState;let to=f.start?null:f.dest;f.start=f.sel?.slice();f.dest=to;f.force=null;f.entrance=false;if(to)f.sel=to.slice();calcWalk(f,!!to);mapRoute(f);if(to)pickSquare(...f.dest,'start');else flash('起点已设，在图上点终点')};
handlers.markEnd=()=>{let f=fieldState;f.dest=f.sel?.slice();f.force=null;calcWalk(f,true);mapRoute(f);if(!f.start)flash('终点已选，请再选起点')};
handlers.resetWalk=()=>{let f=fieldState;f.start=f.dest=null;f.force=null;f.entrance=false;calcWalk(f);mapRoute(f)};
handlers.focusSquare=()=>{let f=fieldState;if(f.sel)activeMap.place(f.sel[0]+.5,f.sel[1]+.5,Math.max(28,activeMap.scale))};
handlers.pinGo=v=>pickSquare(...v.split(',').map(Number),'list');
handlers.pinList=()=>$('#markerTable').scrollIntoView({block:'start'});
handlers.fireWalk=()=>{let f=fieldState;f.force=null;f.start=f.m.fires[0].slice();f.dest=f.sel.slice();f.boat=false;f.entrance=false;calcWalk(f,true);mapRoute(f);$('#walking').scrollIntoView({block:'nearest'})};
handlers.landWalk=()=>{let f=fieldState;f.force=null;f.start=fires[f.m.id].to.slice();f.dest=f.sel.slice();f.boat=false;f.entrance=true;calcWalk(f,true);mapRoute(f);$('#walking').scrollIntoView({block:'nearest'})};
handlers.setBoat=()=>{let f=fieldState;f.boat=true;$('#routeBoat').checked=true;handlers.markStart();$('#spot').innerHTML=spotlight(f)};
handlers.fitWalk=()=>{
 let v=activeMap,p=fieldState?.plan;if(!p||!v)return;
 let c=p.pts.map(a=>a[0]),d=p.pts.map(a=>a[1]),x1=Math.min(...c),x2=Math.max(...c),y1=Math.min(...d),y2=Math.max(...d);
 let [w,hg]=v.view||[500,360];v.place((x1+x2+1)/2,(y1+y2+1)/2,Math.min(28,w/(x2-x1+6),hg/(y2-y1+6)))
};


function markPicker(f){
 const m=f.m;
 let counts=entries(AT.kinds).map(([k,n])=>[k,m.pins.filter(p=>p.l.some(t=>t.t===k)).length]).filter(a=>a[1]);
 return `<div class="pinStrip">${btn('pinKind','全部 '+m.pins.length,'layers','','filterPin chosen')}${counts.map(([id,n])=>`<button class="filterPin" data-act="pinKind" data-v="${id}">${pinBadge(id)}<small>${n}</small></button>`).join('')}</div>`
}
handlers.pinKind=(k,el)=>{
 const f=fieldState;f.filter=k;f.hide=false;$('#hidePins').checked=false;
 for(let b of $$('.filterPin'))b.classList.toggle('chosen',el===b);
 $('#spot').innerHTML=spotlight(f);activeMap.request();invalidate('pinRows'+f.m.id,true);
 $('#nowFiltering').textContent=k?' · '+AT.kinds[k]:'';switchMark(f)
};
function markRow(p,f){
 let t=f.filter||p.l[0].t,n=pinSummary(p,f.filter),groups=uniq(p.l.map(o=>o.t));
 return `<button class="markerRow" data-act="pinGo" data-v="${p.x},${p.y}">${pinBadge(t)}<span class="grow">${h(fixedTitle(n,60))}${groups.length>1?`<small>${h(groups.filter(a=>a!==t).map(a=>AT.kinds[a]).join(' · '))}</small>`:''}</span><span class="fig">(${p.x}, ${p.y})</span>${I('target',16)}</button>`
}
function stationConfig(f){
 let m=f.m,locks=m.sh.map(a=>[a.key,a.name+' · '+a.hint+((a.control[0]||a.off[0])?' '+gps([m.id,...(a.control[0]||a.off[0])],false):'')]);
 if(m.jump.some(a=>a[4]))locks.push(['reverse','已完成首次跳跃，可从对岸返回']);
 locks=Array.from(new Map(locks));
 return `<div class="mapPrefs">
 <div class="row">${[['mapLabels','显示名称',f.labels],['hidePins','隐藏标记',f.hide],['mapGrid','显示网格',f.grid],...(m.t.includes('d')?[['avoidD','少走伤害格',f.avoid]]:[]),...(boatTile(m)?[['routeBoat','只走船路',f.boat]]:[])].map(([k,n,v])=>`<label class="check"><input id="${k}" type="checkbox" ${v?'checked':''}><span>${n}</span></label>`).join('')}</div>
 <form id="jumpXY"><label>X <input aria-label="X 坐标" id="coordX" type="number" min="0" max="${m.w-1}" required value="${f.sel?.[0]??0}"></label><label>Y <input aria-label="Y 坐标" id="coordY" type="number" min="0" max="${m.h-1}" required value="${f.sel?.[1]??0}"></label><button type="submit" class="chip">定位</button></form></div>
 ${locks.length?details('已开的机关与捷径 · '+locks.length,stack(locks.map(([k,n])=>`<label class="check"><input type="checkbox" data-opened="${h(k)}" ${f.open.includes(k)?'checked':''}><span>${h(n)}</span></label>`))+notePara('按当前进度勾选。部分门需要调查后换图，开锁后门格仍可能无法直接穿过。','fine'),!!f.open.length):''}`
}
function prepareStation(f){
 let m=f.m;fieldState=f;let v=mountChart(localScene(f));
 on($('#jumpXY'),'submit',e=>{e.preventDefault();pickSquare(+$('#coordX').value,+$('#coordY').value,'input')});
 for(let [id,key] of [['mapLabels','labels'],['hidePins','hide'],['mapGrid','grid'],['avoidD','avoid'],['routeBoat','boat']]){
  let el=$('#'+id);if(!el)continue;
  on(el,'change',()=>{f[key]=el.checked;
   saveStationSetting(f,id,key);if(key==='boat')f.force=null;
   if(key==='boat'||key==='avoid'){calcWalk(f);mapRoute(f);$('#spot').innerHTML=spotlight(f)}
   activeMap.request()
  })
 }
 for(let el of $$('[data-opened]'))on(el,'change',()=>{
  f.open=$$('[data-opened]:checked').map(q=>q.dataset.opened);
  calcWalk(f);mapRoute(f)
 });
 if(f.sel){
  $('#coordNum').textContent='X '+f.sel[0]+'　Y '+f.sel[1];if(f.start)calcWalk(f,true);
  if(!f.plan&&v.fit<11)v.place(f.sel[0]+.5,f.sel[1]+.5,Math.min(18,v.fit*8))
 }
 cleaners.push(()=>fieldState=null)
}
views.map=(id='10',x,y,fx,fy,mode='walk')=>{
 let raw=M[id];if(!raw?.pins)return views.world();let m=displayMap(raw);let z=Z[m.z],sel=within(m,+x,+y)?[+x,+y]:null,st=within(m,+fx,+fy)?[+fx,+fy]:null;
 let force=mode.includes('~s')?'step':mode.includes('~t')?'touch':null,avoid=mode.endsWith('!');mode=mode.replace(/!$/,'').replace(/~[st]$/,'');
 let open=[];if(mode==='open')open=[...m.sh.map(q=>q.key),...(m.jump.some(a=>a[4])?['reverse']:[])];
 else if(mode[0]==='g')open=mode.slice(1).replace(/!$/,'').split('.').map(k=>k==='r'?'reverse':m.sh[+k]?.key).filter(Boolean);
 let f={m,sel,start:st,dest:st?sel:null,trial:mode==='field',open,boat:mode.startsWith('boat')&&!!boatTile(m),avoid,force,plan:null,filter:'',hide:false,grid:false,labels:true,entrance:!!st};
 applyStation(f);const related=AT.ways.filter(q=>q.steps.some(k=>X[k].m===m.id||X[k].d===m.id)),bs=D.battles.filter(b=>b.m===m.id);
 let eta=exitsOf(m);
 let evidence=m.seen?'实地走过':'地图资料';
 let pInfo=sel?pointRec(m,...sel):null;
 let heads=title(m.n,'场景 '+pad(m.id,3)+'　·　'+m.w+' × '+m.h+' 格　·　'+evidence,'',A('path/'+m.id+'/10','从这里出发','linebtn','road'));
 if(sel)currentTitle=m.n+' · '+(pInfo?fixedTitle(pInfo.l[0].n,18):gps([m.id,...sel],false));
 later(()=>{prepareStation(f);stationExtras(f)});
 let leg=`<div class="landKey">${[['r','道路'],['g','草地'],['w','水路'],['b','栈道'],['d','伤害格'],['s','阻隔']].map(([t,n])=>`<span style="--tile:${t==='s'?'#334446':tilePaint[t]}">${n}</span>`).join('')}<span style="--tile:#75ffe1">选中路线</span></div>`;
 let table=listView('pinRows'+m.id,m.pins,p=>markRow(p,f),{hint:'名称、掉落、选择或坐标',size:20,search:p=>[p.x+','+p.y,...p.l.flatMap(v=>[v.n,v.desc,v.tag,...(v.ref||[]).map(bname)])].join(' '),keep:p=>pinVisible(f,p)});
 return mapHead(f,heads,z)+markPicker(f)+`<div id="mapStation"><div class="mapMain">${chartControls(m.n,'local')}${modeBar(f)}${f.look==='grid'?leg:leg.replace('class="landKey"','class="landKey off"')}${stationConfig(f)}${m.note?.length?`<div class="mt">${tips(m.note.join(' '))}</div>`:''}</div><aside class="mapInfo"><div id="walking" class="walkBox">${pathMini(f)}</div><div id="spot">${spotlight(f)}</div><div id="localGuide">${miniGuide(f)}</div></aside></div>`
 +`<div class="mapHelp">${details('地图怎么看？',paras(['默认显示每个坐标的首个标记。点上方类别可单独看闪光、出口或回想。大图上靠得很近的标记请放大后再点。左上角是 (0, 0)，向右 X 增加，向下 Y 增加。','点物品、人物或篝火时，路线可能停在邻格。遇到门要按提示面对调查。勾选「少走伤害格」后，优先减少踩过的伤害格数，再比较步数。指定的青绿色路线依双向通行格、固定障碍、捷径和跳点计算，不能预测移动敌人和当前剧情开关。原景用于辨认环境，能否通行按地形计算。门、机关和路人会随剧情改变。','同一位置可能有多个互斥事件、角色不同形态或多个出口。浅蓝色船路不能当作步行道路。按 0 回全图，+ 和 − 缩放，方向键平移。按 Esc 可退出全屏。']))}</div>`
 +underMap(f,table)
};


// Original-scene renderer. Light previews first, full resolution only inside the camera.
const fieldImages=new Map(),badFiles=new Set(),coldCache=new Map();
function picture(path,f){
 if(!path||badFiles.has(path))return null;
 let a=fieldImages.get(path);
 if(!a){
  a=new Image();a.decoding='async';a.onload=()=>{activeMap?.request()};
  a.onerror=()=>{badFiles.add(path);if(fieldState===f){flash('地图图片加载失败，请刷新重试，或先切换到简图。');activeMap?.request()}};
  a.src='maps/'+path
 }else fieldImages.delete(path);
 fieldImages.set(path,a);
 if(fieldImages.size>34)fieldImages.delete(fieldImages.keys().next().value);
 return a.complete&&a.naturalWidth?a:null
}
function drawScene(c,f,k,x,y,w,hg){
 let m=f.m,r=D.scenery[m.id];let land=f.look!=='grid'&&r&&!badFiles.has(r.thumb);
 if(land){
  const tiny=picture(r.thumb,f);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  if(tiny)c.drawImage(tiny,x,y,m.w*k,m.h*k);
  else {let t=terrain(m,true);c.drawImage(t.pic,x,y,m.w*k,m.h*k)}
  const ratio=k/32,px=window.devicePixelRatio||1;
  if(!tiny||ratio*px>=tiny.width/(m.w*32)*.78||k>=8){
   c.imageSmoothingEnabled=k<32;c.imageSmoothingQuality='medium';
   const snap=v=>Math.round(v*Math.min(2,px))/Math.min(2,px);
   for(let [a,b,u,v,path]of r.chunks){
    let left=snap(x+a*ratio),top=snap(y+b*ratio),right=snap(x+(a+u)*ratio),bottom=snap(y+(b+v)*ratio);
    if(left>w||top>hg||right<=0||bottom<=0)continue;
    let pic=picture(path,f);if(pic)c.drawImage(pic,left,top,right-left,bottom-top)
   }
  }
  if(f.avoid||f.danger){
   c.fillStyle='#ed582e73';
   for(let i=0;i<m.t.length;i++)if(m.t[i]==='d')c.fillRect(x+(i%m.w)*k,y+Math.floor(i/m.w)*k,k,k)
  }
 }else{
  let t=terrain(m,true);c.imageSmoothingEnabled=k<t.k;c.imageSmoothingQuality='high';
  c.drawImage(t.pic,x,y,m.w*k,m.h*k)
 }
}
function basePos(m){
 let known={97:[12,18],98:[55,5],99:[13,46],100:[1,8],10:[11,20],15:[21,33],11:[1,12],13:[12,1],14:[8,11],18:[26,53],19:[34,54],16:[26,20],20:[48,16],21:[20,41],22:[9,29],23:[24,26],35:[1,16]};
 return known[m.id]||fires[m.id]?.to||m.fires[0]||vals(X).find(t=>t.d===m.id&&t.test&&!t.story)?.to||vals(X).find(t=>t.d===m.id)?.to
}
function networkGuides(f){
 let m=f.m,src=basePos(m),key=m.id+'/'+f.open.join('.')+'/'+f.avoid;
 if(!src||!D.scenery[m.id]||m.id===97||m.id===112||m.id===114||m.z===25)return [];
 if(f.guideKey===key)return f.links;
 let arr=[],ref=M[m.id],board=walkBoard(ref,f.open,'foot'),reach=f.avoid?saferReach(board,src):walkReach(board,src);
 for(let e of exitsOf(ref)){
  if(m.id===100&&e.d!==99)continue;
  if(e.story&&![98,99].includes(e.m)||e.way===2&&m.id!==99)continue;
  let path=findRouteOnMap(reach,[e.x,e.y],e.way===1?'touch':'step',e.span);
  if(path?.pts.length>1&&!path.startNear)arr.push(path)
 }
 if(m.id===100){
  const path=findRouteOnMap(reach,[20,9],'step');if(path?.pts.length>1)arr.push(path)
 }
 f.guideKey=key;f.links=arr;return arr
}
function trailInk(c,p,X,Y,k,preview=false){
 if(!p?.pts?.length)return;
 const w=clamp(k*(preview?.19:.29),preview?1.8:3.4,preview?4.8:8),jump=new Set(p.via);
 c.save();c.lineCap=c.lineJoin='round';
 c.beginPath();let prev=null;
 for(let j=0;j<p.pts.length;j++){
  let [x,y]=p.pts[j],b=p.pts[j+1];
  if(!prev||jump.has(j))c.moveTo(X(x),Y(y));
  else if(!b||jump.has(j+1)||x-prev[0]!==b[0]-x||y-prev[1]!==b[1]-y)c.lineTo(X(x),Y(y));
  prev=[x,y]
 }
 c.strokeStyle=preview?'#102929dd':'#07151af7';c.lineWidth=w+(preview?2.4:4);c.stroke();
 c.strokeStyle=preview?'#89efa6':p.mode==='boat'?'#9ad9ff':'#58ffe1';c.lineWidth=w;c.stroke();
 for(let n of jump){
  let a=p.pts[n-1],b=p.pts[n];
  if(!a||!b)continue;
  if(Math.abs(a[0]-b[0])<=15&&Math.abs(a[1]-b[1])<=15){c.setLineDash([4,4]);strokeSeg(c,X(a[0]),Y(a[1]),X(b[0]),Y(b[1]),'#ffeeb9',w);c.setLineDash([])}
  for(let q of [a,b])circle(c,X(q[0]),Y(q[1]),w,'#ffda87','#213344',1.3)
 }
 if(!preview&&k>7)for(let j=4;j<p.pts.length-2;j+=Math.ceil(103/k)){
  let [x,y]=p.pts[j],prev=p.pts[j-1];if(jump.has(j))continue;
  c.save();c.translate(X(x),Y(y));c.rotate(Math.atan2(y-prev[1],x-prev[0]));c.beginPath();c.moveTo(-2.7,-3.4);c.lineTo(1.3,0);c.lineTo(-2.7,3.4);c.lineWidth=1.9;c.strokeStyle='#081d21';c.stroke();c.restore()
 }
 c.restore()
}
function dotInk(c,t,x,y,r,star,done,active,tag){
 c.save();c.translate(x,y);
 if(active){circle(c,0,0,r+4,'#ffdc6f3a','#142829',4);circle(c,0,0,r+4,null,'#fff3c8',2)}
 c.lineCap='round';c.lineJoin='round';
 if(done){circle(c,0,0,r,'#184438','#b3e7d1',1.5);c.beginPath();c.moveTo(-r*.46,0);c.lineTo(-r*.1,r*.35);c.lineTo(r*.52,-r*.4);c.strokeStyle='#c5f7d6';c.lineWidth=2;c.stroke()}
 else if(t==='loot'&&tag==='宝箱'){
  c.scale(r/9,r/9);
  rBox(c,-9,-6,18,14,2.8,'#a54c1e','#2b1b15',2);
  rBox(c,-8,-6,16,6,1.8,'#ffba49','#311e12',1.4);rBox(c,-2,-1.6,4,5,1,'#ffef9b','#3a2015',1.1);
  strokeSeg(c,-6,-4,5,-4,'#fff0ad',1.3)
 }else if(t==='loot'||star){
  c.scale(r/10,r/10);c.fillStyle='#fff4ab';c.strokeStyle='#493315';c.lineWidth=2;
  c.beginPath();
  for(let [a,b]of [[0,-11],[2.7,-2.8],[9,0],[2.8,2.8],[0,11],[-2.7,2.8],[-9,0],[-2.8,-2.8]])c.lineTo(a,b);
  c.closePath();c.stroke();c.fill();circle(c,0,0,2.3,'#fff')
 }else if(t==='fire'){
  circle(c,0,0,r+1,'#582c1d','#27181b',3);circle(c,0,0,r+.5,null,'#ffe8b4',1.6);
  c.scale(r/11,r/11);
  c.beginPath();c.moveTo(-1,-9);c.bezierCurveTo(1,-3,-9,-4,-6,4);c.bezierCurveTo(-3,12,9,7,6,0);c.lineTo(4,-4);c.lineTo(3,0);c.quadraticCurveTo(3,-7,-1,-9);c.fillStyle='#f57638';c.fill();
  c.beginPath();c.moveTo(1,-2);c.bezierCurveTo(-8,7,4,10,3,4);c.fillStyle='#ffe889';c.fill()
 }else if(t==='npc'||t==='shop'){
  let first=tag==='首次搭话';circle(c,0,0,r+1,first?'#155438':t==='npc'?'#123742':'#654221','#0c1b20',2.2);circle(c,0,0,r,null,first?'#a5ffba':t==='npc'?'#a5e3ec':'#ffe1a2',1.45);
  c.scale(r/10,r/10);c.fillStyle=t==='npc'?'#cbfbff':'#ffe3a6';
  if(t==='npc'){if(first)c.fillStyle='#deffe6';circle(c,0,-2.8,3.2,first?'#deffe6':'#cbfbff');c.beginPath();c.ellipse(0,5,5.45,4.3,0,Math.PI,2*Math.PI);c.fill()}
  else{rBox(c,-5,-3,10,9,1.6,'#ffebc7');c.beginPath();c.arc(0,-3,2.8,Math.PI,2*Math.PI);c.strokeStyle='#ffe395';c.lineWidth=1.7;c.stroke()}
 }else if(t==='exit'){
  circle(c,0,0,r+.7,'#ffe298','#322310',1.7);
  if(r>=6.3){c.scale(r/9,r/9);strokeSeg(c,-4,0,4,0,'#472d0f',2.3);strokeSeg(c,.4,-3.5,4,0,'#472d0f',2);strokeSeg(c,.4,3.5,4,0,'#472d0f',2)}
 }else labelPin(c,t,0,0,r,'',false);
 c.restore()
}
const pinRank={exit:2,fire:1,shop:3,npc:4,boat:5,lock:6,loot:7,move:8,mark:9,enemy:10,shelf:11,q:12,room:13,reward:14};
function mainType(f,p){
 if(f.filter)return f.filter;
 if(f.look==='find'&&hasDrop(p))return p.l.find(a=>a.t==='loot'||a.t==='reward').t;
 if(f.m.id===100&&p.x===20)return 'enemy';
 return p.l.map(a=>a.t).sort((u,v)=>pinRank[u]-pinRank[v])[0]
}
function pinVisible(f,p){
 if(f.filter&&!p.l.some(a=>a.t===f.filter))return false;
 if(f.look==='find'&&!f.filter&&!hasDrop(p)&&!p.l.some(t=>t.t==='fire'||t.t==='exit'))return false;
 if(f.remaining&&hasDrop(p)&&collected(f.m,p)&&(!f.filter||['loot','reward'].includes(f.filter)))return false;
 return true
}
function inkName(m,p,t,long){
 let a=p.l.find(z=>z.t===t)||p.l[0],w=a.n;
 if(t==='exit'){
  let dest=p.l.filter(z=>z.t==='exit').map(z=>M[X[z.id].d]).filter(Boolean);
  w=dest.map(z=>!viewable(z)?'区域出口':z.z===m.z?z.s:z.n.split('·')[0]).filter(Boolean);
  w=uniq(w).join(' / ');
  if(m.id===10&&p.x===19)w='去往下层的道路';
  if(m.id===10&&p.x===0)w=isNew()?'小红帽的家 / 河畔':'小红帽的家 / 被监视的河流';
  if(m.id===100&&p.x===20)w='序章遭遇'
 } else if(t==='shop'){w=w.replace(/的商店$/,'').replace(/^祈祷主$/,'黑兔子')}
 else if(t==='npc'){w=a.encounter?'莉耶芙 · 初遇':m.id===10&&a.n==='莉耶芙'?'莉耶芙 · 搭话后':w.replace('圣女护卫','')}
 else if(t==='fire')w='篝火';
 else if(t==='loot'&&a.perOrigin&&!long)w=origin()?w:'出身宝箱';
 return fixedTitle(w,long?20:12)
}
function localScene(f){
 let m=f.m;
 function paint(c,{w,h:hg,scale:k,px,py,hover}){
  let X=x=>px+(x+.5)*k,Y=y=>py+(y+.5)*k;
  c.save();c.fillStyle='#0e1919';c.fillRect(0,0,w,hg);
  for(let x=(px%23);x<w;x+=23)for(let y=py%23;y<hg;y+=23){c.fillStyle='#243233';c.fillRect(x,y,1.2,1.2)}
  drawScene(c,f,k,px,py,w,hg);
  if(f.grid&&k>=4){
   c.beginPath();
   for(let x=0;x<=m.w;x++){c.moveTo(px+x*k,py);c.lineTo(px+x*k,py+k*m.h)}
   for(let y=0;y<=m.h;y++){c.moveTo(px,py+y*k);c.lineTo(px+m.w*k,py+y*k)}
   c.strokeStyle='#1020266b';c.lineWidth=.8;c.stroke()
  }
  for(let a of m.sh)if(f.open.includes(a.key))for(let j of a.region){let [x,y]=unmx(m,j);rBox(c,px+x*k,py+y*k,k,k,0,'#a9e1a288')}
  if(f.plan)trailInk(c,f.plan,X,Y,k);
  else if(f.guides&&!f.hide&&!f.boat)for(let path of networkGuides(f))trailInk(c,path,X,Y,k,true);
  let live=f.hide?[]:m.pins.filter(p=>pinVisible(f,p)&&X(p.x)>-8&&X(p.x)<w+8&&Y(p.y)>-8&&Y(p.y)<hg+8);
  let nodes=[];
  for(let p of live){
   let selected=f.sel&&p.x===f.sel[0]&&p.y===f.sel[1],over=hover?.x===p.x&&hover?.y===p.y,act=!!(selected||over),t=mainType(f,p);
   let imp=['fire','exit','npc','shop'].includes(t),r=clamp(k*.5,imp?6:3.7,imp?13:10);
   let rec=p.l.find(v=>v.t===t)||p.l[0];
   if(rec.encounter&&!act&&((rec.alt&&f.sel?.join()!=='16,21')||(!rec.alt&&f.sel?.join()==='16,21')))continue;
   if(t==='fire')r+=1.8;
   let txt=rec.stairs?(p.x===28?'楼梯 · 去宝箱':'楼梯 · 回正门'):inkName(m,p,t,act);
   let label=act||f.labels&&(!f.plan||t==='exit'||t==='fire'||rec.stairs||rec.encounter)&&(rec.stairs||rec.encounter||m.id===98&&t==='lock'||imp&&(k>=9||t==='exit'||t==='fire'||f.filter)||t==='loot'&&rec.perOrigin&&k>=7||k>=24||f.filter||k>=11&&f.look==='find'&&hasDrop(p));
   nodes.push({p,t,xx:X(p.x),yy:Y(p.y),txt,active:act,rank:act?0:rec.perOrigin?3:pinRank[t],r:act?Math.max(9,r):r,label,rec})
  }
  nodes.sort((a,b)=>a.rank-b.rank);
  for(let p of [...nodes].reverse()){
   let done=hasDrop(p.p)&&collected(m,p.p);
   if(done&&!p.active)c.globalAlpha=.78;
   dotInk(c,p.t,p.xx,p.yy,p.r,false,done,p.active,p.rec.tag);
   c.globalAlpha=1
  }
  let used=[[w-166,5,165,47],[5,hg-42,96,42]];
  let tags=[];f.labelsOnScreen=[];
  function overlaps(x,y,l,r=23,forced=false){
   if(used.some(([a,b,c,d])=>x+l+3>a&&x<a+c+3&&y+r+3>b&&y<b+d+3))return true;
   return !forced&&nodes.some(t=>t.xx+t.r+1>x&&t.xx-t.r-1<x+l&&t.yy+t.r+1>y&&t.yy-t.r-1<y+r)
  }
  function tag(text,x,y,r,cls,active,record){
   let fz=k>=18?14:12.5;
   c.font='650 '+fz+'px '+pictFont;
   let len=Math.ceil(c.measureText(text).width)+15,hh=Math.ceil(fz)+10;
   let pairs=[[x-len/2,y-r-hh-5],[x-len/2,y+r+5],[x+r+6,y-hh/2],[x-r-6-len,y-hh/2],[x+9,y-r-hh-6],[x-9-len,y-r-hh-6],[x+9,y+r+7],[x-len-9,y+r+7]];
   if(active||['exit','fire','shop','npc','path'].includes(cls))pairs.push([x-len/2,y-r-hh-34],[x-len/2,y+r+34],[x+r+27,y-hh-9],[x-len-r-27,y-hh-9]);
   let found;
   for(let [a,b]of pairs){
    let l=clamp(a,4,w-len-4),u=clamp(b,4,hg-hh-4);
    if(Math.abs(l-a)>len*.65||Math.abs(b-u)>hh*.42)continue;
    if(overlaps(l,u,len,hh,active))continue;
    found=[l,u,len,hh];break
   }
   if(!found)return;
   let [a,b]=found;
   let fg=cls==='exit'||cls==='fire'?'#2f2314':'#f9fbf2',bg=cls==='exit'||cls==='fire'?'#ffe8ae':cls==='npc'||cls==='shop'?'#103342f7':cls==='path'?'#144a41':'#222b28f5',edge=cls==='exit'||cls==='fire'?'#392d17':cls==='path'?'#96f5cb':cls==='npc'||cls==='shop'?'#88c0d4':'#dfbf7f';
   if(active){fg='#272013';bg='#fff8da';edge='#362717'}
   used.push(found);
   let dx=clamp(x,a+5,a+len-5),dy=clamp(y,b+3,b+hh-3);
   let ux=dx-x,uy=dy-y,mag=Math.hypot(ux,uy)||1;
   strokeSeg(c,x+ux/mag*r,y+uy/mag*r,dx,dy,'#151f1b',3.3);strokeSeg(c,x+ux/mag*r,y+uy/mag*r,dx,dy,'#f8d291',1.5);
   tags.push({a,b,len,hh,fg,bg,edge,text,fz});
   if(record)f.labelsOnScreen.push({l:(a-px)/k,t:(b-py)/k,w:len/k,h:hh/k,p:record.p})
  }
  if(f.start||f.dest){
   for(let [p,txt]of [[f.plan?.pts[0]||f.start,'起点'],[f.plan?.pts.at(-1)||f.dest,'终点']])if(p){
    let x=X(p[0]),y=Y(p[1]);if(x<0||x>w||y<0||y>hg)continue;
    circle(c,x,y,6,'#8eefcb','#081e22',2);tag(txt,x,y,9,'path',true)
   }
  }
  for(let t of nodes)if(t.label)tag(t.txt,t.xx,t.yy,t.r,t.t,t.active,t);
  for(let t of tags){
   c.shadowColor='#000b';c.shadowBlur=3;c.shadowOffsetY=1.4;
   rBox(c,t.a,t.b,t.len,t.hh,4,t.bg,t.edge,1.35);c.shadowBlur=0;c.shadowOffsetY=0;
   cvText(c,t.text,t.a+t.len/2,t.b+t.hh*.5+.15,t.fz,t.fg,'center',650)
  }
  if(f.sel&&!nodes.some(t=>t.p.x===f.sel[0]&&t.p.y===f.sel[1])){
   let x=X(f.sel[0]),y=Y(f.sel[1]);circle(c,x,y,Math.max(8,k*.4),'#233b3c9c','#ffe698',2.2);circle(c,x,y,2.1,'#fff5cc')
  }
  c.restore()
 }
 function hit(x,y,k,click){
  let p=(f.labelsOnScreen||[]).find(b=>x>=b.l&&x<b.l+b.w&&y>=b.t&&y<b.t+b.h)?.p;
  let u=p?p.x:Math.floor(x),v=p?p.y:Math.floor(y);
  if(!within(m,u,v))return null;
  if(!p&&!f.hide){
   p=pointRec(m,u,v);if(p&&!pinVisible(f,p))p=null;
   if(!p&&k<18){
    let best=Math.min(8/k,4);
    for(let a of m.pins)if(pinVisible(f,a)){
     let d=Math.hypot(x-a.x-.5,y-a.y-.5);if(d<best){p=a;best=d}
    }
   }
  }
  if(p){u=p.x;v=p.y}
  let name=p?pinSummary(p,f.filter):surfMap[m.t[u+v*m.w]],coord='X '+u+'　Y '+v;
  return {x:u,y:v,label:coord+'　'+fixedTitle(name||'地形',41),coord}
 }
 return {w:m.w,h:m.h,max:66,paint,hit,click:t=>pickSquare(t.x,t.y,'click'),remember:v=>deferCamera(f,v)}
}


// Create a presentation copy. Terrain, collision and route tests always use the original map.
const photoMap=Object.keys(D.scenery).length,coordPair=p=>p[0]+', '+p[1];
function displayMap(m){
 let first=isNew(),all=isOpen();
 let pins=[];
 for(let p of m.pins){
  let ls=[];
  for(let orig of p.l){
   let a={...orig},t=a.t;
   if(!all&&['q','room'].includes(t))continue;
   if(!all&&t==='reward')continue;
   if(!all&&t==='shelf')a.n='书架';
   if(!all&&t==='exit'&&!viewable(M[X[a.id].d]))a.n='区域出口';
   if(first&&t==='npc'&&!safeFaces.includes(a.n))continue;
   if(first&&t==='shop'&&a.id!=='10-2'&&a.id!=='forge')continue;
   if(first&&m.id===10&&t==='npc'&&!['莉耶芙','祈祷主','灰心丧气的勇者','圣女护卫奥克斯','圣女护卫贝利欧尔'].includes(a.n))continue;
   if(first&&m.id===100&&t==='exit'&&p.x===20)a.n='序章遭遇';
   if(first&&t==='enemy'&&a.activation?.every(v=>v===0||v>=3))continue;
   if(first&&t==='enemy'&&m.id!==100){a.n='可能遭遇敌人';a.ref=[];a.desc=''}
   if(first&&t==='mark')continue;
   if(first&&t==='loot'&&a.ref?.some(k=>T[k]?.book||/遗灰|遗骸/.test(bname(k)))){a.n=a.tag+' · 剧情物品';a.ref=[];a.desc=''}
   if(first&&t==='exit'&&!viewable(M[X[a.id].d])){a.desc='';if(m.id===10&&p.x===5)continue}
   if(first&&t==='npc'&&a.n==='莉耶芙'&&m.id!==10&&!a.encounter)continue;
   if(!all&&['move','lock','fire'].includes(t)&&/结局|死亡|白雾|真身|尸体|杀害/.test(a.n+a.desc)){a.n=AT.kinds[t];a.desc=''}
   if(a.perOrigin){
    let c=chestFor(m.id,p.x,p.y);a.n=chestItem(c);a.ref=origin()?[awardAt(c)]:[c.weapon,c.other];a.loot=''
   }
   ls.push(a)
  }
  if(ls.length)pins.push({...p,l:ls})
 }
 return {...m,pins,note:all?m.note:[]}
}
const availableZones=()=>Z.filter(z=>z.ms.some(i=>viewable(M[i])));
const listPin=(val,txt,ic='target')=>btn('pinGo',txt,ic,val,'chip');
function mapHead(f,head_,z){
 let m=f.m;let s=mapMenu('map',z,m);
 return `<div class="mapHead">${head_}${s}</div>`
}
function applyStation(f){
 if(f.trial&&f.m.id===14&&f.start?.join()==='20,15'&&f.dest?.join()==='9,69')f.open=['d14-3'];
 let saved=pref.maps[f.m.id]||{},v=pref.layers||{};
 f.look=D.scenery[f.m.id]?pref.look||'land':'grid';f.guides=v.guides!==false;f.danger=!!v.danger;
 f.remaining=!!v.remaining;f.grid=!!v.grid;f.labels=v.labels!==false;f.hide=false;
 if(!f.start&&f.sel&&saved.r===route&&saved.opt){
  let z=saved.opt;f.open=z.open?.filter(k=>k==='reverse'||f.m.sh.some(s=>s.key===k))||[];
  if(z.start&&within(f.m,...z.start))f.start=z.start;
  if(z.dest&&within(f.m,...z.dest))f.dest=z.dest;
  f.boat=!!z.boat&&!!boatTile(f.m);f.avoid=!!z.avoid;f.force=z.force||null;f.entrance=!!z.entrance
 }
 if(f.m.t.includes('d')&&pref.layers.avoid!==undefined&&!f.start)f.avoid=!!pref.layers.avoid;
 if(f.sel&&f.look==='find'&&!hasDrop(pointRec(f.m,...f.sel)||{l:[]}))f.look=D.scenery[f.m.id]?'land':'grid';
 if(f.sel&&f.remaining&&collected(f.m,{x:f.sel[0],y:f.sel[1]}))f.remaining=false
}
function rememberMap(f){
 if(!f||activeMap==null||localPage||unlocked()||fieldState!==f)return;
 const m=f.m.id,stamp=pref.maps[m]||{};
 pref.lastMap=m;stamp.r=route;stamp.opt={start:f.start,dest:f.dest,avoid:f.avoid,boat:f.boat,open:f.open,force:f.force||'',entrance:!!f.entrance};pref.maps[m]=stamp;writePref()
}
let cameraTimer=0;
function deferCamera(f,v){
 if(unlocked()||fieldState!==f||!v.mid||v.expanded||!v.fit)return;
 let p=pref.maps[f.m.id]||{},k=[...v.mid,v.scale/v.fit].map(a=>+a.toFixed(4));
 if(String(p.view)===String(k))return;
 p.view=k;pref.maps[f.m.id]=p;clearTimeout(cameraTimer);
 cameraTimer=setTimeout(writePref,140)
}
window.addEventListener('pagehide',()=>writePref());
function saveStationSetting(f,id,key){
 if(['labels','grid','avoid','guides','remaining','danger'].includes(key))pref.layers[key]=!!f[key];
 rememberMap(f)
}
function switchMark(f){
 if(f.filter&&!['loot','reward'].includes(f.filter)&&f.look==='find'){
  f.look='land';pref.look='land';refreshStation(f)
 }
 rememberMap(f)
}
function afterSquare(f){
 let s=$('#localGuide');if(s)s.innerHTML=miniGuide(f);
 if(innerWidth<=760&&f.sel&&!activeMap.expanded){
  revealSmallSpot(f)
 }
}
function revealSmallSpot(f){
 const e=$('#spot');if(!e)return;
 let bounds=e.getBoundingClientRect(),b=Math.min(innerHeight*.40,315),target=innerHeight-Math.min(b,bounds.height)-12;
 if(bounds.top>target+40)window.scrollBy({top:bounds.top-target,behavior:'instant'})
}
function modeBar(f){
 const m=f.m,recs=m.pins.filter(hasDrop),n=recs.filter(p=>collected(m,p)).length;
 return `<div class="stationToolbar" id="stationToolbar">
  ${D.scenery[m.id]?`<div class="barswitch" aria-label="地图模式">${[['land','原景'],['grid','简图'],['find','全收集']].map(([k,n])=>`<button aria-pressed="${k===f.look}" data-act="mapLook" data-v="${k}">${n}</button>`).join('')}</div>`:badge('剧情场景 · 无静态底图')}
  <label class="check"><input type="checkbox" id="trailInk" ${f.guides?'checked':''}><span>出口引导线</span></label>
  ${m.t.includes('d')?`<label class="check"><input type="checkbox" id="showDanger" ${f.danger?'checked':''}><span>标出伤害格</span></label>`:''}
  ${recs.length?`<label class="check"><input type="checkbox" id="onlyRest" ${f.remaining?'checked':''}><span>仅看未收集</span></label>${A('collect/'+m.id,n+' / '+recs.length+' 处','chip','check')}`:''}
 </div>`
}
function refreshStation(f){
 const bar=$('#stationToolbar');if(bar)bar.outerHTML=modeBar(f);
 $('#localGuide').innerHTML=miniGuide(f);
 $('#spot').innerHTML=spotlight(f);activeMap.request();
 const elt=$('#markerTable');if(elt)invalidate('pinRows'+f.m.id);
 $('.landKey')?.classList.toggle('off',f.look!=='grid');
 rememberMap(f)
}
function stationExtras(f){
 let m=f.m,v=activeMap,s=pref.maps[m.id]||{};
 if(s.view&&s.r===route&&s.view[2]>1.02){
  let [x,y,a]=s.view;if([x,y,a].every(Number.isFinite)&&x>=0&&y>=0&&x<=m.w&&y<=m.h)v.place(x,y,v.fit*a)
 }else if(!f.sel&&m.id===100){v.place(15,10,Math.max(v.fit,Math.min(23,$('.chartCanvas').clientWidth/32)))}
 else if(!f.sel&&[98,99].includes(m.id)){let [a,b,x,y]=D.scenery[m.id].extent;if((y-b)/32<m.h*.63)v.place((a+x)/64,(b+y)/64,Math.max(v.fit,Math.min($('.chartCanvas').clientWidth/(1+(x-a)/32),$('.chartCanvas').clientHeight/(1+(y-b)/32))))}
 on(main,'change',e=>{
  const k=({onlyRest:'remaining',showDanger:'danger',trailInk:'guides'})[e.target.id];if(!k)return;
  f[k]=e.target.checked;saveStationSetting(f,e.target.id,k);activeMap.request();
  if(k==='remaining')invalidate('pinRows'+m.id)
 });
 on(main,'checked',e=>{if(e.detail.startsWith('pick'+m.id+'-')){let focus=document.activeElement?.dataset?.check;refreshStation(f);if(focus)$$('input[data-check]').find(i=>i.dataset.check===focus)?.focus({preventScroll:true})}});
 cleaners.push(()=>{clearTimeout(cameraTimer);writePref()})
}
handlers.mapLook=v=>{
 let f=fieldState;
 if(!f||!['grid','land','find'].includes(v))return;
 pref.look=f.look=v;f.hide=false;$('#hidePins').checked=false;
 if(v==='find'){
  f.filter='';$$('.filterPin').forEach((el,i)=>el.classList.toggle('chosen',i===0));$('#nowFiltering').textContent='';invalidate('pinRows'+f.m.id,true)
 }
 refreshStation(f)
};
handlers.startHere=()=>{let f=fieldState,b=basePos(f.m);if(!b)return;
 f.start=b.slice();f.dest=f.sel?.slice()||null;f.entrance=true;f.boat=false;f.force=null;
 if($('#routeBoat'))$('#routeBoat').checked=false;
 calcWalk(f,true);mapRoute(f);if(f.dest)$('#spot').innerHTML=spotlight(f);else flash('已设参考起点，点任一终点')};
function extraSpot(a,f){
 let feature=pondSpot(a,f);if(feature)return feature;
 let m=f.m,p=f.sel;
 if(a.encounter)return row([shot(a.alt?5036:5032,'看首次相遇'),A('q/q15-'+(a.alt?11:6)+'-1-6','查看两个回答','chip','choice'),pos([10,16,15],'搭话后的位置')]);
 if(m.id===10&&a.t==='npc'&&a.n==='莉耶芙')return row([legTo(15,15,21,21,33,'先去北侧搭话'),shot(5033,'回中央后')]);
 if(m.id===10&&a.t==='shop'&&a.id==='10-2')return notePara('先听完介绍，再聊一次才会看到升级和购买选项。','fine')+row([shot(5030,'第二次交谈'),shot(5031,'初始货架')]);
 if(m.id===98&&a.t==='loot'&&p.join()==='56,8')return notePara('等开场演出结束，再从上方调查闪光。','fine')+row([shot(5011,'拿到钥匙'),legTo(98,54,8,56,7,'下一步开门')]);
 if(m.id===98&&a.t==='lock'&&p.join()==='54,8')return row([legTo(98,56,8,55,5,'先拿钥匙'),shot(5012,'开门现场'),legTo(98,46,25,54,7,'开门后去出口')]);
 if(m.id===36&&p.join()==='15,3'&&a.t==='loot')return row([shot(5038,'查看现场'),trailTo('east',3,'从入口走')]);
 if(m.id===99&&p.join()==='62,67'&&a.t==='loot')return row([shot(5013,'看冰松脂位置'),legTo(99,69,42,62,66,'拿完从东侧走')]);
 if(a.stairs)return row([a.jump[0]===4?legTo(22,24,57,4,60,'换层后去宝箱'):legTo(22,9,30,28,21,'换层后去正门'),shot(5035,'楼梯落点')]);
 if(m.id===21&&p.join()==='14,7'&&a.t==='lock')return notePara('进仓库要消耗一把万能钥匙。想省下钥匙可先去正门。','fine')+row([shot(5034,'看门口'),legTo(23,3,16,24,26,'进门后去宝箱')]);
 if(a.t==='enemy'&&a.activation?.length===1&&a.activation[0]===0)return notePara('可能由交谈或选择触发。路过这里通常无需交战。','fine');
 if(a.perOrigin)return chestExplain(chestFor(m.id,...p))+row([chestRoute(m.id)]);
 if(a.t==='enemy'&&m.id===100)return biglink('dragon','序章飞龙','先看不影响探索的提示','shield');
 if(a.t==='enemy'&&a.ref?.includes('e115'))return biglink('dragon','飞龙第二战','核对血量和招式','sword');
 if(m.id===97&&a.t==='exit')return biglink('gifts','开局礼物与序章','「不跳过」才会进入地下牢','book');
 return ''
}
function miniGuide(f){
 let m=f.m,src=basePos(m),u=networkGuides(f).length,s='';
 if(m.id===97)s='这里由对话推进。选「不跳过」进入序章，选「跳过」直接到圣森。';
 else if(!D.scenery[m.id])s='这段用演出和事件推进。此处只标转场坐标，没有可辨认的静态地图。';
 else if(f.look==='find')s='保留拾取点、出口和篝火。勾选按地点保存。未拾取的互斥奖励不会算两次。';
 else if((m.id===20||m.id===21)&&isNew())s='捡面包屑前建议留档。已对照过一片没捡和捡齐 11 片的两条路线。';
 else if(m.id===98)s='等演出结束，到 (56, 8) 调查钥匙，再从 (54, 7) 往下开门。';
 else if(m.id===100)s='从左边进来，沿上方的桥向右走。下方长阶在序章尚不能自由探索。';
 else if(m.id===19)s='西边通往图 3。左下方的宝箱随出身改变奖励。';
 else if(m.id===10)s='先和石碑旁的黑兔子聊两次。想见莉耶芙，从 (17, 0) 去北侧小路。';
 else if(m.id===15)s='第一次从南往北走，踏过 (15, 21) 或 (16, 21) 与莉耶芙搭话。两格共用一次相遇。';
 else if(m.id===22)s='找出身宝箱，先踩 (28, 21) 的楼梯。换层落在 (4, 60)，再绕到 (24, 57)。';
 else if(m.id===23)s='仓库的出身宝箱在 (3, 16)，离开时走右下方 (24, 27)。';
 else if(m.id===99)s='留意东面的出口和下方的拾取点。移动的敌人可能暂时挡路。';
 else if(m.id===82)s='可勾选「少走伤害格」。图上红色半透明区域为伤害地形。';
 let plan=u&&f.guides&&!f.plan&&!f.boat?`<div class="trailExplain"><i></i>以 (${coordPair(src)}) 为参考，通往本图出口。通行仍取决于剧情和机关。</div>`:'';
 return `<div class="miniSide">${s?notePara(s,'fine'):''}${plan}${src&&m.id!==97&&D.scenery[m.id]&&!f.boat?btn('startHere',f.sel?'从参考点到此处':'以参考点为起点','road','','chip'):''}${m.id===100?A('dragon','序章飞龙','chip','sword'):''}${m.id===98?listPin('56,8','定位钥匙','key')+listPin('54,8','定位牢门','lock'):''}${m.id===15?listPin('15,21','首次搭话','person'):''}${m.id===22?chestRoute(22)+listPin('28,21','找楼梯','road'):''}${m.id===23?chestRoute(23):''}${m.id===21?listPin('14,7','找仓库','key'):''}${m.id===19?listPin('10,39','出身宝箱','bag'):''}${m.id===10?listPin('17,16','找黑兔子','shop')+legTo(10,17,0,15,16,'去北侧'):''}</div>`
}

function underMap(f,table){
 let m=f.m,links=exitsOf(m).filter(e=>viewable(M[e.d])),fs=m.pins.filter(hasDrop),boxx=fs.find(p=>chestFor(m.id,p.x,p.y));
 let tools=[];
 if(boxx)tools.push(biglink('origins','出身宝箱对照','在三处宝箱中拿到什么','bag'));
 if(fs.length)tools.push(biglink('collect/'+m.id,'本图收集清单',fs.length+' 处可勾选的地点','check'));
 if([97,98,99,100,10,11,15].includes(m.id))tools.push(biglink('opening','开局指南','从创建角色到第一次出发','compass'));
 if(m.id===100||m.id===9)tools.push(biglink('dragon','飞龙能在开局打倒吗？','两场战斗分别核对','shield'));
 if(m.z===1)tools.push(biglink('road/forest','遗弃之森走法','从圣森到魔女之家','road'));
 if(m.z===7)tools.push(biglink('road/pasture','牧场走法','向东去牧场','road'));
 if(!isNew()){
  for(let b of D.battles.filter(b=>b.m===m.id))tools.push(fightLink(b));
  for(let a of AT.ways.filter(a=>wayAllowed(a)&&a.steps.some(k=>X[k].m===m.id||X[k].d===m.id)))tools.push(biglink('path/'+a.id,a.title,'经过这里 · '+a.steps.length+' 次换图','road'))
 }
 return `<div class="split mt"><section id="markerTable"><h2>坐标索引<small id="nowFiltering"></small></h2>${table}</section><aside class="stack">${links.length?box('相连的场景',stack(links.map(e=>passLine(isNew()?{...e,note:''}:e)))):''}${tools.length?box('接着查',stack(tools)):''}${!isOpen()?details('还有哪些内容？',notePara('阅读模式会收起后续章节入口、特殊事件和部分角色。')+btn('modePicker','切换模式','shield')):''}</aside></div>`
}
function trailPhoto(m,cl=''){
 let s=D.scenery[m];
 return s?`<img src="maps/${s.thumb}" alt="" class="${cl}" loading="lazy" decoding="async">`:I('fog',30)
}
function mapCard(m,route_=''){
 let n=displayMap(m).pins.filter(hasDrop).length;
 return rootUrl(route_||'map/'+m.id,`<span class="preview">${trailPhoto(m.id)}${m.fires.length?I('fire',18):''}</span><span class="grow"><b>${h(m.n)}</b><small>${pad(m.id,3)} · ${n?n+' 处收集':D.scenery[m.id]?m.w+' × '+m.h+' 格':'演出场景'}</small></span>${I('right',16)}`,'mapCard')
}
function safeRegion(z){
 const ms=z.ms.filter(i=>viewable(M[i]));
 return {...z,ms,links:z.links.filter(i=>Z[i].ms.some(k=>viewable(M[k]))),hint:isNew()?z.n+' · '+ms.length+' 个可查看场景':z.hint}
}
function worldTools(){return row([A('path','查两地走法','goldbtn','road'),A('fires','篝火传送','linebtn','fire')])}
const mapPalette=()=>availableZones().map(safeRegion);
const guideMapAt=()=>viewable(M[pref.lastMap])&&M[pref.lastMap]?M[pref.lastMap]:M[10];
function resumeMap(){
 let m=guideMapAt(),r=pref.maps[m.id]?.r;
 return r&&r.split('/')[1]==m.id&&!blocked(r)?r:'map/'+m.id
}
function mapBrowser(ls,id='mapName'){
 return listView(id,ls.map(i=>displayMap(M[i])),m=>mapCard(m),{cls:'previewGrid',hint:'搜地点、编号、拾取物或篝火',size:18,search:m=>[m.n,pad(m.id,3),Z[m.z].n,...m.pins.flatMap(p=>p.l.map(t=>t.n))].join(' '),facets:m=>[Z[m.z].n,m.fires.length?'有篝火':'',m.pins.some(hasDrop)?'有拾取点':''],all:'全部场景'})
}
const wayAllowed=a=>isOpen()||a.steps.every(k=>viewable(M[X[k].m])&&viewable(M[X[k].d]));
views.world=()=>{
 let zs=mapPalette(),ls=zs.flatMap(z=>z.ms),initial=isNew(),r=guideMapAt();
 let top=title('世界地图',initial?'开局地图　/　'+ls.length+' 个场景':zs.length+' 个地区　/　'+ls.length+' 个场景',initial?'从熟悉的地标找路。点图进入场景，开启全收集可逐个标记宝箱和闪光。':'陆路用棕红虚线，水路用蓝线。序章等独立篇章列在图下。',worldTools());
 let prev=mapCard(r,resumeMap());
 if(!initial)later(()=>joinChart());
 let lens=initial?stack([[10,'圣森','主篝火与黑兔子'],[98,'地下牢','回看序章'],[19,'遗弃之森','找第一只出身宝箱'],[35,'牧场','从圣森向东']].map(([m,n,t])=>rootUrl('map/'+m,`<span>${trailPhoto(m)}</span><strong>${n}</strong><small>${t} ${I('arrow',14)}</small>`,'placeTile')),'placeTiles'):mapMenu()+chartControls('世界地图 · 23 个常规地区')+section('独立篇章',stack(zs.filter(z=>z.id>22).map(zoneLink),'zoneLinks smallZ'));
 return top+lens+section(pref.lastMap&&r.id===pref.lastMap?'接着看':'常用入口',stack([prev,biglink('collect','收集清单','按区域、奖励或完成情况筛选','check'),biglink('opening','开局路线','创建角色 · 地下牢 · 圣森','compass')],'previewGrid'))
 +section('按地区打开整图',stack(zs.map(zoneLink),'zoneLinks'),!isOpen()?btn('modePicker','阅读范围','shield','','chip'):'')
 +section('查单个场景',mapBrowser(initial?introMaps:ls))
};
const districtArt=new Map();
async function warmDistrict(z){
 await Promise.all(z.ms.map(async i=>{
  let t=D.scenery[i];if(!t||districtArt.has(i))return;
  let img=new Image();img.src='maps/'+t.thumb;
  try{await img.decode();districtArt.set(i,img)}catch{}
 }));
 for(let i of districtArt.keys())if(districtArt.size>35&&!z.ms.includes(i))districtArt.delete(i)
}
function renderDistrict(z){
 let stage=$('#mapStage'),scene=regionChart(z);
 stage.style.setProperty('--ratio',scene.w+'/'+scene.h);
 let v=mountChart(scene);
 function update(){if(!stage.isConnected||activeMap!==v)return;Object.assign(scene,regionChart(z));v.request()}
 on($('#regionView'),'change',e=>{pref.regionGrid=e.target.checked;writePref();update()});
 warmDistrict(z).then(update)
}
function districtImage(c,m,a,b,u,v,ox,oy,mw,mh){
 let im=districtArt.get(m.id);if(!im||pref.regionGrid||printingMap)return false;
 let dx=im.naturalWidth/m.w,dy=im.naturalHeight/m.h;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 c.drawImage(im,a*dx,b*dy,(u-a)*dx,(v-b)*dy,ox,oy,mw,mh);return true
}
let printingMap=false;
views.zone=id=>{
 let source=Z.find(v=>v.id===+id);if(!source)return views.world();
 let z=safeRegion(source),ms=z.ms.map(i=>M[i]);if(!ms.length)return views.world();
 const out=ms.flatMap(exitsOf).filter(e=>viewable(M[e.d])&&M[e.d].z!==z.id),f=ms.flatMap(m=>m.fires.map(p=>[m.id,...p])),choices=isOpen()?Q.filter(a=>z.ms.includes(a.at[0])):[],np=entries(N).filter(([w,v])=>(!isNew()||safeFaces.includes(w))&&v.pts.some(p=>z.ms.includes(p[0]))).map(t=>t[0]);
 let arrivals=vals(X).filter(e=>viewable(M[e.m])&&M[e.d].z===z.id&&z.ms.includes(e.d)&&M[e.m].z!==z.id),pass=e=>passLine(!isOpen()?{...e,note:''}:e);
 later(()=>renderDistrict(z));
 return title(z.n,'地区 '+pad(z.id+1)+'　/　'+ms.length+' 个场景　·　'+f.length+' 处篝火',isNew()?'实线为有走过的连接，虚线为地图事件中存在的连接。点图中场景即可看原景与坐标。':z.hint,A(z.id===0?'path':z.id===24?'path/98/10':'path/10/'+(z.id===25?127:ms[0].id),z.id===0?'查走法':z.id===24?'前往圣森':'从圣森来','linebtn','road'))
 +mapMenu('zone',z)+chartControls(z.n+'地区图','zone')
 +`<div class="spread regionOpts"><label class="check"><input type="checkbox" id="regionView" ${pref.regionGrid?'checked':''}><span>使用简图</span></label>${A('collect/z'+z.id,'本区收集','chip','check')}</div>`
 +section('本区场景',stack(ms.map(m=>mapCard(m)),'previewGrid'))
 +`<div class="split mt"><div class="stack">${out.length?box('通向外区',stack(out.map(pass))):''}${arrivals.length?details('从相邻地区进入',stack(arrivals.map(pass))):''}</div>
 <div class="stack">${f.length?box('本区篝火',stack(f.map(p=>pos(p)))):''}${z.links.length?box('相邻地区',row(z.links.map(i=>A('zone/'+i,Z[i].n,'chip','map')))):''}${np.length?box('可能遇见的人',row(np.map(npclink))):''}${choices.length?box('这里的选择',listblock(choices.slice(0,6).map(choiceLink))+(choices.length>6?details('再看 '+(choices.length-6)+' 组',listblock(choices.slice(6).map(choiceLink))):'')):''}${biglink('world','回到世界地图','按地区找路线','map')}</div></div>`
};
handlers.saveChart=async v=>{
 try{
  let z=v==='world'?null:safeRegion(Z[+v]);printingMap=true;
  let poster=z?regionPoster(z,2):await worldChart(2);
  poster.pic.toBlob(b=>{if(b)saveBlob(b,'BLACK SOULS - '+(z?z.n+'地区简图':'世界地图')+'.png');else flash('图片未能导出')},'image/png')
 }catch{flash('地图未能导出，请检查浏览器下载权限')}finally{printingMap=false}
};
const allFiresView=views.fires,allPathView=views.path;
views.fires=(id='')=>{
 if(!isNew())return allFiresView(id);
 let list=AT.fireList.filter(t=>viewable(M[t.id])),f=list.find(t=>t.id==id);
 later(()=>on(main,'checked',e=>{if(e.detail.startsWith('fire'))$('#litTotal').textContent=list.filter(isBurning).length}));
 return title('篝火与传送','开局地图　/　'+list.length+' 处','先在游戏里点燃篝火，再在下面勾选。至少勾选两处，查路线时才会考虑传送。',A('path/10/19/best/0/0/1','查路线','goldbtn','road'))+
 (f?box(f.n,stack([row([pos([f.id,...f.fire],'篝火 '+gps([f.id,...f.fire],false)),pos([f.id,...f.to],'落脚 '+gps([f.id,...f.to],false)+' 朝'+f.face)]),fireControl(f)])):'')+section('开局传送地点',stack(list.map(firePreview),'shopList'),`<small>已点燃 <b id="litTotal">${list.filter(isBurning).length}</b> / ${list.length}</small>`)
};
views.path=(id='10',to='19',style='best',allow='0',fast='0',camp='0')=>{
 if(!isNew())return allPathView(id,to,style,allow,fast,camp);
 let from=introMaps.includes(+id)?+id:10;to=introMaps.includes(+to)?+to:19;
 let story=allow==='1',camps=camp==='1',lit=litStops().filter(t=>viewable(M[t.id]));
 const options=introMaps.map(i=>[i,pad(i,3)+' · '+M[i].n]),paths=trailBetween(from,to,style,story,false,camps,lit);
 later(()=>{
  const a=$('#pathFrom'),b=$('#pathTo'),s=$('#pathStyle'),y=$('#allowStory'),c=$('#useCamp');
  const go=()=>{let t='path/'+a.value+'/'+b.value+'/'+s.value+'/'+Number(y.checked)+'/0/'+Number(c.checked);if(t===route)render(true);else jump(t)};
  on($('#goPath'),'click',go);on($('#pathSwap'),'click',()=>{let v=a.value;a.value=b.value;b.value=v;go()});
  for(let el of [a,b,s,y,c])on(el,'change',()=>$('#goPath').classList.add('fresh'))
 });
 let top=title('两地走法','开局地图　/　'+M[from].n+' → '+M[to].n,'选择当前所在场景与目的地。首段从出口开始，点「看格子路线」可查看下一段的落脚点和走法。',A('world','世界地图','linebtn','map'));
 currentTitle=M[from].n+' → '+M[to].n;
 let steps=paths?.map(e=>({...e,note:''}));
 return top+box('',`<div class="roadForm"><label>从哪里出发${select('pathFrom',options,from,'出发场景')}</label><button id="pathSwap" class="iconBtn" aria-label="对调起点和终点">${I('swap')}</button><label>到哪里去${select('pathTo',options,to,'到达场景')}</label><button id="goPath" class="goldbtn">${I('road',16)} 查路线</button></div><div class="roadOpts row">${select('pathStyle',[['best','优先实走'],['verified','只走已记录出口'],['short','减少换图']],style,'规划偏好')}<label class="check"><input type="checkbox" id="allowStory" ${story?'checked':''}><span>含剧情转场</span></label><label class="check"><input type="checkbox" id="useCamp" ${camps?'checked':''}><span>含篝火传送</span></label>${A('fires','已点燃 '+lit.length+' 处','chip','fire')}</div>`)
 +`<div class="mt">${steps?roadReport(steps,from,to,false):tips('开局范围内暂时没有找到这条走法。检查剧情转场、单向入口和传送点。')}</div>`+section('常用路线',cards([biglink('path/10/21','圣森 → 魔女之家','穿过遗弃之森','road'),biglink('path/10/35','圣森 → 牧场','从东侧出发','road'),biglink('path/98/10','地下牢 → 圣森','经过序章战斗','road')]))
};

function dropPoints(){
 let points=[];
 for(let id of allM){
  if(!viewable(M[id]))continue;
  let m=displayMap(M[id]);
  for(let p of m.pins.filter(hasDrop)){
   let subs=p.l.filter(a=>a.t==='loot'||a.t==='reward'),names=uniq(subs.map(a=>a.n)),tags=uniq(subs.map(a=>a.tag||AT.kinds[a.t]));
   points.push({m,p,id:pinKey(id,p),n:names.join(' / '),tags,box:subs.some(a=>a.perOrigin),key:[id,p.x,p.y]})
  }
 }
 return points
}
function dropRow(v){
 let done=!!pref.checks[v.id],m=v.m;
 return `<div class="dropRow${done?' done':''}">${track(v.id,'已收集')}${rootUrl(mapurl(v.key),`<span class="grow"><b>${h(v.n)}</b><small>${h(gps(v.key))}</small></span>${badge(v.box?'出身宝箱':v.tags[0],v.box?'g':'')}${I('target',17)}`,'dropLink')} </div>`
}
views.collect=(where='')=>{
 let all=dropPoints(),zones=mapPalette(),z=where.startsWith('z')?zones.find(v=>v.id===+where.slice(1)):null,mid=+where,m=mid&&viewable(M[mid])?M[mid]:null;
 let arr=all.filter(v=>z?z.id===v.m.z:m?v.m.id===m.id:true),shown=()=>arr.filter(v=>pref.checks[v.id]).length;
 let zid=z?.id??m?.z??'',mapChoices=(z||zones.find(v=>v.id===zid))?.ms||zones.flatMap(v=>v.ms);
 let options=mapChoices.filter(id=>all.some(v=>v.m.id===id)).map(i=>[i,pad(i,3)+' · '+M[i].n]);
 let name=m?.n||z?.n||'全部地区';
 let stat=()=>`<div class="spread"><strong>${h(name)}</strong><span>${num(shown())} / ${arr.length} 处</span></div>${meter(shown(),arr.length)}`;
 later(()=>{
  on($('#collectZone'),'change',e=>jump(e.target.value===''?'collect':'collect/z'+e.target.value));
  on($('#collectMap'),'change',e=>jump(e.target.value?'collect/'+e.target.value:zid===''?'collect':'collect/z'+zid));
  on($('#collectState'),'change',e=>{pref.dropState=e.target.value;writePref();invalidate('drops')});
  on(main,'checked',e=>{if(!e.detail.startsWith('pick'))return;$('#dropStat').innerHTML=stat();if(pref.dropState)showList('drops');else $$('input[data-check]').find(i=>i.dataset.check===e.detail)?.closest('.dropRow')?.classList.toggle('done',!!pref.checks[e.detail])})
 });
 const allZ=zones.map(v=>[v.id,v.n]);
 return title('收集清单',isNew()?'开局地区　/　手动勾选':'地图拾取　/　手动勾选','地点只算一次。点名称回到地图，勾选会同步到地图标记。'+(isOpen()?'事件物品可能互斥，按实际路线取舍。':'')+'清单不读取游戏存档。',m?loc(m.id,'回到场景','linebtn'):A('world','世界地图','linebtn','map'))
 +box('',`<div class="spread collectionHead"><div id="dropStat">${stat()}</div>${origSwitch()}</div><div class="row dropControls">${select('collectZone',[['','全部地区'],...allZ],zid,'收集地区')}${select('collectMap',[['','全部场景'],...options],m?.id||'','收集场景')}${select('collectState',[['','不限进度'],['new','仅看未收集'],['done','仅看已收集']],pref.dropState||'','收集进度')}${m||z?A('collect','清除地区','chip','close'):''}</div>`)
 +`<div class="mt">${arr.length?listView('drops',arr,dropRow,{cls:'dropList',size:30,hint:'输入物品名、地图或坐标',facets:v=>[...v.tags,v.box?'随出身变化':''],search:v=>[v.n,v.tags,v.m.n,Z[v.m.z].n,gps(v.key),v.box?'出身宝箱':''].join(' '),keep:v=>pref.dropState==='new'?!pref.checks[v.id]:pref.dropState==='done'?!!pref.checks[v.id]:true,all:'全部类型'}):none('该范围内没有可勾选的拾取点。')}</div>`+details('清单包含哪些内容？',paras(['同一坐标的多种奖励共用一个勾选。切换出身后保留该勾选，奖励名称按所选出身显示。','此处只列地图标记中的拾取点。怪物掉落、商店、强化和书架另见各自条目。开局和常规模式会收起部分剧情物品。','更换浏览器、更换网址或开新周目前，可在「我的笔记」导出记录。'])+row([A('desk','我的笔记','chip','mark'),A('origins','三只出身宝箱','chip','bag')]))
};

function stairsHelp(a){
 let n=a.via[0],u=a.pts[n-1],v=a.pts[n];
 return notePara('同图换层。走到 ('+coordPair(u)+') 踩楼梯，从 ('+coordPair(v)+') 继续。刚换层要折返，先离开楼梯再踩回去。','fine')+row([listPin(u.join(','),'定位楼梯','road'),listPin(v.join(','),'定位落点','pin')])
}
function chestRoute(i){
 return ({19:()=>legTo(19,10,39,34,54,'从入口到宝箱'),23:()=>legTo(23,3,16,24,26,'从仓库门到宝箱'),22:()=>legTo(22,24,57,9,29,'经楼梯到宝箱')})[i]()
}

const trailNames={powder:'先取归还骨粉',early:'一级去王座',court:'先访海因里希',throne:'直达王座',direct:'城砦直达',start:'地下牢到序章桥头',forest:'圣森到三只宝箱',east:'牧场万能钥匙',back:'见面后回圣森',supply:'圣森补给'};
const fieldLegs=Object.entries({...D.tests.trails,...E.frog.trails}).flatMap(([key,ls])=>ls.map((v,i)=>({...v,key,i,count:ls.length})));
function fieldMatch(m,start,dest){
 if(!start||!dest)return;
 return fieldLegs.find(t=>(!isNew()||!Pond.trails[t.key])&&t.m===m&&t.p[0][0]===start[0]&&t.p[0][1]===start[1]&&t.d[0]===dest[0]&&t.d[1]===dest[1])
}
function trackHref(e){
 return 'map/'+[e.m,...e.d,...e.p[0],'field'].join('/')
}
function trailTo(k,i,label,cl='chip'){
 let e=fieldLegs.find(t=>t.key===k&&t.i===i);
 return e?A(trackHref(e),label||e.n,cl,'road'):''
}
function pathForTrial(f){
 if(!f.trial||f.boat||f.avoid||f.force)return null;
 let m=f.m,t=fieldMatch(m.id,f.start,f.dest);
 if(!t||((t.key==='early'&&t.i===2)?f.open.join()!=='d14-3':f.open.length>0))return null;
 let pts=t.p,nodes=pts.map(p=>mx(m,...p)),steps=[],harm=0;
 function direction(a,b){return delta4.find(([x,y])=>a[0]+x===b[0]&&a[1]+y===b[1])?.[4]||''}
 for(let i=1;i<pts.length;i++){
  let n=direction(pts[i-1],pts[i]);
  if(!n)return null;
  if(m.t[nodes[i]]==='d')harm++;
  if(steps.at(-1)?.t===n)steps.at(-1).count++;else steps.push({t:n,count:1})
 }
 return {pts,nodes,steps,jumps:0,wraps:0,harm,near:t.adj,facing:t.adj?direction(pts.at(-1),t.d):'',target:t.d,src:nodes[0],via:[],startNear:false,mode:'foot',trial:t}
}
function fieldNav(f){
 if(!f.start||!f.dest||f.boat||f.force)return '';
 let a=f.plan?.trial,t=a||fieldMatch(f.m.id,f.start,f.dest);if(!t)return '';
 if(t.key==='early'||t.key==='powder')return pondEarlyNav(t,a);
 if(t.m===82)return pondLeg(f,t,a);
 if(!a)return row([A(trackHref(t),'改看新档实走','chip','road')]);
 let next=t.i+1<t.count?trailTo(t.key,t.i+1,'下一段','chip'):
  ({direct:trailTo('start',5,'上桥后'),start:A('dragon','飞龙打法','chip','sword'),forest:A('origins','核对奖励','chip','bag'),east:A('item/i47','钥匙用途','chip','key'),supply:trailTo('forest',1,'去北侧搭话'),back:pos([10,16,15],'花丛位置')})[t.key];
 let back=t.key==='direct'?trailTo('start',2,'上一段'):t.i?trailTo(t.key,t.i-1,'上一段'):A(t.key==='forest'?'road/forest':t.key==='east'?'road/pasture':'opening','回到攻略','chip','back');
 let more=t.key==='start'&&t.i===2?trailTo('direct',0,'不拿冰松脂'):t.key==='forest'&&t.i===1?trailTo('back',1,'回中央'):t.key==='forest'&&t.i===7?legTo(21,17,24,20,41,'先去正门'):t.key==='start'&&t.i===6?A('map/10/15/16','去圣森','chip','fire'):'';
 return `<div class="fieldNav"><div class="spread"><small>新档实走 · ${h(trailNames[t.key])}</small><b>${t.i+1} / ${t.count}</b></div><strong>${h(t.n)}</strong>${notePara(t.tip,'fine')}${row([back,next,more])}</div>`
}
function guidedLinks(k){
 const ls=D.tests.trails[k];
 return details('按路段选起点 · '+ls.length+' 段',stack(ls.map((t,i)=>rootUrl(trackHref(t),`<small>${pad(i+1)}</small><span><b>${h(t.n)}</b><small>${h(M[t.m].n)} · (${coordPair(t.p[0])}) → (${coordPair(t.d)})</small></span>${I('right',15)}`,'stageRow')),'stages'))
}


const startClasses=[
 {name:'骑士',code:'c1',wp:'w101',ic:'shield',feature:'攻防均衡',advice:'第一次玩、想先熟悉攻防，选骑士。剑本身还加防御和魔防，对开局失误更宽容。',move:'先用普攻熟悉敌人的行动，再试武器击溃或护甲击溃。对付序章飞龙，保留足够的 MP 用弹反。',at10:'初始剑可以继续使用。先比较防具和药品，再决定要不要为同一把剑投入碎片。',seen:'一级骑士 · 飞龙与三只宝箱已实测'},
 {name:'盗贼',code:'c2',wp:'w112',ic:'sword',feature:'速度高 · 多一次攻击',advice:'喜欢先手和普通攻击就选盗贼。短刀本身加 20 速度，开局另带 1,000 魂。',move:'用短刀连续攻击。遇到物理重击，留出弹反的 MP。额外的 1,000 魂可以先留着。',at10:'比较升级和买钥匙的收益。选过钥匙礼物，可以把这 1,000 魂留给升级或补给。',seen:'一级盗贼 · 飞龙、三箱及后续主路线'},
 {name:'魔术师',code:'c3',wp:'w167',ic:'wand',feature:'魔力高 · 法杖省魔',advice:'喜欢计算魔力与补给就选魔术师。开局学会魂之矢，最大 MP 比另外两种出身多 20。',move:'先用魂之矢打单体。保留法杖时 MP 消耗减半，换上别的武器前先核对花费。',at10:'优先核对补给和技能消耗。法杖的省魔是武器效果，拿到新剑时别急着换。',seen:'一级魔术师 · 飞龙与三只宝箱已实测'}
];
const giftsList=[
 ['i47','希望多开一扇门','部分锁会消耗钥匙。想早点打开仓库可以先选。也可以去牧场捡一把，黑兔子要等商店扩货才卖。'],
 ['a79','想要稳定的生存余量','新档领到后放在背包里。打开装备栏手动戴上，最大 HP × 1.05。'],
 ['i49','想先看魔女之家的对话','先留一颗。到森林后，捡面包屑前另存一个档，便于回来试另一条路。'],
 ['i8','准备挑战序章飞龙','一次回满一位队友的 HP 和 MP。挑战飞龙时能救急。也实测过骑士只用初始装备和技能取胜。']
];
const starterKeys=uniq(['a59','s12','s13','s14','i26','s105','s106','s151',...giftsList.map(v=>v[0]),...startClasses.flatMap(a=>[a.wp,a.code])]);
const atSource=(r,name='对应地图')=>A(r,name,'chip','pin');
function legTo(id,x,y,sx,sy,txt='看走法',how='walk'){
 let t=how==='walk'?fieldMatch(id,[sx,sy],[x,y]):null;
 return A(t?trackHref(t):'map/'+[id,x,y,sx,sy,how].join('/'),txt,'chip','road')
}
function classNote(when='move'){
 let v=startClasses[origin()-1];
 return `<div class="classNote"><div class="spread"><span class="overline">${I(v?.ic||'person')} ${v?v.name+'提示':'按出身查看'}</span>${origSwitch()}</div><p>${h(v?v[when]:'三种出身都能闪避和弹反。选中你的出身后，这里的建议和地图内三只宝箱的奖励会一起变化。')}</p></div>`
}
const howTile=(k,n,t,ic)=>biglink(k,n,t,ic);
const cStart=()=>howTile('origins','怎么选出身？','看三种起始能力与宝箱差异','person');
const gStart=()=>howTile('gifts','要选哪份礼物？','四份礼物与跳过序章的区别','bag');
const dStart=()=>howTile('dragon','开局飞龙能打赢吗？','先看怎么活下来，再决定是否挑战','shield');
const kStart=()=>howTile('item/i47','万能钥匙去哪找？','黑兔子货架 · 牧场拾取点','key');
const fStart=()=>howTile('road/forest','森林往哪走？','过篝火、找到屋外的两扇门','road');

views.home=()=>{
 currentTitle='首页';
 let seen=guideMapAt(),readNext=pref.lastMap&&pref.lastMap===seen.id;
 let featured=readNext?'继续看 · '+fixedTitle(seen.n,10):'打开圣森地图';
 const nearby=[98,10,19,35].map(m=>mapCard(M[m]));
 let favorites=entries(pref.marks).filter(([k])=>!blocked(k)).slice(-4).reverse();
 return `<section class="cover newCover"><div class="coverInk"><div class="overline"><span></span>STEAM 一代　/　中文补丁</div><h1>BLACK SOULS</h1><div class="cjkTitle">百科全书</div><div class="heroActions">${A('opening','开局指南','goldbtn','compass')}${A(resumeMap(),featured,'linebtn','map')}</div></div></section>`
 +`<div class="readerBar"><div>${I(mode()===0?'shield':mode()===1?'book':'fog',18)}<span>${['初次游玩 · 后续剧情已收起','常规攻略 · 重要剧情单独展开','全知模式 · 包含完整剧情结果'][mode()]}</span>${btn('modePicker','更改','','','textLink')}</div><div>${I('person',18)}<span>${origin()?origins[origin()]+'出身':'还没选出身'}</span>${btn('pickOrigin',origin()?'切换':'选择','','','textLink')}</div></div>`
 +pondEntry('home')
 +section(isNew()?'刚到这个世界':'旅途速查',stack(isNew()?[cStart(),gStart(),dStart(),kStart(),fStart(),howTile('road/pasture','怎么去牧场？','从圣森向东，找第二张图的钥匙','compass')]:[cStart(),dStart(),kStart(),howTile('choices','选择与后果','按人物或选项定位','choice'),howTile('catalog','装备和获取途径','对照掉落、拾取与商店','sword'),howTile('path','查两地走法','出口、机关或篝火传送','road')],'homeShort'),btn('search','搜索百科','search','','chip'))
 +section('常用地图',stack(nearby,'previewGrid fourPlaces'),arrow('world','打开世界地图'))
 +(favorites.length?section('收藏',stack(favorites.map(([r,n])=>biglink(r,publicTitle(r,n),'','mark')),'shopList'),arrow('desk','我的笔记')):'')
 +`<div class="bookEnd">${biglink('feedback','问题反馈','发现路线走不通、奖励不同，或只是想提个建议','chat')}${biglink('files','关于这本书','网页版 v0.3.0 · 使用方法与资料来源','file')}</div>`
};
const trailStepGuide=(t,d,actions,meta='')=>`<div class="guideStep"><h3>${h(t)}</h3>${notePara(d)}${row(actions)}${meta}</div>`;
const prologueSteps=()=>[
 trailStepGuide('创建角色，选「不跳过」','先选出身，再领一份礼物。选「跳过」会直接到圣森中央，错过这次桥上的挑战。已经在圣森，可以从下半页开始。',[A('origins','比较出身','chip','person'),A('gifts','礼物与跳过','chip','bag'),shot(5006,'确认画面')]),
 trailStepGuide('等演出结束，再找右侧的闪光','从地下牢右上方 (55, 5) 起步。等贞德出场的演出结束，站到 (56, 7)，面朝下调查 (56, 8)，拿到地下牢的钥匙。',[trailTo('start',0,'走到钥匙旁'),shot(5011,'拾取现场'),item('i50')]),
 trailStepGuide('向左两格，往下开门','站到 (54, 7) 朝下走一步，牢门会消耗刚才的钥匙。沿通道绕到 (46, 25) 离开。开局礼物选什么都能出去。',[trailTo('start',1,'走到牢门'),trailTo('start',2,'开门后找出口'),shot(5012,'看开门')]),
 trailStepGuide('穿过艾翁之砦西侧','从 (13, 46) 往东到出口 (69, 42)。想挑战飞龙，可以绕到 (62, 67)，从上面调查冰松脂。路上的敌人会移动，血量低时别硬冲。',[legTo(99,69,42,13,46,'直接到东侧出口'),trailTo('start',3,'绕去捡冰松脂'),trailTo('start',4,'捡完到出口'),shot(5013,'看拾取位置')]),
 trailStepGuide('沿桥往右，先留一份档','从 (1, 8) 沿上方的桥向右走。可在 (16, 8) 另存一个档。继续走到 (20, 8) 或 (20, 9) 会触发请求。正常推进无需打赢。',[trailTo('start',5,'走到存档位置'),trailTo('start',6,'走到触发点'),shot(5014,'看桥面'),A('dragon','挑战飞龙','chip','sword')],details('贞德询问时怎么答？',notePara('我们从上排触发，两种回答都走过。「帮忙」时她接受帮助并邀请同行，「保持沉默」时她道歉并把话题留到以后。两条都进入同一场飞龙战。')+row([shot(5015,'看选项'),shot(5016,'沉默后的回应'),A('q/q100-12-1-18','核对选择','chip','choice')])))
];
function sanctuarySteps(){
 return [
 trailStepGuide('先认篝火，拿两份补给','初到圣森站在 (15, 16)。左下 (10, 20) 是篝火，左侧 (11, 15) 有药草瓶，东南 (21, 23) 有药草。两处都可以先拿。',[legTo(10,10,20,15,16,'落脚点到篝火'),trailTo('supply',0,'附近的药草瓶'),trailTo('supply',1,'接着拿药草'),shot(5027,'初到圣森')]),
 trailStepGuide('找石碑旁的黑兔子，交谈两次','去 (17, 16) 找祈祷主。第一次听介绍，再聊一次才能选「升级」或「购买道具」。新档初始只有三种商品。缺万能钥匙可直接去东边牧场找。',[pos([10,17,16],'定位黑兔子'),shot(5030,'第二次交谈'),shot(5031,'初始货架'),A('store/10-2','查价格','chip','shop'),trailTo('east',0,'去牧场拿钥匙')]),
 trailStepGuide('想见莉耶芙，先去圣森北侧','中央花丛暂时没人很正常。从 (17, 0) 往北，进入小路后踏上 (15, 21) 或 (16, 21)，二选一就能触发。建议先存档，再选「搭话」。',[trailTo('forest',0,'从中央往北'),trailTo('supply',2,'从药草处往北'),trailTo('forest',1,'走到首次相遇'),shot(5032,'看对话现场')],details('搭话后会怎样？',notePara('三种出身均学会「莉耶芙召唤」。对话结束时站在 (15, 19)，可以继续向北，或向南回到圣森中央 (16, 15) 的花丛见她。')+row([item('s234'),trailTo('back',1,'回圣森中央'),shot(5033,'看花丛位置'),A('person/莉耶芙','人物条目','chip','person')]))),
 trailStepGuide('从这里选一条路','想继续往北就从 (20, 0) 进入遗弃之森。没选万能钥匙又想开仓库，可以先回圣森往东，拿到钥匙再来。',[trailTo('forest',2,'进入森林'),trailTo('back',1,'先回中央'),A('road/pasture','看牧场路线','chip','road')])
 ]
}
function chooseTrip(){
 return `<div class="walkChoices">${[
 ['start','走出地下牢','拿钥匙、开门、绕取冰松脂'],
 ['forest','见莉耶芙，找齐三只箱','从圣森到魔女之家，仓库需钥匙'],
 ['east','先拿万能钥匙','从圣森去牧场，不用先打首领']
 ].map(([k,n,msg])=>rootUrl(trackHref(D.tests.trails[k][0]),`<small>${D.tests.trails[k].length} 段实走</small><strong>${n} ${I('arrow',15)}</strong><span>${msg}</span>`,'tripLink')).join('')} </div>`
}
views.opening=()=>title('开局指南','一代 · 中文补丁　/　从创建角色到圣森','按当前画面找下一步。点走法可直接看到起点和终点，站的位置不同也可以重新选点。',A('map/10','已到圣森','linebtn','fire'))
 +chooseTrip()+classNote('advice')+section('从地下牢走出来',ol(prologueSteps(),'steps openingSteps'),arrow('gifts','核对礼物'))
 +guidedLinks('start')+section('到达圣森后',ol(sanctuarySteps(),'steps openingSteps'),arrow('collect/10','圣森拾取清单'))+classNote('at10')
 +section('决定下一站',cards([fStart(),biglink('road/pasture','向东去牧场','从圣森东侧进图，补一把万能钥匙','compass'),biglink('road/start','回看序章地图','地下牢、城砦和圣森的四个场景','map')]))
 +section('对照画面',biglink('fieldwork','新档实测图集','按开局、地点、开箱和战斗查找 '+D.tests.images+' 张现场图','pic'))
 +details('边玩边查怎么用？',paras(['把浏览器放在游戏旁边，按 Ctrl + K 搜地名、道具或坐标。也可按 / 搜索。用地图上方的筛选找拾取，勾选对应地点，或按 0 回全图。','书里不会读取游戏状态。地图的起点由你指定，标签标明可能出现的地点。人物和机关会随剧情变化，地图上没有固定的玩家模型。'])+A('help','查看操作说明','chip','book'));
function originBox(a,i){
 let active=i+1===origin(),t=T[a.code];
 return `<section class="identity ${active?'selected':''}"><div class="spread"><h2>${I(a.ic,20)} ${a.name}</h2>${btn('setOrigin',active?'已选':'选择',active?'check':'',i+1,'chip')}</div><strong>${a.feature}</strong>${notePara(a.advice)}<div class="stack">${row([item(a.wp),...(a.wp==='w167'?[item('s14')]:a.wp==='w112'?[badge('+1,000 魂','g')]:[])])}${notePara(a.move,'fine')}</div><small>${a.seen}</small>${row([shot(5002+i,'看出身说明'),A('dragon','看飞龙实战','chip','shield')])}</section>`
}
function chestGrid(){
 return stack(D.chests.map(c=>`<article class="chestLine">${rootUrl(mapurl([c.m,c.x,c.y]),`<span class="preview">${trailPhoto(c.m)}</span><span class="grow"><b>${h(gps([c.m,c.x,c.y]))}</b><small>点图定位宝箱</small></span>${I('target',17)}`,'mapCard')}<div>${origin()?row([badge(origins[origin()],'g'),item(awardAt(c))]):row([badge(origins[c.class]),item(c.other),badge('其余出身'),item(c.weapon)])}${track(pinKey(c.m,c),'已收集')}<div class="proofLinks">${chestProof(c)}${chestRoute(c.m)}</div></div></article>`),'chestGrid')
}
views.origins=()=>{
 let grid=equipped=>tabular(['一级',...startClasses.map(t=>t.name)],D.stat.map((n,i)=>[h(n),...startClasses.map((a,j)=>{
  let raw=T[a.code].curve[0][i];
  return `<span class="${origin()===j+1?'statChosen':''}">${equipped?D.tests.stats[j+1][i]:raw}</span>`
 })]));
 return title('选什么出身？','角色创建　/　三种开局','第一次想稳一点，我推荐骑士。喜欢快速普攻选盗贼，想从第一战就用魔法选魔术师。随时切换本书显示的出身。',A('opening','开局指南','linebtn','compass'))
 +stack(startClasses.map(originBox),'classShelf')
 +section('一级能力对照',grid(true)+notePara('三种新档均选万能钥匙并跳过序章。表内是在圣森落地时读取的一级能力，与职业基础值加初始武器、黑之布的固定加成完全一致。','fine')+details('看不含装备的基础值',grid(false)),origSwitch())
 +section('三种出身共有',notePara('都穿黑之布，且开局学会闪避和弹反。换武器后，武器附带的技能与效果会跟着换。三把初始武器强化到 +1 都需 3 枚强化石碎片。')+refs(['a59','s12','s13','i26']))
 +section('同一只箱子，奖励不同',chestGrid()+notePara('三种出身各开了三只箱子，九次都比对了背包和事件。选中出身后可查看对应实拍。想按顺序拿齐，走森林路线，仓库要消耗一把万能钥匙。','fine'),origSwitch())
 +row([A('fieldwork/box','并排看九张开箱图','chip','pic'),trailTo('forest',0,'从圣森出发'),A('road/forest','三只宝箱的顺序','chip','road'),shot(5001,'开局选项')])+sectionNav('', ['opening','回到开局指南'],['gifts','接下来选礼物'])
};
views.gifts=()=>title('开局礼物与序章','角色创建　/　四选一','想多探索时，我会先拿万能钥匙。喜欢直接打架，也可把礼物留给第一场硬仗。')
 +stack(giftsList.map(([k,t,b])=>box(bname(k),stack([`<b class="giftWhy">${t}</b>`,notePara(b),row([item(k,'查看详情'),k==='i47'?A('store/10-2','核对商店','chip','shop'):k==='i49'?A('road/forest','看森林路线','chip','road'):k==='i8'?A('dragon','序章挑战','chip','shield'):''])]))),'giftGrid')
 +row([shot(5005,'四份礼物'),shot(5006,'跳过选项'),trailTo('east',0,'没选钥匙，去牧场拿')])+notePara('四份礼物已分别用新档领过，逐一检查了背包。','fine')+section('要不要跳过开场？',cards([biglink('road/start','不跳过 → 地下牢','从地下牢搜到城砦，能参加序章的飞龙战。','compass'),biglink('map/10/15/16','跳过 → 圣森','直接落在圣森 (15, 16)，略过这次序章挑战。','fire')]))
 +classNote()+sectionNav('', ['origins','回看出身'],['opening','照着走出地下牢']);

const sourceCard=([t,url,cat,info])=>`<div class="sourceLine">${badge(cat)}${ext(url,t,'sourceTitle')}${notePara(info,'fine')}</div>`;
const fightPhotos=[[5020,5021,5022,5023],[5024,5025],[5028,5029,5044],[5040,5041,5042,5043],[5045,5046,5047]];
const dragonNotes=[
 '第一次防住吐息，血量从 325 降到 63，用女神的祝福回满。第二次吐息后剩 165，用药草补到 315。最后弹反后补一次普通攻击。',
 '这场连续遇到七次普攻，没有出现吐息。第 16 次指令是弹反，靠反击收尾。与上一场相比，最大的区别在敌人出招。',
 '这场入战时只剩 44 HP，能出手多次，先用冰松脂再连续弹反。挡过第一次攻击后用祝福补满。这个血量非常冒险，建议上桥前先补血。',
 '保留魔术师之杖。弹反实际花 2 MP，魂之矢花 3 MP。物理攻击后找空档放魂之矢，最后一次出手时飞龙剩 16 HP。',
 '开局选万能钥匙，直接上桥，战前背包只有钥匙。第一动用弹反，全程没用消耗品。飞龙七次普攻后蓄力，防住吐息时还剩 139 HP，补一次普攻击倒。'
];
function dragonLog(v,j){
 let count=name=>v.actions.filter(a=>a[0]===0&&a[1]===name).length,steps=v.actions.filter(a=>a[0]===0).length;
 let move=v.actions.map(([op,name,i,hp,mp,left])=>op?
  `<li class="foeTick"><small>飞龙</small><b>${h(name)}</b><span></span></li>`:
  `<li><small>${pad(i)}</small><b>${h(name)}</b><span>${hp} HP　${mp} MP</span><span>${fmt(left)}</span></li>`).join('');
 let tags=['弹反','防御','攻击','魂之矢'].filter(k=>count(k)).map(k=>badge(k+' × '+count(k)));
 let label=origins[v.who]+' · '+(j===4?'不用消耗品':v.choice)+'　'+steps+' 次指令';
 let route=j<0?'':dragonNotes[j];
 let photos=j<0?[]:fightPhotos[j].filter(id=>![5024,5025,5043,5044].includes(id));
 let title_=j<0?'首动来不及弹反的一次战败':label;
 let block=row([badge('起手 '+v.initial[0]+' HP / '+v.initial[1]+' MP','g'),...tags])+notePara(route||'冰松脂刚用完就被直接命中。另存档后再挑战，或把第一次行动留给弹反。')+
 (photos.length?gallery(photos,'fightGallery'):'')+
 details('逐次查看战斗记录',notePara('数值是每次选择指令前的状态。金色行是飞龙实际出招，弹反产生的反击已计入下一条血量。敌人行动没有固定顺序。','fine')+
 `<div class="movesScroll" tabindex="0" aria-label="${h(title_)}"><div class="moveHead"><small>次序</small><b>指令</b><span>自身状态</span><span>敌 HP</span></div><ol>${move}</ol></div>`);
 return details(title_,block,false,j<0?'战败':'一级胜利')
}
function dragonProof(){
 let d=D.tests.dragon,ls=d.wins.map((a,j)=>[a,j]);ls.unshift(ls.pop());
 if(origin())ls.sort(([u],[v])=>Number(v.who===origin())-Number(u.who===origin()));
 return stack(ls.map(([v,i])=>dragonLog(v,i)).concat([dragonLog(d.lossSilent,-1)]),'battleReports')
}
function dragonCompare(){
 let d=D.tests.dragon,w=d.wins[0];
 return tabular(['','序章 · 桥上','后续 · 长阶'],[['最大 HP','3,000','20,000'],['基础魂','8,000','12,000'],['战斗点',pos([100,20,8],'桥上'),pos([9,23,4],'长阶上方')],['敌人记录',item('e116','序章飞龙'),item('e115','长阶飞龙')]])
 +paras(['序章胜利时，三种出身都实收 8,000 魂、强化石块、黑色灵魂和飞龙剑各一。长阶版本基础掉落相同，结算魂量可能高于基础值。','战败同样抵达圣森，实得一枚黑色灵魂，没有飞龙剑。两种回答都有胜、负记录，不能靠选项保证打赢。'])
 +refs(w.items)+tabular(['序章实测','战前魂','抵达圣森','增加'],[w,...d.wins.slice(2),d.loss].map(a=>[origins[a.who]+(a===d.wins[4]?' · 无消耗胜':a.win?' · 胜':' · 败'),fmt(a.before),fmt(a.after),'+'+fmt(a.gain)]))
 +row([shot(5024,'胜利魂量'),shot(5025,'骑士掉落'),shot(5044,'盗贼掉落'),shot(5043,'魔术师掉落'),shot(5026,'战败到圣森')])
 +notePara('长阶的变化按事件核对。序章获胜后写入击败标记，长阶六处触发点都会切换到空事件页。这次没有把桥上胜利的档继续走到长阶。想体验两场的差异，请保留桥上旧档。','fine')
 +row([A('road/dragon','长阶路线','chip','road'),shot(10,'长阶实战图')])
}
views.dragon=()=>title('开局飞龙能打赢吗？','序章　/　飞龙海尔凯撒','能。骑士、盗贼和魔术师都在一级赢过这场 3,000 HP 的战斗。输掉也能继续剧情，初次游玩可以先熟悉操作。',pos([100,20,8],'看触发点','linebtn'))
 +`<div class="dragonIntro"><div class="dragonScene">${photo(5020,'放大桥上实战画面')}${trailTo('start',5,'看桥上走法','linebtn')}</div><div>${badge('一级实测 · 三种出身','g')}<h2>看到深呼吸，给防御留出时间</h2>${notePara('弹反能对付物理普攻。飞龙深呼吸后会蓄力，接下来的地狱吐息是必中型。拿不准能否再出手，就先防御，直到吐息落下。')}${row([shot(5021,'辨认蓄力图标'),item('s13'),item('s2'),item('s161')])}</div></div>`
 +section('想试着打赢',ol([
 trailStepGuide('保留一份能重试的档','不跳过序章。走到桥上 (16, 8) 先另存一个档。三种出身都试过带女神的祝福和冰松脂获胜。没选祝福、错过冰松脂也不必重开，骑士有不用消耗品的胜例。',[trailTo('direct',0,'直接上桥'),trailTo('start',3,'先拿冰松脂'),shot(5013,'看拾取现场'),trailTo('start',5,'看桥上位置'),item('i8')]),
 trailStepGuide('别把冰松脂当成保命道具','飞龙受冰伤害 × 2，冰松脂能暂时给攻击附冰。实战有时用完道具还没等到第二次行动就被击倒。血少又没把握先手时，先弹反更稳妥。',[item('i33'),item('s13'),shot(5015,'桥上选项')]),
 trailStepGuide('反击后抓空档，蓄力时留手','敌人刚出完一招，视情况补血或进攻。下次物理攻击前重新用弹反，消耗看当前装备。看见蓄力时改为防御。别照抄固定的按键次数，尤其是两次吐息之间。',[shot(5041,'魔术师视角'),item('s160'),item('s14')])
 ],'steps openingSteps'))
 +section('按出身看实战',notePara('五场胜利和一次失误。可展开看指令、行动前血量和实机图。下方另列胜负奖励。','fine')+dragonProof(),origSwitch())
 +details('展开战利品与后续战斗变化',dragonCompare(),isOpen(),'有后续剧透')
 +details('其他玩家的打法与视频',stack(D.web.slice(-3).map(sourceCard),'sourceList'),false,'外部视频需联网')
 +sectionNav('', ['gifts','回到礼物选择'],['opening','到圣森后做什么']);
function crumbsList(){
 let pts=[20,21].flatMap(i=>M[i].pins.filter(p=>p.l.some(q=>q.ref?.includes('i53')||q.n==='面包屑')).map(p=>[i,p.x,p.y])).sort(([a,x,y],[b,u,v])=>a-b||(a===20?u-x:v-y));
 return details('核对 11 处面包屑',notePara('按进入森林第三张图的方向排列。想先看完全没拾取的分支，请先绕过这些点。')+stack(pts.map(([m,x,y])=>`<div class="spread">${pos([m,x,y])}${track(pinKey(m,{x,y}),'已拾取')}</div>`),'gridlist'))
}
function roadExtras(k){
 if(k==='start')return section('从创建到圣森',ol(prologueSteps(),'steps openingSteps'))+section('初到圣森',ol(sanctuarySteps(),'steps openingSteps'))+classNote('at10');
 if(k==='forest')return section('从圣森到魔女之家',ol([
 trailStepGuide('从中央往北，在小路上搭话','从 (17, 0) 到北侧。第一次来，踏上 (15, 21) 或 (16, 21) 和莉耶芙交谈。选「搭话」后从 (15, 19) 出发，继续向上走到 (20, 0)。',[trailTo('forest',0,'从圣森往北'),trailTo('forest',1,'找到莉耶芙'),trailTo('forest',2,'搭话后去森林'),legTo(15,20,0,21,33,'已见过，直接穿过')]),
 trailStepGuide('看清图 1 的岔口','上方通往图 2，西侧通往林间支路。想先搜补给，可去东边拿药草瓶。',[trailTo('forest',3,'到图 2'),legTo(18,49,39,26,53,'药草瓶宝箱'),shot(4,'看现场')]),
 trailStepGuide('第一只箱 · 森林图 2 西南角','沿树丛和墓碑绕到 (10, 39)，从右侧开箱。从 (11, 39) 出发，向西到 (0, 17) 换图。',[trailTo('forest',4,'入口到宝箱'),trailTo('forest',5,'从宝箱到图 3'),legTo(19,0,17,34,54,'跳过宝箱')],chestExplain(chestFor(19,10,39))),
 trailStepGuide('捡面包屑之前留档','图 3 向西北走，到 (4, 0) 出图。以下实走没捡任何面包屑。如果你已捡过，进屋后遇到的事件可能不同。',[trailTo('forest',6,'到魔女之家屋外'),legTo(21,17,24,20,41,'没有钥匙先走正门'),A('item/i47','先补一把钥匙','chip','key')]),
 trailStepGuide('第二只箱 · 屋外北侧的仓库','走到 (14, 8) 往上推门，会用掉一把万能钥匙。进门后从 (24, 26) 向左上绕到 (3, 16)，站在宝箱下方调查。',[trailTo('forest',7,'走到仓库门'),shot(5034,'仓库入口'),trailTo('forest',8,'仓库门到宝箱'),trailTo('forest',9,'出仓库')],chestExplain(chestFor(23,3,16))),
 trailStepGuide('第三只箱 · 正门内，先踩楼梯','从仓库出来去 (17, 24) 进正门。对话后往屋内右侧绕，在 (28, 20) 向下踩楼梯。你会落在同图的 (4, 60)。再往右绕，站到 (23, 57) 朝右开箱。',[trailTo('forest',10,'从仓库到正门'),trailTo('forest',11,'进门后找楼梯'),shot(5037,'看楼梯'),trailTo('forest',12,'换层后去宝箱'),chestRoute(22)],chestExplain(chestFor(22,24,57)))
 ],'steps openingSteps'),trailTo('forest',0,'从头看实走'))+guidedLinks('forest')+crumbsList()+details('进屋前的选择和两次实测结果',stack([notePara('完全不捡时，进屋见到兄妹。带一颗糖，找韩塞尔选「成为朋友」，再给糖。'),notePara('森林 8 片、门口 3 片全部收齐再进屋，实测触发兄妹合战。两次对照只验证了 0 片与 11 片，没有验证最低触发数量。'),notePara('合战与兄妹各自的 Steam 成就是不同条件。走单人分支前保留独立存档。'),row([item('i49'),A('tale/273','童话与分支','chip','book'),A('ach/HENZERU','成就','chip','award')])]),isOpen(),'包含选项结果');
 if(k==='pasture')return section('沿东岸前往牧场',ol([
 trailStepGuide('从圣森东侧出发','一级盗贼开局选糖果，跳过序章。实走由 (31, 17) 进入东侧，继续向右到 (35, 13)。这次全程没进战斗，沿途仍可能遇到移动的敌人。',[trailTo('east',0,'从中央向东'),legTo(10,31,17,11,20,'从篝火走到东侧'),trailTo('east',1,'到牧场')]),
 trailStepGuide('在图 2 补一把钥匙','图 1 落脚 (1, 16)，向东去图 2。站在 (15, 4) 向上调查木桶边的 (15, 3)。实测拾得一把万能钥匙，无需先打首领。门锁会消耗钥匙，使用前先留档。',[legTo(35,69,18,1,16,'到第二张图'),trailTo('east',3,'找万能钥匙'),shot(5038,'看拾取现场'),item('i47')]),
 trailStepGuide('拿到素材再回去强化','圣森中央 (19, 27) 通往下层道路，留意锁门。铁匠在 (7, 65)。武器强化后记得检查装备栏。',[pos([10,19,27],'下层入口'),pos([14,7,65],'铁匠'),item('i26'),''])
 ],'steps openingSteps'),arrow('path/10/35','连续换图'))+guidedLinks('east')+classNote('at10');
 if(k==='dragon')return dStart()+details('如果序章已击败飞龙',notePara('同一击败标记会让长阶的触发格失效。已拿到飞龙剑时，不需要在六个格子上反复走。可继续搜长阶和北门。'),!isNew());
 return ''
}
const roadDesc={start:['走出地下牢，回到圣森','地下牢 / 序章城砦 / 圣森'],forest:['穿过遗弃之森','森林岔路 / 出身宝箱 / 魔女之家'],pasture:['向东前往牧场','东岸 / 万能钥匙 / 武器强化'],dragon:['再看飞龙的路线','城砦 / 两次相遇的区别']};
function roadCard(a){
 let [n,s]=isNew()?roadDesc[a.key]:[a.name,a.where];
 return biglink('road/'+a.key,n,s,'',`<span class="gateNum">${pad(a.index)}</span>`)
}
views.routes=()=>{
 let ls=isNew()?D.roads.slice(0,4):D.roads;
 return title('路线攻略',isNew()?'开局篇　/　4 段':'主线与分岔　/　12 段','可以按卡住的地方直接跳转。三种出身均实走序章和森林三箱。后续主路线以盗贼为例，装备与养成建议按实际出身取舍。',A('path','查两地走法','linebtn','road'))
 +classNote()+section('按进程查找',stack(ls.map(roadCard),'shopList'))+(isNew()?`<div class="mt">${btn('modePicker','查看后续章节','shield')}</div>`:section('其他目标',cards([howTile('tales','收集童话','核对 32 个书位','book'),howTile('boss','首领战报','等级与行动记录','helm'),howTile('stories','结局条件','进入前核对人物和存档','fog')])))
};
views.road=k=>{
 const a=roads[k];if(!a?.key)return views.routes();
 let [n,s]=isNew()?roadDesc[k]:[a.name,a.where],prev=D.roads[a.index-2],next=D.roads[a.index],primary=['start','forest','pasture'].includes(k);
 let top=title(n,'第 '+pad(a.index)+' 段　/　'+s,primary||isNew()?'':a.goal,A('routes','章节目录','linebtn','book'));
 let ms=(k==='start'?[98,99,100,10]:k==='forest'?[18,19,20,21,22,23]:k==='pasture'?[11,35,36,37]:a.maps).filter(i=>viewable(M[i]));
 let pr=roadExtras(k),show=(!['start'].includes(k)&&(!isNew()||k==='pasture'));
 let steps=a.steps.map((t,i)=>notePara(t.replace('我们用三枚强化石碎片把盗贼短刀强化到 +1','实走以盗贼为例，用三枚强化石碎片把短刀强化到 +1').replace('我们把短刀继续强化到 +3','盗贼实走时把短刀强化到 +3，其他出身可继续用熟悉的武器')));
 let body=show?details(primary?'后续行程与战斗结果':'实走路线与检查点',stack([ol(steps),tips(a.check,'实走核对'),...a.books.map(i=>books[i]?biglink('tale/'+i,books[i].title,'这段的童话','book'):'')]),isOpen()||(!primary&&!isNew())):'';
 let via=a.via.map(v=>walks[v]).filter(w=>w&&wayAllowed(w));
 return top+pr+(k==='marsh'?pondEntry('road'):'')+body+(ms.length?section('沿途场景',stack(ms.map(i=>mapCard(M[i])),'previewGrid')):'')
 +(!isNew()&&via.length?section('相关走法',cards(via.map(w=>biglink('path/'+w.id,w.title,w.steps.length+' 次换图','road')))):'')
 +(k==='dragon'&&isNew()?box('继续深入',notePara('后续路线涉及更远地区和战斗结果，可以单独展开这一段。')+btn('revealHere','只看本段','book')):'')
 +sectionNav('road/',prev?[prev.key,'上一段']:null,next&&(!isNew()||next.index<=4)?[next.key,'下一段']:null)
};

const fieldBooks=[
 ['出身与开局礼物',[5001,5002,5003,5004,5005,5006],'origins','角色创建'],
 ['从地下牢上桥',[5010,5011,5012,5013,5014,5015],'road/start','序章走法'],
 ['圣森与牧场',[5027,5030,5031,5032,5036,5033,5038],'opening','开局指南'],
 ['仓库门与屋内楼梯',[5034,5037,5035],'road/forest','魔女之家'],
 ['同一只箱，三种出身',D.chests.flatMap(c=>c.tests.map(a=>a[1])),'origins','奖励对照'],
 ['一级飞龙实战',[5045,5046,5047,5020,5021,5022,5023,5028,5029,5040,5041,5042],'dragon','逐次战报'],
 ['桥上的回答与战后结果',[5016,5024,5025,5044,5043,5026],'dragon','查看分支']
];
function fieldAlbum([name,ids,r,txt],i){
 let content=`<div class="proofset fieldProof">${ids.map(n=>`<figure>${photo(n)}<figcaption>${h(Y[n].c)}</figcaption></figure>`).join('')}</div>`;
 let title=name+' · '+ids.length+' 张',act=arrow(r,txt);
 return i===6?details(title,row([act])+content,isOpen(),'含结果'):section(title,content,act)
}
views.fieldwork=(which='all')=>{
 let navs_=[['all','全部'],['create','出身'],['bridge','序章'],['hub','圣森'],['forest','门与楼梯'],['box','开箱'],['fight','实战'],['result','结果']];
 let i=navs_.findIndex(q=>q[0]===which);if(i<0)i=0;
 return title('新档实测图集','独立副本　/　'+D.tests.images+' 张实机图','点图放大，用左右方向键对照同一组。实机图保留当时操控的角色，地图底图不含固定主角。',A('opening','回到开局','linebtn','compass'))
 +tabs(navs_.map(([id,n],j)=>[j?'fieldwork/'+id:'fieldwork',n,'']),i?'fieldwork/'+navs_[i][0]:'fieldwork')
 +(i?fieldAlbum(fieldBooks[i-1],i-1):fieldBooks.map(fieldAlbum).join(''))
 +sectionNav('', ['files','版本与来源'],['feedback','反馈问题'])
};


const libraryFull={...views};
const canReadItem=k=>!!T[k]&&(!isNew()?(!blocked('item/'+k)||unlocked()):!!noviceItem(k));
const validCatalog=()=>catalogKeys.filter(canReadItem);
views.catalog=(type='i')=>{
 if(!isNew())return libraryFull.catalog(type);
 if(!cats[type]||!['w','i','a','s','c','e'].includes(type))type='i';
 let arr=validCatalog().filter(k=>k[0]===type),spec=type==='s',enemy=type==='e';
 return title(cats[type][0],'开局图鉴　/　'+arr.length+' 项','先列开局用得上的物品、初始职业与战斗动作。想看完整掉落表，可切换到常规攻略。',btn('modePicker','阅读范围','shield'))
 +tabs(['i','w','a','s','c','e'].map(k=>['catalog/'+k,k==='c'?'出身':cats[k][0],cats[k][1]]),'catalog/'+type)
 +`<div class="mt">${enemy?dStart():spec?classNote():type==='c'?cStart():''}</div>`
 +listView('beginKit'+type,arr,k=>libraryEntry(k),{size:22,cls:'shopList',hint:'物品名、类别或效果',search:k=>[bname(k),T[k].g,shortSpecs(k),T[k].d].join(' '),facets:k=>[T[k].g,starterKeys.includes(k)?'开局相关':'']})
};
views.item=k=>{
 if(!isNew())return libraryFull.item(k);
 if(!Object.hasOwn(T,k)||!noviceItem(k))return views.catalog();
 let v=T[k],b=[],a=[],t=k[0],special=k==='e116'||k==='e115'||k==='w255',cls=t==='c';
 if(v.d)b.push(notePara(v.d,'itemIntro'));
 if(k==='s234')b.push(notePara('经圣森北侧小路，首次遇见莉耶芙时选「搭话」。三种出身均实测学会。')+row([trailTo('forest',1,'走到相遇处'),A('person/莉耶芙','看人物','chip','person')]));
 if(k==='i47')b.push(tips('万能钥匙会消耗。序章地下牢有自己的钥匙。黑兔子初始只有三种商品，第 1 阶段起才卖钥匙，每把 1,000 魂。想尽早拿一把，一级就能去牧场。'),row([A('store/10-2','查黑兔子商店','chip','shop'),trailTo('east',0,'从圣森去牧场'),pos([36,15,3],'直接定位'),shot(5038,'看拾取现场'),item('i50')]));
 if(k==='i50')b.push(biglink('road/start','从牢房走出去','等演出结束再找右边的闪光，向左两格开门','key'));
 if(k==='i53'||k==='i49')b.push(fStart());
 if(special)b.push(dStart());
 if(v.st)b.push(box(t==='e'?'基础属性':'装备加成',statGrid(v.st,t!=='e')));
 if(v.curve)b.push(box('一级基础值',statGrid(v.curve[0])));
 if(v.initial)b.push(box('初始装备',refs(v.initial)));
 if(v.f?.length)b.push(box('效果',propLines(v.f)));
 if(v.act&&v.act[1]!=='不可直接使用')b.push(box('使用参数',statsActive(v)));
 if(v.next)b.push(box('下一级强化',row([item(v.next[0]),item(v.next[1],bname(v.next[1])+' × '+v.next[2])])+A('forge/'+k,'计算后续用量','chip','forge')));
 if(v.prev)b.push(box('从上一级强化',row([item(v.prev[0]),item(v.prev[1],bname(v.prev[1])+' × '+v.prev[2])])));
 if(v.initialFor?.some(w=>noviceItem(w)))a.push(box('初始装备归属',refs(v.initialFor.filter(noviceItem))));
 if(starterKeys.includes(k))a.push(cStart());
 if(giftsList.some(t=>t[0]===k))a.push(gStart());
 let stock=shops['10-2'].ls.find(s=>s[0]===k);
 if(stock)a.push(biglink('store/10-2','黑兔子商店',fmt(stock[1])+' 魂　·　'+stock[2],'shop'));
 let sites=(v.get||[]).filter(([p,c,t])=>viewable(M[p[0]])&&['闪光','宝箱'].includes(t));
 if(sites.length)a.push(box('开局取得地点',stack(sites.map(([p,c,t])=>`<div class="lineItem"><div>${pos(p)}<small>${h([t+' × '+c,getCaveat(p,k)].filter(Boolean).join(' · '))}</small></div>${track(pinKey(p[0],{x:p[1],y:p[2]}),'已收集')}</div>`))));
 if(k==='i47')a.push(box('可能用到钥匙的地点',stack(v.spent.filter(([p])=>viewable(M[p[0]])).map(([p])=>pos(p)))));
 let links=uniq([...(v.ref||[]),...(v.learn||[]).map(e=>e[1]),...(v.learnBy||[]).map(e=>e[0])]).filter(l=>noviceItem(l));
 if(links.length)a.push(box('相关条目',refs(links)));
 if(!a.length)a.push(biglink('collect','核对开局收集点','按场景、物品或类型查找','check'));
 return title(v.n,'开局图鉴　/　'+v.g,'',A('catalog/'+t,cats[t][0],'linebtn',cats[t][1]))+`<div class="split">${stack(b)}${stack(a)}</div>`+`<div class="mt">${btn('revealHere','展开完整关联、掉落与后期地点','book')}</div>`
};
views.shops=()=>isNew()?title('商店与兑换','开局补给','在圣森中央找黑兔子。货架会随游戏进度扩充，下方可以对照价格。')+shopIntro(shops['10-2'])+section('开局常查',cards([kStart(),gStart(),biglink('item/i26','强化石碎片','初始三把武器升到 +1 各需三枚','forge')])):libraryFull.shops();
views.store=id=>{
 if(!isNew())return libraryFull.store(id)+(id==='10-2'?rabbitEvidence():'');
 let a=shops['10-2'];if(id!==a.id)return views.shops();
 let stage=Number.isInteger(pref.rabbit)?pref.rabbit:0;
 later(()=>on($('#rabbitNum'),'change',e=>{pref.rabbit=+e.target.value;writePref();$('#rabbitTable').innerHTML=rabbitTable(a,pref.rabbit)}));
 return title('祈祷主 · 黑兔子','圣森中央　/　(17, 16)','第一次交谈先听介绍。再聊一次，选「购买道具」。初始进度为阶段 0，只有药草、解毒草和归还骨粉。商店进度和主角等级分开计算。',pos(a.p,'在地图上找','linebtn'))
 +box('核对货架',`<div class="row">${select('rabbitNum',Array.from({length:8},(_,i)=>[i,'阶段 '+i]),stage,'商店进度')}${shot(E.rabbit[0],'看钥匙标价')}</div><div id="rabbitTable">${rabbitTable(a,stage)}</div>`)
 +rabbitEvidence()+section('扩货后的实机标价',gallery(E.rabbit))+row([A('road/pasture','去牧场找一把','chip','key'),A('item/i47','查看钥匙用途','chip','bag')])
};
views.boss=()=>isNew()?title('首领与敌人','开局战斗','先熟悉通用的物理弹反与防御。开局以外的敌人、战报与掉落默认收起。')
 +dStart()+section('先看这几招',stack(['s1','s2','s12','s13','s14','s160','s161'].map(libraryEntry),'shopList'))+`<div class="mt">${btn('modePicker','查看完整图鉴和战报','shield')}</div>`:libraryFull.boss();
const newFaces={
 '祈祷主':['中央石碑旁的黑兔子','第一次见她先听介绍，再对话才会看到升级与商店。初始没有万能钥匙。',[10,17,16]],
 '莉耶芙':['先到圣森北侧的小路','从圣森中央 (17, 0) 往北。踩上小路的 (15, 21) 或 (16, 21) 即可触发首次对话。搭话后回中央花丛找她。',[15,15,21]],
 '贞德':['序章桥上的请求','序章里与她会合。桥上「帮忙」和「保持沉默」都实测过，两种回答都能继续。',[100,20,8]],
 '灰心丧气的勇者':['圣森的问路人','圣森中央偏西北。刚到时可以先听他介绍各处的情况。',[10,13,11]],
 '圣女护卫奥克斯':['圣森的护卫','留意篝火附近的来客。是否出现要看剧情进度。'],
 '圣女护卫贝利欧尔':['圣森的护卫','留意篝火附近的来客。是否出现要看剧情进度。'],
 '商人（暴风之律）':['圣森东侧的交易点','从圣森向东时，可以先看看附近的商人。'],
 '会说话的花':['林间的声音','草丛中留意可以调查的地点。']
};
const faceList=()=>isNew()?starterPeople():Object.keys(N);
const facePlaces=w=>(N[w]?.pts||[]).filter(p=>viewable(M[p[0]])&&(!isNew()||!newFaces[w]?.[2]||p.join()===newFaces[w][2].join()));
const faceChoices=w=>Q.filter(q=>q.who===w||q.n===w);
const faceText=w=>isNew()?(newFaces[w]?.[0]||'开局可查人物'):uniq(facePlaces(w).map(p=>Z[M[p[0]].z].n)).slice(0,3).join(' / ')||'相关剧情';
function faceRow(w){
 let n=N[w];return biglink('person/'+w,w,faceText(w),'person',!isNew()&&n.shop?badge('交易','ok'):isOpen()&&n.end?badge('个人结局','g'):'')
}
views.people=()=>title('人物志',faceList().length+' 位　/　'+(isNew()?'开局':'按地点与选择查找'),isNew()?'先从圣森和序章的人物开始。切换阅读范围后可查后续地点。':'同一个人物在不同进度下会出现在不同地点。',btn('modePicker','阅读范围','shield'))
 +pondEntry('people')+listView('face',faceList(),faceRow,{hint:'姓名、称呼或地区',facets:w=>[...uniq(facePlaces(w).map(p=>Z[M[p[0]].z].n)),!isNew()&&N[w].shop?'有交易':''],search:w=>[w,isNew()?newFaces[w]?.[0]:N[w].alias,w==='祈祷主'?'黑兔子':'',faceText(w),...facePlaces(w).map(p=>gps(p))].join(' '),cls:'shopList'});
views.person=w=>{
 if(!Object.hasOwn(N,w))return views.people();
 let v=N[w],locs_=facePlaces(w),meet=newFaces[w],links=[],qs_=faceChoices(w).filter(q=>isOpen()||q.kind!=='地下室'),points=locs_.map(p=>pos(p));
 if(w==='祈祷主')links.push(shopIntro(shops['10-2']),kStart());
 if(w==='莉耶芙'){
  links.push(box('首次相遇',stack([row([trailTo('forest',0,'从圣森出发'),trailTo('forest',1,'走到小路'),shot(5032,'看相遇现场')]),details('搭话后会怎样？',notePara('学会「莉耶芙召唤」，对话后会站在 (15, 19)。回到圣森，能在花丛旁再见到她。')+row([item('s234'),shot(5033,'回中央见她'),A('q/q15-6-1-6','核对两个回答','chip','choice')]))])));
  if(isNew())points=[pos([15,15,21],'首次 · 北侧小路'),pos([15,16,21],'相邻格也能触发'),pos([10,16,15],'搭话后 · 中央花丛'),trailTo('back',1,'从北侧返回')]
 }
 if(w==='贞德')links.push(dStart());
 if(isNew()){
  links.push(A('opening','查看开局流程','linebtn','compass'),btn('revealHere','展开此人完整路线','book'));
  return title(w,'开局人物　/　'+faceText(w),meet?.[1]||'到标注地点附近调查。出现时机随进度变化。')+`<div class="split">${box('见面地点',stack(points.length?points:[loc(10,'查看圣森')]))}${stack(links)}</div>`
 }
 links.push(...D.shops.filter(a=>a.n.startsWith(w)&&w!=='祈祷主').map(shopIntro));
 if(w==='赠送解毒草的青蛙')links.unshift(pondRelated('court'));
 let about=E.room.filter(u=>u.who.includes(w)),dialog=D.recs.filter(v=>[v.name,v.label].join(' ').includes(w));
 if(v.end&&ends[v.end])links.push(biglink('ending/'+v.end,'个人结局',isOpen()?ends[v.end].title:'展开后有剧透','fog'));
 if(v.cell&&cell[v.cell])links.push(biglink('cell/'+v.cell,'地下室分支','查看前置与后续影响','cell'));
 let related=catalogKeys.filter(k=>T[k].owner===w||k[0]==='e'&&T[k].n===w);
 return title(w,'人物志　/　'+faceText(w),meet?.[1]||'按场景查看出现地点与选择。'+(v.roam?'角色位置可能随进度变化。':''),A('people','人物志','linebtn','person'))
 +`<div class="split">${stack([box('出现地点',row(points)),qs_.length?box('对话选项',stack(qs_.map(questionCard))):'',related.length?box('职业与敌人资料',refs(related)):''])}${stack([...links,...dialog.map(recCard),about.length?box('回想索引',isOpen()?stack(about.map(roomCard)):biglink('memories','查看回想目录','含后续内容','room')):''])}</div>`
};
const optsText=q=>q.options.map(a=>a.n).join(' / '),qTitle=q=>q.caption||q.who||q.n;
function questionCard(q){
 return biglink('q/'+q.id,qTitle(q),gps(q.at)+'　·　'+optsText(q),'choice',q.options.some(a=>a.verified)?badge('有实走','ok'):'')
}
const lightChoices=()=>Q.filter(q=>q.kind!=='地下室');
function availableQs(){
 return isOpen()?Q:isNew()?Q.filter(firstQuestion):lightChoices()
}
views.choices=(pick='all')=>{
 let all=availableQs(),num=all.reduce((n,s)=>n+s.options.length,0),n=all.flatMap(a=>a.options).filter(a=>a.verified).length;
 return title('选择与后果',all.length+' 组问题　/　'+num+' 个回答',isNew()?'先查角色创建、序章和圣森北侧的首次相遇。其他章节的回答及剧情后果已收起。':'找到眼前的问句，展开各个回答。'+n+' 个回答有选择记录，其余依据事件整理。选择记录只证明当时点过该回答。',btn('modePicker','阅读范围','shield'))
 +(isNew()?cards([cStart(),gStart(),dStart()]):cards([howTile('frog','青蛙公主 · 三轮九答','对照眼前的菜单，一项一项看结果','choice'),howTile('cell','地下室的前后变化','按人物查事件、地点与物品','cell'),howTile('mist','白雾同行','自己核对关系和等级','fog')]))
 +`<div class="mt">${listView('questions',all,questionCard,{hint:'问句、选项、人物或地点',facets:q=>[q.kind,Z[M[q.at[0]].z].n,q.options.some(v=>v.verified)?'有实走':'仅事件'],search:q=>[q.n,q.who,q.caption,q.ask,optsText(q),gps(q.at)].join(' '),cls:'shopList'})}</div>`
};
function qAnswer(a,q){
 if(q.id==='q82-61-1-6')return pondHerb(a);let st=E.frog.stages.find(t=>t.id===q.id);if(st)return pondShort(a,st);
 let v=a.paths.map(p=>`<div class="answerPath">${p.req.length?row(p.req.map(t=>badge(t))):''}${notePara(p.text)}${refs(p.ref)}</div>`);
 if(q.id==='q100-12-1-18'&&a.n==='保持沉默')v.push(shot(5016,'看贞德的回应'));
 if(q.at[0]===15&&q.who==='莉耶芙'&&a.n==='搭话')v.push(row([shot(q.ev===11?5036:5032,'看对话'),shot(5033,'回到花丛')]));
 if(a.traced?.length)v.push(...a.traced.map(t=>notePara(t,'fine')));
 if(a.next&&qs[a.next])v.push(biglink('q/'+a.next,'下一问',optsText(qs[a.next]),'choice'));
 if(a.cell&&cell[a.cell])v.push(biglink('cell/'+a.cell,'地下室的后续','核对状态和物品','cell'));
 return details(a.n,stack(v),isOpen(),a.verified?'有选择记录':'据事件整理')
}
views.q=id=>{
 let q=qs[id];if(!q?.options)return views.choices();
 let who=q.who||q.n,links=(q.from||[]).map(([i,j])=>qs[i]?biglink('q/'+i,'上一问 · '+qs[i].options[j]?.n,optsText(qs[i]),'choice'):'');
 if(who==='青蛙公主'||id==='q82-61-1-6')links.unshift(pondRelated(id==='q82-61-1-6'?'court':'round'+(E.frog.stages.findIndex(t=>t.id===id)+1)));
 if(N[who])links.push(faceRow(who));
 if(q.at[0]===97)links.push(cStart(),gStart());if(q.at[0]===100)links.push(dStart());
 return title(qTitle(q),'选择　/　'+gps(q.at),q.ask||'按游戏内的选项文字对照。',pos(q.at,'定位事件','linebtn'))
 +`<div class="split">${stack([head('选择哪一项？'),...q.options.map(a=>qAnswer(a,q)),notePara('不同进度可能触发不同结果。「有选择记录」不保证所有条件都走过。','fine')])}${stack([...links,A('choices','回到选择目录','linebtn','choice')])}</div>`
};

function cellCard(t){return biglink('cell/'+t.id,t.n,uniq(t.start.map(p=>M[p[0]]?.n)).join(' / '),'cell')}
views.cell=(id='')=>{
 let c=cell[id];
 let single=c?.at;
 let page=title(single?c.n+' · 地下室':'地下室分支','人物选择　/　10 位','按本版事件整理。转入地下室会增加 1 点罪业。选择离开只结束这次交谈，未查到将人送回原处的选项。',single?A('cell','查看全部','linebtn','cell'):loc(114,'查看地下室','linebtn'));
 if(single)return page+`<div class="split">${stack([box('在何处进入分支',row(c.start.map(p=>pos(p)))+stack(c.q.filter(i=>qs[i]).map(i=>questionCard(qs[i])))),box('进入之后',row([pos(c.at),npclink(c.n),shelves[c.room]?A('room/'+c.room,'回想位置','chip','room'):''])+(qs[c.then]?questionCard(qs[c.then]):''))])}${stack([box('继续选择「杀害」',notePara(c.end)+refs(c.refs)),tips('请在做选择之前留档。这些后果会影响人物能否继续出现。选择记录和事件推定在每一问中分开标注。')])}</div>`;
 return page+stack(D.prison.map(cellCard),'shopList')+section('相关区别',notePara('转入和后续杀害会分别记录罪业。青蛙公主王座上的三选一没有这条路线。')+A('frog','查看王座分歧','chip','choice'))
};
const endName=e=>e.n?e.n+' · 个人结局':e.id+' 结局';
function endCard(e){return biglink('ending/'+e.id,endName(e),e.title,'fog')}
views.stories=()=>title('结局与白雾','四个主线结局　/　十个个人结局','主线与个人结局分别整理。正文和满足条件后出现的追加文字分开展示。',A('mist','检查同行资格','goldbtn','check'))
 +stack([biglink('mist','白雾前的检查表','独自触摸与同伴同行的不同条件','fog'),biglink('ring','莉耶芙的戒指','在哪里拿，影响哪些追加段落','ring')],'shopList')
 +section('主线结局',stack([...'ABCD'].map(k=>endCard(ends[k])),'shopList'))+section('个人结局',stack(E.personal.map(endCard),'shopList'),arrow('memories','回想房间'));
const verse=ls=>stack((ls||[]).map((p,i)=>`<div class="verse"><small>${pad(p.n||i+1)}</small><div>${notePara(p.text||p.body)}</div></div>`),'passages');
views.ending=id=>{
 let e=ends[id];if(!e?.id)return views.stories();
 let extra=e.extra||[],base=e.body||[],a=D.ach.find(v=>v.end===(e.n||e.id));
 let v=E.video.filter(x=>x[1]===e.n);
 let links=[biglink('mist','核对触雾条件','按自己的进度勾选','fog'),a?achLink(a):'',e.n?biglink('ring','获取戒指','追加有独立判断条件','ring'):'',e.n&&N[e.n]?faceRow(e.n):'',e.seat?pos(e.seat,'回想房位置'):'',...(e.maps||[]).filter(m=>M[m]).map(m=>mapCard(M[m]))];
 let need=e.n?box('进入条件',stack([notePara((e.req||'')+(e.alive?'，'+e.alive:'')+'。本人达到 99 级后，检查白雾的同行名单。'),e.cond?notePara('追加条件　'+e.cond,'fine'):''])):box('走到这个结局',ol((e.steps||[]).map(t=>notePara(t))));
 return title(endName(e),e.n?'个人结局':'主线结局',e.title,A('stories','结局目录','linebtn','fog'))
 +`<div class="split">${stack([need,box('结局概述',notePara(e.summary)+(e.more?notePara(e.more,'fine'):'')),base.length?details('展开结局正文',verse(base),false,base.length+' 段'):'',extra.length?details('展开条件追加',verse(extra),false,extra.length+' 段'):'',v.length?details('视频时间点',stack(v.map(([t,n,c,u,url])=>row([ext(url,t+' · '+c,'chip'),h(u)])))):''])}${stack(links)}</div>`
 +section('其他结局',stack((e.n?E.personal:E.main).filter(t=>t!==e).map(endCard),'shopList'))
};
views.ring=()=>title('莉耶芙的戒指','城门　/　个人结局追加','除莉耶芙本人之外，九条个人结局的追加都检查这枚戒指。只要持有即可，不要求装备。',item('a131','戒指属性','linebtn'))
 +ol([notePara('先把魔姬进度推进到 4。传送选「失落帝国城门」，别选通往地下牢的「艾翁之砦」。'),notePara('到城门篝火的北边 (11, 4)，与莉耶芙交谈两次，打开背包确认。')+row([pos([34,11,4]),A('fires/34','核对落脚点','chip','fire')]),notePara('去白雾选择同行者。莉耶芙本人的追加另查真身揭晓条件。')+row([A('mist','白雾检查','chip','check'),A('ending/231','莉耶芙个人结局','chip','fog')])])
 +section('相关结局',stack(E.personal.filter(v=>v.id!==231).map(endCard),'shopList'));
function roomCard(t){return biglink('room/'+t.id,t.who,'回想房 ('+t.x+', '+t.y+')','room',badge(t.kind,t.kind!=='未确认'?'ok':''))}
function recCard(t){return biglink('dialog/'+t.id,t.name,t.label,'chat')}
views.memories=()=>title('回想与对白',E.room.length+' 处回想　/　'+D.recs.length+' 组对白','按人物与地点查索引。未确认的场景只有事件线索。对白为摘录，本页不附完整剧情画廊。',loc(112,'回想房间','linebtn'))
 +section('对白摘录',stack(D.recs.map(recCard),'shopList'))+section('回想位置',listView('rooms',E.room,roomCard,{hint:'回想名、人物、地点或编号',facets:r=>r.kind,search:r=>[r.who,r.id,r.x+','+r.y,...r.sources.map(s=>gps(s.a))].join(' '),cls:'shopList'}))
 +details('对照七天迹的视频时间点',tabular(['时间','人物','片段','核对内容'],E.video.map(([t,n,c,b,r])=>[ext(r,t,'chip'),h(n),h(c),h(b)])));
views.room=id=>{
 let s=shelves[id];if(!s?.id)return views.memories();
 let extra=E.personal.find(a=>a.seat&&a.seat[1]===s.x&&a.seat[2]===s.y);
 return title(s.who,'回想位置　/　'+s.kind,s.note||'事件索引中的出现位置。实际可看内容随剧情进度改变。',pos([112,s.x,s.y],'查看位置','linebtn'))
 +row([badge('编号 '+s.id),badge(s.lines+' 行事件文字'),track('room'+s.id,'已查看')])
 +section('关联地点',s.sources.length?stack(s.sources.map(p=>biglink(mapurl(p.a),gps(p.a),'事件页 '+p.pg.join(' / '),'pin')),'shopList'):notePara('请先检查回想房内的位置。'))
 +(extra?endCard(extra):'')+section('也可以查',row([...Object.keys(N).filter(w=>s.who.includes(w)).map(npclink),A('memories','回想索引','chip','room')]))
};
views.dialog=id=>{
 let v=talks[id];if(!v?.id)return views.memories();
 return title(v.name,'对白摘录',v.label,A('memories','回想与对白','linebtn','chat'))+box('这一段讲了什么',notePara(v.summary))+section('已确认的片段',verse(v.seen))+section('相关人物',row(Object.keys(N).filter(w=>v.name.includes(w)||v.label.includes(w)).map(npclink).concat([A('people','人物志','chip','person')])))
};
function taleCard(t){
 return `<div class="achRow">${biglink('tale/'+t.id,t.title,M[t.m].n+' · '+(t.spot||'查看取得方法'),'book',badge('书位 '+t.shelf))}${track('tale'+t.id,'已收集')}</div>`
}
views.tales=()=>{
 const sum=()=>progressChecks('tale',D.books.map(t=>t.id));
 later(()=>on(main,'checked',e=>{if(e.detail.startsWith('tale')){$('#bookSum').textContent=sum()+' / '+D.books.length;showList('tales')}}));
 return title('童话书架','图书室　/　32 个书位','取得与归架是两个步骤。勾选只记录本地清单，想找书放在哪一格，点进书名看书架。',loc(101,'查看图书室','linebtn'))
 +section('按童话查找',listView('tales',D.books,taleCard,{size:32,hint:'书名、别名、场景、获得地点',facets:t=>[pref.checks['tale'+t.id]?'已收集':'未收集',Z[M[t.m].z].n],choices:['未收集','已收集',...uniq(D.books.map(t=>Z[M[t.m].z].n))],search:t=>[t.title,t.alias,M[t.m].n,t.spot,t.shelf].join(' ')}),`<small id="bookSum">${sum()} / ${D.books.length}</small>`)
};
views.tale=id=>{
 let t=books[id];if(!t?.id)return views.tales();
 let p=[t.m,...t.at],r=[t.room,...t.xy],k='i'+t.id;
 return title(t.title,'童话　/　书位 '+t.shelf,t.spot||'',A('tales','童话书架','linebtn','shelf'))+`<div class="split">${stack([box('取得方法',notePara(t.steps)+row([pos(p),item(k)])),t.warn?tips(t.warn):'',t.id===273?crumbsList():'' ])}${stack([box('归架位置',stack([pos(r),track('tale'+t.id,'已收集')])),mapCard(M[t.m]),biglink('path/10/'+t.m,'查到这里的路线','从圣森出发','road')])}</div>`
};

function rabbitEvidence(){
 return section('什么时候能买钥匙？',notePara('第一次扩货后，货架上会一起多出妖精的鳞粉和万能钥匙。带够 1,000 魂还没看到钥匙，可以先去牧场图 2 捡一把。')+row([shot(5030,'再聊一次'),shot(5031,'新档货架'),trailTo('east',0,'从圣森去拿钥匙'),shot(5038,'看拾取位置')])+
 details('哪些进度会让商店扩货？',notePara('按这版事件，牧场的饥饿的鬣狗和魔女之家的兄妹合战，胜利后各会让商店进度加一。只要从 0 升到 1 就能买钥匙。扩货条件按事件核对。另用新档确认，一级骑士打赢桥上飞龙后，商店进度仍为 0。')+row([A('road/pasture','牧场路线','chip','road'),A('road/forest','森林路线','chip','road')]),false,'首领提示'))
}

function mistResult(){
 const flag=pref.flags||{},elite=E.personal.filter(v=>v.A),ok=v=>!v.on||flag['p'+v.id]===true&&flag['a'+v.id]===true;
 const solos=elite.filter(v=>!ok(v));
 const candidates=E.personal.filter(v=>ok(v)&&flag['l'+v.id]===true);
 return stack([box('自己去触摸',stack([`<div class="resultBig">${!flag.zero||solos.length?'B':'A'} <small>按已勾选条件推演</small></div>`,notePara(!solos.length&&flag.zero?'八项关系及相应存续状态都满足，罪业为零。':`若未勾选的条件都不成立，会进入 B。${!flag.zero?'还需确认罪业为 0。':''}`),solos.length?notePara('待核对　'+solos.map(x=>x.n).join('、'),'fine'):row([A('ending/A','查看 A','chip')]),meter(8-solos.length,8),`<small>已满足 ${8-solos.length} / 8 位。独行不看等级。</small>`])),
 box('和同伴一起触摸',candidates.length?listblock(candidates.map(v=>biglink('ending/'+v.id,v.n,(v.id===231?flag.truth:flag.ring)?'正文及 '+v.extra.length+' 页追加':'只按正文计','',I('check',14)))):notePara('暂时没有满足勾选条件的人。可先取消回到王座。')),
 tips('按本机事件规则计算，不读存档。未勾选按不满足处理。结果只覆盖女王之间调查白雾的分支。')])
}
function checkFlag(k,s,name=''){return `<label class="check"><input type="checkbox" aria-label="${h(name+s)}" data-flag="${k}" ${pref.flags[k]?'checked':''}><span>${h(s)}</span></label>`}
views.mist=()=>{
 later(()=>{on(main,'change',ev=>{let k=ev.target.dataset.flag;if(!k)return;pref.flags[k]=ev.target.checked;writePref();$('#mistResults').innerHTML=mistResult()})});
 return title('白雾条件检查','女王之间　·　独行与同行','勾选这一份进度里已经完成的事。人物的 99 级指同伴本人，主角等级和能否召唤不能替代。',pos([93,14,7],'白雾位置'))
 +`<div class="split mist"><div class="stack">${box('这条分支的状态',stack([checkFlag('zero','罪业正好为 0'),checkFlag('ring','持有或装备莉耶芙的戒指'),checkFlag('truth','已在旅途的终点揭晓真身')]),arrow('ring','查看戒指'))}
 ${box('逐人核对',stack([notePara('前八人都参与 A 的独行检查。「存续」指满足姓名下方的生存条件。','fine'),listblock([...E.personal].sort((a,b)=>Number(b.A)-Number(a.A)).map(v=>`<div class="flagRow"><div class="grow">${npclink(v.n)}${!v.A?badge('只看同行'):''}<small>${h(v.alive||'莉耶芙只查等级')}</small></div><div class="flagChecks">${v.on?checkFlag('p'+v.id,v.req,v.n)+checkFlag('a'+v.id,'存续',v.n):''}${checkFlag('l'+v.id,'≥ 99 级',v.n)}</div></div>`)),row([btn('mistFill','勾满八人关系与存续','check'),btn('mistClear','清空本表','close')])]))}</div><div class="sticky stack" id="mistResults">${mistResult()}</div></div>`
 +section('判定来源',tips('女王之间的白雾直接检查 8 项关系、11 项死亡或魔兽化排除条件、罪业为 0。同行菜单另按十位角色各自的等级与状态生成。实际看到过只有小红帽、九位同行者和包括莉耶芙在内的两人名单。'))
};
handlers.mistFill=()=>{for(let a of E.personal)if(a.A)pref.flags['p'+a.id]=pref.flags['a'+a.id]=true;writePref();render(true)};
handlers.mistClear=()=>{pref.flags={};writePref();render(true)};

const checkKinds=['地图与坐标','路线走不通','内容有误','遗漏资料','剧透提醒','显示或操作','其他建议'];
function saveBlob(blob,filename){
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=filename;a.hidden=true;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)
}
const dateStamp=()=>new Date().toLocaleDateString('sv-SE');
const formatStamp=v=>new Date(v).toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
function saveJSON(name,data){saveBlob(new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'}),name+' '+dateStamp()+'.json')}
async function clip(txt){
 try{await navigator.clipboard.writeText(txt);return true}catch{}
 let e=document.createElement('textarea');(layer.open?layer:main).append(e);
 e.value=txt;e.style.position='fixed';e.style.inset='0 auto auto 0';e.style.opacity='0';e.select();
 let ok=false;try{ok=document.execCommand('copy')}catch{}e.remove();return ok
}
function publicTitle(r,n){
 let [k,x,y,z]=r.split('/');
 if(blocked(r)&&!unlocked())return '已收起的页面';
 if(isOpen())return n||navs[k]?.[1]||'书中条目';
 if(k==='map'&&M[x])return M[x].n+(y!==undefined?' ('+y+', '+z+')':'');
 if(k==='q')return qs[x]?.n||'选择与后果';
 if(k==='road')return isNew()?roadDesc[x]?.[0]||'开局路线':roads[x]?.name||'路线攻略';
 if(k==='path')return '两地走法';
 if(k==='collect')return '收集清单';
 return n||navs[k]?.[1]||'书中条目'
}
function infoPair(r=route,n=currentTitle){
 return `<div class="memoFor">${I('mark',18)}<b>${h(publicTitle(r,n))}</b></div>`
}
let draftNote=null;
handlers.quickNote=r=>{
 r=r||route;
 let t=pref.notes[r],n=t?.n||pref.marks[r]||(r===route?currentTitle:null)||'未命名页面';
 draftNote={r,n};if(layer.open)layer.close();
 noteForm.innerHTML=`<div class="popInside"><div class="spread"><h2>随页笔记</h2>${iconBtn('memoCancel','close','取消')}</div>${infoPair(r,n)}<label class="nativeLabel" for="memoText">记下下一步、位置或疑问</label><textarea id="memoText" rows="7" maxlength="8000" placeholder="例如，在树丛左边拾取后，回圣森找黑兔子。">${h(t?.body||'')}</textarea><div class="spread"><small>只保存在本机浏览器</small>${row([btn('memoCancel','取消'),btn('memoSave','保存笔记','save','','goldbtn')])}</div>${t?btn('memoDelete','删除这条笔记','','','plainbtn'):''}</div>`;
 noteForm.showModal();$('#memoText').focus()
};
handlers.memoSave=()=>{
 if(!draftNote||!noteForm.open)return;
 let body=$('#memoText').value.trim(),{r,n}=draftNote;
 if(!body){$('#memoText').placeholder='填写内容后再保存';$('#memoText').value='';$('#memoText').focus();return}
 pref.notes[r]={n,body,time:Date.now(),level:unlocked()?2:mode()};writePref();noteForm.close();
 if(kind==='desk')render(true);else if($('.title-tools .quickNote'))$('.title-tools .quickNote').outerHTML=noteButton();
 flash(storeOK?'笔记已保存':'浏览器未允许保存，请导出笔记')
};
handlers.memoDelete=(_,el)=>{
 if(!draftNote)return;
 if(el.dataset.confirm!=='yes'){el.dataset.confirm='yes';el.textContent='再点一次确认删除';return}
 delete pref.notes[draftNote.r];writePref();noteForm.close();if(kind==='desk')render(true);else if($('.title-tools .quickNote'))$('.title-tools .quickNote').outerHTML=noteButton();flash('这条笔记已删除')
};
handlers.memoCancel=()=>noteForm.close();noteForm.addEventListener('close',()=>{draftNote=null});
handlers.dropMark=r=>{delete pref.marks[r];writePref();render(true)};
handlers.exportDesk=()=>saveJSON('黑魂百科 · 旅途笔记',{book:'BLACK SOULS',form:'desk',version:2,date:dateStamp(),marks:pref.marks,notes:pref.notes,checks:pref.checks,flags:pref.flags,origin:origin()});
const objectOK=v=>v&&typeof v==='object'&&!Array.isArray(v);
function validDeskRoute(r){
 if(typeof r!=='string'||r.includes(':')||r.length>280||/[<>\\#?;\u0000-\u001f"'&]/.test(r)||r.includes('..'))return false;
 let [k,x,y,z]=r.split('/');
 if(!Object.hasOwn(views,k)||r.split('/').some(t=>['constructor','__proto__','prototype'].includes(t)))return false;
 if(!x)return true;
 let dict={item:T,person:N,store:shops,q:qs,ach:acts,room:shelves,cell,ending:ends,tale:books,fight:battles,dialog:talks,map:M,zone:Z,road:roads,fires,forge:T,compare:T};
 if(dict[k]&&!Object.hasOwn(dict[k],x))return false;
 if(k==='map'&&y!==undefined&&!within(M[x],+y,+z))return false;
 return true
}
function checkAllowed(k){
 if(/^pick\d{1,3}-\d{1,4}-\d{1,4}$/.test(k)){let [i,x,y]=k.slice(4).split('-').map(Number);return M[i]?.pins.some(p=>p.x===x&&p.y===y&&hasDrop(p))}
 for(let [key,g]of [['tale',books],['room',shelves],['fire',fires],['ach',acts]])if(k.startsWith(key))return Object.hasOwn(g,k.slice(key.length));return false
}
function confirmBackup(raw){
 if(!objectOK(raw)||raw.book!=='BLACK SOULS'||raw.form!=='desk'||raw.version!==2)throw Error('请选这本百科导出的旅途笔记 JSON');
 let t={marks:{},notes:{},checks:{},flags:{},origin:[0,1,2,3].includes(raw.origin)?raw.origin:0};
 for(let k of ['marks','notes','checks','flags']){
  if(!objectOK(raw[k]))throw Error('文件缺少必需的记录');
  for(let [key,v]of entries(raw[k])){
   if(k==='marks'&&validDeskRoute(key)&&typeof v==='string'&&v.length<=350)t.marks[key]=v;
   if(k==='notes'&&validDeskRoute(key)&&objectOK(v)&&typeof v.n==='string'&&typeof v.body==='string'&&v.body.length<=8000&&v.n.length<=350)t.notes[key]={n:v.n,body:v.body,time:Number.isSafeInteger(v.time)&&v.time>0&&v.time<=Date.now()+86400000?v.time:Date.now(),level:[0,1,2].includes(v.level)?v.level:2};
   if(k==='checks'&&v===1&&checkAllowed(key))t.checks[key]=1;
   if(k==='flags'&&/^(zero|ring|truth|[apl]23[1-9]|[apl]240)$/.test(key)&&typeof v==='boolean')t.flags[key]=v
  }
 }
 return t
}
let merging=null;
handlers.importDesk=()=>$('#readBackup').click();
async function readDesk(file){
 if(!file)return;
 try{
  if(file.size>5000000)throw Error('文件过大，请检查是不是旅途笔记 JSON。');
  merging=confirmBackup(JSON.parse(await file.text()));
  let a=merging;
  pop(poptitle('合并这份旅途笔记？','导入预览')+notePara('文件中有 '+Object.keys(a.marks).length+' 个收藏、'+Object.keys(a.notes).length+' 条笔记、'+Object.keys(a.checks).length+' 个勾选。')+notePara('同一页已有笔记时保留本机内容。已有勾选和阅读模式不变。未选择出身时会采用文件中的出身。','fine')+row([btn('popClose','取消'),btn('doImport','合并记录','check','','goldbtn')]))
 }catch(err){merging=null;flash(err instanceof SyntaxError?'文件格式有误，请选择旅途笔记 JSON。':err.message)}
}
handlers.doImport=()=>{
 if(!merging)return;
 let old=pref;
 pref={...old,pathway:origin()||merging.origin};
 for(let k of ['marks','notes','checks','flags'])pref[k]={...merging[k],...old[k]};
 writePref();if(!storeOK){pref=old;flash('浏览器空间不足，未导入');layer.close();return}
 merging=null;resetIndex();layer.close();render(true);flash('已合并笔记与进度')
};
views.desk=()=>{
 let ls=entries(pref.marks).filter(([r])=>!blocked(r)),memo=entries(pref.notes).filter(([r,v])=>!blocked(r)&&(v.level??2)<=mode()).sort((a,b)=>b[1].time-a[1].time),recent=pref.last.filter(x=>!blocked(x.r)&&x.r!=='desk');
 let count=Object.keys(pref.marks).length+Object.keys(pref.notes).length-ls.length-memo.length;
 let drops=dropPoints(),num=drops.filter(t=>pref.checks[t.id]).length;
 let prog=[['collect','地图收集',num,drops.length],['fires','点燃篝火',litStops().filter(t=>viewable(M[t.id])).length,AT.fireList.filter(t=>viewable(M[t.id])).length]];
 if(!isNew())prog.push(['tales','童话收集',progressChecks('tale',Object.keys(books)),32]);
 if(isOpen())prog.push(['achieve','成就复走',progressChecks('ach',Object.keys(acts)),65],['memories','回想查看',progressChecks('room',Object.keys(shelves)),E.room.length]);
 later(()=>on($('#readBackup'),'change',e=>{let f=e.target.files[0];e.target.value='';readDesk(f)}));
 return title('我的笔记','本地书签与进度','保存在当前浏览器。用过离线版的读者可以从旧版导出笔记，再在此导入。更换电脑、更换网址或清理浏览器数据前，建议导出。反馈另存，不会包含在笔记中。',row([btn('importDesk','导入','file'),btn('exportDesk','导出笔记','download','','goldbtn')]))
 +`<input type="file" hidden id="readBackup" accept=".json,application/json">${stack(prog.map(([r,t,n,c])=>rootUrl(r,`<div class="spread"><b>${t}</b><small>${n} / ${c}</small></div>${meter(n,c)}`,'prog')),'progGrid')}`
 +(count?tips('当前阅读范围收起了 '+count+' 条记录，切换到全知模式可查看全部。'):'')
 +section('收藏 · '+ls.length,ls.length?stack(ls.map(([r,n])=>`<div class="bookmarkRow">${biglink(r,publicTitle(r,n),'','mark')}${iconBtn('dropMark','close','取消收藏',r)}</div>`),'shopList'):none('在任意条目右上角点「收藏」，即可从这里快速打开。'))
 +section('随页笔记 · '+memo.length,memo.length?stack(memo.map(([r,t])=>box('',`<div class="spread">${A(r,publicTitle(r,t.n),'arrow')}${iconBtn('quickNote','note','编辑笔记',r)}</div>${notePara(t.body,'written')}<small>${formatStamp(t.time)}</small>`)),'shopList'):none('打开条目，点收藏旁边的铅笔写一条笔记。'))
 +(recent.length?section('最近查看',stack(recent.slice(0,10).map(x=>biglink(x.r,publicTitle(x.r,x.n),'','book')),'shopList')):'')
 +section('反馈与笔记分开',biglink('feedback','我的问题反馈',pref.feedback.length+' 条 · 可单独导出','chat'))
};

let fbDraft=null;
function feedbackContext(){
 let f=fieldState?.m&&!localPage?fieldState:null;
 let map=f?{id:f.m.id,name:f.m.n,point:f.sel||null,start:f.start||null,end:f.dest||null,display:{grid:'简图',land:'原景',find:'全收集'}[f.look]}:null;
 if(map&&f.plan?.trial){let t=f.plan.trial;map.trail={route:t.key,step:t.i+1,count:t.count,name:t.n};map.replay=trackHref(t)}
 return {version:D.edition,page:currentTitle||'百科全书',route:validDeskRoute(route)?route.substring(0,280):'home',mode:unlocked()?'临时展开':modes[mode()],origin:origins[origin()],map}
}
const fbLine=c=>[c.page,c.map?.point?'坐标 '+c.map.point.join(', '):'',c.map?.display,c.origin==='未指定'?'出身未选':c.origin,c.mode].filter(Boolean).join(' · ');
const fbRoute=c=>c.map?.start?(c.map.trail?'实走 '+c.map.trail.step+'/'+c.map.trail.count+' · '+c.map.trail.name+'　':'')+'起点 ('+c.map.start.join(', ')+')'+(c.map.end?' → 终点 ('+c.map.end.join(', ')+')':''):'';
function reportForm(t){
 let c=t.ctx;
 return poptitle(t.id?'修改反馈':'这页有什么问题？','网页版 v'+c.version+' · 反馈')+
 `<div class="fbContext">${I(c.map?'pin':'book',18)}<div>${h(fbLine(c))}${fbRoute(c)?notePara(fbRoute(c),'fine'):''}</div></div>
 <label class="nativeLabel" for="fbKind">问题类型</label>${select('fbKind',checkKinds.map(z=>[z,z]),t.type,'问题类型')}
 <label class="nativeLabel" for="fbText">发生了什么？</label><textarea id="fbText" rows="5" maxlength="3000" placeholder="例如，向左走到宝箱前还有一道门，地图里没标。">${h(t.text)}</textarea>
 <div id="fbHint" aria-live="polite">${notePara('只保存到这个浏览器。导出文件或复制文字后，由你转发给作者。请勿填写密码、联系方式或本机文件路径。','fine')}</div>
 <div class="popActions">${btn('popClose','取消')}${btn('saveFeedback','保存到本机','save','','goldbtn')}</div>`
}
handlers.feedback=(v='')=>{
 let old=pref.feedback.find(a=>a.id===v);
 fbDraft=old?{...old}:{id:'',ctx:feedbackContext(),type:fieldState?'地图与坐标':'内容有误',text:''};
 pop(reportForm(fbDraft),'#fbText','reportPop')
};
handlers.saveFeedback=()=>{
 if(!fbDraft||!$('#fbText'))return;
 let body=$('#fbText').value.trim();
 if(!body){$('#fbHint').innerHTML=notePara('请先写下遇到的问题。','warningText');$('#fbText').focus();return}
 if(/[a-z]:[\\/]|file:\/\/|\\\\[^\\]+\\/i.test(body)){
  $('#fbHint').innerHTML=notePara('检测到本机路径，请删去路径后保存。','warningText');$('#fbText').focus();return
 }
 let t={...fbDraft,id:fbDraft.id||'f'+Date.now().toString(36),time:Date.now(),text:body,type:$('#fbKind').value};
 pref.feedback=[t,...pref.feedback.filter(q=>q.id!==t.id)];writePref();fbDraft=null;
 if(kind==='feedback')render(true);
 pop(poptitle(storeOK?'已存到本机':'当前页面临时保存','反馈')+notePara('尚未发送。可以复制这一条，或把多条反馈一起导出给作者。')+row([btn('copyFeedback','复制这条','file',t.id,'goldbtn'),A('feedback','打开反馈箱','linebtn','chat'),btn('popClose','完成')])+`<div id="copyResult" aria-live="polite"></div>`,'','feedbackSaved')
};
function formatFeedback(t){
 let v=t.ctx;
 return ['BLACK SOULS 百科全书 v'+v.version+' · '+t.type,fbLine(v),fbRoute(v),'页面 '+location.origin+location.pathname+'#'+encodeURI(v.route)+(v.map?.replay&&v.map.replay!==v.route?'\n对应实走 #'+v.map.replay:''),'记录时间 '+formatStamp(t.time),'',t.text].filter((s,i)=>s||i===5).join('\n')
}
handlers.copyFeedback=async id=>{
 let t=pref.feedback.find(x=>x.id===id);if(!t)return;
 let s=formatFeedback(t),ok=await clip(s);
 if(layer.open&&$('#copyResult')&&ok)$('#copyResult').textContent='已复制，可粘贴给作者。';
 else if(ok)flash('已复制，尚未发送');
 else{pop(poptitle('手动复制文字','反馈')+`<textarea id="fbCopy" rows="10" readonly>${h(s)}</textarea>`+btn('popClose','关闭'),'#fbCopy');$('#fbCopy').select()}
};
handlers.exportFeedback=v=>{
 let ls=pref.feedback;if(!ls.length)return flash('暂无保存的反馈');
 if(v==='text')saveBlob(new Blob(['\ufeff'+ls.map(formatFeedback).join('\r\n\r\n────────\r\n\r\n')],{type:'text/plain;charset=utf-8'}),'黑魂百科 · 问题反馈 '+dateStamp()+'.txt');
 else saveJSON('黑魂百科 · 问题反馈',{book:'BLACK SOULS',form:'feedback',version:D.edition,entries:ls.map(({ctx,type,text,time})=>({ctx,type,text,time}))})
};
handlers.removeFeedback=id=>{
 if(!pref.feedback.find(x=>x.id===id))return;
 pop(poptitle('删除这一条反馈？','本地反馈箱')+notePara('删除后不能撤回，已经导出的文件不受影响。')+row([btn('popClose','保留'),btn('removeFeedbackOK','确认删除','close',id)]))
};
handlers.removeFeedbackOK=id=>{pref.feedback=pref.feedback.filter(a=>a.id!==id);writePref();layer.close();render(true);flash('已删除本地反馈')};
function fbCard(t){
 let hide=blocked(t.ctx.route)||!isOpen()&&!([modes[0],...(isNew()?[]:[modes[1]])].includes(t.ctx.mode));
 let actions=row([btn('copyFeedback','复制','file',t.id,'chip'),btn('feedback','编辑','note',t.id,'chip'),btn('removeFeedback','删除','close',t.id,'chip')]);
 let v=`<div>${A(t.ctx.route,fbLine(t.ctx),'inlineLink')}${fbRoute(t.ctx)?notePara(fbRoute(t.ctx),'fine'):''}</div>${notePara(t.text,'written')}${actions}`;
 return box('',stack([`<div class="spread">${badge(t.type,'g')}<small>${formatStamp(t.time)}</small></div>`,hide?details('超出当前阅读范围，查看反馈原文',v):v]))
}
views.feedback=()=>{
 let n=pref.feedback.length;
 return title('问题反馈','本地反馈箱　/　'+n+' 条','发现问题时，在对应页面点右上角「反馈」。会附上本书版本、页面、出身与阅读模式。在地图上先点选一格，还能带上坐标和路线。',btn('feedback','写反馈','note','','goldbtn'))
 +box('怎么交给作者？',stack([notePara('反馈只保存在这台设备上。可复制单条，或导出全部记录后转发给作者。文件不包含收藏、笔记、存档和浏览历史。'),n?row([btn('exportFeedback','导出全部 · TXT','download','text','goldbtn'),btn('exportFeedback','导出全部 · JSON','download','json')]):'',notePara('如需配图，可以另附一张游戏画面。先检查是否带有个人信息。','fine')]))
 +section('已保存的反馈',n?stack(pref.feedback.map(fbCard),'shopList'):none('还没有反馈。你可以从地图、条目或这里开始记录。'))
};
views.support=()=>title('救济穷人','非官方玩家项目','又一个快要变成游魂的开发者。')
 +box('致路过的旅人',paras(['如果这本百科曾经帮你找到一把钥匙，少走一段冤枉路，或者救下一个不该死去的人物，欢迎告诉我们。','愿你在这片黑暗的童话世界里，找到属于自己的结局。']))
 +section('帮忙试一段路',biglink('feedback','记录问题','说出你看到的地标或选项，就能帮下一位玩家少绕一圈。','chat'));
views.help=()=>title('怎么边玩边查？','网页版　/　使用说明','直接在浏览器打开百科。复制地址栏里的完整网址，就可以分享当前条目或地图位置。',A('opening','开局指南','linebtn','compass'))
 +section('第一次使用',ol(['在电脑上把浏览器和游戏并排放。点「选出身」，对照骑士、盗贼或魔术师的建议。','按 Ctrl + K 或 / 搜索。输入「黑兔子」「飞龙」「万能钥匙」或「19 10 39」。上下键选择，回车打开，Esc 关闭。','在「开局指南」任选一条新档实走。点「下一段」逐图查看，人物对话或换层后按新的落脚点继续。','点地图标记看奖励。要查路线，先点当前位置，选「设为起点」，再点目的地。到宝箱前通常停在邻格，按提示转身调查。','点「全收集」显示拾取、出口和篝火。「仅看未收集」隐藏已勾选地点。通行条件要自己勾选，百科不会读游戏。','拖动地图平移，滚轮缩放。点过地图后可用方向键、+、− 和 0。点全屏按钮看大图，按 Esc 退出。','换网址或换浏览器之前，从「我的笔记」导出记录。分享问题时，只发反馈箱里的 TXT 或 JSON。'].map(t=>notePara(t))))
 +section('阅读范围',stack([notePara('初次游玩只显示开局内容。常规攻略开放路线和图鉴，仍会提示关键剧情。全知模式显示结局与分支。各页都有临时打开选项，离开后自动收起。'),btn('modePicker','切换阅读模式','shield')]))
 +section('资料范围',notePara('本站不需要登录。笔记和勾选保存在当前浏览器中，无法自动读取游戏进度。地图按静态地形绘制，人物、宝箱、机关、临时桥梁和演出用图层或事件标记提示。地图中的位置不代表当前一定能见到对应角色。'))
 +row([A('files','版本与来源','linebtn','file'),A('desk','我的笔记','linebtn','mark'),A('feedback','问题反馈','linebtn','chat')]);
views.sources=()=>{
 let media=isNew()?D.web.slice(-3):D.web;
 return title('资料来源','本地核对　/　公开资料','下列链接会在你点击后打开外部网站。百科的地图与实机图由本站提供。新手默认只列序章参考。',A('files','返回版本页','linebtn','file'))+stack(media.map(sourceCard),'sourceList')
};
views.files=()=>title('版本与来源','网页版 v0.3.0　/　'+D.date,'面向 Steam《BLACK SOULS》一代中文补丁版，由玩家整理，持续更新。不同汉化与平台的译名、价格和事件可能不同。')
 +stack([biglink('help','先读操作说明','半屏使用、快捷键与地图操作','compass'),biglink('sources','查看外部资料','实战视频与攻略核对','file'),biglink('support','救济穷人','给路过的旅人','ring'),biglink('feedback','本地反馈箱','把问题留给作者','chat')],'shopList')
 +pondEntry('files')
 +section('上一版的开局实测',notePara('收录 '+D.tests.images+' 张现场图与 '+fieldLegs.filter(t=>D.tests.trails[t.key]).length+' 段实走路线。修正地下牢开门、莉耶芙初遇、黑兔子初始货架与魔女之家楼梯。')+row([A('opening','看实走','chip','road'),A('fieldwork','新档实测图集','chip','pic'),A('origins','三种出身开箱对照','chip','bag'),A('dragon','一级飞龙实战','chip','sword')]))
 +section('这版收录了什么？',tabular(['内容','覆盖范围'],[['地区地图','26 个地区 · '+allM.length+' 个场景 · '+photoMap+' 张原景'],['开局','三种出身 · 四件礼物 · 三只差异宝箱'],['选择与人物',Q.length+' 组问题 · '+Q.reduce((c,q)=>c+q.options.length,0)+' 个回答 · '+Object.keys(N).length+' 人'],['图鉴',catalogKeys.length+' 个条目 · '+D.shops.length+' 处货架 · '+D.battles.length+' 份战报'],['故事与收集',endlist.length+' 个结局 · '+D.books.length+' 本童话 · '+D.ach.length+' 项 Steam 成就'],['回想与见闻',E.room.length+' 处回想索引 · '+Object.keys(Y).length+' 张现场图片']]))
 +section('哪些资料可以信到哪一步？',stack([notePara('实走、实拾和实战来自编写过程的游玩记录。事件与参数来自这一版游戏资料，用来补足未走分支。只核过事件的内容仍可能受其他条件影响。'),notePara('原景按地图地形分块绘制，不含固定玩家模型。其余 5 个位置以演出或黑底为主，提供简图或转场索引。标有「新档实走」的路线是实测脚步，转场前最后一格按事件位置补齐。自选起终点按静态地形估算，移动敌人和动态机关以游戏为准。'),notePara('在独立副本里分别建了三种出身的新档，核对四份礼物、九次开箱和序章飞龙。三种出身均有一级胜利记录。后续完整主路线仍以盗贼为例，长阶战报取自先前游玩。'),notePara('非官方玩家整理。游戏名称、画面与原作内容的权利归原权利人。本站不提供游戏程序、汉化补丁和存档。','fine')]))
 +row([A('desk','导出笔记','chip','mark'),btn('modePicker','阅读模式','shield','','chip')]);
handlers.top=()=>window.scrollTo({top:0,behavior:'instant'});


let refsIndex=[],selHit=0,filterBy='',searchKey='';
resetIndex=()=>{refsIndex=[];filterBy='';searchKey='';localSearch=''};
const searchLabel=(q)=>norm(q).replace(/鑰|钥/g,'钥').replace(/萬/g,'万').replace(/騎/g,'骑').replace(/戰/g,'战').replace(/賊/g,'贼').replace(/魔術師/g,'魔术师').replace(/魔法师/g,'魔术师').replace(/聖/g,'圣').replace(/闇/g,'暗').replace(/禮/g,'礼').replace(/黑兔商人|兔商人/g,'黑兔子').replace(/黒/g,'黑').replace(/藥/g,'药').replace(/屍/g,'尸').replace(/裝/g,'装').replace(/劑/g,'剂').replace(/術/g,'术').replace(/圖/g,'图').replace(/鑒/g,'鉴').replace(/徑/g,'径').replace(/頭/g,'头').replace(/數/g,'数').replace(/靈/g,'灵').replace(/靑/g,'青').replace(/彈/g,'弹').replace(/師/g,'师');
function constructIndex(){
 let key=[mode(),origin()].join('-');
 if(key===searchKey&&refsIndex.length)return;
 const temp=revealed;revealed='';
 try{
  let items=[];
  function add(r,n,s,c,ic,extra='',weight=0){
   if(!r||!n||blocked(r))return;
   items.push({r,n,s,c,ic,main:searchLabel(n),k:searchLabel([n,extra,s,c].join('|')),w:weight})
  }
  const starts=[
   ['opening','开局指南','第一次玩，从选出身到圣森','入门 新手村 新档 开始 出生 职业 怎么玩 流程'],
   ['fieldwork','新档实测图集','开局、开箱、地图位置与一级战斗','截图 图片 图库 实拍 新档 查图 现场 证据 实战图'],
   ['origins','骑士、盗贼与魔术师','一级属性 · 初始装备 · 差异宝箱','选出身 职业 出生 开局 奖励 法师 骑士之剑 盗贼短刀 出身宝箱'],
   ['gifts','开局礼物与序章','万能钥匙、生命戒指、糖果、女神的祝福','跳过 开局选择 赠品'],
   ['fieldwork/box','三种出身开箱实拍','三个地点，九次开箱','开箱 截图 三种出身 实拍'],
   ['dragon','开局飞龙能打赢吗？','一级实战 · 三出身、弹反与防御','飞龙 海尔凯撒 海尔凯萨 第一次 开局杀龙 序章 胜利 初见 3000 吐息 1级 一级 实战 战斗记录'],
   ['road/start','地下牢的钥匙与出口','先等演出，拿钥匙后向左两格开门','出牢 序章'],
   ['store/10-2','黑兔子 · 祈祷主','圣森中央 (17, 16) · 升级与商店','钥匙 万能钥匙 购物 升级 购买 黑兔 商人'],
   ['path','查两地走法','按出发场景和目的地找路','寻路 路径 路线规划 怎么走'],
   ['fires','篝火与传送','核对传送菜单与落脚点','火堆 营火 传送点'],
   ['desk','我的笔记','书签、勾选与导入导出','记录 收藏 备份 进度'],
   ['help','操作说明','半屏与快捷键','帮助 用法 怎么用 控制 缩放 地图操作'],
   ['sources','参考资料','外部攻略与视频','来源 参考 视频 飞龙视频'],
   ['frog','青蛙公主 · 三轮九答','人物专题 · 按当前对话查选项','王子 王子大人 346 第346位王子 宠爱 蛙姬 青蛙姬 人物专题 是的 不对 杀害 誓约 缔约 离开 相爱 等级 降级 回访 监禁 童话 解毒草 海因里希'],
   ['frog/way','污秽之沼 · 王座怎么走','从篝火出发的实走路线','青蛙公主 地图 东北 王座 走法'],
   ['frog/way/early','一级拿宠爱 · 从圣森去王座','三种出身均已实测 · 沿途有强敌','青蛙公主 1级 一级缔约 万能钥匙 锻冶场 沼泽 跳下 速取 初始 誓约'],
   ['frog/court','海因里希 · 王座旁的青蛙','人物专题 · 交谈条件','解毒草 小红帽 海因利希 青蛙 召唤'],
   ['frog/compare','青蛙公主 · 路线对照','看一次选择对收集的影响','宠爱 首领 童话 选哪一个 缔约 战败 取回魂 灵魂回响'],
   ['frog/album','青蛙公主 · 实测图集','王座与周围的对话','截图 实拍 对白'],
   ['mist','白雾条件检查','独自触摸或同伴同行','个人结局 触碰 99级 同行 罪业'],
   ['ring','莉耶芙的戒指','前置与取得位置','利芙 戒指 追加'],
   ['cell','地下室分支','按人物查后续','监禁 囚禁'] ];
  for(let [r,n,s,q]of starts)add(r,n,s,'攻略',navs[r]?.[2]||'book',q,16);
  for(let [r,n,i]of Object.values(navs))add(r,n,'前往栏目','栏目',i,r==='support'?'支持 赞助 捐助 捐赠 为爱发电':r==='feedback'?'勘误 问题 建议 纠错':r==='collect'?'全收集 清单 标记 闪光 宝箱':'',8);
  for(let a of D.roads){let [n,s]=isNew()?(roadDesc[a.key]||[]):[a.name,a.where];add('road/'+a.key,n,s,'攻略','road',isNew()?'':a.goal,7)}
  for(let z of mapPalette())add('zone/'+z.id,z.n,z.ms.length+' 个场景 · 地区整图','地区','layers',isNew()?'':z.hint,5);
  for(let mid of allM.filter(j=>viewable(M[j]))){
   let m=displayMap(M[mid]);
   add('map/'+mid,m.n,'场景 '+pad(mid,3)+' · '+m.w+' × '+m.h+' 格','地图','map',Z[m.z].n+' '+mid+' '+m.s+' '+(mid===10?'新手村 圣森 黑兔子 升级 主城':''),12);
   for(let p of m.pins){
    if(p.l.some(a=>a.encounter&&!a.alt))add(mapurl([15,15,21]),'莉耶芙 · 首次搭话','圣森北侧 (15, 21) 或 (16, 21)','地点','pin','小路 北边 歌声 妖精 召唤 花丛 不在 初见',16);
    let tags=uniq(p.l.filter(a=>!['exit','q','room','reward','npc','enemy','shelf'].includes(a.t)).map(v=>v.n));
    if(!tags.length)continue;
    let spot=[mid,p.x,p.y],title=tags.join(' / '),extra=p.l.map(a=>a.perOrigin?'出身宝箱':a.tag).filter(Boolean).join(' ');
    add(mapurl(spot),title,gps(spot),'地点','pin',extra+' '+Z[m.z].n,2)
   }
  }
  for(let w of faceList())add('person/'+w,w,faceText(w),'人物','person',isNew()?newFaces[w]?.[1]:N[w].alias,11);
  for(let k of validCatalog()){
   let v=T[k],s=shortSpecs(k);
   add('item/'+k,v.n,s,'图鉴',cats[k[0]][1],[k,v.g,isNew()?'':v.alias,v.d||''].join(' '),k[0]==='e'?4:10);
  }
  for(let q of availableQs())add('q/'+q.id,qTitle(q)+' · '+fixedTitle(optsText(q),43),gps(q.at),'选择','choice',[q.ask,optsText(q),q.who].join(' '));
  if(!isNew()){
   for(let a of D.shops)add('store/'+a.id,a.n,M[a.p[0]].n,'商店','shop',a.ls.map(([k])=>bname(k)).join(' '));
   for(let a of D.battles)add('fight/'+a.id,a.name,M[a.m].n+' · Lv. '+a.level,'战报','helm');
   for(let a of D.books)add('tale/'+a.id,a.title,'书位 '+a.shelf+' · '+M[a.m].n,'童话','book',a.alias,8);
  }
  if(isOpen()){
   for(let e of endlist)add('ending/'+e.id,endName(e),e.title,'结局','fog',e.summary);
   for(let a of D.ach)add('ach/'+a.code,a.n,a.d,'成就','award',a.code);
   for(let a of E.room)add('room/'+a.id,a.who,'回想编号 '+a.id,'回想','room');
   for(let a of D.recs)add('dialog/'+a.id,a.name,a.label,'对白','chat',a.summary);
   for(let a of D.prison)add('cell/'+a.id,a.n+' · 地下室','前置与后果','选择','cell','监禁 囚禁 进入地下室');
  }
  let exposed=new Set();refsIndex=items.filter(t=>{if(exposed.has(t.r))return false;exposed.add(t.r);return true});searchKey=key
 }finally{revealed=temp}
}
function searchShow(q=''){
 constructIndex();localSearch=q;
 let term=searchLabel(q),words=q.trim().split(/\s+/g).map(searchLabel).filter(Boolean),hits=[],p=q.trim().match(/^#?(?:map|地图|场景)?[\/\s]*(\d{1,3})[\/\s，,（(]+(\d+)[\/\s，,]+(\d+)[）)]?$/i);
 let exact=q.trim().match(/^(?:#|地图|场景|map)?\s*(\d{1,3})$/i);
 let coord=p&&M[+p[1]]&&blocked('map/'+Number(p[1]))===0&&within(M[+p[1]],+p[2],+p[3]);
 if(coord){
  let loc=p.slice(1).map(Number);hits=[{n:gps(loc),r:mapurl(loc),ic:'target',c:'地图',s:'直接定位到这一格',score:500}]
 }
 if(term){
  for(let t of refsIndex){
   let direct=exact&&t.r==='map/'+(+exact[1]);
   let alias=({一级缔约:'frog/way/early',一级拿宠爱:'frog/way/early',灵魂回响:'frog/compare',青蛙公主:'frog',蛙姬:'frog',王子:'frog',王子大人:'frog',346:'frog',第346位王子:'frog',青蛙姬:'frog',海因里希:'frog/court',海因利希:'frog/court',飞龙:'dragon',龙:'dragon',杀龙:'dragon',海尔凯撒:'dragon',序章飞龙:'dragon',第一次飞龙:'dragon',黑兔子:'store/10-2',黑兔:'store/10-2',钥匙:'item/i47',出身:'origins',职业:'origins',法师:'origins',魔术师:'origins',骑士:'origins',盗贼:'origins',宝箱:'origins',新手村:'opening',进入圣森:'opening',地下牢:'map/98',仓库:'map/23',牧场:'road/pasture',女巫之家:'map/21',魔女之家:'map/21',圣森:'map/10',地图:'world',截图:'fieldwork',图集:'fieldwork',开箱:'fieldwork/box',飞龙剑:'item/w255',莉耶芙:'person/莉耶芙',妖精:'person/莉耶芙',楼梯:'map/22/28/21',牢门:'map/98/54/8',冰松脂:'item/i33',万能钥匙:'item/i47'})[term]===t.r;
   if(!alias&&!direct&&!t.k.includes(term)&&!(words.length>1&&words.every(w=>t.k.includes(w))))continue;
   let score=(alias?325:direct?300:t.main===term?200:t.main.startsWith(term)?110:t.main.includes(term)?80:t.k.includes(term)?25:10)+t.w-(t.r.startsWith('item/w')&&T[t.r.slice(5)]?.prev&&!t.main.includes(term+'+')&&!term.includes('+')?60:0);
   hits.push({...t,score})
  }
  hits.sort((a,b)=>b.score-a.score||a.n.length-b.n.length)
 }else{
  hits=['opening','origins','gifts','dragon','store/10-2','map/10','map/19','path','collect','desk'].map(r=>refsIndex.find(t=>t.r===r)).filter(Boolean)
 }
 let cats_=uniq(hits.map(v=>v.c));
 if(!cats_.includes(filterBy)||!term)filterBy='';
 let active=hits.filter(t=>!filterBy||t.c===filterBy);
 selHit=0;
 let cap=term?'找到 '+active.length+' 条'+(active.length>50?'，先显示前 50 条':''):'常用入口';
 let filters=cats_.length>1&&term?stack(['',...cats_].map(v=>btn('findFacet',v||'全部','',v,'chip'+(filterBy===v?' activated':''))),'findCategories'):'';
 $('#findResults').innerHTML=`<div class="spread findCaption"><div class="findlabel">${cap}</div><small>${modes[mode()]} · ↑ ↓ 选择</small></div>${filters}${active.length?active.slice(0,50).map(hitLink).join(''):none('当前阅读范围没有找到。试试其他名称、场景编号或更大的阅读范围。')}${mode()<2?btn('findMode','调整阅读范围','shield','','chip'):''}`;
 $('#findResults').scrollTop=0
}
function openSearch(){
 hideNav();finder.innerHTML=`<div class="finderTop">${I('search',21)}<input type="search" id="findInput" autocomplete="off" maxlength="120" aria-label="搜索百科" placeholder="人物、物品、问句或地图坐标" value="${h(localSearch)}">${iconBtn('findClose','close','关闭搜索')}</div><div id="findResults"></div>`;
 finder.showModal();searchShow(localSearch);$('#findInput').focus();$('#findInput').select()
}
handlers.search=openSearch;handlers.findClose=()=>finder.close();
handlers.findFacet=v=>{filterBy=v;searchShow(localSearch);$('#findInput').focus()};
handlers.findMode=()=>{finder.close();handlers.modePicker()};
function presentPic(id,list=[]){
 if(!Y[id])return flash('当前版本未收录这张图');
 if(layer.open)layer.close();if(finder.open)finder.close();
 activePics=uniq(list.includes(id)?list.filter(t=>Y[t]):[id]);pictureIndex=activePics.indexOf(id);
 let a=Y[id],group=activePics.length>1;
 viewer.innerHTML=`<div class="viewHead"><strong class="grow">${h(a.c)}</strong>${group?badge((pictureIndex+1)+' / '+activePics.length):''}${iconBtn('zoomPic','zoom','原始尺寸')}${iconBtn('closePic','close','关闭图片')}</div><div class="viewImg">${group?iconBtn('prevPic','back','上一张'):''}<button type="button" data-act="zoomPic" class="viewCanvas" aria-label="切换原始尺寸">${img(id,'',true)}</button>${group?iconBtn('nextPic','right','下一张'):''}</div><div class="viewMeta"><span>单击图片切换原始大小${group?' · 方向键翻页':''}</span>${M[a.m]&&viewable(M[a.m])?loc(a.m):''}</div>`;
 if(!viewer.open)viewer.showModal()
}
function shotGroup(v){
 let set=E.frog.groups.find(g=>g.includes(v));if(set)return set.slice(1);
 let groups=[[5001,5002,5003,5004,5005,5006],[5010,5011,5012,5013,5014,5015],[5030,5031],[5032,5036],[5034,5037,5035],E.rabbit,E.exchange.map(a=>a.photo),[5024,5025,5044,5043,5026],...D.chests.map(c=>c.tests.map(a=>a[1]))];
 return groups.find(a=>a.includes(v))||[]
}
handlers.pic=v=>presentPic(+v,shotGroup(+v));
handlers.prevPic=()=>presentPic(activePics[(pictureIndex+activePics.length-1)%activePics.length],activePics);
handlers.nextPic=()=>presentPic(activePics[(pictureIndex+1)%activePics.length],activePics);
handlers.closePic=()=>viewer.close();
handlers.zoomPic=()=>$('.viewCanvas',viewer)?.classList.toggle('native');


// Person dossier. The reader selects an observed state, never a game save.
const Pond=E.frog,pondStage=Pond.stages;
const pondTabs=[['round','对话分支','choice'],['way','怎么走','road'],['compare','路线与奖励','ring'],['court','人物与后续','person'],['album','实测档案','pic']];
const pondFields=['等级','持有魂','宠爱','童话','绿色灵魂','魔姬进度','罪业'];
// A temporary reveal unlocks this dossier, but only full reading shows every outcome at once.
const pondFull=()=>mode()===2;
const pondCount=()=>Pond.groups.reduce((s,g)=>s+g.length-1,0);
const pondIndex=()=>['frog','person'].includes(kind)&&!!$('#pondBook',main);
const pondStageRef=i=>'frog/round'+(i+1);
const pondTrack=(k,i=0)=>trackHref(Pond.trails[k][i]);
let pondPage={},pondSeen=new Set();
function pondTitlePart(){
 let {tab,stage,pick}=pondPage,place=pondTabs.find(t=>t[0]===tab);
 if(tab==='way'&&pondPage.early)return ' · 一级去王座';
 return ' · '+(tab==='round'?pondStage[stage].n+(pick>=0?' / '+pondStage[stage].choices[pick].label:''):place?.[1]||'人物专题')
}
function pondEntry(where){
 const first=isNew(),home=where==='home',title=first?'人物专题 · 试读第一篇':'青蛙公主';
 const hint=first?'后续地区与关键选择默认收起':(home?'看你面前的三个选项，查下一步':'污秽之沼 · 相遇、三轮对话与收集路线');
 if(where==='files')return section('本版新增人物专题',notePara('按眼前的问句查选项，按想要的奖励选路线。收录三轮九答、附近人物的两个选项、'+pondCount()+' 张实机图和 15 段实走路线。可给某次回答单独写笔记或反馈。')+pondEntry('about'));
 const small=first?'阅读提示':where==='road'?'从篝火走':'打开专题';
 const link=where==='road'?'frog/way':'frog';
 return rootUrl(link,`<span class="pondLeaf">${I(first?'shield':'choice',21)}</span><span class="pondPromoTitle">${!first?'<small>人物专题　01</small>':''}<b>${h(title)}</b></span><span class="pondPromoNote">${h(hint)}</span><span class="pondRead">${h(small)} ${I('arrow',16)}</span>`,'pondPromo '+(home?'onHome':'')+(first?' guardedPromo':''))
}
function pondRelated(where='round'){
 let t=pondTabs.find(e=>e[0]===where)?.[1]||pondStage[Number(where.slice(-1))-1]?.n||'对话分支';
 return biglink('frog/'+where,'青蛙公主 · '+t,'查看实测记录、选项与下一步','choice')
}
function pondLeg(f,t,active){
 if(!active)return row([A(trackHref(t),'改看沼泽实走','chip','road')]);
 let next=t.i+1<t.count?trailTo(t.key,t.i+1,'走到王座'):A('frog','看王座对话','chip','choice');
 const back=t.i?trailTo(t.key,t.i-1,'上一段'):A('frog/way','回到走法','chip','back');
 return `<div class="fieldNav"><div class="spread"><small>沼泽实走 · ${h(trailNames[t.key])}</small><b>${t.i+1} / ${t.count}</b></div><strong>${h(t.n)} · ${t.p.length-1} 步</strong>${notePara(t.tip,'fine')}${row([back,next])}</div>`
}
function pondEarlyNav(t,active){
 if(!active)return row([A(trackHref(t),'改看一级实走','chip','road')]);
 if(t.key==='powder'){
  const next=t.i+1<t.count?trailTo(t.key,t.i+1,'下一段'):trailTo('early',1,'下一段 · 开铁门');
  const back=t.i?trailTo(t.key,t.i-1,'上一段'):A('frog/way/early','回到走法','chip','back');
  return `<div class="fieldNav"><div class="spread"><small>一级实走 · 可选补给</small><b>${t.i+1} / ${t.count}</b></div><strong>${h(t.n)}</strong>${notePara(t.tip,'fine')}${row([back,next,item('i18')])}</div>`
 }
 const next=t.i+1<t.count?trailTo(t.key,t.i+1,'下一段','chip'):A('frog/round1','看王座对话','chip','choice');
 const back=t.i?trailTo(t.key,t.i-1,'上一段'):A('frog/way/early','回到走法','chip','back');
 const more=t.i===1?trailTo('east',0,'牧场捡钥匙'):t.i===5?shot(6181,'看起跳点'):t.i===6?shot(6182,'看落点'):A('frog/way/early','全部九段','chip','road');
 return `<div class="fieldNav"><div class="spread"><small>一级实走 · 进阶路线</small><b>${t.i+1} / ${t.count}</b></div><strong>${h(t.n)}</strong>${notePara(t.tip,'fine')}${row([back,next,more])}</div>`
}
function pondSpot(a,f){
 if(f.m.id!==82||isNew())return '';
 if(a.t==='npc'&&a.n==='青蛙公主')return notePara('站在（214，17）朝上交谈。若想保留所有选择，先在这里另存。','fine')+row([A('frog','三轮对话实测','chip','choice'),shot(6106,'看站位'),trailTo('throne',0,'从篝火走')]);
 if(a.t==='npc'&&a.n==='赠送解毒草的青蛙')return notePara('在王座左下方，先找他说话。','fine')+row([A('frog/court','海因里希的条件','chip','person'),shot(6105,'看站位'),trailTo('court',0,'从篝火走')]);
 if(a.t==='move'&&a.jump?.join()==='140,16')return row([shot(6181,'白圈站位'),shot(6182,'跳落位置'),trailTo('early',6,'落地后怎么走')]);
 if(a.t==='fire')return row([trailTo('court',0,'先找海因里希'),trailTo('throne',0,'直达王座')]);
 return ''
}
function pondHerb(a){
 return details(a.n,notePara(a.paths[0].text)+row([...(a.proof||[]).map(n=>shot(n,({6151:'离开',6152:'再谈可召唤',6153:'认出旧识',6154:'送药',6155:'背包提示',6156:'告别'})[n])),item('i4')]),pondFull(),'已实测')
}
function pondShort(a,st){
 let v=st.choices.find(o=>o.label===a.n),index=pondStage.indexOf(st);
 let links=[...v.photos.map((p,j)=>shot(p,['选项实拍','结果画面','后续画面','战后王座'][j])),...v.refs.map(k=>item(k))];
 if(v.next>=0&&v.next!==index)links.push(A(pondStageRef(v.next),'再交谈 · '+pondStage[v.next].n,'chip','arrow'));
 return details(a.n,notePara(v.body)+row(links),pondFull(),'已实测')
}
function pondLabel(name){
 const kind={'已实测':'seen','游戏事件':'data','待复验':'later','先存档':'risk','未验证':'later'}[name]||'data';
 return `<span class="pondBadge ${kind}">${h(name)}</span>`
}
const pondPic=(n,desc='')=>`<figure class="pondFig">${photo(n)}<figcaption>${h(desc||Y[n].c)}</figcaption></figure>`;
const pondSet=(ls,extra='')=>stack(ls.map(n=>pondPic(n)),'proofset pondSet '+extra);
function pondTabBtn(tab,txt,ic='',cl='chip'){
 return btn('pondTab',txt,ic,tab,cl)
}
function pondHeader(){
 let cur=pondPage.tab;
 return `<div class="pondTitle"><div><div class="pondKicker">人物志 <span>01</span><i></i> 污秽之沼</div><h1>青蛙公主</h1></div>
 <div class="pondHeadTools">${pos([82,214,16],'王座地图','linebtn')}${favbutton()}${noteButton()}</div></div>
 <nav class="pondTabs" aria-label="青蛙公主专题">${pondTabs.map(([k,n,c])=>`<button type="button" data-act="pondTab" data-v="${k}" aria-pressed="${cur===k}">${I(c,16)}<span>${h(n)}</span></button>`).join('')}</nav>`
}
function pondStages(){
 let {stage}=pondPage;
 return `<div class="pondStages" role="group" aria-label="当前对话阶段">${pondStage.map((v,i)=>`<button type="button" data-act="pondStage" data-v="${i}" aria-pressed="${stage===i}"><i>${pad(i+1)}</i><span>${h(v.n)}</span></button>`).join('')}</div>`
}
function pondStats(z,all=false){
 let formatted=pondFields.map((t,i)=>{
  const from=z.before[i],to=z.after[i],diff=to-from;
  if(!all&&!diff&&![0,2,3].includes(i))return '';
  let value=diff?`${fmt(from)} <i>→</i> <b>${fmt(to)}</b>`:fmt(to)+` <small>不变</small>`;
  return `<div class="${diff>0?'gain':diff<0?'cost':''}"><dt>${t}</dt><dd>${value}</dd></div>`
 }).join('');
 return `<dl class="pondStats">${formatted}</dl>`
}
function pondOutcome(z){
 let {pick,stage}=pondPage;
 let actions=[];
 if(z.next!==-1){
  if(z.next!==stage)actions.push(btn('pondStage','再交谈 · '+pondStage[z.next].n,'arrow',z.next,'goldbtn'));
  else actions.push(btn('pondStage','再看这轮选项','back',stage,'linebtn'))
 }else actions.push(pondTabBtn('compare','查战斗与掉落','sword','linebtn'));
 if(stage===1&&pick===0)actions.unshift(A('frog/way/early','一级也能拿吗？','linebtn','road'));
 if(stage===2&&pick===0)actions.unshift(pondTabBtn('album','连续降级记录','file','linebtn'));
 if(z.battle)actions.push(btn('pondLoss','战败后怎么办','back','','linebtn'));
 if(z.battle||stage===1&&pick===0)actions.push(pondTabBtn('court','哪些事要先做','person','linebtn'));
 const extra=z.battle?'战胜后无法再看公主的后期回访，也不能找海因里希领药。':stage===2&&pick===0?'想保住等级，选「离开」即可。':stage===1&&pick===0?'如果还要做王座旁的支线，先别急着开战。':'';
 return `<section class="pondOutcome" aria-live="polite"><div class="pondResultHead">${pondLabel('已实测')}<h3>${h(z.title)}</h3></div>
 <p>${h(z.body)}</p>${pondStats(z)}
 <div class="pondFootnote">${z.battle?'战胜后 · 已戴贪婪银蛇戒指':'同档对照 · 仅本次交谈'}${extra?'　'+h(extra):''}</div>
 ${row(actions)}<div class="pondPhotoLinks">${z.photos.map((n,i)=>shot(n,['选中时','回应或结果','后续画面','战后王座'][i])).join('')}</div></section>`
}
function pondRound(){
 let {stage,pick}=pondPage,v=pondStage[stage],z=v?.choices[pick],open=pondFull(),menu=z?z.photos[0]:v.choices[0].photos[0];
 let lead=['第一次见面，站在王座正下方，朝上交谈。','第一轮已答「是的」。对话会结束，再按一次确认。','已经缔约。若听到一段单独的对白，等说完再交谈。'][stage];
 let note=['想留住所有机会，先另存。','想暂时搁置，选「离开」。','想留在当前进度，可以选择「离开」。'][stage];
 const buttons=v.choices.map((o,i)=>`<button type="button" class="pondAnswer" data-act="pondPick" data-v="${i}" aria-pressed="${pick===i}"><span class="pondOption">${h(o.label)}</span><small>${open?h(o.title):pondSeen.has(stage+'-'+i)?'已查看':'查看后果'}</small>${I('right',16)}</button>`).join('');
 let preview=`<figure class="pondPreview">${photo(menu)}<figcaption><span>${I('pic',15)} ${z?'当前选项 · '+h(z.label):'对话原图'}</span><small>点击放大</small></figcaption></figure>`;
 let empty=`<div class="pondHint">${I('shield',18)}<div><b>选一项，单独查看后果</b><p>${h(note)}只在百科里预览，不读取游戏进度。</p></div></div>`;
 return `<div class="pondIntro"><span>按游戏里看到的问句，选择对应的一轮。</span><span class="pondVerified">${I('check',16)} 三轮九答均已实测</span></div>
 ${pondStages()}<div class="pondGrid"><div class="pondAsk"><div class="pondSpeaker">青蛙公主</div><h2>「${h(v.prompt)}」</h2>
 <p class="pondLead">${h(lead)}</p><div class="pondAnswers">${buttons}</div>${z?pondOutcome(z):empty}</div>
 <aside class="pondAside">${preview}
 <div class="pondOptLine">${pondTabBtn('way','篝火到王座','road')}${pondTabBtn('compare','我该怎么选','ring')}${A('q/'+v.id,'这一轮的回答','chip','choice')}</div>
 <p class="fine">${open?'数字取自同一分支的前后记录。切换选项时独立对照，不累计代价。':'其他选项的后果仍会收起。页面内可切换阶段，对照不同的「杀害」和「离开」。'}</p></aside></div>`
}
function pondFold(t,body,cap='',auto=false){
 return details(t,body,auto||pondFull(),cap)
}
function pondLowStats(){
 return tabular(['出身','到王座时 HP','持有魂','等级','宠爱','魔姬进度'],Pond.low.map(o=>[o.job,o.hp+' / 386',fmt(o.cash),'1 → '+o.level,'0 → '+o.ring,'0 → '+o.story]),'nwrap pondTable')
}
function pondEarly(){
 const list=Pond.trails.early;
 return `<div class="pondIntro"><span>从圣森出发，带一把万能钥匙。已到沼泽篝火可以直接走常规路线。</span>${pondTabBtn('way','篝火走法','back')}</div>`
 +section('一级也可以拿到宠爱',stack([
  notePara('骑士、盗贼、魔术师都在 1 级首次缔约成功。开局选万能钥匙、跳过序章，到王座先答「是的」，再谈选「缔结誓约」。游戏仍显示降级提示，实际等级保持 1，戒指入包。再次交谈选「离开」。'),
  row([shot(6183,'降级提示'),shot(6184,'再谈的菜单'),A('frog/round2/1','高等级对照','chip','choice'),item('a105')]),
  pondLowStats(),
  notePara('这三次都避开了战斗。另几次在墓地街或跳台下方遇敌，一级时很容易被打倒。建议先存档。表中生命值来自各自成功的那一次。','fine'),
  pondFold('拿完戒指怎么回去？先备好归还骨粉',stack([
   notePara('骨粉会送你回到上次休息的篝火。另用一级盗贼实测，开局跳过序章后，先从圣森中央（17，0）去北侧，在（26，11）朝上调查闪光，免费取 5 份。沿右路来回避开了中间的初遇。'),
   notePara('这次途中没有在别处休息。缔约后选「离开」，进道具菜单使用一次归还骨粉，回到圣森中央（15，16）。剩 4 份，宠爱仍有 1 枚，生命仍为 102。若在其他篝火休息过，落点会变。'),
   row([pos([10,17,0],'先到北口'),trailTo('powder',0,'取骨粉'),trailTo('powder',1,'回中央'),trailTo('powder',2,'去锻冶场'),item('i18')])
  ]),'可选补给 · 来回实测')
 ]),pondLabel('已实测'))
 +section('从圣森到王座 · 九段实走',stack([
  notePara('地图跟随一级盗贼这一次的路线。墓地街踩了 12 个伤害格，沼泽踩了 264 个，生命值从 386 降到 110。遇到巡逻敌人时，宁可等它走开。'),
  stack(list.map((t,i)=>rootUrl(trackHref(t),`<small>${pad(i+1)}</small><span><b>${h(t.n)}</b><small>${h(M[t.m].n)} · (${coordPair(t.p[0])}) → (${coordPair(t.d)})${t.harm?' · '+t.harm+' 个伤害格':''}</small></span>${I('right',15)}`,'stageRow')),'stages pondEarlyList'),
  notePara('朝相邻格开门或对话时，地图会指到目标旁边。换图及跳跃前最后一格按触发事件补齐，下一段从实际落点起步。','fine')
 ]))
 +section('高台白圈在哪里？',pondSet([6181,6182],'two')+row([trailTo('early',5,'走到白圈'),trailTo('early',6,'跳到下层后'),A('frog/round1','王座选项','chip','choice')]))
}
function pondWay(){
 if(pondPage.early)return pondEarly();
 return `<div class="pondIntro"><span>从污秽之沼篝火南侧（173，80）出发。两条路线都走过，会踩到伤害格。</span>${pondLabel('已实测')}</div>`
 +`<div class="pondRoutes">
  <section>${pondPic(6105,'站在（211，19）朝上，正前方是海因里希。')}<div><h2>先找海因里希</h2>
  <p>从篝火走 111 步。聊完向右 3 格，再向上 2 格。全程 116 步，踩到 81 个伤害格。青蛙挡路时等它走开。</p>
  ${row([trailTo('court',0,'篝火 → 海因里希','linebtn'),trailTo('court',1,'再去王座')])}</div></section>
  <section>${pondPic(6106,'站在（214，17）朝上，调查紫色王座。')}<div><h2>直达王座</h2>
  <p>从篝火走 116 步到东北角，踩到 85 个伤害格。王座在（214，16），先留一份交谈前的存档。</p>
  ${row([trailTo('throne',0,'篝火 → 王座','linebtn'),pondTabBtn('round','查看选项','choice')])}</div></section></div>`
 +section('还没点亮篝火？',stack([
   notePara('从墓地街屋外（0，78）进入大桥下层。抵达（88，32）后往西南走，到（84，39）换图，进入沼泽东侧（174，10）。这条入口不用跳桥。'),
   row([A('path/marsh','墓地街经大桥入沼泽','linebtn','road'),A('road/marsh','从断栏到西岸','chip','book'),A('fires/82','查篝火与传送','chip','fire')]),
   notePara('到沼泽东侧后，沿高台向西到（140，11），向下踩白圈，落到（140，16）。下层有强敌。另选起点或勾选「少走伤害格」后，地图会按地形重新估算。','fine')
  ,row([A('frog/way/early','进阶 · 从圣森一级走到王座','linebtn','road'),shot(6181,'白圈在哪'),shot(6182,'落地站位')])
 ]),pondLabel('已实测'))
 +section('沿途认路',pondSet([6101,6102,6103,6104],'four')+row([pos([82,173,79],'篝火坐标'),pos([82,211,18],'海因里希'),pos([82,214,16],'王座坐标')]))
}
function pondCompared(){
 const v=pondStage;
 const labels=[['只答「是的」',0,0],['缔约前离开',1,2],['直接打赢',0,1],['认下身份后打赢',1,1],['缔约后保留王座',1,0],['缔约后再战胜',2,1],['缔约后再选一次相爱',2,0]];
 return tabular(['所走分支','等级','宠爱','童话','绿魂','魔姬进度','可回访'],labels.map(([name,i,j])=>{
  let z=v[i].choices[j],a=z.after;
  return [btn('pondInspect',name,'',[i,j].join(','),'textLink'),a[0],a[2]?'有':'无',a[3]?'有':'无',a[4],a[5],z.battle?'否':'是']
 }),'nwrap pondTable')+notePara('同一份初见档，237 级、6 颗绿色灵魂、魔姬进度 2。此表把不同读档放在一起，不能逐行累加。点击分支名查看证据。','fine')
}
function pondChain(){
 const v=Pond.chain;
 const steps=[
  ['先去王座左下方','等小红帽回到圣森且仍存活。找海因里希，选「召唤小红帽」。再谈不会重复送药。','解毒草 '+v.herb.join(' → '),[trailTo('court',0,'从篝火走'),shot(6155,'赠药现场'),A('q/q5-11-2-31','小红帽的条件','chip','person')]],
  ['拿戒指，先让公主留下','初见答「是的」，重新交谈选「缔结誓约」。现在可以离开，不必再选「相爱」。','等级 '+v.lv.join(' → '),[btn('pondInspect','看缔约选项','choice','1,0','chip'),item('a105')]],
  ['战后回沼泽，听她说完','这次先处理了人鱼公主和帝国沿途事件，放过拉贝尔，击败仙度瑞拉。没有碰白雾，用归还骨粉回篝火后传送到沼泽。跟青蛙公主说话，先听到六段对白，再交谈才出现第三轮菜单。','本次先选「离开」',[item('i18'),shot(6161,'从第一句看'),shot(6167,'恢复选项')]],
  ['在这里决定是否保留王座','想留住她，停在上一步。要收齐童话，建议先另存，再谈选「杀害」并获胜。公主和周围五只青蛙会消失，已扣的等级不会返还。','宠爱 × '+v.ring+'，童话 × 1，绿色灵魂 +'+v.green,[btn('pondInspect','看战胜结果','sword','2,1','chip'),shot(6136,'战后王座')]],
  ['检查回想入口','从圣森进入回想房间。实测在（18，23）朝左调查第 76 项，战胜公主后仍有「是／否」选项。','选「否」退出，未播放',[A('room/76','回想索引','chip','room'),pos([112,17,23],'入口位置')]],
  ['到图书室外厅还书','传送到不思议之国，进爱丽丝的图书室外厅，站在（13，12）朝上调查第 31 个书位。再次调查，已还书数仍是 '+v.again+'。','背包 '+v.tale.join(' → ')+'，已还书 '+v.shelf.join(' → '),[A('tale/298','这本童话','chip','shelf'),pos([101,13,11],'书架位置')]]
 ];
 const list=steps.map(([title,desc,result,links],i)=>`<li><span class="pondSeq">${pad(i+1)}</span><div><h3>${h(title)}</h3>${notePara(desc)}<strong>${h(result)}</strong>${row(links)}</div></li>`).join('');
 return `<div class="pondSequence">${pondFold('领药、缔约、听完特别对白后再取书',notePara('这六步在同一次游玩里完成，中途没有读档。后期事件按本次实际顺序记录，沿途的其他选择不一定都是触发条件。','fine')+'<ol class="pondWalk">'+list+'</ol>','同档走通 · 含后期剧情')}</div>`
}
function pondCompare(){
 const routes=[
  ['想留着以后再选','第一轮答「是的」，再聊选「离开」。','这样能保留第二轮。别为了礼貌答「不对」，那个回答会直接开战。',1,2],
  ['想要宠爱，也要童话','先「是的」，再「缔结誓约」。','戒指到手后可以先去处理周围的事。回来选「杀害」并获胜，戒指保留，等级不会退还。',2,1],
  ['只要童话和成就','初见答「不对」或「杀害」并获胜。','还能在认下王子身份后、缔约前开战。三条路都不降级，都会错过戒指。',0,1],
  ['想让公主留在王座','缔约后回访选「离开」。','能保留戒指与回访，无法同时拿到击败奖励。再选「相爱」只会继续扣等级。',2,2]
 ];
 return `<div class="pondIntro"><span>先看自己想拿什么。奖励按战胜结算，战败与取回魂可在下方查。</span>${pondLabel('已实测')}</div>`
 +pondChain()
 +stack(routes.map(([title_,s,d,i,j])=>pondFold(title_,`<p><b>${h(s)}</b></p><p>${h(d)}</p>`+btn('pondInspect','看对应选项','choice',[i,j].join(','),'chip'),'查看走法')),'pondGoals')
 +`<div class="pondDefeat">${pondFold('战败后，还能换一个回答吗？',stack([
  notePara('能。初见选「不对」或「杀害」、认下王子后选「杀害」、缔约后选「杀害」，四次战败都回到开战前那一轮的菜单。已经缔约就仍是第三轮，战败不会把这次誓约撤销。'),
  notePara('这四次最后休息的地点都是沼泽篝火。战败后在（173，80）醒来，持有魂变成 0，等级和已得的宠爱不变，没有拿到童话或绿色灵魂。'),
  notePara('沿直达路线回（214，17）朝上，第一次确认触发「灵魂回响」，取回 '+fmt(Pond.loss.amount)+' 魂。再按一次才看到对话选项。实测途中没有再次阵亡。'),
  row([shot(6171,'看灵魂回响'),trailTo('throne',0,'从篝火回王座'),...Pond.loss.tested.map(([i,j])=>btn('pondInspect','第'+(i+1)+'轮 · '+pondStage[i].choices[j].label,'',i+','+j,'chip'))])
 ]),'四种开战方式均实测')} </div>`
 +section('按结果对照',pondFold('持有物、等级和回访',pondCompared(),'同档分支'))
 +section('物品与战斗',stack([
  pondFold('青蛙公主的宠爱',notePara('戒指会使运降低 100。攻击时对毒、沉默、混乱、黑暗、手封分别有 50% 的附加效果，敌方抗性仍会影响结果。没有额外掉落或重复领取的记录。')+row([item('a105'),A('frog/way/early','一级拿戒指','chip','road'),shot(6123,'第 346 位王子'),pondTabBtn('album','降级记录','file')]),'装备数据'),
  pondFold('应对王座战',stack([
   notePara('开场是青蛙公主 32,000 HP、贤者 10,500 HP、战士 9,500 HP。三者冰伤害倍率都是 2，毒无效。能集火就先压公主，扛不住三人的攻势时先清随从。'),
   notePara('事件在公主 HP 不高于 30% 时安排变身，变化后仍弱冰。变身把生命上限从 32,000 改为 22,000。实测一次变身前后都是 '+fmt(Pond.forms[0])+' HP，另一次当时已经是 0 HP，两次都没有回满。'),
   pondSet([6191,6192],'two'),
   notePara('四条开战分支各复走一次，用「冰结的魔弹」分别施放 '+Pond.cast.join('、')+' 次获胜。角色为 207 或 237 级，低等级不能照搬次数。'),
   row([item('s142'),item('e131'),item('e132'),item('e133'),item('e211','变化后'),A('fight/014320','69 级首轮战报','chip','sword')])
   ,notePara('旧战报来自此前几次游玩，可单独查看用过的招式。本次的冰魔法次数按四种开战入口分别统计。','fine'),
   row([A('fight/l19167','初见不对','chip','sword'),A('fight/l19192','初见杀害','chip','sword'),A('fight/l19140','缔约后再战','chip','sword')])
  ]),'实战与事件'),
  pondFold('打赢给什么？',stack([
   notePara('掉落童话【青蛙公主】和两颗绿色灵魂。王座战基础 60,000 魂，贤者和战士各 0。实测戴着贪婪银蛇戒指，所以从 916,010 增至 1,036,010，实际增加 120,000。'),
   row([item('i298'),item('i9'),item('a87'),shot(6125,'战利品画面'),A('ach/KAERU','成就 · 青蛙公主','chip','award')]),
   notePara('成就条件是击败她，先前正式游玩已取得。独立复走只核对战斗和背包，不连接 Steam。','fine')
  ]),'战利品与成就')
 ]))
}
function pondCourt(){
 return `<div class="pondIntro"><span>先问王座左下方的青蛙，再决定怎样处理公主。</span>${trailTo('court',0,'从篝火走')}</div>`
 +stack([
  `<section class="pondWitness"><div>${pondPic(6141,'听到「迈着轻快的脚步……」，就是他。')}</div><div>
  <div class="pondResultHead"><h2>海因里希</h2>${pondLabel('已实测')}</div>
  <p>王座左下方（211，18）。小红帽还没回圣森时，缔约前后都只有一句开场白。等她回到圣森，再找他说话，就能看到「离开」和「召唤小红帽」。</p>
  ${row([pos([82,211,18],'定位海因里希'),npclink('小红帽'),A('q/q82-61-1-6','查看原选项','chip','choice')])}</div></section>`,
  pondFold('如何让第二个选项出现？',stack([
   row([pondLabel('已实测'),pondLabel('游戏事件')]),
   notePara('小红帽回到圣森且仍存活时，趁公主还在，去王座左下角找海因里希。实测不用先回答王子的问题。战胜公主后，海因里希和另外四只青蛙一起消失。'),
   notePara('先选「离开」，立刻再谈仍能召唤。选「召唤小红帽」时，她认出这位旧识。他担心她受不了沼泽的毒气，送来解毒草 × 10。'),
   notePara('背包实测 12 → 22。领完再次交谈，只听到开场白，背包仍是 22。'),
   pondSet([6151,6152,6153,6154,6155,6156]),
   row([item('i4'),A('q/q5-11-2-31','小红帽回圣森的条件','chip','person')])
  ]),'两项均实测'),
  pondFold('缔约后，岛上的青蛙改口了',notePara('它们会四处走，按对白辨认更可靠。一只先替公主发愁，后来庆幸王子终于出现。另一只原本只喊「人类」，后来催你去结婚。')+pondSet([6142,6143,6144,6145],'four'),'前后四图')
 ])+section('会影响哪些路线？',stack([
  pondFold('白雪公主的委托',stack([
   notePara('白雪城地下室（23，5）报告「将三人杀掉了」时，会检查人鱼公主、青蛙公主和长发公主是否都已死亡。任一条件不满足就转入战斗。只缔约能加魔姬进度，但不能代替这次检查。'),
   row([A('q/q53-5-3-6','查看报告选项','chip','choice'),npclink('白雪公主'),pos([53,23,5],'地下室')])
  ]),'游戏事件'),
  pondFold('王座上的特别回访',stack([
   row([pondLabel('已实测'),pos([93,14,7],'女王之间')]),
   notePara('测试时已经缔约，公主仍在王座。击败仙度瑞拉后，没有触碰白雾，用归还骨粉回到篝火，再传送到污秽之沼。'),
   notePara('第一次交谈只听到这段话，公主没有提出选择。等谈话结束再按一次确认，才会回到第三轮。若还想亲眼看到这里，先别打王座战。'),
   details('六段对白原文',stack(Pond.late.map(t=>notePara(t)),'pondLines'),pondFull(),'按出现顺序'),
   pondSet([6161,6162,6163,6164,6165,6166]),
   row([shot(6167,'再聊一次的菜单'),pondTabBtn('compare','兼得奖励的顺序','road')])
  ]),'含后期剧情 · 六段原图与菜单'),
  pondFold('同伴、地下室与个人结局',notePara('这条王座线没有把青蛙公主加入队伍的指令，也没有把她送入地下室的选项。已整理的十条白雾个人结局中没有她。她的「宠爱」是战斗戒指，不能替代莉耶芙的戒指。')+row([A('mist','白雾条件','chip','fog'),A('cell','地下室人物','chip','cell'),A('ring','莉耶芙的戒指','chip','ring')]),'已核对事件与名单'),
  pondFold('童话与主线结局',notePara('击败她取得童话，站在爱丽丝的图书室外厅（13，12）朝上，还到第 31 个书位（13，11）。实测童话从 1 本变为 0 本，已还书数从 1 变为 2，重新调查不会再加。只缔约没有书，单独还这一本也不会直接触发 C 结局。')+row([A('tale/298','童话与书位','chip','shelf'),pos([101,13,11],'定位书架'),A('ending/C','C 结局流程','chip','fog')]),'收书路线'),
  pondFold('回想室的「誓约」',notePara('缔约时解锁。战胜公主后，从圣森（5，20）进回想房间。实测站在（18，23）面向左，调查（17，23）的第 76 项，仍弹出确认框。本次选「否」退出，未验证完整播放。')+row([A('room/76','回想索引','chip','room'),pos([112,17,23],'回想室坐标'),pondLabel('已实测')]),'入口可打开 · 未播放')
 ]))
}
function pondAlbum(){
 let body=pondStage.flatMap((s,i)=>s.choices.map((z,j)=>{
  let fmtDiff=n=>z.before[n]===z.after[n]?fmt(z.after[n]):fmt(z.before[n])+' → '+fmt(z.after[n]);
  return [pad(i+1)+'　'+btn('pondInspect',z.label,'choice',i+','+j,'textLink'),...pondFields.map((_,k)=>fmtDiff(k)),shot(z.photos[0],'查看')]
 }));
 return `<div class="pondIntro"><span>王座 9 答与海因里希 2 答 · ${pondCount()} 张实机图。九答的菜单图标出当时选择。</span>${pondLabel('已实测')}</div>`
 +stack([
  pondFold('九个选项的前后数值',tabular(['轮次与选择',...pondFields,'菜单'],body,'nwrap pondTable')+notePara('单行是一次选择前后的对照。三处「杀害」和「不对」按胜利结算。持有魂含贪婪银蛇戒指的加倍效果。魔姬进度、罪业取自对应分支的游戏记录。','fine'),'同档复走'),
  pondFold('首次缔约就只有 1 级，会怎样？',pondLowStats()+notePara('三种出身均成功。等级仍为 1，宠爱和魔姬进度各加一，没有拿到童话。')+row([shot(6183,'降级提示'),shot(6184,'菜单与戒指'),A('frog/way/early','九段走法','chip','road')]),'三种出身'),
  pondFold('回访连续降级到 1 级',`<p>从已缔约的 207 级开始，连续八次选择「相爱」。</p><p class="pondNumbers">${Pond.floor.join(' → ')}</p>`+notePara('最后一次仍是 1 级。戒指始终一枚，魔姬进度始终为 3，持有魂没有变化。另用三个一级新档复核了首次缔约，结果见上表。')+row([shot(6131,'回访选项'),shot(6132,'降级提示')]),'8 次回访'),
  pondFold('这页的证据是怎么来的？',stack([
   notePara('独立副本读取王座前、回答「是的」后、誓约后与沼泽篝火的历史备份。另从三个一级开局档走到王座。用正常对话和战斗操作核对，游戏自带的跳过选项保持开启。复走时没有改写等级、奖励或剧情条件。'),
   notePara('「已实测」有实际对话或状态记录。「游戏事件」来自中文补丁版的条件与指令。未完整验证的内容另行注明。三张降级提示和两张战斗画面只遮住了角色名。'),
   notePara('攻略只作旁证。下列链接需要联网，点击后才会打开。','fine'),
   row(D.web.filter(t=>t[4]?.includes('frog')).map(t=>ext(t[1],t[0].split(' · ')[0],'chip')))
  ]),'独立副本与来源')
 ])+section('按场景查图',stack(Pond.groups.map(([title_,...ids],j)=>details(title_,pondSet(ids),j===0||pondFull(),ids.length+' 张'))))
}
function pondContents(){
 switch(pondPage.tab){
  case 'way':return pondWay();
  case 'compare':return pondCompare();
  case 'court':return pondCourt();
  case 'album':return pondAlbum();
  default:return pondRound()
 }
}
function pondMarkup(){
 return pondHeader()+`<div id="pondContents">${pondContents()}</div>`
}
function pondDraw(view='round',choice=''){
 const idx=pondStage.findIndex((_,i)=>view==='round'+(i+1));
 const tab=pondTabs.some(([s])=>s===view)?view:'round';
 let pick=idx>=0&&/^[1-3]$/.test(choice)?Number(choice)-1:-1;
 pondPage={tab,stage:idx>=0?idx:0,pick,early:tab==='way'&&choice==='early'};pondSeen.clear();
 if(pick>=0)pondSeen.add(idx+'-'+pick);
 currentTitle='青蛙公主'+pondTitlePart();
 return `<article id="pondBook" aria-label="青蛙公主人物专题">${pondMarkup()}</article>`
}
views.frog=pondDraw;
function pondRefresh(focusSel,tab=false){
 let area=$('#pondBook',main);if(!area)return;
 let oldTop=area.getBoundingClientRect().top;
 const {tab:active,stage,pick}=pondPage;
 const newRoute=active==='round'?pondStageRef(stage)+(pick>=0?'/'+(pick+1):''):'frog/'+active;
 if(route!==newRoute){
  const wasPeek=unlocked(),prior=route;
  route=newRoute;parts=route.split('/');kind='frog';main.dataset.kind='frog';
  history.replaceState(null,'',to(route));
  if(wasPeek)revealed=route;
  currentTitle='青蛙公主'+pondTitlePart();
  if(!wasPeek){
   pref.last=[{r:route,n:currentTitle,from:here},...pref.last.filter(x=>x.r!==route&&x.r!==prior)].slice(0,18);writePref()
  }
  setNav()
 }
 area.innerHTML=pondMarkup();
 const point=$(focusSel,area);if(!point)return;
 point.focus({preventScroll:true});
 if(tab&&oldTop<30)area.scrollIntoView({block:'start'});
 if(!tab&&point.getBoundingClientRect().top<65)point.scrollIntoView({block:'center'});
 let bottom=$('.pondOutcome',area);
 if(bottom&&bottom.getBoundingClientRect().bottom>innerHeight-15){
  const top=$('.pondAnswers',area).getBoundingClientRect().top;
  const cap=$('.pondStages',area).getBoundingClientRect().top-70;
  if(top>85&&cap>0)window.scrollBy(0,Math.min(cap,bottom.getBoundingClientRect().bottom-innerHeight+24));
 }
}
handlers.pondPick=v=>{
 let i=+v;if(!pondIndex()||!Number.isInteger(i)||i<0||i>=3)return;
 pondSeen.add(pondPage.stage+'-'+i);
 pondPage.pick=pondPage.pick===i?-1:i;
 pondRefresh('button.pondAnswer[data-v="'+i+'"]')
};
handlers.pondStage=v=>{
 let j=+v;if(!pondIndex()||!Number.isInteger(j)||j<0||j>=3)return;
 pondPage.tab='round';pondPage.stage=j;pondPage.pick=-1;
 pondRefresh('.pondStages [aria-pressed=true]',true)
};
handlers.pondTab=v=>{
 if(!pondIndex()||!pondTabs.some(([k])=>k===v))return;
 pondPage.tab=v;pondPage.early=false;
 pondRefresh('.pondTabs [aria-pressed=true]',true)
};
handlers.pondLoss=()=>{
 if(!pondIndex())return;
 handlers.pondTab('compare');
 const d=$('#pondBook .pondDefeat details');
 if(d){d.open=true;d.scrollIntoView({block:'center'});$('summary',d).focus({preventScroll:true})}
};
handlers.pondInspect=v=>{
 if(!pondIndex()||!/^[0-2],[0-2]$/.test(v))return;
 let [i,j]=v.split(',').map(Number);
 pondPage={tab:'round',stage:i,pick:j};pondSeen.add(i+'-'+j);
 pondRefresh('button.pondAnswer[aria-pressed=true]',true)
};
function pondCross(fn,test,to_,front=false){
 return (...args)=>{
  const base=fn(...args);
  if(!test(args[0])||isNew())return base;
  const extra=`<div class="pondBackref">${pondRelated(to_)}</div>`;
  if(front){
   let div=base.indexOf('<div class="split');
   if(div>0)return base.slice(0,div)+extra+base.slice(div)
  }
  return base+extra
 }
}
const pondPlainPerson=views.person;
views.person=w=>w==='青蛙公主'?pondDraw():pondPlainPerson(w);
views.item=pondCross(views.item,k=>['i298','a105','e131','e132','e133','e211'].includes(k),'compare',true);
views.tale=pondCross(views.tale,id=>+id===298,'compare',true);
views.ach=pondCross(views.ach,k=>k==='KAERU','compare',true);
views.room=pondCross(views.room,id=>+id===76,'court',true);
const originalPondFight=views.fight;
views.fight=id=>{
 const links={'014320':'round1/2',l19167:'round1/2',l19192:'round1/3',l19140:'round3/2'};
 if(!Object.hasOwn(links,id)||isNew())return originalPondFight(id);
 const page=originalPondFight(id),i=page.indexOf('<div class="split');
 const buttons=row([A('frog/'+links[id],'看当时的选择','linebtn','choice'),A('frog/compare','战斗、掉落与战败','chip','sword')]);
 return i<0?page+buttons:page.slice(0,i)+buttons+page.slice(i)
};
views.q=pondCross(views.q,id=>id==='q53-5-3-6','court',false);


function hitLink(t,i){
 let inner=`<span class="boxicon">${I(t.ic||'file',18)}</span><div class="grow"><b>${h(t.n)}</b><small>${h(t.s)}</small></div>${badge(t.c)}`,l='hit'+(i===0?' iscurrent':'');
 return t.r.startsWith('!')?`<button type="button" class="${l}" data-act="pic" data-v="${h(t.r.slice(1))}">${inner}</button>`:rootUrl(t.r,inner,l)
}
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-act],[data-pic],a');
 if(!el){if(e.target.id==='veil')hideNav();if([viewer,finder].includes(e.target)){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close()}return}
 if(el.id==='skipTo'){e.preventDefault();main.focus();return}
 if(el.dataset.pic){e.preventDefault();let g=el.closest('.gallery,.wall,.proofset');let seq=g?$$('[data-pic]',g).map(q=>Number(q.dataset.pic)):[];presentPic(+el.dataset.pic,seq);return}
 if(el.dataset.act){let action=handlers[el.dataset.act];if(action){e.preventDefault();action(el.dataset.v||'',el,e)}return}
 if(el.tagName==='A'&&el.hash&&layer.open)layer.close();if(el.tagName==='A'&&el.hash&&el.getAttribute('href')?.startsWith('#')){
  if(finder.open)finder.close();if(viewer.open)viewer.close();hideNav();
  if(decode(el.hash.slice(1))===route){e.preventDefault();scrollTo(0,0);return}
  goBack=false
 }
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='findInput')searchShow(el.value);
 if(el.dataset.filter){const id=el.dataset.filter;allLists[id].cache.word=el.value;invalidate(id)}
});
document.addEventListener('change',e=>{
 const el=e.target;if(el.dataset.check)setCheck(el);
 if(el.dataset.facet){const id=el.dataset.facet;allLists[id].cache.facet=el.value;invalidate(id)}
});
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.keyCode===229)return;
 if(layer.open){if(e.ctrlKey&&e.key==='Enter'&&$('#fbText'))handlers.saveFeedback();return}if(noteForm.open){if(e.ctrlKey&&e.key==='Enter')handlers.memoSave();return}
 if(viewer.open){if(e.key==='ArrowLeft')handlers.prevPic();if(e.key==='ArrowRight')handlers.nextPic();return}
 if(finder.open){
  if(['ArrowUp','ArrowDown','Enter'].includes(e.key)&&e.target===$('#findInput')){
   let a=$$('.hit',finder);if(!a.length)return;e.preventDefault();
   if(e.key==='Enter'){a[selHit]?.click();return}
   a[selHit]?.classList.remove('iscurrent');selHit=(selHit+(e.key==='ArrowUp'?-1:1)+a.length)%a.length;a[selHit].classList.add('iscurrent');a[selHit].scrollIntoView({block:'nearest'})
  }
  return
 }
 if(e.key==='Escape'){hideNav();if(activeMap?.expanded)handlers.expandMap();return}
 if((e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey))||(e.key==='/'&&!e.target.closest('input,textarea,select,[contenteditable]'))){e.preventDefault();openSearch()}
});
function init(){
 document.documentElement.dataset.size=pref.size;
 nav.innerHTML=navHTML();
 $('#foot').innerHTML=`<span>BLACK SOULS</span><small>网页版 v0.3.0 · ${D.date}</small>${A('files','版本与来源')}${iconBtn('top','up','返回顶部')}`;
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 window.addEventListener('hashchange',()=>{render();goBack=false});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('a[href^="#"]'))goBack=true},{passive:true});
 render();didInit=true
}

init();
