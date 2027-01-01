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
assert.match(view(),/Rettungsmission auf dem Mond/);
const adult=run("STATIONS.map(s=>s.adultCorrect)"),child=run("STATIONS.map(s=>s.childCorrect)");
assert.equal(adult.length,6);
for(let i=0;i<6;i++){
 const intro=run('e(STATIONS['+i+'].intro)'), clue=run('e(STATIONS['+i+'].storyHint)'), ending=run('e(STATIONS['+i+'].success)');
 for(const [role,answer] of [['kind',child[i]],['oma',[adult[i]]]]){
  run(`navigate('${role}',${i+1})`);assert.equal(run('solved'),false);assert.equal(run('confirmed'),false);assert.equal(run('chapterDone()'),false);
  lacks('id="next"');lacks('Euer Mond-Gruß');has('chapter-recovery');has(intro);lacks(clue);lacks(ending);lacks('class="private-solution"');
  has('<p class="reading-text">'+intro+'</p>');
  if(role==='kind'){
    has('aria-label="Lauschender Drache – Hinweis gehört"');has('assets/mumpf-lauscht.webp');lacks('Tipp gehört!</button>');lacks('data-choice=');
    run(`choose(${answer[0]}, {})`);assert.equal(run('picked.length'),0);
    run('heard=true;render()');has('data-choice=');has('id="listen-again"');lacks(clue);lacks(ending);
  } else {has('Laut vorlesen');has('Nicht vorlesen');has('data-choice=');}
  const wrong=(answer[0]+1)%3;for(let j=0;j<2;j++)run(`choose(${wrong},{classList:{add(){}},setAttribute(){}})`);
  assert.equal(run('solved'),false);has('option hint');
  for(const [j,a] of answer.entries()){run(`choose(${a},{})`);if(j<answer.length-1){assert.equal(run("solved"),false);lacks("id=\"next\"");has("sequence");assert.equal(run("picked.length"),j+1);}}
  assert.equal(run('solved'),true);
  if(role==='oma'){
    assert.equal(run('chapterDone()'),false);has('id="confirm-child"');has('class="private-solution"');has(clue);lacks(ending);lacks('id="next"');
    for(const a of child[i])has(run(`e(STATIONS[${i}].childOptions[${a}].label)`));
    has('<p class="reading-text">'+clue+'</p>');
    run('confirmed=true;render()');lacks('id="confirm-child"');lacks('class="private-solution"');
  } else {lacks('class="private-solution"');lacks('id="confirm-child"');}
  assert.equal(run('chapterDone()'),true);has('id="next"');if(role==='kind')has('child-next');lacks('Euer Mond-Gruß');has(ending);has(clue);has('<p class="reading-text">'+ending+'</p>');
 }
 console.log('Kapitel '+(i+1)+': gemeinsamer Einstieg, Hinweis bleibt geheim, Lösung, Lesestufen, Fehlerhilfe & Weiter-Sperre OK');
}
for(const role of ["kind","oma"]){run(`navigate('${role}',7)`);has('Die Rettungsmission ist gelungen!');has('Euer Mond-Gruß');has('Wenn ihr Lust habt');}
run("navigate('kind',1)");assert.match(location.search,/rolle=kind&s=1/);for(const role of ["kind","oma"]){run(`navigate('${role}',0)`);has('id="begin"');has('Die Geschichte beginnt');}run('navigate(null)');has('Ich bin das Kind');

const md=fs.readFileSync(require("node:path").join(__dirname,"../geschichte-v03.md"),"utf8");
const sections=md.split(/^#{2,3} .*\n\n/gm).slice(1).map(s=>s.trim()).filter(Boolean);
assert.deepEqual(sections,Array.from(run("[PROLOG,...STATIONS.flatMap(s=>[s.intro,s.storyHint,s.success]),END_STORY]")));
assert.equal(sections.length,20);
for(let i=0;i<6;i++){ const s=run("STATIONS["+i+"]"); assert.equal(s.adultOptions.length,3); assert.equal(s.childOptions.length,3); assert.ok(s.childCorrect.length===1||s.childCorrect.length===3); assert.ok(s.adultCorrect>=0&&s.adultCorrect<=2); assert.ok(s.childCorrect[0]>=0&&s.childCorrect[0]<=2); assert.equal(new Set(s.adultOptions.map(o=>o.label)).size,3); assert.equal(new Set(s.childOptions.map(o=>o.label)).size,3); }
console.log("PASS: alle 6 Kapitel, 12 Rollen-Kapitel-Kombinationen und Finale; Textdatei entspricht dem Spiel.");


assert.deepEqual(Array.from(adult),[1,0,2,1,0,1]);
assert.deepEqual(Array.from(child,c=>Array.from(c)),[[2],[1],[0],[2],[1,2,0],[2]]);
assert.match(run("STATIONS[1].storyHint"),/Strich, Strich, Stern/);
assert.match(run("STATIONS[4].storyHint"),/Zuerst hält unser Kranhaken.*Dann öffnet Knut seine Hand.*ganz zum Schluss zieht die Winde/s);
assert.match(run("STATIONS[5].storyHint"),/unten im Krater kam mein Funk nicht über den Rand/);
const rescue=run("STATIONS[5].success");
assert.match(rescue,/blaue Seil vom Kranhaken löst.*Kranhaken nach Knuts Zugring und hält ihn fest.*grüne Licht.*Erst jetzt löst Floh Knuts Bremse.*Bremse wieder an.*löst den Kranhaken/s);
assert.match(run("PROLOG"),/seinen Freund Knut/);
assert.match(run("STATIONS[0].storyHint"),/Rolle nennt man Winde/);
assert.match(run("STATIONS[1].storyHint"),/Stempeln.*Strich, Strich, Stern/s);
assert.doesNotMatch(run("STATIONS[4].storyHint"),/grüne[s]? Licht/);
assert.match(run("STATIONS[5].storyHint"),/Ich wollte Knut nur seine Antenne zurückholen.*sagt Juri.*Ich habe es mit meinem Funkgerät/s);
assert.match(run("STATIONS[5].success"),/Habt ihr Floh\?/);
assert.match(run("STATIONS[4].success"),/Schatten des Doppelbergs/);
assert.match(run("END_STORY"),/hielt fest/);
assert.doesNotMatch(html,/kuchen-cover|kuchen-szenen|Kuchenfall|Detektivbuch/);
const path=require("node:path");
for (const asset of ["mond-cover.webp","mond-szenen.webp","mond-symbole.webp","mond-rettung.webp"]) assert.ok(fs.existsSync(path.join(__dirname,"../assets",asset)),asset);
run("navigate('kind',2);heard=true;render()");has("moon-pattern");has("Strich – Strich – Stern");
run("navigate('kind',5);heard=true;render()");has("sequence-options");has("Kranhaken hält das blaue Seil");has("Knut öffnet seine Hand");has("Floh wird hochgezogen");run("choose(1,{})");assert.equal(run("picked.length"),1);
run("choose(0,{classList:{add(){}},setAttribute(){}})");assert.equal(run("picked.length"),1);assert.equal(run("solved"),false);
run("choose(2,{})");lacks('id="next"');run("choose(0,{})");has('id="next"');
console.log("PASS: Muster, falsche Reihenfolge, dreiteilige Hörlösung, Logik und Mond-Assets.");

assert.match(run("STATIONS[3].intro"),/ohne von ihren Anzeigen aufzuschauen/);
assert.match(run("END_STORY"),/Knuts Hand ist noch geschlossen/);
assert.doesNotMatch(html,/Knuts Greifer/);
console.log("PASS: letzte Anschluss- und Sprachkorrekturen V0.3");
