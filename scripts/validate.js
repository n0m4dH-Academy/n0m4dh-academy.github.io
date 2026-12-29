'use strict';
// Content schema and hierarchy regression checks. No external dependencies.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
const run=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
run('curriculum.js');
const {areas,units,plannedUnits,related}=ctx.ACADEMY,modules=areas.flatMap(a=>a.modules),topics=modules.flatMap(m=>m.topics);
assert.equal(areas.length,4);assert.equal(modules.length,56);assert.equal(topics.length,299);
assert.equal(new Set(modules.map(x=>x.id)).size,modules.length);assert.equal(new Set(topics.map(x=>x.id)).size,topics.length);
for(const a of areas){assert.match(a.id,/^[MTPA]$/);for(const m of a.modules){assert.match(m.id,/^[MTPA]\.\d{2}$/);assert.equal(m.id[0],a.id);for(const t of m.topics){assert.match(t.id,/^[MTPA]\.\d{2}\.\d{2}$/);assert.equal(t.id.slice(0,-3),m.id)}}}
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(path.join(d,f.name)):[path.join(d,f.name)]);
const files=walk(path.join(root,'units')).filter(f=>f.endsWith('.js')).sort();
for(const f of files){const before=Object.keys(units).length;run(path.relative(root,f));assert.equal(Object.keys(units).length,before+1,'Each file registers exactly one distinct unit');}
for(const [id,u] of Object.entries(units)){assert.equal(id,u.id);assert.match(id,/^[MTPA]\.\d{2}\.\d{2}\.\d{2}$/);assert.equal(u.module,id.slice(0,4));assert.equal(u.topic,id.slice(0,-3));assert.ok(topics.some(t=>t.id===u.topic));assert.ok(u.title&&u.objectives?.length&&u.theory?.length&&u.exercises?.length);const qs=u.exercises.flatMap(g=>g.questions);assert.ok(qs.length);assert.equal(new Set(qs.map(q=>q.id)).size,qs.length);for(const q of qs){assert.ok(['text','select','choice'].includes(q.type));assert.ok(q.answers?.length&&q.hint&&q.explanation);if(q.type!=='text')for(const a of q.answers)assert.ok(q.options.includes(a));}}
for(const u of plannedUnits)assert.ok(topics.some(t=>t.id===u.id.slice(0,-3)));
for(const [id,refs] of Object.entries(related)){assert.ok(topics.some(t=>t.id===id));for(const ref of refs)assert.ok(modules.some(m=>m.id===ref));}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');for(const f of files)assert.ok(html.includes('src="'+path.relative(root,f).split(path.sep).join('/')+'?v='));
assert.ok(units['M.06.03.01']);assert.equal(units['M.06.03.01'].exercises.flatMap(g=>g.questions).length,9);
const micro=Object.values(units).filter(u=>u.topic==='M.00.01').sort((a,b)=>a.id.localeCompare(b.id));
assert.equal(micro.length,11);
const kinds=['p','heading','note','list','table','cards','diagram','details'],modes=['branch','network','boxes','steps','flow','compare','domains','boundary'];
function checkBlocks(blocks){assert.ok(blocks.length);for(const b of blocks){assert.ok(kinds.includes(b.kind));if(b.kind==='table')for(const row of b.rows)assert.equal(row.length,b.headers.length);if(b.kind==='diagram')assert.ok(modes.includes(b.mode));if(b.kind==='details')checkBlocks(b.blocks);}}
for(const [i,u] of micro.entries()){assert.equal(u.id,'M.00.01.'+String(i+1).padStart(2,'0'));assert.ok(u.micro);assert.equal(u.objectives.length,1);assert.equal(u.theory.length,1);assert.equal(u.essentials.length,1);const q=u.exercises.flatMap(g=>g.questions);assert.ok(q.length>=2&&q.length<=3);checkBlocks(u.theory[0].blocks);assert.ok(u.references.length);}
const principles=Object.values(units).filter(u=>u.topic==='M.00.02').sort((a,b)=>a.id.localeCompare(b.id));
assert.equal(principles.length,12);
for(const [i,u] of principles.entries()){assert.equal(u.id,'M.00.02.'+String(i+1).padStart(2,'0'));assert.ok(u.micro);assert.equal(u.objectives.length,1);assert.equal(u.theory.length,1);assert.equal(u.essentials.length,1);const q=u.exercises.flatMap(g=>g.questions);assert.ok(q.length>=2&&q.length<=3);checkBlocks(u.theory[0].blocks);assert.ok(u.theory[0].blocks[0].kind==='diagram');assert.ok(u.references.length);}
assert.equal(principles.flatMap(u=>u.exercises.flatMap(g=>g.questions)).length,25);
const risks=Object.values(units).filter(u=>u.topic==='M.00.03').sort((a,b)=>a.id.localeCompare(b.id));
assert.equal(risks.length,13);
for(const [i,u] of risks.entries()){assert.equal(u.id,'M.00.03.'+String(i+1).padStart(2,'0'));assert.ok(u.micro);assert.equal(u.objectives.length,1);assert.equal(u.theory.length,1);assert.equal(u.essentials.length,1);const q=u.exercises.flatMap(g=>g.questions);assert.ok(q.length>=2&&q.length<=3);checkBlocks(u.theory[0].blocks);assert.ok(u.theory[0].blocks[0].kind==='diagram');assert.ok(u.references.length);}
assert.equal(risks.flatMap(u=>u.exercises.flatMap(g=>g.questions)).length,27);
const os=Object.values(units).filter(u=>u.topic==='M.00.04').sort((a,b)=>a.id.localeCompare(b.id));
assert.equal(os.length,15);
for(const [i,u] of os.entries()){assert.equal(u.id,'M.00.04.'+String(i+1).padStart(2,'0'));assert.ok(u.micro);assert.equal(u.objectives.length,1);assert.equal(u.theory.length,1);assert.equal(u.essentials.length,1);const q=u.exercises.flatMap(g=>g.questions);assert.ok(q.length>=2&&q.length<=3);checkBlocks(u.theory[0].blocks);assert.ok(u.theory[0].blocks[0].kind==='diagram');assert.ok(u.references.length);}
assert.equal(os.flatMap(u=>u.exercises.flatMap(g=>g.questions)).length,31);
const access=Object.values(units).filter(u=>u.topic==='M.00.05').sort((a,b)=>a.id.localeCompare(b.id));
assert.equal(access.length,17);
for(const [i,u] of access.entries()){assert.equal(u.id,'M.00.05.'+String(i+1).padStart(2,'0'));assert.ok(u.micro);assert.equal(u.objectives.length,1);assert.equal(u.theory.length,1);assert.equal(u.essentials.length,1);const q=u.exercises.flatMap(g=>g.questions);assert.ok(q.length>=2&&q.length<=3);checkBlocks(u.theory[0].blocks);assert.ok(u.theory[0].blocks[0].kind==='diagram');assert.ok(u.references.length);}
assert.equal(access.flatMap(u=>u.exercises.flatMap(g=>g.questions)).length,35);
console.log('PASS: 4 areas, 56 modules, 299 topics, '+files.length+' unit(s); hierarchy, references and exercises valid.');
