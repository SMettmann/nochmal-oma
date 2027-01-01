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
assert.match(view(),/Das Licht unter den Wellen/);
const adult=[1,0,2,2,0,1],child=[[2],[1],[3,1],[2],[3],[3,1]];
for(let i=0;i<6;i++){
 const intro=run('e(STATIONS['+i+'].intro)'), clue=run('e(STATIONS['+i+'].storyHint)'), ending=run('e(STATIONS['+i+'].success)');
 for(const [role,answer] of [['kind',child[i]],['oma',[adult[i]]]]){
  run(`navigate('${role}',${i+1})`);assert.equal(run('solved'),false);assert.equal(run('confirmed'),false);assert.equal(run('chapterDone()'),false);
  lacks('id="next"');lacks('Euer Gute-Nacht-Zeichen');has('chapter-recovery');has(intro);lacks(clue);lacks(ending);lacks('class="private-solution"');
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
  assert.equal(run('chapterDone()'),true);has('id="next"');if(role==='kind')has('child-next');lacks('Euer Gute-Nacht-Zeichen');has(ending);has(clue);has('<p class="reading-text">'+ending+'</p>');
 }
 console.log('Kapitel '+(i+1)+': gemeinsamer Einstieg, Hinweis bleibt geheim, Lösung, Lesestufen, Fehlerhilfe & Weiter-Sperre OK');
}
for(const role of ["kind","oma"]){run(`navigate('${role}',7)`);has('Das Licht leuchtet wieder!');has('Euer Gute-Nacht-Zeichen');has('Wenn ihr Lust habt');}
run("navigate('kind',1)");assert.match(location.search,/rolle=kind&s=1/);for(const role of ["kind","oma"]){run(`navigate('${role}',0)`);has('id="begin"');has('Die Geschichte beginnt');}run('navigate(null)');has('Ich bin das Kind');
run("navigate('kind',1);heard=true;render()");has('coast-picto bucket');
run("navigate('kind',3);heard=true;render()");has('coast-picto bow');has('coast-picto button');
run("navigate('kind',4);heard=true;render()");has('coast-picto lid');
run("navigate('kind',6);heard=true;render()");has('coast-picto whale-big');has('coast-picto whale-small');
run("navigate('kind',3);heard=true;choose(3,{});render()");assert.equal(run('picked.length'),1);run('returnToListening();render()');assert.equal(run('picked.length'),1);has('aria-label="Lauschender Drache – Hinweis gehört"');has('assets/mumpf-lauscht.webp');lacks('Tipp gehört!</button>');run('heard=true;render()');assert.equal(run('picked.length'),1);has('option picked');
console.log('PASS: alle 6 Kapitel, 12 Rollen-Kapitel-Kombinationen und Finale. Browserlayout und reale Gespräche benötigen getrennte Praxistests.');
// Lektoratsregression: Die Bildantwort in Kap. 6 wird nicht als Walmama vorweggenommen,
// und die unveränderten Kinderlösungen sind in den Vorlesehinweisen genannt.
assert.doesNotMatch(run('STATIONS[5].intro + STATIONS[5].place'),/Walmutter|Walmama|seine Mama|seine Mutter/);
const naturalClues=[/blauer Eimer/,/Holzkeil/,/rote Knopf.*gelbe Schleife/s,/Topfdeckel/,/großer Wal/,/Zuerst.*kleinen Wal.*Dann.*großen Wal/s];
for(const [i,p] of naturalClues.entries())assert.match(run('STATIONS['+i+'].storyHint'),p);
assert.match(run('STATIONS[1].storyHint'),/Mmmh\?/);
assert.match(run('STATIONS[2].success'),/Mmmmh/);
assert.match(run('STATIONS[5].success'),/blinzelt/);
console.log('PASS: natürliche Lösungshinweise, vorbereitetes Walruf-Motiv und nicht vorweggenommene Auflösung.');
// V0.3: Ursache und Auflösung des Schalhindernisses; vorher eingeführtes Heimkehrsignal.
assert.match(run('STATIONS[2].intro'),/hält das Licht auf/);
assert.match(run('STATIONS[2].success'),/Da ist sie wieder, die goldene Straße/);
assert.match(run('PROLOG'),/Bong, bong, bong!/);
assert.match(run('STATIONS[1].success'),/Lass den Keil stecken, bis du dreimal das Pfannkuchen-Klopfen hörst/);
assert.match(run('END_STORY'),/Bong, bong, bong!.*zieht den Holzkeil unter dem Rad hervor.*kurbelt/s);
console.log('PASS: Schalhindernis und Licht-Rückkehr, vorbereiteter Signalruf und gelöster Holzkeil.');
// V0.3.1: exactly the three jointly agreed story fixes, and markdown/playable text parity.
assert.match(run('STATIONS[0].storyHint'),/Ich dachte, Ole wäre längst zu Hause und ich hätte das Klopfen überhört\./);
assert.match(run('STATIONS[2].storyHint'),/Sie lächelt und zeigt auf ihren Schal\./);
assert.doesNotMatch(run('STATIONS[2].storyHint'),/hält den Schal.*hoch/);
assert.match(run('STATIONS[5].storyHint'),/Das Licht war rund und hell, genau wie der Ring um Mamas Auge\. Du hast gedacht, das wäre deine Mama!/);
const md=fs.readFileSync(require('node:path').join(__dirname,'../geschichte-v031.md'),'utf8');
const readAloud=md.split(/^#{2,3} .*\n\n/gm).slice(1).map(s=>s.trim()).filter(Boolean);
const inGame=run('[PROLOG,...STATIONS.flatMap(s=>[s.intro,s.storyHint,s.success]),END_STORY]');
assert.equal(readAloud.length,20);
assert.deepEqual(readAloud,Array.from(inGame));
console.log('PASS: alle drei Feinschliff-Korrekturen und vollständige Übereinstimmung von Spiel- und Vorlesetext.');
