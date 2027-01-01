// Run without browser: node tests/logic.cjs
const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'../spiel.js'),'utf8');
const el=()=>({hidden:false,innerHTML:'',addEventListener(){},querySelectorAll(){return[]},querySelector(){return null},classList:{add(){}},setAttribute(){}});
const elements=new Map();const pick=id=>{if(!elements.has(id))elements.set(id,el());return elements.get(id)};
let location={href:'https://example.test/nochmal-oma/',search:''};
function goto(u){location.href=u;location.search=new URL(u).search;}
let ctx=vm.createContext({document:{querySelector:pick},window:{addEventListener(){},scrollTo(){}},history:{pushState(_,__,u){goto(u)},replaceState(_,__,u){goto(u)}},location,URL,URLSearchParams,setTimeout:f=>f(),clearTimeout(){},navigator:{},console});
vm.runInContext(html,ctx);const run=code=>vm.runInContext(code,ctx);
const view=()=>{
 const body=pick('#app').innerHTML;
 assert.doesNotMatch(body,/id="(?:read|read-intro|read-end)"|🔊|Diesen Abschnitt anhören/);
 return body;
};
assert.doesNotMatch(html,/speechSynthesis|SpeechSynthesisUtterance|function speak\(/);
assert.doesNotMatch(html,/greeting-trail|earned-token|tokenName|Unser Gruß/);
const has=(t)=>assert.ok(view().includes(t),'Expected '+t);
const lacks=(t)=>assert.ok(!view().includes(t),'Unexpected '+t);
assert.match(view(),/Wer hat den Kuchen geklaut?/);
const adult=run("STATIONS.map(s=>s.adultCorrect)"),child=run("STATIONS.map(s=>s.childCorrect)");
assert.equal(adult.length,6);
for(let i=0;i<6;i++){
 const intro=run('e(STATIONS['+i+'].intro)'), clue=run('e(STATIONS['+i+'].storyHint)'), ending=run('e(STATIONS['+i+'].success)');
 for(const [role,answer] of [['kind',child[i]],['oma',[adult[i]]]]){
  run(`navigate('${role}',${i+1})`);assert.equal(run('solved'),false);assert.equal(run('confirmed'),false);assert.equal(run('chapterDone()'),false);
  lacks('id="next"');lacks('Euer Detektiv-Zeichen');has('chapter-recovery');has(intro);lacks(clue);lacks(ending);lacks('class="private-solution"');
  has('<p class="reading-text">'+intro+'</p>');
  if(role==='kind'){
    has('aria-label="Lauschender Drache – Hinweis gehört"');has('assets/mumpf-lauscht.webp');lacks('Tipp gehört!</button>');lacks('data-choice=');
    run(`choose(${answer[0]}, {})`);assert.equal(run('picked.length'),0);
    run('heard=true;render()');has('data-choice=');has('id="listen-again"');lacks(clue);lacks(ending);
  } else {has('Laut vorlesen');has('Nicht vorlesen');has('data-choice=');}
  const wrong=(answer[0]+1)%3;for(let j=0;j<2;j++)run(`choose(${wrong},{classList:{add(){}},setAttribute(){}})`);
  assert.equal(run('solved'),false);has('option hint');
  for(const a of answer)run(`choose(${a},{})`);
  assert.equal(run('solved'),true);
  if(role==='oma'){
    assert.equal(run('chapterDone()'),false);has('id="confirm-child"');has('class="private-solution"');has(clue);lacks(ending);lacks('id="next"');
    for(const a of child[i])has(run(`e(STATIONS[${i}].childOptions[${a}].label)`));
    has('<p class="reading-text">'+clue+'</p>');
    run('confirmed=true;render()');lacks('id="confirm-child"');lacks('class="private-solution"');
  } else {lacks('class="private-solution"');lacks('id="confirm-child"');}
  assert.equal(run('chapterDone()'),true);has('id="next"');if(role==='kind')has('child-next');lacks('Euer Detektiv-Zeichen');has(ending);has(clue);has('<p class="reading-text">'+ending+'</p>');
 }
 console.log('Kapitel '+(i+1)+': gemeinsamer Einstieg, Hinweis bleibt geheim, Lösung, Lesestufen, Fehlerhilfe & Weiter-Sperre OK');
}
for(const role of ["kind","oma"]){run(`navigate('${role}',7)`);has('Der Kuchenfall ist gelöst!');has('Euer Detektiv-Zeichen');has('Wenn ihr Lust habt');}
run("navigate('kind',1)");assert.match(location.search,/rolle=kind&s=1/);for(const role of ["kind","oma"]){run(`navigate('${role}',0)`);has('id="begin"');has('Die Geschichte beginnt');}run('navigate(null)');has('Ich bin das Kind');

const md=fs.readFileSync(require("node:path").join(__dirname,"../geschichte-v03.md"),"utf8");
const sections=md.split(/^#{2,3} .*\n\n/gm).slice(1).map(s=>s.trim()).filter(Boolean);
assert.deepEqual(sections,Array.from(run("[PROLOG,...STATIONS.flatMap(s=>[s.intro,s.storyHint,s.success]),END_STORY]")));
assert.equal(sections.length,20);
for(let i=0;i<6;i++){ const s=run("STATIONS["+i+"]"); assert.equal(s.adultOptions.length,3); assert.equal(s.childOptions.length,3); assert.equal(s.childCorrect.length,1); assert.ok(s.adultCorrect>=0&&s.adultCorrect<=2); assert.ok(s.childCorrect[0]>=0&&s.childCorrect[0]<=2); assert.equal(new Set(s.adultOptions.map(o=>o.label)).size,3); assert.equal(new Set(s.childOptions.map(o=>o.label)).size,3); }
console.log("PASS: alle 6 Kapitel, 12 Rollen-Kapitel-Kombinationen und Finale; Textdatei entspricht dem Spiel.");

// Check the specific corrections agreed on in the editorial review.
assert.match(run("PROLOG"), /gestern Abend/);
assert.match(run("PROLOG"), /eilig aus dem Bett gesprungen/);
for (let i=0;i<5;i++) assert.doesNotMatch(run("STATIONS["+i+"].intro+' '+STATIONS["+i+"].storyHint+' '+STATIONS["+i+"].success"), /\bIlse\b/);
assert.match(run("STATIONS[2].intro"), /Zuckerguss inzwischen fest/);
assert.match(run("STATIONS[4].success"), /beim Aufstehen/);
assert.match(run("STATIONS[5].storyHint"), /Flurlampe.*Augen geschlossen/);
assert.match(run("STATIONS[5].storyHint"), /Ehe ich mich bedanken konnte/);
assert.doesNotMatch(md,/heute Morgen|Frau Ilse|wie haben Sie|Diesmal ganz wach|Diesmal war ich sogar wach/);
assert.deepEqual(Array.from(adult),[1,0,2,0,1,1]);
assert.deepEqual(Array.from(child,c=>c[0]),[2,2,1,2,1,2]);
const path=require("node:path");
assert.ok(fs.existsSync(path.join(__dirname,"../assets/schlafmuetze.webp")));
assert.match(fs.readFileSync(path.join(__dirname,"../style.css"),"utf8"),/sleep-cap\{[^}]*schlafmuetze.webp/);
assert.match(fs.readFileSync(path.join(__dirname,"../index.html"),"utf8"),/style.css\?v=030/);
assert.match(html,/Testversion 0.3/);
console.log("PASS: Redaktion, Rätsel-Lösungen, Schlafmützen-Asset und Version 0.3.");

// The second review: no ladder or long yarn trail, coherent visual answer.
assert.doesNotMatch(md,/Holzleiter|\bLeiter\b|Sprosse|langer loser Faden|Ilse geht neben ihm/);
assert.match(run("STATIONS[2].storyHint"), /kurzen Faden.*Nagel/);
assert.match(run("STATIONS[2].storyHint"), /Holztreppe.*untersten Stufe.*Büschel roter Wolle/s);
assert.equal(run("STATIONS[2].childOptions[1].label"),"Holztreppe");
assert.equal(run("STATIONS[2].childOptions[1].visual"),"attic-stairs");
assert.match(run("STATIONS[2].success"),/dritten Stufe/);
assert.match(run("STATIONS[4].success"), /Ach, darum war mein Kopfkissen beim Aufstehen weg/);
assert.match(run("STATIONS[5].success"), /Ilse folgt den beiden/);
assert.match(run("END_STORY"), /kleine Holztreppe/);
for (const asset of ["wollspur-v03.webp","holztreppe.webp"]) assert.ok(fs.existsSync(path.join(__dirname,"../assets",asset)),asset);
const style=fs.readFileSync(path.join(__dirname,"../style.css"),"utf8");
assert.match(style,/scene-2\{[^}]*wollspur-v03.webp/);
assert.match(style,/attic-stairs\{[^}]*holztreppe.webp/);
console.log("PASS: Holztreppe, kurze Wollspur, Kissen-Erkenntnis und korrekte Bildverweise.");
