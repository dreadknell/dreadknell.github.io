(()=>{
const LANGS={en:'English',da:'Dansk',de:'Deutsch',fr:'Français',es:'Español',pt:'Português (Brasil)'};
const MAIL='wanggamestudio@gmail.com';
const STUDIO=(w,l)=>`<img class="studio" src="img/studio.webp" alt="Wang Game Studio" width="${w}" height="${Math.round(w*547/520)}"${l?' loading="lazy"':''}>`;
const FAIL={en:'The page could not be loaded. Try again in a moment.',da:'Siden kunne ikke hentes. Prøv igen om lidt.',de:'Die Seite konnte nicht geladen werden. Versuch es gleich noch einmal.',fr:'La page n’a pas pu être chargée. Réessaie dans un instant.',es:'No se pudo cargar la página. Inténtalo de nuevo en un momento.',pt:'Não foi possível carregar a página. Tente de novo em instantes.'};
const $=i=>document.getElementById(i),mem=(k,v)=>{try{if(v===undefined)return localStorage[k];localStorage[k]=v}catch(e){}};
const wish=[mem('dkLang'),...(navigator.languages||[]).map(l=>l.slice(0,2))].find(l=>l&&Object.hasOwn(LANGS,l))||'en';
const get=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=wish+'/'+f;s.onload=ok;s.onerror=no;document.head.append(s)});
Promise.all([get('text.js'),get('game.js')]).then(start,()=>{$('v').innerHTML='<div class="pg band"><div class="in"><p>'+FAIL[wish]+'</p></div></div>'});

function start(){
const T=TEXT,G=GAME,esc=s=>String(s??'').replace(/ (?=[:;!?»%])/g,'\u00a0').replace(/« /g,'«\u00a0').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),f=(s,o={})=>esc(s).replace(/\{(\w+)\}/g,(m,k)=>k in o?esc(o[k]):m);
const col=T.colon,bare=n=>T.art?n.replace(new RegExp('^('+T.art+')'),''):n,big=s=>s&&s[0].toUpperCase()+s.slice(1);
const H=Object.fromEntries(G.heroes.map(h=>[h.id,h])),LA=Object.fromEntries(G.lands.map(l=>[l.id,l]));
const PAGES=['start','heroes','world','bosses','items','crafting','news','help'],MI={start:14,heroes:3,world:15,bosses:7,items:0,crafting:13,news:4,help:6};

const pos=(i,k,r)=>`--x:${i%k/(k-1)*100}%;--y:${(i/k|0)/(r-1)*100}%`;
const mi=(i,w)=>`<i class="mi" style="--p:url(img/menu.webp);${pos(i,4,4)}${w?`;--w:${w}px`:''}"></i>`;
const sk=(i,sq)=>{const[k,r]=G.sheet.skills;return`<i class="ic${sq?' sq':''}" style="background-size:${k*100}% ${r*100}%;background-position:${i%k/(k-1)*100}% ${(i/k|0)/(r-1)*100}%"></i>`};
const th=(n,w,fr)=>{const[k,r]=G.sheet.things;return`<i class="th${fr?' fr':''}" style="--p:url(img/things.webp);--z:${k*100}% ${r*100}%;${pos(G.thing[n],k,r)}${w?`;--w:${w}px`:''}"></i>`};
const fc=(n,w)=>{const[k,r]=G.sheet.faces;return`<i class="fc" style="--p:url(img/faces.webp);--z:${k*100}% ${r*100}%;${pos(G.face[n],k,r)}${w?`;--w:${w}px`:''}"></i>`};
const it=o=>`<i class="it" style="--p:url(img/items-${o.i[0]}.webp);--x:${o.i[1]/3*100}%;--y:${o.i[2]/3*100}%"></i>`;
const stats=L=>esc(L.join(', '));
const head=(h,p)=>`<h1 class="h">${esc(h)}</h1><p class="lead">${esc(p)}</p>`,h2=(h,p='',id='')=>`<h2${id?` id="${id}"`:''}>${esc(h)}</h2>${p?`<p class="lead">${p}</p>`:''}`;
const card=(ic,h,body,sm='')=>`<li class="box card">${ic}<div><h3>${esc(h)}</h3>${sm?`<small>${sm}</small>`:''}${body}</div></li>`,p=s=>s?`<p>${esc(s)}</p>`:'';
const tabs=(page,L,on)=>`<div class="tabs">${Object.entries(L).map(([k,n])=>`<a class="tab" href="#${page}/${k}"${k===on?' aria-current="page"':''}>${esc(n)}</a>`).join('')}</div>`;
const page=html=>`<div class="pg band wall"><div class="in">${html}</div></div>`;
const faces=on=>G.heroes.map(h=>`<a class="face" data-h="${h.id}" href="#heroes/${h.id}" aria-label="${esc(h.n)}"${h.id===on?' aria-current="true"':''}><img src="img/face-${h.id}.webp" alt="" width="70" height="70"></a>`).join('');
const itemLink=n=>`<a class="txt" href="#items" data-q="${esc(n)}">${esc(n)}</a>`,item=n=>G.items.find(i=>i.n===n);
const map=on=>`<div class="mapw" tabindex="0" aria-label="${esc(T.world.map)}"><div class="map"><img src="img/map.webp" width="2000" height="940" alt="">${[G.camp,...G.lands].map(l=>`<a href="#world${l.id?'/'+l.id:''}" style="left:${l.xy[0]}%;top:${l.xy[1]}%"${l.id&&l.id===on?' aria-current="true"':''}>${esc(big(bare(l.n)))}<small>${l.lv?f(T.level,{n:l.lv}):esc(T.camp)}</small></a>`).join('')}</div></div>`;
const num=x=>x.toLocaleString(wish==='pt'?'pt-BR':wish).replace(/\u202f/g,'\u00a0');
const hide=(txt,html)=>`<div class="hid"><button class="tab" data-show>${esc(txt)}</button><div hidden>${html}</div></div>`;
let who=mem('dkHero');if(!H[who])who='knight';

const PAGE={
home(){const F=T.front,n=G.items.length,h=H[who];return`<section class="hero" id="stage"><img class="on" src="img/hero-${who}.webp" alt="${esc(h.n)}"><div class="in"><div class="txt"><h1 class="logo">DREADKNELL</h1><p class="tag">${esc(F.tag)}</p>
<div class="who" id="who" aria-live="polite">${whoTxt(h)}</div><div class="row"><a class="btn play" id="meet" href="#heroes/${who}">${f(F.meet,{the:T.the[who]})}</a><a class="btn alt" href="#start">${esc(F.begin)}</a></div>
<div class="pick" id="pick" role="group" aria-label="${esc(F.pick)}">${G.heroes.map(h=>`<button class="face" data-h="${h.id}" aria-label="${esc(h.n)}" aria-pressed="${h.id===who}"><img src="img/face-${h.id}.webp" alt="" width="70" height="70"></button>`).join('')}</div></div></div></section>
<section class="band wall"><div class="in">${h2(F.fight,esc(F.fightP))}<ul class="shots">${['slag','grave','forest'].map((s,i)=>`<li class="box"><img${i?' loading="lazy"':''} src="${wish}/play-${s}.webp" width="1704" height="786" alt=""><div><h3>${esc(F.shots[i][0])}</h3><p>${esc(F.shots[i][1])}</p></div></li>`).join('')}</ul></div></section>
<section class="band world"><div class="in">${h2(F.world,esc(F.worldP))}</div>${map()}</section>
<section class="band wall"><div class="in">${h2(f(F.items,{n}),esc(F.itemsP))}<div class="icons">${[3,17,31,44,58,73,90,102].map(i=>G.items[i]).filter(Boolean).map(o=>`<a href="#items" data-q="${esc(o.n)}" aria-label="${esc(o.n)}">${it(o)}</a>`).join('')}</div><a class="btn" href="#items">${esc(F.itemsB)}</a></div></section>
<section class="band dark"><div class="in">${h2(F.all)}<div class="gridc ways" style="--m:300px">${PAGES.map(k=>`<a class="box card" href="#${k}">${mi(MI[k],58)}<div><h3>${esc(T.nav[k])}</h3><p>${f(F.cards[k],{n})}</p></div></a>`).join('')}</div></div></section>`},

start(){const S=T.start,o={camp:G.camp.n,land:G.lands[0].n};return page(head(S.h,S.p)+
`<section>${h2(S.first)}<ol class="steps">${S.steps.map(([a,b],i)=>`<li class="box"><b>${i+1}</b><div><h3>${f(a,o)}</h3><p>${f(b,o)}</p></div></li>`).join('')}</ol></section>
<section>${h2(S.ctrl,esc(S.ctrlP))}<div class="ctrl box"><img src="${wish}/play-slag.webp" width="1704" height="786" alt="${esc(S.ctrlAlt)}">${[[13,73],[89.4,77.5],[78,71.5],[90,53],[96.6,64.2],[96.5,91.5],[96.9,49.5],[5,10],[33,9],[91,13]].map(([x,y],i)=>`<i style="left:${x}%;top:${y}%">${i+1}</i>`).join('')}</div>
<ol class="pins">${S.pins.map(([a,b],i)=>`<li><i>${i+1}</i><div><h3>${esc(a)}</h3><p>${esc(b)}</p></div></li>`).join('')}</ol></section>
<section>${h2(S.rules)}<ul class="ticks">${S.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></section>
<section>${h2(S.diff,esc(S.diffP))}<ul class="gr">${G.grades.map((g,i)=>`<li class="box" style="--c:${['#b9d4f2','#ff7a6a','#e9efcf'][i]};--g:${['#296bff','#ff120d','#4dff80'][i]}"><b>${esc(g[0])}</b><h3>${esc(g[1])}</h3><span>${esc(g[2].join(' '))}.</span></li>`).join('')}</ul></section>
<section>${h2(S.unlock,esc(S.unlockP))}<ol class="unl">${Object.entries(G.gifts.reduce((m,g)=>((m[g[0]]=m[g[0]]||[]).push(g),m),{})).map(([lv,L])=>`<li class="box"><b>${f(T.level,{n:lv})}</b>${L.map(g=>`<div><h3>${esc(g[1])}</h3><p>${esc(g[2])}.</p></div>`).join('')}</li>`).join('')}</ol></section>
<section>${h2(S.later,esc(S.laterP)+' '+f(S.top,{n:40}))}<ul class="gridc" style="--m:420px">${G.dif.slice(1).map(d=>card('',d[0],p(d[2]))).join('')}</ul></section>`)},

heroes(id){const S=T.heroes,h=H[id]||H[who];who=h.id;mem('dkHero',who);const set=G.sets.find(s=>s.cl===h.id),L=G.items.filter(i=>i.c===h.id);
return page(head(S.h,S.p)+`<div class="pick">${faces(h.id)}</div><div class="hcard box"><img src="img/hero-${h.id}.webp" alt="${esc(h.n)}"><div><h2>${esc(h.n)}</h2><div class="who">${h.br.map(b=>`<i>${esc(b)}</i>`).join('')}<span>${esc(h.d)}</span></div></div></div>
<section>${h2(S.skills,esc(S.skillsP))}<div class="kit"><div class="tree" id="sk">${tree(h)}</div><div class="det box" id="det" aria-live="polite">${skill(h,0)}</div></div></section>
<section>${h2(S.passive,esc(S.passiveP))}<ul class="gridc" style="--m:330px">${h.pas.map(s=>card(sk(s.i,1),s.n,p(s.d),f(S.from,{n:s.lv})+(s.on?`. ${esc(s.on)}`:''))).join('')}</ul></section>
<section>${h2(S.paths,esc(S.pathsP))}<ul class="paths">${h.vej.map(v=>`<li class="box"><div class="ph">${sk(v.i)}<div><h3>${esc(v.n)}</h3><em>${esc(v.o)}</em><p>${esc(v.d)}</p></div></div>${[[v.ei,S.skill32,v.e],[v.ui,S.ult36,v.u]].map(([i,l,x])=>`<div class="pn">${sk(i)}<div><small>${esc(l)}</small><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></div></div>`).join('')}</li>`).join('')}</ul></section>
<section>${h2(f(S.own,{the:T.the[h.id]}),esc(S.ownP))}${set?`<ul class="gridc" style="--m:520px">${setCard(set)}</ul>`:''}<div class="icons">${L.slice(0,16).map(o=>`<a href="#items" data-q="${esc(o.n)}" aria-label="${esc(o.n)}" title="${esc(o.n)}">${it(o)}</a>`).join('')}</div><a class="btn" href="#items" data-hero="${h.id}">${f(S.see,{the:T.the[h.id]})}</a></section>`)},

world(id){const S=T.world,l=LA[id]||G.lands[0],W=(b,sp)=>{const x=G.boss.find(q=>q.id===b);if(!x)return'';const a=`<a class="txt" href="#bosses/${x.ty==='giant'?'giant':'story'}">${f(S.boss,{n:x.n})}</a>`;return sp?hide(S.bossHidden,a):`<p>${a}</p>`},gi=G.boss.find(b=>b.ty==='giant'&&b.land===l.id);
return`<div class="pg world"><div class="in">${head(S.h,S.p)}</div>${map(l.id)}<div class="in" id="land"><div class="lhead box" style="--lx:${l.xy[0]}%;--ly:${l.xy[1]}%"><div><h2>${esc(l.n)}</h2><p class="gold">${f(T.fromLevel,{n:l.lv})}. ${esc(['mark','skov','slagge','kyst','vidde'].includes(l.id)?S.story:S.side)}</p><p>${esc(l.d)} ${esc(l.k)}</p></div></div>
<div class="lgrid"><section>${`<h3 class="big">${esc(S.places)}</h3>`}<ul class="stack">${l.st.map(s=>card('',s.n,p(s.k)+W(s.b,l.akt>1),s.lv?f(T.fromLevel,{n:s.lv}):esc(S.endless))).join('')}
${gi?card(fc(gi.id,64),S.giant,`<p>${f(S.giantP,{n:gi.n,st:gi.st,lv:gi.lv})}</p>`):''}${card('',S.gate,`<p>${f(S.gateP,{n:l.dp.n,lv:l.dp.lv})}</p>`,esc(l.dp.st))}${l.fisk.length?card(th('kn_krog',64,1),S.fish,p(l.fisk.join(', '))):''}</ul></section>
<section><h3 class="big">${esc(S.enemies)}</h3><ul class="stack">${l.mix.map(m=>card(fc(m.id,72),m.n,(m.r?`<p class="dim">${esc(m.r)}</p>`:'')+p(m.tip))).join('')}</ul></section></div>
<section><h3 class="big">${esc(S.roads)}</h3><div class="tabs">${l.til.map(t=>LA[t]?`<a class="tab" href="#world/${t}">${esc(LA[t].n)}</a>`:`<span class="tab">${esc(G.camp.n)}</span>`).join('')}</div></section>
<section>${h2(S.more)}<ul class="gridc">${S.moreL.map(([a,b])=>card('',a,p(b))).join('')}</ul></section></div></div>`},

bosses(tab){const S=T.bosses;if(!S.tabs[tab])tab='story';const L=G.boss.filter(b=>tab==='story'?b.ty==='main'||b.ty==='side':b.ty===tab).sort((a,b)=>a.lv-b.lv);
const c=b=>`<li class="box boss"><div class="bh">${fc(b.id,104)}<div><h3>${esc(b.n)}</h3><small>${esc(b.st)}, ${f(T.levelIn,{n:b.lv})}</small><p class="dim">${esc(b.r)}</p></div></div><dl><dt>${esc(S.special+col)} ${esc(b.sl)}</dt><dd>${esc(b.sr)}.</dd>${b.tip?`<dt>${esc(S.tip)}</dt><dd>${esc(b.tip)}</dd>`:''}${b.drop.length?`<dt>${esc(S.drops)}</dt><dd>${b.drop.map(itemLink).join(', ')}</dd>`:''}</dl></li>`,ul=L=>`<ul class="gridc" style="--m:400px">${L.map(c).join('')}</ul>`;
return page(head(S.h,S.p)+tabs('bosses',S.tabs,tab)+(tab==='story'?[1,2,3].map(a=>`<section>${h2(S.act[a],a>1?esc(S.hidden):'')}${a>1?hide(f(S.reveal,{n:a}),ul(L.filter(b=>b.akt===a))):ul(L.filter(b=>b.akt===1))}</section>`).join(''):`<section><p class="lead">${esc(S[tab+'P'])}</p>${ul(L)}</section>`))},

items(){const S=T.items;return page(`<div class="wiki">${head(S.h,S.p)}<div class="fil box"><label for="q"><input id="q" type="search" aria-label="${esc(S.search)}" placeholder="${esc(S.ph)}" autocomplete="off"></label>
<div class="g" role="group" aria-label="${esc(S.hero)}"><button class="tab" data-h="">${esc(S.all)}</button>${G.heroes.map(h=>`<button class="face" data-h="${h.id}" aria-label="${esc(h.n)}" title="${esc(h.n)}"><img src="img/face-${h.id}.webp" alt=""></button>`).join('')}</div>
<div class="g" role="group" aria-label="${esc(S.slot)}"><button class="tab" data-k="">${esc(S.all)}</button>${Object.entries(T.slot).map(([k,n])=>`<button class="tab" data-k="${k}">${esc(n)}</button>`).join('')}</div></div>
<div class="count"><span id="cnt" role="status"></span><button class="tab" id="clr" hidden>${esc(S.clear)}</button><button class="tab" data-s="lv">${esc(S.byLevel)}</button><button class="tab" data-s="n">${esc(S.byName)}</button></div>
<ul class="list" id="list"></ul><p class="none" id="none" hidden>${esc(S.none)}</p></div>`)},

crafting(tab){const S=T.crafting;if(!S.tabs[tab])tab='smith';const V={
 smith(){const M=G.smed,o={max:M.max,max2:M.max2,lv2:M.lv2,st2:M.st2,indg:M.indg,ny:M.ny};return`<section>${h2(S.smithH,esc(S.smithP))}<ul class="gridc" style="--m:400px">${S.smith.map(([a,b],i)=>card(i?'':th('kn_hammer',64,1),a,`<p>${f(b,o)}</p>`)).join('')}</ul></section>
 <section>${h2(S.matH)}<ul class="gridc" style="--m:400px">${G.mat.slice(0,2).map((m,i)=>`<li class="box mat"><div class="bh">${th(i?'stoev':'coins',72)}<div><h3>${esc(m.n)}</h3><p>${esc(m.d)}</p></div></div><div class="two"><div><h4>${esc(S.from)}</h4><ul>${m.fra.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h4>${esc(S.use)}</h4><ul>${m.til.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div></li>`).join('')}</ul></section>`},
 gems(){const kv=(w,o)=>`<p><span class="dim">${esc(S.weapon+col)}</span> ${esc(w)}</p><p><span class="dim">${esc(S.other+col)}</span> ${esc(o)}</p>`,R=Object.fromEntries(G.runes.map(r=>[r.id,r]));
 return`<section>${h2(S.gemsH,esc(S.gemsP))}<ul class="gridc">${G.gems.map(g=>card(th(g.id,64),g.n,kv(g.w,g.o),esc(G.gq.join(' / ')))).join('')}</ul></section>
 <section>${h2(S.runesH,esc(S.runesP))}<ul class="gridc">${G.runes.map(r=>card(th(r.id,64),r.n,kv(r.w,r.o),esc(S.rare[r.f]))).join('')}</ul></section>
 <section>${h2(S.wordsH,esc(S.wordsP))}<ul class="gridc" style="--m:360px">${G.words.map(w=>card(`<span class="rr">${w.r.map(r=>th(r,52)).join('')}</span>`,w.n,`<p class="pw">${esc(w.p)}</p><p>${stats(w.s)}</p>`,`${esc(T.slot[w.k]+col)} ${esc(w.r.map(r=>R[r].n).join(T.and))}`)).join('')}</ul></section>`},
 sets(){return`<section>${h2(S.setsH,esc(S.setsP))}<ul class="gridc" style="--m:440px">${G.sets.map(setCard).join('')}</ul></section>`},
 cube(){return`<section>${h2(S.cubeH,esc(S.cubeP))}<p class="lead">${f(S.riddle,{n:S.cubeH})}</p><ul class="gridc" style="--m:400px">${G.cube.map(c=>`<li class="box card"><div><p class="rid">${esc(c.g)}</p>${c.lv>1?`<small>${f(T.fromLevel,{n:c.lv})}</small>`:''}${hide(S.reveal,`<h3>${esc(c.n)}</h3><p>${esc(c.d)}</p>`)}</div></li>`).join('')}</ul></section>`},
 camp(){const[a,b,c]=G.bygpris,n=num,o={k0:G.kiste[0],k1:G.kiste[1],k2:G.kiste[2],hn:G.hjul.n,h0:G.hjul.f.tom,b:G.builds};return`<section>${h2(S.campH,esc(S.campP))}<ul class="gridc" style="--m:400px">${S.things.map(([a,b],i)=>card([th('kn_kiste',64,1),mi(4,64),th('kn_hjul',64,1),th('kn_krog',64,1),mi(14,64),mi(2,64)][i],a,`<p>${f(b,o)}</p>`)).join('')}</ul></section>
 <section>${h2(S.buildH,f(S.buildP,{a:n(a[0]),b:n(b[0]),c:n(c[0]),d:b[1],e:c[1]}))}<ul class="gridc" style="--m:400px">${G.byg.map(([n,L])=>`<li class="box mat"><h3>${esc(n)}</h3><ol>${L.map((x,i)=>`<li><small>${f(S.step,{n:i+1})}</small> ${esc(x)}</li>`).join('')}</ol></li>`).join('')}</ul></section>`}};
 return page(head(S.h,S.p)+tabs('crafting',S.tabs,tab)+V[tab]())},

news(){const S=T.news;return page(head(S.h,S.p)+`<ol class="news">${S.list.map(([v,h,b,l],i)=>`<li class="box"><small>${f(S.version,{n:v})}${i?'':' <b>'+esc(S.now)+'</b>'}</small><h2>${esc(h)}</h2><p>${esc(b)}</p>${l?`<a class="btn alt" href="#${l[0]}">${esc(l[1])}</a>`:''}</li>`).join('')}</ol>`)},

help(){const S=T.help;return page(head(S.h,S.p)+`<section class="faq">${S.faq.map(([q,a])=>`<details class="box"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
<section class="con">${STUDIO(190)}<div>${h2(S.contact,esc(S.contactP))}<a class="txt mail" href="mailto:${MAIL}">${MAIL}</a></div></section><section>${h2(S.privacy,esc(S.privacyP))}<div class="row"><a class="btn alt" href="#privacy">${esc(S.privacyB)}</a></div></section>`)}};

PAGE.privacy=()=>{const S=T.privacy,a=(u,n)=>`<a class="txt" href="${u}">${esc(n)}</a>`,L={who:`<b>${esc(S.who)}</b>`,mail:a('mailto:'+MAIL,MAIL),apple:a('https://www.apple.com/legal/privacy/',S.links.apple),google:a('https://policies.google.com/privacy',S.links.google),github:a('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',S.links.github),dt:a('https://www.datatilsynet.dk/','datatilsynet.dk')};
  return page(head(S.h,S.p)+`<p class="gold">${esc(S.date)}</p><div class="pol">${S.list.map(([h,P])=>`<section><h2>${esc(h)}</h2>${P.map(x=>`<p>${f(x).replace(/\{(\w+)\}/g,(m,k)=>L[k]||m)}</p>`).join('')}</section>`).join('')}</div>`)};

function whoTxt(h){return`<b>${esc(h.n)}</b>${h.br.map(b=>`<i>${esc(b)}</i>`).join('')}<span>${esc(h.d)}</span>`}
const kit=h=>[...h.sk,h.ult,h.guard,...h.pas];
function tree(h){const L=kit(h),B=[0,1,2].map(b=>L.filter(s=>s.b===b)),x=s=>s.t?B[s.b].some(q=>q.t&&!q.pas!==!s.pas)?s.pas?75:25:50:50,b=s=>`<button data-i="${L.indexOf(s)}" aria-label="${esc(s.n)}" aria-pressed="${s===L[0]}"`;
  return B.map((N,i)=>`<div class="br"><h3>${esc(h.br[i])}</h3><div class="nodes"><svg viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">${N.filter(s=>s.o).map(s=>{const o=N.find(q=>q.id===s.o);return`<path d="M${x(o)} ${o.t*100+30}V${o.t*100+(o.t?30:86)}H${x(s)}V${s.t*100+30}"/>`}).join('')}</svg>${N.slice().sort((a,b)=>a.t-b.t||x(a)-x(b)).map(s=>`${b(s)} style="left:${x(s)}%;top:${s.t*25}%">${sk(s.i,s.pas)}<span>${esc(s.n)}</span></button>`).join('')}</div></div>`).join('')+`<div class="al">${[h.guard,h.ult].map(s=>`${b(s)}>${sk(s.i)}<span>${esc(s.n)}</span></button>`).join('')}</div>`}
function skill(h,n){const S=T.heroes,s=kit(h)[n],U=G.items.filter(i=>i.sk===s.n&&i.c===h.id);
  return`<div class="hd">${sk(s.i,s.pas)}<div><h3>${esc(s.n)}</h3><small>${s===h.ult?esc(S.ultimate):s===h.guard?esc(S.guard):s.pas?`${esc(S.passive)}. ${f(S.from,{n:s.lv})}`:f(S.active,{lv:s.lv,mp:s.mp,cd:num(s.cd)})}</small></div></div>${s.on?`<p class="need">${esc(s.on)}</p>`:''}<p>${esc(s.d)}</p>${s.v&&s.v.length?`<p class="or">${esc(S.or)}</p><ul class="two">${s.v.map(v=>`<li class="box"><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></li>`).join('')}</ul>`:''}${U.length?`<p class="or">${esc(S.change)}</p><ul class="chg">${U.map(o=>`<li>${it(o)}<p>${itemLink(o.n)}<br>${esc(o.p)}</p></li>`).join('')}</ul>`:''}`}
function setCard(s){const S=T.crafting,ic={w:'sword0',h:'helm1',a:'mail1',g:'glove1',b:'boot1',m:'amulet0',r:'ring0'};return`<li class="box set"><h3>${f(S.setName,{n:s.n})}</h3><small>${esc(s.cl?H[s.cl].n:T.any)}, ${f(T.fromLevelIn,{n:s.lv})}</small><ul class="pcs">${s.p.map(([k,n])=>`<li>${th(ic[k],60)}<span>${esc(n)}</span></li>`).join('')}</ul><p><b>${esc(S.two+col)}</b> ${stats(s.two)}</p><p><b>${esc(S.four+col)}</b> ${stats(s.four)}</p>${s.pw?`<p class="pw">${esc(s.pw)}</p>`:''}</li>`}

const F={q:'',h:'',k:'',s:'lv'};try{Object.assign(F,JSON.parse(sessionStorage.dkF))}catch(e){}
function list(){if(!$('q'))return;const S=T.items,q=F.q.trim().toLowerCase().split(/\s+/).filter(Boolean),{h,k,s}=F;
  for(const a of['h','k','s'])$('v').querySelectorAll(`button[data-${a}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]===F[a]));
  const hid=o=>/^(ysra|lytter)$/.test(o.b),nm=o=>bare(o.n),L=G.items.filter(o=>(!h||!o.c||o.c===h)&&(!k||o.k===k)&&q.every(w=>[o.n,o.p,o.sk,(H[o.c]||{}).n||'',T.slot[o.k],hid(o)?'':o.b==='saelger'?S.sold:o.f].join(' ').toLowerCase().includes(w))).sort((a,b)=>s==='n'?nm(a).localeCompare(nm(b),wish):a.lv-b.lv||a.n.localeCompare(b.n,wish));
  $('cnt').textContent=(L.length===G.items.length?S.allN:S.someN).replace('{n}',L.length).replace('{m}',G.items.length)+(h?S.forHero.replace('{the}',T.the[h]):'');$('clr').hidden=!(q.length||h||k);$('none').hidden=!!L.length;
  $('list').innerHTML=L.map(o=>`<li class="box">${it(o)}<div><h3>${esc(o.n)}</h3><p class="m">${f(S.meta,{slot:T.slot[o.k],who:o.c?H[o.c].n:T.any,lv:o.lv})}</p><p class="p">${o.sk?`<b>${esc(o.sk+col)}</b> `:''}${esc(o.p)}</p><p class="s">${stats(o.s)}${o.so?', '+esc(S.sockets):''}</p>${hid(o)?hide(S.reveal,`<p class="d">${f(S.dropped,{n:o.f})}</p>`):o.f?`<p class="d">${f(S.dropped,{n:o.f})}</p>`:o.b==='saelger'?`<p class="d">${esc(S.sold)}</p>`:''}</div></li>`).join('');
  try{sessionStorage.dkF=JSON.stringify(F)}catch(e){}}

$('v').addEventListener('input',e=>{if(e.target.id==='q'){F.q=e.target.value;list()}});
$('v').addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;const d=a.dataset;
  if('q'in d||'hero'in d){Object.assign(F,{q:d.q||'',h:d.hero||'',k:''});return}
  if('show'in d){const x=a.nextElementSibling;x.hidden=false;a.remove();return}
  if(a.id==='clr'){Object.assign(F,{q:'',h:'',k:''});$('q').value='';return list()}
  if(a.closest('#sk')){$('sk').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===a));$('det').innerHTML=skill(H[who],+d.i);return}
  if(a.closest('#pick')){who=d.h;mem('dkHero',who);tint();$('pick').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===a));$('who').innerHTML=whoTxt(H[who]);$('meet').textContent=T.front.meet.replace('{the}',T.the[who]);$('meet').href='#heroes/'+who;
    const id=who,im=new Image();im.alt=H[id].n;im.onload=()=>{if(who!==id||!$('stage'))return;$('stage').prepend(im);im.offsetWidth;im.className='on';$('stage').querySelectorAll(':scope>img').forEach(x=>{if(x!==im){x.className='';setTimeout(()=>x.remove(),700)}})};im.src=`img/hero-${id}.webp`;return}
  if(a.tagName==='BUTTON')for(const k of['h','k','s'])if(k in d&&$('q')){F[k]=d[k];list()}});

const tint=()=>document.documentElement.style.setProperty('--hero',H[who].c);
const links=()=>PAGES.map(k=>`<a class="tab" href="#${k}">${mi(MI[k])}<span>${esc(T.nav[k])}</span></a>`).join('');
const langs=`<div class="langs" role="group" aria-label="${esc(T.lang)}">${Object.entries(LANGS).map(([k,n])=>`<button class="tab" data-lang="${k}" lang="${k==='pt'?'pt-BR':k}" aria-pressed="${k===wish}">${n}</button>`).join('')}</div>`;
$('nav').innerHTML=links();$('sheet').innerHTML=links()+langs;$('lp').innerHTML=langs;$('lb').innerHTML=wish.toUpperCase();$('lb').setAttribute('aria-label',T.lang+col+' '+LANGS[wish]);
const menu=o=>{$('sheet').hidden=!o;$('mb').setAttribute('aria-expanded',o);$('mb').textContent=o?T.close:T.menu};const pick=o=>{$('lp').hidden=!o;$('lb').setAttribute('aria-expanded',o)};pick(false);$('lb').onclick=()=>pick($('lp').hidden);menu(false);$('mb').onclick=()=>menu($('sheet').hidden);
$('sheet').onclick=$('lp').onclick=e=>{const b=e.target.closest('[data-lang]');if(b){mem('dkLang',b.dataset.lang);location.reload()}else if(e.target.closest('a'))menu(false)};addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);pick(false)}});document.addEventListener('click',e=>{if(!e.target.closest('#lb,#lp'))pick(false)});
$('foot').innerHTML=`${STUDIO(124,1)}<p>${f(T.foot,{n:G.ver})} <a class="txt" href="#help">${esc(T.footLink)}</a> <a class="txt" href="#privacy">${esc(T.privacy.h)}</a></p>`;document.documentElement.lang=wish==='pt'?'pt-BR':wish;
let old=null;
function view(){const[a,b]=(location.hash.slice(1)||'home').split('/'),k=PAGE[a]?a:a==='legendaries'?'items':'home',same=old===k,wx=document.querySelector('.mapw');const x=wx&&same?wx.scrollLeft:null,y=scrollY;
  $('v').innerHTML=PAGE[k](b);tint();document.title=k==='home'?T.title:(T.nav[k]||T[k].h)+' - '+T.title;
  document.querySelectorAll('#nav a,#sheet a').forEach(l=>l.getAttribute('href')==='#'+k?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current'));
  if(k==='items'){$('q').value=F.q;list()}
  const m=document.querySelector('.mapw');if(m){const on=m.querySelector('[aria-current]');if(x!==null)m.scrollLeft=x;else if(on)m.scrollLeft=on.offsetLeft-m.clientWidth/2}
  if(same&&b&&old!==null)scrollTo({top:y});else scrollTo(0,0);
  if(k==='world'&&b&&$('land'))$('land').scrollIntoView();old=k}
addEventListener('hashchange',view);view();
}})();
