// Run without browser: node tests/logic.cjs
const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'../spiel.js'),'utf8');
const el=()=>({hidden:false,innerHTML:'',listeners:{},addEventListener(name,fn){this.listeners[name]=fn},querySelectorAll(){return[]},querySelector(){return null},classList:{add(){}},setAttribute(){}});
const elements=new Map();const pick=id=>{if(!elements.has(id))elements.set(id,el());return elements.get(id)};
class ImmediateImage { set src(path){this.path=path;this.onload();} }
let location={href:'https://example.test/nochmal-oma/',search:''};
function goto(u){location.href=u;location.search=new URL(u).search;}
let ctx=vm.createContext({document:{querySelector:pick},window:{addEventListener(){},scrollTo(){}},history:{pushState(_,__,u){goto(u)},replaceState(_,__,u){goto(u)}},location,URL,URLSearchParams,setTimeout:(f,ms)=>{if(ms<1000)f();return 1},clearTimeout(){},Image:ImmediateImage,navigator:{},console});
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
assert.match(view(),/Das Geheimnis der Pirateninsel/);
const adult=run("STATIONS.map(s=>s.adultCorrect)"),child=run("STATIONS.map(s=>s.childCorrect)");
assert.equal(adult.length,6);
for(let i=0;i<6;i++){
 const intro=run('e(STATIONS['+i+'].intro)'), clue=run('e(STATIONS['+i+'].storyHint)'), ending=run('e(STATIONS['+i+'].success)');
 for(const [role,answer] of [['kind',child[i]],['oma',[adult[i]]]]){
  run(`navigate('${role}',${i+1})`);assert.equal(run('solved'),false);assert.equal(run('confirmed'),false);assert.equal(run('chapterDone()'),false);
  lacks('id="next"');lacks('Euer Piratengruß');has('chapter-recovery');has(intro);lacks(clue);lacks(ending);lacks('class="private-solution"');
  has('<p class="reading-text">'+intro+'</p>');
  if(role==='kind'){
    has('aria-label="Lauschender Drache – Hinweis gehört"');has('assets/mumpf-lauscht.webp');lacks('Tipp gehört!</button>');lacks('data-choice=');
    run(`choose(${answer[0]}, {})`);assert.equal(run('picked.length'),0);
    run('heard=true;render()');has('data-choice=');has('id="listen-again"');lacks(clue);lacks(ending);
  } else {has('Laut vorlesen');has('Nicht vorlesen');has('data-choice=');}
  const wrong=(answer[0]+1)%3;
  if(role==='kind'&&answer.length===3){
   // A selected symbol is not evaluated before all three are set and checked.
   for(let j=0;j<2;j++){
    run('choose(0,{});choose(1,{});choose(2,{})');
    assert.equal(run('picked.length'),3);assert.equal(run('solved'),false);
    has('code-selected');lacks('id="next"');
    run('checkCode()');assert.equal(run('solved'),false);assert.equal(run('picked.length'),0);
   }
   has('option hint');
   for(const a of answer){run(`choose(${a},{})`);assert.equal(run('solved'),false);has('code-dials');lacks('id="next"');}
   run('checkCode()');
  }else{
   for(let j=0;j<2;j++)run(`choose(${wrong},{classList:{add(){}},setAttribute(){}})`);
   assert.equal(run('solved'),false);has('option hint');
   for(const a of answer)run(`choose(${a},{})`);
  }
  assert.equal(run('solved'),true);
  if(role==='oma'){
    assert.equal(run('chapterDone()'),false);has('id="confirm-child"');has('class="private-solution"');has(clue);lacks(ending);lacks('id="next"');
    for(const a of child[i])has(run(`e(STATIONS[${i}].childOptions[${a}].label)`));
    has('<p class="reading-text">'+clue+'</p>');
    run('confirmed=true;render()');lacks('id="confirm-child"');lacks('class="private-solution"');
  } else {lacks('class="private-solution"');lacks('id="confirm-child"');}
  assert.equal(run('chapterDone()'),true);has('id="next"');if(role==='kind')has('child-next');lacks('Euer Piratengruß');has(ending);has(clue);has('<p class="reading-text">'+ending+'</p>');
 }
 console.log('Kapitel '+(i+1)+': gemeinsamer Einstieg, Hinweis bleibt geheim, Lösung, Lesestufen, Fehlerhilfe & Weiter-Sperre OK');
}
for(const role of ["kind","oma"]){run(`navigate('${role}',7)`);has('Das Geheimnis ist gelüftet!');has('Euer Piratengruß');has('Wenn ihr Lust habt');}
run("navigate('kind',1)");assert.match(location.search,/rolle=kind&s=1/);for(const role of ["kind","oma"]){run(`navigate('${role}',0)`);has('id="begin"');has('Die Geschichte beginnt');}run('navigate(null)');has('Ich bin das Kind');

const md=fs.readFileSync(require("node:path").join(__dirname,"../geschichte-v05.md"),"utf8");
const sections=md.split(/^#{2,3} .*\n\n/gm).slice(1).map(s=>s.trim()).filter(Boolean);
assert.deepEqual(sections,Array.from(run("[PROLOG,...STATIONS.flatMap(s=>[s.intro,s.storyHint,s.success]),END_STORY]")));
assert.equal(sections.length,20);
for(let i=0;i<6;i++){ const s=run("STATIONS["+i+"]"); assert.equal(s.adultOptions.length,3); assert.equal(s.childOptions.length,3); assert.ok([1,3].includes(s.childCorrect.length)); assert.ok(s.adultCorrect>=0&&s.adultCorrect<=2); assert.ok(s.childCorrect[0]>=0&&s.childCorrect[0]<=2); assert.equal(new Set(s.adultOptions.map(o=>o.label)).size,3); assert.equal(new Set(s.childOptions.map(o=>o.label)).size,3); }
console.log("PASS: alle 6 Kapitel, 12 Rollen-Kapitel-Kombinationen und Finale; Textdatei entspricht dem Spiel.");



assert.deepEqual(Array.from(adult),[1,0,2,1,2,1]);
assert.deepEqual(Array.from(child,c=>Array.from(c)),[[2],[2],[0],[2],[1,2,0],[2]]);
const path=require("node:path");
for(const asset of ["piraten-cover.webp","piraten-szenen.webp","piraten-symbole.webp","piraten-finale-v04.webp","piraten-tuer.webp","piraten-spielzimmer-v02.webp","piraten-kartenzeichen.webp","piraten-anhaenger.webp"]) assert.ok(fs.existsSync(path.join(__dirname,"../assets",asset)),asset);
const css=fs.readFileSync(path.join(__dirname,"../style.css"),"utf8");
for(const o of Array.from(run("STATIONS.flatMap(s=>[...s.adultOptions,...s.childOptions])"))) if(o.visual) assert.ok(css.includes(o.visual.startsWith("map-")?".map-icon."+o.visual+"{":".piraten-picto."+o.visual+"{"),o.visual);
assert.match(run("STATIONS[1].storyHint"),/Beim Krebs ist alles andersherum/);
assert.match(run("STATIONS[4].storyHint"),/Blitz vor der Welle.*Schiff direkt hinter der Welle/);
assert.match(run("STATIONS[5].success"),/eine Flasche mit einer Karte vom Inselsteg.*auf der anderen Seite der Bucht/s);
assert.doesNotMatch(html,/Dino-Buch|Lumi|dino-cover|dino-symbole/);
console.log("PASS: zwölf Aufgaben, Codefolge, Textanschlüsse, Bildklassen und Dateien.");

// Visual clues are present in the child solution stage only, not before listening.
for(const [chapter,cls] of [[1,'landing-map'],[2,'reverse-map'],[3,'water-code'],[4,'fold-clue']]){
 run(`navigate('kind',${chapter})`);lacks(cls);run('heard=true;render()');has(cls);
 run(`navigate('oma',${chapter})`);lacks(cls);
}
run("navigate('kind',4);heard=true;render()");has('puzzle-half left');has('puzzle-half right');lacks('completed-fold');run("choose(2,{})");has('completed-fold');
run("navigate('oma',6)");has('fleet-diagram');
assert.match(run("PROLOG"),/Seit sieben Sommern aber ist es still/);
assert.match(run("STATIONS[5].success"),/Ich habe den Gong gehört/);
assert.match(run("STATIONS[5].success"),/Bei jedem Zug darf ein Schiff genau ein Feld weiterfahren/);
assert.match(run("END_STORY"),/sieben Jahren gewonnen/);
console.log('PASS: neue Karten, Faltbild, Flaschenpost-Zusammenhang, Brettspielregel und Code-Reihenfolge.');

// Exhaustive lock regression: all six permutations, no intermediate validation.
for(const code of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
 run("navigate('kind',5);heard=true;render()");run('checkCode()');assert.equal(run('solved'),false);
 for(const a of code){run(`choose(${a},{})`);assert.equal(run('solved'),false);}
 run('checkCode()');assert.equal(run('solved'),String(code)==='1,2,0');
}
run("navigate('kind',5);heard=true;render();choose(1,{});returnToListening()");
assert.equal(run('picked.length'),0);assert.equal(run('heard'),false);
console.log('PASS: alle sechs Codefolgen, Prüfung erst nach vollständiger Auswahl, erneutes Zuhören.');

// Explicit help regressions: preserve correct prefix, repair incorrect selections,
// offer the actual golden next symbol, never promise a missing mark.
for(const prefix of [[],[0],[1],[2],[1,0],[1,2],[0,2],[2,1],[1,2,0],[1,0,2],[0,1,2],[0,2,1],[2,0,1],[2,1,0]]){
 run("navigate('kind',5);heard=true;render()");
 for(const a of prefix)run(`choose(${a},{})`);
 pick('#help').listeners.click();pick('#help').listeners.click();
 let n=0;const code=[1,2,0];while(n<prefix.length&&prefix[n]===code[n])n++;
 assert.deepEqual(Array.from(run('picked')),prefix.slice(0,n),'preserve correct prefix '+prefix);
 assert.equal(run('solved'),false);
 if(n<3){assert.match(view(),new RegExp('class="option hint" data-choice="'+code[n]+'"'));assert.match(run('feedback'),/goldene/);}
 else{assert.match(run('feedback'),/Code prüfen/);lacks('option hint');}
 for(let i=n;i<3;i++)run(`choose(${code[i]},{})`);
 run('checkCode()');assert.equal(run('solved'),true);
}
run("navigate('kind',7)");pick('#again').listeners.click();assert.equal(run('step'),0);has('Die Geschichte beginnt');
console.log('PASS: Hilfe bei allen möglichen Code-Teileingaben; Neustart beginnt im Prolog.');

// The current release stays in role, chapter, restart and invitation URLs.
for(const role of ["kind","oma"]){for(const chapter of [0,1,6,7]){run(`navigate('${role}',${chapter})`);assert.equal(new URL(location.href).searchParams.get('v'),'051');assert.equal(new URL(run(`url('${role}',0)`)).searchParams.get('v'),'051');}}
run('navigate(null)');assert.equal(new URL(location.href).searchParams.get('v'),'051');assert.match(view(),/Testversion 0\.5/);
assert.match(run('STATIONS[0].storyHint'),/Woher kennt Uroma denn die Zeichen der Piraten/);
assert.match(run('STATIONS[0].success'),/kleines blaues Boot/);
assert.match(run('STATIONS[5].success'),/Farbeimer ab.*Wilma ist hier/s);
assert.match(run('END_STORY'),/in seinem blauen Boot/);
assert.match(run('PROLOG'),/Fernrohr/);
console.log('PASS: V0.5 Versionslinks, Halstuch, Emils Boot und Wiedersehensmoment.');

assert.match(run('END_STORY'),/Fernrohr.*Das Spiel hat begonnen/);
