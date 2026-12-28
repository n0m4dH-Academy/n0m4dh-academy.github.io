'use strict';
(()=>{
const {areas,units,plannedUnits,related}=window.ACADEMY;
const modules=areas.flatMap(a=>a.modules);
const topics=modules.flatMap(m=>m.topics);
const byArea=Object.fromEntries(areas.map(a=>[a.id,a]));
const byModule=Object.fromEntries(modules.map(m=>[m.id,m]));
const byTopic=Object.fromEntries(topics.map(t=>[t.id,t]));
const unitList=()=>Object.values(units).sort((a,b)=>a.id.localeCompare(b.id));
const moduleOf=id=>id.split('.').slice(0,2).join('.');
const topicOf=id=>id.split('.').slice(0,3).join('.');
const link=(kind,id)=>'#'+kind+'/'+encodeURIComponent(id);
const unitStatus=u=>passed(u,record(u.id))?'✓ Superada':Object.values(record(u.id).answers).some(v=>String(v).trim())?'En curso':'Disponible';
const inTopic=id=>unitList().filter(u=>topicOf(u.id)===id);
const inModule=id=>unitList().filter(u=>moduleOf(u.id)===id);
const inArea=id=>unitList().filter(u=>u.id.startsWith(id+'.'));
const $=s=>document.querySelector(s);
const key='n0m4dh-academy-v1';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=v=>String(v??'').trim().toUpperCase().replace(/\s*\+\s*/g,' + ').replace(/\s+/g,' ');
const qs=u=>u.exercises.flatMap(g=>g.questions);
const correct=(q,a)=>q.answers.some(v=>normalize(v)===normalize(a));
let state={theme:'light',units:{}},storageOK=true;
try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&typeof saved==='object'){state={theme:saved.theme==='dark'?'dark':'light',units:saved.units&&typeof saved.units==='object'?saved.units:{}}}}catch{storageOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true}catch{storageOK=false}$('#save-state').textContent=storageOK?'Guardado en este dispositivo':'Guardado no disponible';}
// Preserve the prior demonstration record on the same storage origin.
if(state.units['06.03']&&!state.units['M.06.03.01']){state.units['M.06.03.01']=state.units['06.03'];delete state.units['06.03'];save()}
function record(id){if(!state.units[id]||typeof state.units[id]!=='object') state.units[id]={answers:{},checked:false,passed:false,lab:false};const r=state.units[id];if(!r.answers||typeof r.answers!=='object')r.answers={};return r}

// Maintain the five answers of the original M.00.01 lesson when splitting it.
const oldIntro=state.units['M.00.01.01'];
if(units['M.00.01.01']?.micro&&oldIntro?.answers&&['q1','q2','q3','q4','q5'].some(q=>Object.hasOwn(oldIntro.answers,q))){
 state.units['M.00.01.legacy']=oldIntro;
 delete state.units['M.00.01.01'];
 const mappings={q1:['M.00.01.03','pentest-purpose'],q2:['M.00.01.06','approach-grey'],q3:['M.00.01.04','redteam-purpose'],q4:['M.00.01.07','authorization-required'],q5:['M.00.01.10','findings-absence']};
 for(const [oldKey,[id,newKey]] of Object.entries(mappings)){
  if(typeof oldIntro.answers[oldKey]!=='string'||!oldIntro.answers[oldKey].trim())continue;
  const r=record(id);if(!Object.hasOwn(r.answers,newKey)){r.answers[newKey]=oldIntro.answers[oldKey];r.checked=false;}
 }
 save();
}

function score(u,r){return qs(u).filter(q=>correct(q,r.answers[q.id])).length}
function passed(u,r){return !!r.checked&&qs(u).length>0&&score(u,r)===qs(u).length}
function applyTheme(){document.documentElement.dataset.theme=state.theme;$('#theme').setAttribute('aria-label',state.theme==='dark'?'Activar tema claro':'Activar tema oscuro');$('#theme').textContent=state.theme==='dark'?'☀':'◐'}
applyTheme();
$('.skip').addEventListener('click',e=>{e.preventDefault();$('#main').focus();$('#main').scrollIntoView({block:'start'});});
$('#theme').addEventListener('click',()=>{state.theme=state.theme==='dark'?'light':'dark';applyTheme();save()});
function closeMenu(){ $('#sidebar').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#scrim').hidden=true }
$('#menu').addEventListener('click',()=>{const open=!$('#sidebar').classList.contains('open');if(open){$('#sidebar').classList.add('open');$('#menu').setAttribute('aria-expanded','true');$('#scrim').hidden=false}else closeMenu()});
$('#scrim').addEventListener('click',closeMenu);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const opened=new Set();
function updateProgress(){
 const all=unitList(),finished=all.filter(u=>passed(u,record(u.id))).length,p=all.length?Math.round(finished/all.length*100):0;
 $('#course-count').textContent=finished+'/'+all.length+' unidades disponibles';
 $('#course-percent').textContent=p+'%';$('#course-meter').style.width=p+'%';
 document.querySelectorAll('[data-unit-status]').forEach(el=>{const u=units[el.dataset.unitStatus];if(u)el.textContent=unitStatus(u)});
}
function navLink(kind,id,title,active,extra=''){
 return '<a class="tree-link '+(active?'active':'')+'" href="'+link(kind,id)+'" '+(active?'aria-current="page"':'')+'><span>'+esc(title)+'</span>'+extra+'</a>';
}
function renderNav(kind,id){
 const path=id?id.split('.'):[];const aId=path[0],mId=path.slice(0,2).join('.');
 if(aId)opened.add(aId);if(path.length>=2)opened.add(mId);
 $('.overview-link').classList.toggle('active',kind==='course');
 if(kind==='course')$('.overview-link').setAttribute('aria-current','page');else $('.overview-link').removeAttribute('aria-current');
 $('#module-list').innerHTML=areas.map(a=>'<details class="tree-area" data-tree="'+a.id+'" '+(opened.has(a.id)?'open':'')+'><summary><span class="area-dot '+a.id.toLowerCase()+'"></span><span>'+esc(a.title)+'</span><small>'+a.modules.length+'</small></summary><div class="tree-content">'+navLink('area',a.id,'Ver índice del área',kind==='area'&&id===a.id)+a.modules.map(m=>'<details class="tree-module" data-tree="'+m.id+'" '+(opened.has(m.id)?'open':'')+'><summary><span class="tree-code">'+esc(m.id)+'</span><span>'+esc(m.title)+'</span></summary><div class="tree-content">'+navLink('module',m.id,'Ver temas del módulo',kind==='module'&&id===m.id)+m.topics.map(t=>navLink('topic',t.id,t.id+' · '+t.title,kind==='topic'&&id===t.id,inTopic(t.id).length?'<span class="available-dot" title="Contiene unidades disponibles" aria-label="Contiene unidades disponibles">●</span>':'')+inTopic(t.id).map(u=>navLink('unit',u.id,u.id+' · '+u.title,kind==='unit'&&id===u.id,'<span class="tree-unit-status" data-unit-status="'+esc(u.id)+'">'+esc(unitStatus(u))+'</span>')).join('')).join('')+'</div></details>').join('')+'</div></details>').join('');
 $('#module-list').querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)opened.add(el.dataset.tree);else opened.delete(el.dataset.tree)}));
 updateProgress();
}
function pageShell(body){$('#view').innerHTML='<div class="content">'+body+'<p class="footer">Cybersecurity Auditing — Theory &amp; Practice · Edición piloto · Uso en entornos autorizados</p></div>'}
function crumb(id,includeUnit=false){
 const a=byArea[id.split('.')[0]],m=byModule[moduleOf(id)],t=byTopic[topicOf(id)];
 return '<nav class="breadcrumb" aria-label="Ruta de navegación"><a href="#course">Curso</a>'+(a?' / <a href="'+link('area',a.id)+'">'+esc(a.title)+'</a>':'')+(m?' / <a href="'+link('module',m.id)+'">'+esc(m.id)+'</a>':'')+(t?' / <a href="'+link('topic',t.id)+'">'+esc(t.id)+'</a>':'')+(includeUnit?' / <span aria-current="page">'+esc(id)+'</span>':'')+'</nav>';
}
function badge(n){return '<span class="tag '+(n?'done':'')+'">'+(n?n+' '+(n===1?'unidad disponible':'unidades disponibles'):'En preparación')+'</span>'}
function renderCourse(){
 const all=unitList();renderNav('course');
 pageShell('<div class="hero course-intro"><span class="eyebrow">Curso de auditorías · Programa validado</span><h1>Cybersecurity Auditing<br>Theory &amp; Practice</h1><p>Cuatro áreas conectadas. Aprende metodología, herramientas, programación e inteligencia artificial, una unidad a la vez.</p><div class="course-callout">'+(all[0]?'<a class="button" href="'+link('unit',all[0].id)+'">Empezar · '+esc(all[0].title)+'</a>':'')+'<span class="tag">'+modules.length+' módulos · '+topics.length+' temas</span></div></div><div class="course-grid area-grid">'+areas.map(a=>'<a class="course-card area-card '+a.id.toLowerCase()+'" href="'+link('area',a.id)+'"><span class="eyebrow">'+esc(a.id)+'</span><h2>'+esc(a.title)+'</h2><p>'+esc(a.description)+'</p><div class="area-stats"><strong>'+a.modules.length+'</strong> módulos · '+a.modules.reduce((n,m)=>n+m.topics.length,0)+' temas</div>'+badge(inArea(a.id).length)+'</a>').join('')+'</div><section class="search-panel"><h2>Explorar temas</h2><label for="topic-search">Buscar por nombre o código en las cuatro áreas</label><input id="topic-search" type="search" class="text-answer" placeholder="Ej. TCP Flags, Python, M.05" autocomplete="off"><div id="search-results" aria-live="polite"></div></section>');
 const field=$('#topic-search');
 function search(){const term=field.value.trim().toLowerCase(),results=$('#search-results');if(!term){results.innerHTML='<p class="muted">Selecciona un área o busca un tema concreto.</p>';return}const matches=topics.filter(t=>(t.id+' '+t.title+' '+byModule[moduleOf(t.id)].title).toLowerCase().includes(term));results.innerHTML='<p class="muted">'+matches.length+' temas encontrados</p><div class="topic-list">'+matches.map(t=>topicRow(t)).join('')+'</div>'}
 field.addEventListener('input',search);search();
}
function renderArea(a){
 renderNav('area',a.id);
 pageShell(crumb(a.id)+'<div class="hero"><span class="eyebrow">Área '+esc(a.id)+'</span><h1>'+esc(a.title)+'</h1><p>'+esc(a.description)+'</p>'+(a.id==='A'?'<div class="note">Módulos aprobados; desglose de temas propuesto para revisión.</div>':'')+'<div class="meta"><span class="tag">'+a.modules.length+' módulos</span><span class="tag">'+a.modules.reduce((n,m)=>n+m.topics.length,0)+' temas</span>'+badge(inArea(a.id).length)+'</div></div><div class="course-grid">'+a.modules.map(m=>'<a class="course-card '+(inModule(m.id).length?'available':'')+'" href="'+link('module',m.id)+'"><span class="eyebrow">'+esc(m.id)+'</span><h3>'+esc(m.title)+'</h3><p>'+esc(m.description)+'</p><small>'+m.topics.length+' temas · '+(inModule(m.id).length?inModule(m.id).length+' unidades disponibles':'En preparación')+'</small></a>').join('')+'</div>');
}
function topicRow(t){return '<a class="topic-row" href="'+link('topic',t.id)+'"><span class="topic-code">'+esc(t.id)+'</span><span><strong>'+esc(t.title)+'</strong><small>'+(t.proposed?'Tema propuesto · ':'')+esc(byModule[moduleOf(t.id)].title)+'</small></span>'+badge(inTopic(t.id).length)+'</a>'}
function renderModule(m){
 renderNav('module',m.id);
 pageShell(crumb(m.id)+'<div class="hero"><span class="eyebrow">Módulo '+esc(m.id)+'</span><h1>'+esc(m.title)+'</h1><p>'+esc(m.description)+'</p><div class="meta"><span class="tag">'+m.topics.length+' temas</span>'+badge(inModule(m.id).length)+'</div></div>'+(m.deliverable?'<div class="note"><strong>Entregable profesional</strong><p>'+esc(m.deliverable)+'</p></div>':'')+'<section class="topic-list"><h2>Temas del módulo</h2>'+m.topics.map(topicRow).join('')+'</section>');
}
function relatedLinks(id){const refs=(related[id]||[]).map(x=>byModule[x]).filter(Boolean);return refs.length?'<section class="related"><h2>Conexiones con otras áreas</h2><div class="related-links">'+refs.map(m=>'<a class="tag" href="'+link('module',m.id)+'">'+esc(m.id)+' · '+esc(m.title)+'</a>').join('')+'</div></section>':''}
function renderTopic(t){
 renderNav('topic',t.id);
 const actual=inTopic(t.id),planned=(plannedUnits||[]).filter(u=>topicOf(u.id)===t.id&&!units[u.id]);
 pageShell(crumb(t.id)+'<div class="hero"><span class="eyebrow">Tema '+esc(t.id)+'</span><h1>'+esc(t.title)+'</h1><p>'+esc(byModule[moduleOf(t.id)].title)+'</p>'+(t.proposed?'<div class="note">Tema propuesto para revisión.</div>':'')+'<div class="meta">'+badge(actual.length)+'</div></div><section class="topic-list"><h2>Unidades didácticas</h2>'+actual.map(u=>'<a class="topic-row unit-row" href="'+link('unit',u.id)+'"><span class="topic-code">'+esc(u.id)+'</span><span><strong>'+esc(u.title)+'</strong><small>'+esc(u.duration)+'</small></span><span class="tag">'+esc(unitStatus(u))+'</span></a>').join('')+planned.map(u=>'<div class="topic-row pending"><span class="topic-code">'+esc(u.id)+'</span><strong>'+esc(u.title)+'</strong><span class="tag">En preparación</span></div>').join('')+(!actual.length&&!planned.length?'<div class="note"><strong>En preparación</strong><p>Sus unidades se incorporarán progresivamente.</p></div>':'')+'</section>'+relatedLinks(t.id));
}
function actors(){return '<div class="actors"><div class="actor">Cliente</div><div class="actor">Servidor</div></div>'}
function diagram(s){
 if(s.type==='flags')return '<div class="flag-grid">'+s.items.map(x=>'<div class="flag"><b>'+esc(x[0])+'</b><small>'+esc(x[1])+'</small></div>').join('')+'</div><dl class="flag-list">'+s.items.map(x=>'<div class="flag-row"><dt>'+esc(x[0])+'</dt><dd>'+esc(x[2])+'</dd></div>').join('')+'</dl>';
 if(s.type==='sequence')return '<div class="sequence" aria-label="Secuencia de establecimiento de conexión TCP">'+actors()+'<div class="seq-body">'+s.steps.map(x=>'<div class="seq-step"><b>'+esc(x.label)+'</b><div class="arrow-line '+(x.dir==='left'?'left':'right')+'" aria-hidden="true"></div><small>'+esc(x.detail)+'</small></div>').join('')+'</div></div>';
 if(s.type==='responses')return '<table class="response-table"><thead><tr><th>Respuesta</th><th>Puerto</th><th>Interpretación</th></tr></thead><tbody>'+s.items.map(x=>'<tr>'+x.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 return '';
}

function lessonCards(items,cls=''){return '<div class="lesson-cards '+cls+'">'+items.map(x=>'<div class="lesson-card"><strong>'+esc(x[0])+'</strong>'+(x[1]?'<small>'+esc(x[1])+'</small>':'')+'</div>').join('')+'</div>'}
function lessonBlocks(blocks){return blocks.map(b=>{
 const t=esc(b.text);
 if(b.kind==='details')return '<details class="lesson-details"><summary>'+esc(b.title)+'</summary>'+lessonBlocks(b.blocks)+'</details>';
 if(b.kind==='p')return '<p>'+t+'</p>';
 if(b.kind==='heading')return '<h4>'+t+'</h4>';
 if(b.kind==='note')return '<div class="note">'+t+'</div>';
 if(b.kind==='list'){const tag=b.ordered?'ol':'ul';return '<'+tag+' class="lesson-list">'+b.items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</'+tag+'>'}
 if(b.kind==='table')return '<div class="lesson-table-wrap"><table class="lesson-table"><thead><tr>'+b.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.map(row=>'<tr>'+row.map((x,i)=>i===0?'<th scope="row">'+esc(x)+'</th>':'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 if(b.kind==='cards')return lessonCards(b.items,b.mode==='stack'?'stack':'');
 if(b.kind==='diagram'){
 const arrow='<div class="lesson-arrow" aria-hidden="true">↓</div>';
 const node=x=>'<div class="lesson-node">'+esc(x)+'</div>';
 const cap=b.caption?'<figcaption>'+esc(b.caption)+'</figcaption>':'';
 let body='';
 if(b.mode==='compare')body='<div class="lesson-compare">'+b.items.map(x=>'<div class="lesson-card"><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small></div>').join('<span class="compare-mark" aria-hidden="true">↔</span>')+'</div>';
 if(b.mode==='domains')body=node(b.root)+arrow+'<div class="lesson-domain-grid">'+b.items.map((x,i)=>'<div class="lesson-card domain"><span class="domain-icon" aria-hidden="true">'+['⌗','▣','◎','⚿','☁','▯','♧','◇'][i]+'</span><div><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small></div></div>').join('')+'</div>';
 if(b.mode==='boundary')body='<div class="lesson-boundary-frame"><small>'+esc(b.root)+'</small>'+b.items.map(x=>'<div class="boundary-layer"><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small>').join('')+'<div class="lesson-node">'+esc(b.center||'Prueba permitida')+'</div>'+b.items.map(()=>'</div>').join('')+'</div>';
 if(b.mode==='branch')body=node(b.root)+arrow+lessonCards(b.items,'branch');
 if(b.mode==='network')body=node('Internet')+arrow+'<div class="lesson-boundary"><small>Infraestructura de la organización</small>'+node(b.root)+arrow+lessonCards(b.items,'three')+'</div>';
 if(b.mode==='boxes')body='<div class="lesson-cards three">'+b.items.map((x,i)=>'<div class="lesson-card"><div class="knowledge-box k'+i+'" aria-hidden="true"><div></div><div></div><div></div></div><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small></div>').join('')+'</div>';
 if(b.mode==='steps')body='<ol class="lesson-steps">'+b.items.map((x,i)=>'<li><span class="step-number">'+String(i+1).padStart(2,'0')+'</span><div><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small></div></li>').join('')+'</ol>';
 if(b.mode==='flow')body='<div class="lesson-flow">'+b.items.map(x=>node(x[0])).join('<span aria-hidden="true">→</span>')+'</div>';
 return '<figure class="lesson-diagram">'+body+cap+'</figure>';
 }return '';
 }).join('')}
function lessonEnd(u){return '<article class="page lesson-end"><div class="page-inner"><section class="section"><div class="sec-title"><span class="letter">11</span><h3>Referencias</h3></div><ul class="lesson-list lesson-refs">'+u.references.map(r=>'<li><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a>. '+esc(r.description)+'</li>').join('')+'</ul></section><section class="section"><h2>Lo esencial</h2>'+lessonBlocks([{kind:'list',items:u.essentials}])+'<blockquote class="note">'+esc(u.closing)+'</blockquote></section></div></article>'}

function theory(u){return u.theory.map(s=>'<section class="section"><div class="sec-title">'+(s.letter?'<span class="letter">'+esc(s.letter)+'</span>':'')+'<h3>'+esc(s.title)+'</h3></div>'+(s.blocks?lessonBlocks(s.blocks):'<p>'+esc(s.paragraph)+'</p>'+diagram(s))+(s.note?'<div class="note">'+esc(s.note)+'</div>':'')+'</section>').join('')}
function question(q,n,r){
 const v=r.answers[q.id]??'',id='answer-'+q.id;
 const label='<label class="question-label" id="label-'+esc(q.id)+'" '+(q.type!=='choice'?'for="'+esc(id)+'"':'')+'><span class="qnum">'+n+'.</span> '+esc(q.prompt)+'</label>';
 let input='';
 if(q.type==='text')input='<input class="text-answer" id="'+esc(id)+'" data-q="'+esc(q.id)+'" value="'+esc(v)+'" placeholder="Escribe tu respuesta" autocomplete="off" spellcheck="false">';
 if(q.type==='select')input='<select class="select-answer" id="'+esc(id)+'" data-q="'+esc(q.id)+'"><option value="">Selecciona una respuesta</option>'+q.options.map(o=>'<option '+(o===v?'selected ':'')+'value="'+esc(o)+'">'+esc(o)+'</option>').join('')+'</select>';
 if(q.type==='choice')input='<div class="options" role="radiogroup" aria-labelledby="label-'+esc(q.id)+'">'+q.options.map((o,i)=>'<label class="option"><input type="radio" name="'+esc(q.id)+'" data-q="'+esc(q.id)+'" value="'+esc(o)+'" '+(v===o?'checked':'')+'> '+esc(o)+'</label>').join('')+'</div>';
 return '<div class="question" data-question="'+esc(q.id)+'">'+label+(q.capture?'<pre class="capture">'+esc(q.capture)+'</pre>':'')+(q.direction?'<div aria-hidden="true" class="arrow-line '+(q.direction==='left'?'left':'right')+'"></div>':'')+input+'<button type="button" class="hint" aria-expanded="false" aria-controls="hint-'+esc(q.id)+'">Ver pista</button><div class="hint-text" id="hint-'+esc(q.id)+'" hidden>'+esc(q.hint)+'</div><div class="feedback" aria-live="polite" hidden></div></div>';
}
function exercises(u,r){let n=0;return u.exercises.map((g,i)=>'<section class="section"><div class="sec-title"><span class="letter">'+(i+1)+'</span><h3>'+esc(g.title)+'</h3></div><p class="exercise-description">'+esc(g.description)+'</p>'+(g.type==='sequence'?'<div class="sequence exercise-seq">'+actors()+'<div class="seq-body">':'')+g.questions.map(q=>question(q,++n,r)).join('')+(g.type==='sequence'?'</div></div>':'')+'</section>').join('')}

function microPosition(u){const all=inTopic(u.topic),i=all.findIndex(v=>v.id===u.id),done=all.filter(v=>passed(v,record(v.id))).length;return '<div class="micro-position"><div><strong>Unidad '+(i+1)+' de '+all.length+'</strong><span> · '+done+' superadas</span></div><div class="micro-trail" aria-label="Secuencia de unidades">'+all.map((v,j)=>'<a class="'+(v.id===u.id?'current ': '')+(passed(v,record(v.id))?'complete':'')+'" href="'+link('unit',v.id)+'" title="'+esc(v.title)+'" '+(v.id===u.id?'aria-current="step"':'')+' aria-label="'+esc((j+1)+'. '+v.title+(passed(v,record(v.id))?' · superada':''))+'">'+(passed(v,record(v.id))?'✓':(j+1))+'</a>').join('')+'</div></div>'}
function microNext(u){const all=inTopic(u.topic),i=all.findIndex(v=>v.id===u.id);return '<nav class="micro-next" aria-label="Continuar tema">'+(i>0?'<a class="button secondary" href="'+link('unit',all[i-1].id)+'">← Anterior</a>':'<a class="button secondary" href="'+link('topic',u.topic)+'">Ver todas las unidades</a>')+(i<all.length-1?'<a class="button" href="'+link('unit',all[i+1].id)+'">Siguiente · '+esc(all[i+1].title)+' →</a>':'<a class="button" href="'+link('topic',u.topic)+'">Volver al tema →</a>')+'</nav>'}
function microEnd(u){return '<article class="page lesson-end"><div class="page-inner"><details class="lesson-details"><summary>Referencias</summary><ul class="lesson-list lesson-refs">'+u.references.map(r=>'<li><a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a>. '+esc(r.description)+'</li>').join('')+'</ul></details>'+(u.closing?'<blockquote class="note">'+esc(u.closing)+'</blockquote>':'')+'</div></article>'+microNext(u)}

function renderUnit(u){
 const r=record(u.id),m=byModule[moduleOf(u.id)];renderNav("unit",u.id);
 pageShell(crumb(u.id,true)+(u.micro?microPosition(u):'')+'<div class="hero"><span class="eyebrow">'+esc(m?.title??'')+' · '+esc(u.id)+'</span><h1>'+esc(u.title)+'</h1><p>'+esc(u.subtitle)+'</p><div class="meta"><span class="tag">'+esc(u.duration)+'</span><span class="tag">'+esc(u.level)+'</span><span class="tag" id="unit-status">Pendiente</span></div></div><section class="objectives"><strong>'+(u.micro?'Objetivo':u.layout==='lesson'?'1. Objetivos de aprendizaje':'Qué aprenderás')+'</strong><ul>'+u.objectives.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul></section><div class="spread '+(u.layout==='lesson'?'lesson-spread':'')+'"><article class="page"><header class="page-header"><h2>Theory</h2><span>'+esc(u.id)+' · A</span></header><div class="page-inner">'+theory(u)+(u.micro?'<div class="micro-essential"><strong>Lo esencial</strong><p>'+esc(u.essentials[0])+'</p></div>':'')+'</div></article><article class="page"><header class="page-header"><h2>'+(u.micro?'Comprueba lo aprendido':u.layout==='lesson'?'10. Evaluación de conocimientos':'Practice')+'</h2><span>'+esc(qs(u).length)+' preguntas</span></header><div class="page-inner"><form id="exercise-form">'+exercises(u,r)+'<div class="actions"><button type="submit" class="button">Corregir ejercicios</button><button type="button" id="reset" class="button secondary">Reiniciar unidad</button></div><div id="result" class="result" role="status" hidden></div></form></div></article></div>'+(u.micro?microEnd(u):u.layout==='lesson'?lessonEnd(u):'')+(u.lab?'<section class="lab"><span class="eyebrow">Practical lab</span><h2>'+esc(u.lab.title)+'</h2><p>'+esc(u.lab.text)+'</p><p class="muted">'+esc(u.lab.note)+'</p><label><input id="lab-check" type="checkbox" '+(r.lab?'checked':'')+'> He realizado la práctica (autoregistro)</label></section>':'')+relatedLinks(topicOf(u.id)));
 const form=$('#exercise-form');
 function showFeedback(){
  const total=qs(u).length;const points=score(u,r);const complete=passed(u,r);
  qs(u).forEach(q=>{const el=form.querySelector('[data-question="'+q.id+'"]'),fb=el.querySelector('.feedback');el.classList.remove('correct','incorrect');fb.hidden=!r.checked;fb.className='feedback';if(!r.checked)return;const ok=correct(q,r.answers[q.id]);el.classList.add(ok?'correct':'incorrect');fb.classList.add(ok?'correct':'incorrect');fb.textContent=ok?'✓ Correcto. '+q.explanation:(r.answers[q.id]?'Revisa tu respuesta. ':'Sin responder. ')+q.hint});
  const result=$('#result');result.hidden=!r.checked;
  if(r.checked){const pc=Math.round(points/total*100);result.innerHTML='<div class="result-head"><span>Resultado</span><strong>'+points+' / '+total+'</strong></div><div class="meter" role="progressbar" aria-valuenow="'+pc+'" aria-valuemin="0" aria-valuemax="100" aria-label="Ejercicios correctos"><div style="width:'+pc+'%"></div></div><p>'+(complete?(u.lab?'¡Unidad teórica superada! Puedes continuar con la práctica de laboratorio.':'¡Unidad teórica superada!'):'Puedes revisar las pistas y volver a intentarlo.')+'</p>'}
  const status=$('#unit-status');status.textContent=complete?'✓ Teoría superada':Object.values(r.answers).some(v=>String(v).trim())?'En curso':'Pendiente';status.classList.toggle('done',complete);updateProgress();if(u.micro){const old=$('.micro-position');if(old)old.outerHTML=microPosition(u)}
 }
 form.addEventListener('input',e=>{const q=e.target.dataset.q;if(!q)return;r.answers[q]=e.target.value;r.checked=false;save();showFeedback()});
 form.addEventListener('submit',e=>{e.preventDefault();r.checked=true;save();showFeedback();$('#result').scrollIntoView({block:'nearest',behavior:'smooth'})});
 form.querySelectorAll('.hint').forEach(b=>b.addEventListener('click',()=>{const p=document.getElementById(b.getAttribute('aria-controls'));p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden));b.textContent=p.hidden?'Ver pista':'Ocultar pista'}));
 $('#reset').addEventListener('click',()=>{if(!confirm('¿Borrar las respuestas, el resultado y el registro de práctica de esta unidad?'))return;delete state.units[u.id];save();renderUnit(u)});
 if($('#lab-check'))$('#lab-check').addEventListener('change',e=>{r.lab=e.target.checked;save()});
 showFeedback();
}
function route(){
 closeMenu();const match=location.hash.match(/^#(area|module|topic|unit)\/([A-Z0-9.]+)$/i);const kind=match?.[1],id=match?.[2];
 if(kind==='unit'&&id==='06.03'){location.replace('#unit/M.06.03.01');return;}
 if(kind==='unit'&&units[id])renderUnit(units[id]);
 else if(kind==='topic'&&byTopic[id])renderTopic(byTopic[id]);
 else if(kind==='module'&&byModule[id])renderModule(byModule[id]);
 else if(kind==='area'&&byArea[id])renderArea(byArea[id]);
 else renderCourse();window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
if(!storageOK)$('#save-state').textContent='Guardado no disponible';
})();
