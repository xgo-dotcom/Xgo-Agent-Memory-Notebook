const fs=require('fs');const vm=require('vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');const readme=fs.readFileSync(__dirname+'/README.md','utf8');
let pass=0,fail=0;const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m)}};
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m+' got '+JSON.stringify(a));
["Xgo Agent Memory Notebook","v1000.0","A$20/month","Joel Garland","Honest limits","local notebook only","no cloud sync","does not connect to any AI","paste it","Ask first","moelzy merges","All Rights Reserved","localStorage","Guide","step by step","Preview before going live","sample","Export JSON","Export .md","context pack","stale","Never store passwords","quiz","checklist"].forEach(p=>ok(html.includes(p)||readme.includes(p),'includes '+p));
['LICENSE','CODEOWNERS','CONTRIBUTING.md','BRANCH-PROTECTION.md','CODE_OF_CONDUCT.md','README.md','index.html','test.js','icon.webp'].forEach(f=>ok(fs.existsSync(__dirname+'/'+f),'exists '+f));
eq(fs.readdirSync(__dirname).filter(f=>!f.startsWith('.')).length,9,'exactly 9 files');
ok(html.includes('<!DOCTYPE html>'),'doctype');ok(html.includes('lang="en-AU"'),'lang en-AU');
ok(html.includes('name="viewport"'),'viewport');ok(html.includes('class="rail"'),'left rail');
ok((html.match(/<section/g)||[]).length>=6,'at least 6 sections');
ok((html.match(/data-go=/g)||[]).length>=6,'rail buttons wired');
ok(!html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'').includes('http://')&&!html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'').includes('https://'),'no external links except Stripe/PayPal subscription');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(!/<script src=/.test(html),'no external scripts');
ok(!/<link (?![^>]*href="data:)/.test(html),'no external styles (embedded icon favicon allowed)');
ok(!/fetch\(|XMLHttpRequest|WebSocket/.test(html),'no network calls in page');
ok(html.includes('localStorage'),'local storage');ok(html.includes('aria-label'),'aria labels');
ok(html.includes('aria-live'),'aria live');ok(html.includes('role="alert"'),'secret alert role');
ok(html.includes('prefers-reduced-motion'),'reduced motion');ok(html.includes('@media(max-width:520px)'),'phone width');
ok(html.includes('font-size:15.5px'),'smaller clearer font 15.5px');ok(html.includes('font-size:15px'),'phone font 15px');
ok(html.includes('line-height:1.55'),'line height 1.55');ok(html.includes('font-weight:500'),'font weight 500');
ok(html.includes('xgo-watermark'),'watermark');ok(html.includes('data:image/webp;base64,'),'embedded icon data URI');
ok((html.match(/data:image\/webp;base64,/g)||[]).length>=2,'icon embedded favicon + watermark');
ok(html.includes('rel="icon"'),'favicon embedded');ok(html.includes('AI-generated illustration'),'AI-generated illustration label');
ok(html.includes('xgo-diagram'),'diagram');ok(html.includes('How it works — picture guide'),'picture guide');
['Add entries','Tag &amp; rate','Review stale','Export pack','Honest caption'].forEach(p=>ok(html.includes(p),'diagram step '+p));
ok((html.match(/marker-end/g)||[]).length>=3,'diagram arrows');
['The four memory types','Fact','Preference','Decision','Task'].forEach(p=>ok(html.includes(p),'types diagram '+p));
ok((html.match(/<svg/g)||[]).length>=2,'two svg diagrams');
// Honest limits
ok(html.includes('does not connect to any AI or agent'),'no AI connection claim honest');
ok(html.includes('no cloud sync'),'no cloud sync stated');
ok(html.includes('paste it into your AI'),'user pastes export themselves');
ok(html.includes('Never store passwords or secrets'),'never store secrets warning');
ok(html.includes('password manager'),'password manager guidance');
ok(html.includes('confirm('),'delete uses confirm');
ok(readme.includes('step by step'),'readme steps');ok(readme.includes('Honest limits'),'readme limits');
ok(readme.includes('Preview before going live'),'readme preview gate');
ok(readme.includes('A$20/month')&&readme.includes('Joel Garland'),'readme price/author');
ok(readme.includes('local notebook only'),'readme local only');
// Buttons wired
['saveBtn','sampleBtn','clearDraftBtn','reviewBtn','packBtn','copyPackBtn','exportMdBtn','exportJsonBtn','clearAllBtn','quizBtn'].forEach(id=>{
  ok(html.includes('id="'+id+'"'),'button exists '+id);
  ok(html.includes("$('"+id+"').addEventListener"),'button wired '+id);
});
['title','type','importance','reviewDate','tags','body','search','filterType','filterImportance','importFile','packText','includeStale','secretWarn','entriesList','staleList'].forEach(id=>ok(html.includes('id="'+id+'"'),'field exists '+id));
// Logic
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(script);ok(true,'inline script parses');
const logic=script.match(/\/\*LOGIC-START\*\/([\s\S]*?)\/\*LOGIC-END\*\//)[1];
const ctx={};vm.createContext(ctx);vm.runInContext(logic,ctx);
eq(ctx.TYPES,['fact','preference','decision','task'],'types list');
eq(ctx.cleanTags('Work, style, WORK, , family '),['work','style','family'],'cleanTags dedupe/lower');
eq(ctx.cleanTags([' A B ','a b','C']),['a b','c'],'cleanTags array');
eq(ctx.cleanTags(''),[],'cleanTags empty');
eq(ctx.slugify('Short Answers First!'),'short-answers-first','slugify');
eq(ctx.slugify('!!!'),'memory','slugify fallback');
eq(ctx.clampImportance(9),5,'importance clamp high');eq(ctx.clampImportance(0),1,'importance clamp low');
eq(ctx.clampImportance('x'),3,'importance default');eq(ctx.clampImportance('4'),4,'importance string');
eq(ctx.validType('TASK'),'task','validType case');eq(ctx.validType('bogus'),'fact','validType fallback');
eq(ctx.validDateStr('2026-12-28'),'2026-12-28','validDate ok');eq(ctx.validDateStr('28/12/2026'),'','validDate rejects AU format');
eq(ctx.validDateStr(''),'','validDate empty');
// Secret detection: blocked patterns
ok(ctx.hasSecret('password=hunter2'),'blocks password=');
ok(ctx.hasSecret('Password: hunter2'),'blocks Password:');
ok(ctx.hasSecret('api_key=abc123xyz'),'blocks api_key=');
ok(ctx.hasSecret('API key: abc123xyz'),'blocks API key:');
ok(ctx.hasSecret('secret=abc123'),'blocks secret=');
ok(ctx.hasSecret('access_token=abc123'),'blocks access_token=');
ok(ctx.hasSecret('Authorization Bearer abcdefghij123456'),'blocks bearer token');
ok(ctx.hasSecret('-----BEGIN PRIVATE KEY-----'),'blocks private key block');
ok(ctx.hasSecret('key is sk-abcdefghijklmnop1234'),'blocks sk- shape');
ok(ctx.hasSecret('ghp_abcdefghijklmnopqrstuvwx'),'blocks github token shape');
ok(ctx.hasSecret('AKIAIOSFODNN7EXAMPLE'),'blocks AWS key shape');
ok(ctx.hasSecret('card 1234 5678 9012 3456'),'blocks card shape');
ok(ctx.detectSecrets('password=x and api_key=y').length>=2,'multiple secret hits');
// Secret detection: safe text passes
ok(!ctx.hasSecret('Prefers short answers first, Australian spelling'),'safe preference passes');
ok(!ctx.hasSecret('Never store your password in memory'),'mentioning password word passes');
ok(!ctx.hasSecret('API keys belong in a password manager'),'guidance text passes');
ok(!ctx.hasSecret(''),'empty passes');ok(!ctx.hasSecret(null),'null passes');
eq(ctx.detectSecrets('hello world'),[],'no hits clean text');
// Entries
eq(ctx.cleanEntry(null),null,'cleanEntry null');
eq(ctx.cleanEntry({title:'  ',body:' '}),null,'cleanEntry blank dropped');
eq(ctx.cleanEntry({title:' T ',body:' B ',type:'task',importance:9,tags:'x,y',reviewDate:'2027-01-15'}).importance,5,'cleanEntry clamps importance');
eq(ctx.cleanEntry({body:'only body'}).title,'Untitled memory','cleanEntry default title');
eq(ctx.cleanEntry({title:'T',reviewDate:'junk'}).reviewDate,'','cleanEntry drops bad date');
eq(ctx.cleanEntries('nope'),[],'cleanEntries non-array');
eq(ctx.cleanEntries([{id:'a',title:'A'},{id:'a',title:'dup'},{title:'B'}]).length,2,'cleanEntries dedupe id');
const today='2026-12-28';
const entries=[
 {id:'1',title:'Short answers',body:'Brief first',type:'preference',importance:5,tags:['style'],reviewDate:'',created:'2026-12-01',updated:'2026-12-20'},
 {id:'2',title:'Lives in Brisbane',body:'Coast home',type:'fact',importance:3,tags:['home'],reviewDate:'2026-12-01',created:'2026-11-01',updated:'2026-11-01'},
 {id:'3',title:'Book venue',body:'For March event',type:'task',importance:4,tags:['work'],reviewDate:'2027-01-05',created:'2026-12-10',updated:'2026-12-10'},
 {id:'4',title:'Old decision',body:'Ship v1',type:'decision',importance:2,tags:['work'],reviewDate:'',created:'2026-08-01',updated:'2026-08-01'}
].map(e=>ctx.cleanEntry(e));
eq(ctx.searchEntries(entries,'brief').map(e=>e.id),['1'],'search body');
eq(ctx.searchEntries(entries,'WORK').map(e=>e.id),['3','4'],'search tag case-insensitive');
eq(ctx.searchEntries(entries,'').length,4,'search empty all');
eq(ctx.searchEntries(entries,'zzz'),[],'search no match');
eq(ctx.filterEntries(entries,'','task',1).map(e=>e.id),['3'],'filter type');
eq(ctx.filterEntries(entries,'','all',4).map(e=>e.id),['1','3'],'filter min importance');
eq(ctx.filterEntries(entries,'work','decision',1).map(e=>e.id),['4'],'filter search+type');
eq(ctx.sortEntries(entries).map(e=>e.id),['1','3','2','4'],'sort importance desc');
// Stale logic
eq(ctx.daysUntil('2027-01-05',today),8,'daysUntil future');
eq(ctx.daysUntil('2026-12-01',today),-27,'daysUntil past');
eq(ctx.daysUntil('',today),null,'daysUntil empty');
ok(ctx.isStale(entries[1],today),'stale review passed');
ok(!ctx.isStale(entries[0],today),'fresh no-date not stale');
ok(ctx.isStale(entries[3],today),'stale untouched 90+ no date');
ok(!ctx.isStale(entries[2],today),'future review not stale');
ok(ctx.isDueSoon(entries[2],today),'due soon within 14');
ok(!ctx.isDueSoon(entries[1],today),'past date not due-soon');
ok(!ctx.isDueSoon(entries[0],today),'no date not due-soon');
ok(ctx.staleReason(entries[1],today).includes('review date passed'),'stale reason review');
ok(ctx.staleReason(entries[3],today).includes('untouched'),'stale reason untouched');
eq(ctx.staleEntries(entries,today).map(e=>e.id).sort(),['2','4'],'stale finder finds both');
// Summary + pack
const s=ctx.summarise(entries,today);
eq(s.total,4,'summary total');eq(s.byType,{fact:1,preference:1,decision:1,task:1},'summary byType');
eq(s.stale,2,'summary stale');eq(s.dueSoon,1,'summary dueSoon');eq(s.topImportance,1,'summary top');
eq(s.averageImportance,3.5,'summary average');eq(s.topTags[0],'work','summary top tag');
ok(ctx.summaryLine(entries,today).includes('4 entries'),'summary line count');
ok(ctx.summaryLine([],today).includes('No entries yet'),'summary line empty');
eq(ctx.stars(5),'★★★★★','stars 5');eq(ctx.stars(1),'★☆☆☆☆','stars 1');eq(ctx.stars(9),'★★★★★','stars clamp');
ok(ctx.entryToMarkdown(entries[0]).includes('**Short answers**'),'entry markdown title');
ok(ctx.entryToMarkdown(entries[0]).includes('importance 5/5'),'entry markdown importance');
const pack=ctx.contextPack(entries,{today});
ok(pack.includes('# Agent memory context pack'),'pack header');
ok(pack.includes('## Preferences'),'pack preferences group');
ok(pack.includes('## Tasks'),'pack tasks group');
ok(!pack.includes('Lives in Brisbane'),'pack excludes stale by default');
ok(!pack.includes('Old decision'),'pack excludes untouched stale');
ok(pack.includes('2 stale entries left out'),'pack notes skipped stale');
ok(pack.includes('pasted in by the user'),'pack honest footer');
const packAll=ctx.contextPack(entries,{today,includeStale:true});
ok(packAll.includes('Lives in Brisbane'),'pack includeStale keeps stale');
ok(ctx.contextPack([],{today}).includes('No memory entries yet'),'pack empty');
// Samples + import
const samples=ctx.sampleEntries(today);
eq(samples.length,4,'four samples');
eq(samples.map(e=>e.type).sort(),['decision','fact','preference','task'],'samples cover types');
ok(samples.every(e=>!ctx.hasSecret(e.title+' '+e.body)),'samples contain no secrets');
eq(ctx.staleEntries(samples,today).length,1,'one sample deliberately stale');
const imp=ctx.parseImport(JSON.stringify({entries:[{id:'x',title:'Good',body:'fine'},{id:'y',title:'Bad',body:'password=hunter2'}]}));
eq(imp.entries.length,1,'import keeps good');eq(imp.skippedSecrets,1,'import skips secret entry');
eq(ctx.parseImport(JSON.stringify([{title:'Array form'}])).entries.length,1,'import array form');
let threw=false;try{ctx.parseImport('{"nope":1}')}catch(e){threw=true}ok(threw,'import rejects non-backup');
threw=false;try{ctx.parseImport('not json')}catch(e){threw=true}ok(threw,'import rejects invalid json');
// Quiz + checklist + excerpt
eq(ctx.quizScore({q1:'b',q2:'a',q3:'b',q4:'c',q5:'a'}),{score:5,total:5},'quiz perfect');
eq(ctx.quizScore({}),{score:0,total:5},'quiz empty');
eq(ctx.quizScore({q1:'b',q2:'b'}).score,1,'quiz partial');
eq(ctx.checklistScore(3,6),{checked:3,total:6,percent:50},'checklist half');
eq(ctx.checklistScore(9,6).percent,100,'checklist clamp');
eq(ctx.checklistScore(0,0).percent,0,'checklist zero total');
eq(ctx.excerpt('short'),'short','excerpt short');
ok(ctx.excerpt('x'.repeat(300)).endsWith('…'),'excerpt truncates');
// Generated checks
for(let n=1;n<=5;n++){eq(ctx.clampImportance(n),n,'importance identity '+n);eq(ctx.stars(n).length,5,'stars length '+n)}
for(let i=0;i<20;i++){const q='tag'+i;eq(ctx.searchEntries([{id:'x',title:'T',body:'b',type:'fact',importance:3,tags:[q]}],q).length,1,'search generated '+i)}
for(let d=0;d<15;d++){const e=ctx.cleanEntry({title:'T',reviewDate:'2027-01-'+String(1+d).padStart(2,'0')});eq(ctx.isDueSoon(e,today),d<=10,'dueSoon boundary offset '+d)}
for(let i=0;i<10;i++){ok(ctx.hasSecret('password=value'+i),'secret generated '+i);ok(!ctx.hasSecret('preference number '+i),'safe generated '+i)}
console.log('Xgo Agent Memory Notebook: '+pass+'/'+(pass+fail)+' tests passed');process.exit(fail?1:0);
