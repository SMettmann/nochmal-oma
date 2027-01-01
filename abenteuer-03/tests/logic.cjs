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
assert.match(view(),/Der Schatz im Zauberwald/);
const adult=[1,0,2,1,0,1],child=[[2],[2],[1],[3,0],[2,0],[2]];
for(let i=0;i<6;i++){
 const intro=run('e(STATIONS['+i+'].intro)'), clue=run('e(STATIONS['+i+'].storyHint)'), ending=run('e(STATIONS['+i+'].success)');
 for(const [role,answer] of [['kind',child[i]],['oma',[adult[i]]]]){
  run(`navigate('${role}',${i+1})`);assert.equal(run('solved'),false);assert.equal(run('confirmed'),false);assert.equal(run('chapterDone()'),false);
  lacks('id="next"');lacks('Euer Schatzsucher-Zeichen');has('chapter-recovery');has(intro);lacks(clue);lacks(ending);lacks('class="private-solution"');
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
  assert.equal(run('chapterDone()'),true);has('id="next"');if(role==='kind')has('child-next');lacks('Euer Schatzsucher-Zeichen');has(ending);has(clue);has('<p class="reading-text">'+ending+'</p>');
 }
 console.log('Kapitel '+(i+1)+': gemeinsamer Einstieg, Hinweis bleibt geheim, Lösung, Lesestufen, Fehlerhilfe & Weiter-Sperre OK');
}
for(const role of ["kind","oma"]){run(`navigate('${role}',7)`);has('Der Schatz ist gefunden!');has('Euer Schatzsucher-Zeichen');has('Wenn ihr Lust habt');}
run("navigate('kind',1)");assert.match(location.search,/rolle=kind&s=1/);for(const role of ["kind","oma"]){run(`navigate('${role}',0)`);has('id="begin"');has('Die Geschichte beginnt');}run('navigate(null)');has('Ich bin das Kind');
run("navigate('kind',1);heard=true;render()");has('forest-picto tree-sm');has('forest-picto tree-md');has('forest-picto tree-lg');
run("navigate('kind',2);heard=true;render()");has('forest-picto boat-red');has('forest-picto boat-green');has('forest-picto boat-yellow');
run("navigate('kind',3);heard=true;render()");has('forest-picto flower-red');has('forest-picto flower-blue');has('forest-picto flower-white');
run("navigate('kind',4);heard=true;render()");has('forest-picto walking-stick');
run("navigate('kind',5);heard=true;render()");has('forest-picto stump');has('forest-picto white-stone');
run("navigate('kind',6);heard=true;render()");has('forest-picto nut-gold-up');has('forest-picto nut-gold-down');has('forest-picto nut-green-down');
run("navigate('kind',4);heard=true;choose(3,{});render()");assert.equal(run('picked.length'),1);run('returnToListening();render()');assert.equal(run('picked.length'),1);has('aria-label="Lauschender Drache – Hinweis gehört"');lacks('Tipp gehört!</button>');run('heard=true;render()');assert.equal(run('picked.length'),1);has('option picked');
console.log('PASS: alle 6 Kapitel, 12 Rollen-Kapitel-Kombinationen und Finale. Browserlayout und reale Gespräche benötigen getrennte Praxistests.');

// Story/implementation consistency: all narrated cues are in the story, before the solutions.
const naturalClues=[/größten Tanne/,/gelbes Boot mit der Sonne/,/Weg mit den roten Blumen/,/Zuerst nehmen wir dir den Rucksack ab.*Dann stützt du dich auf deinen Wanderstock/s,/zuerst zum hohlen Baumstumpf.*Dann weiter zu dem weißen Stein/s,/goldene Nuss, die nach oben schwebt/];
for(const [i,p] of naturalClues.entries())assert.match(run('STATIONS['+i+'].storyHint'),p);
assert.doesNotMatch(run('STATIONS[5].intro'),/goldene Nüsse|Schwebenuss/);
assert.match(run('PROLOG'),/Schwebenuss.*wünschst.*landest dort.*unterwegs gähnst/s);
assert.doesNotMatch(run('END_STORY'),/Bissen|beißen|Nuss gegessen/);
assert.match(run('STATIONS[5].success'),/noch vier reife Nüsse/);
assert.match(run('END_STORY'),/Die fünfte Nuss bleibt sicher in der kleinen Tasche/);
const md=fs.readFileSync(require('node:path').join(__dirname,'../geschichte-v02.md'),'utf8');
const readAloud=md.split(/^#{2,3} .*\n\n/gm).slice(1).map(s=>s.trim()).filter(Boolean);
const inGame=run('[PROLOG,...STATIONS.flatMap(s=>[s.intro,s.storyHint,s.success]),END_STORY]');
assert.equal(readAloud.length,20);
assert.deepEqual(readAloud,Array.from(inGame));
console.log('PASS: natürliche Lösungshinweise, 5 Schwebenüsse, Magieregel, Auflösung und exakte Textübereinstimmung.');

// V0.2: check the information visible before the observation puzzle, not just answer gating.
const concealed=[[/Hasenfelsen|Hase|🐇/,2],[/Erdbeerhose|Erdbeeren|🍓/,3],[/Pfotenabdruck|🐾/,4],[/Schatz im Baum|goldene Nüsse|🌰/,5]];
for(const [pattern,i] of concealed){
 const metadata=run(`STATIONS[${i}]`);
 assert.doesNotMatch([metadata.name,metadata.emblem,metadata.place].join(' '),pattern);
 for(const role of ['kind','oma']){
  run(`navigate('${role}',${i+1})`);
  const heading=view().match(/<div class="stage-head">.*?<\/h1>/s)[0];
  assert.doesNotMatch(heading,pattern);
 }
}
assert.match(run('STATIONS[5].success'),/kleine Tasche.*Reißverschluss zu.*Öffnung nach unten.*noch vier reife Nüsse.*schließt den Rucksack/s);
assert.match(run('END_STORY'),/fängt ihre vier Schwebenüsse wieder im Rucksack auf.*schließt ihn.*nehmen alle vier ihre Nüsse wieder.*Auf dem Weg gähnt.*gelandet sind.*Vier goldene Lichter schweben davon.*fünfte goldene Nuss/s);
assert.match(run('END_STORY'),/Ohne dich wäre es doch kein richtiges Wipfelfest/);
assert.doesNotMatch(run('STATIONS[1].storyHint'),/sicheren Seite/);
assert.doesNotMatch(run('STATIONS[2].intro'),/Drei Wege/);
console.log('PASS: V0.2 – keine verräterischen Überschriften/Symbole, Magieregel, Nussaufbewahrung, Landung und emotionales Finale.');

assert.match(run('PROLOG'),/Decke aus dem alten Rucksack holt.*Decke auf die Bank.*fernen Wald mitgebracht/s);
assert.match(run('STATIONS[5].success'),/Kurz darauf reifen immer mehr Nüsse/);
console.log('PASS: V0.2.1 – Vorgeschichte, Decke und Reife-Übergang.');

// V0.2.2: final language polish and updated cover reference for all screens.
assert.match(run('STATIONS[0].success'),/wie eine kleine Hängematte, und darin schläft eine Meise/);
assert.match(run('STATIONS[3].storyHint'),/Wanderstock und kommst vorsichtig rückwärts heraus/);
assert.match(run('STATIONS[4].intro'),/ein Zeichen daraufgemalt/);
assert.match(run('END_STORY'),/Er erzählt ihr von der Schatzsuche/);
const newCover='assets/zauberwald-cover-v022.webp';
run('navigate(null)');has(newCover);has('Testversion 0.2.2');
for(const role of ['kind','oma']){run(`navigate('${role}',0)`);has(newCover);run(`navigate('${role}',7)`);has(newCover);}
assert.ok(fs.existsSync(require('node:path').join(__dirname,'..',newCover)));
assert.match(fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),/spiel\.js\?v=022/);
console.log('PASS: V0.2.2 – vier Vorlesekorrekturen und korrigiertes Titelbild.');
