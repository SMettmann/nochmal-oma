// Isolated controlled-image regressions, without network or browser.
// node tests/image-loading.cjs
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const js=fs.readFileSync(path.join(__dirname,'../spiel.js'),'utf8');
function makeHarness(){
 const images=[],timers=new Map(),elements=new Map();let seq=0;
 const el=()=>({hidden:false,innerHTML:'',listeners:{},addEventListener(type,fn){this.listeners[type]=fn},querySelectorAll(){return[]},querySelector(){return null},classList:{add(){}},setAttribute(){}});
 const pick=id=>{if(!elements.has(id))elements.set(id,el());return elements.get(id)};
 let location={href:'https://example.test/nochmal-oma/abenteuer-06/',search:''};
 const goto=u=>{location.href=u;location.search=new URL(u).search};
 class ControlledImage {
  constructor(){images.push(this)}
  set src(value){this.url=value}
  decode(){return new Promise((resolve,reject)=>{this.decoded=resolve;this.decodeFailed=reject})}
 }
 const context=vm.createContext({document:{querySelector:pick},window:{addEventListener(){},scrollTo(){}},history:{pushState(_,__,u){goto(u)},replaceState(_,__,u){goto(u)}},location,URL,URLSearchParams,Image:ControlledImage,setTimeout:(fn,ms)=>{const id=++seq;timers.set(id,{fn,ms});return id},clearTimeout:id=>timers.delete(id),navigator:{},console});
 vm.runInContext(js,context);
 const run=code=>vm.runInContext(code,context);
 const view=()=>pick('#app').innerHTML;
 const flush=()=>new Promise(resolve=>setImmediate(resolve));
 const requested=fragment=>images.filter(x=>x.url.includes(fragment)).at(-1);
 const pending=()=>{assert.match(view(),/Bilder werden geladen/);assert.doesNotMatch(view(),/data-choice=/);assert.doesNotMatch(view(),/class="options /);assert.equal(run('choiceImageState(currentOptions())'),'loading')};
 const ready=()=>{assert.equal((view().match(/data-choice=/g)||[]).length,3);assert.doesNotMatch(view(),/Bilder werden geladen/);assert.equal(run('choiceImageState(currentOptions())'),'ready')};
 const finish=async image=>{image.onload();assert.equal(typeof image.decoded,'function');image.decoded();await flush()};
 return{images,timers,pick,run,view,flush,requested,pending,ready,finish};
}
(async()=>{
 // Correct image finishes first; no individual tile or label may appear.
 let h=makeHarness();h.run("navigate('kind',5)");
 assert.equal(h.images.length,2,'preload begins while first text is visible');
 assert.doesNotMatch(h.view(),/data-choice=/);
 h.run("heard=true;render()");h.pending();
 h.run("choose(1,{})");assert.equal(h.run('picked.length'),0);
 let correct=h.requested('dino-spuren-v02'),atlas=h.requested('dino-symbole');
 correct.onload();await h.flush();h.pending(); // download alone isn't enough
 correct.decoded();await h.flush();h.pending();
 assert.doesNotMatch(h.view(),/Großer Abdruck über einem kleinen/);
 await h.finish(atlas);h.ready();
 h.run("choose(1,{})");assert.equal(h.run('chapterDone()'),true);
 console.log('PASS: korrekter Abdruck zuerst geladen; keine Teilanzeige, keine Wahl vor Dekodierung beider Dateien.');

 // Reverse loading order.
 h=makeHarness();h.run("navigate('kind',5);heard=true;render()");h.pending();
 await h.finish(h.requested('dino-symbole'));h.pending();
 await h.finish(h.requested('dino-spuren-v02'));h.ready();
 console.log('PASS: auch bei der umgekehrten Ladereihenfolge werden alle drei Karten erst zusammen angezeigt.');

 // One image fails, retry only failed image, keep successfully cached atlas.
 h=makeHarness();h.run("navigate('kind',5);heard=true;render()");
 await h.finish(h.requested('dino-symbole'));
 h.requested('dino-spuren-v02').onerror();await h.flush();
 assert.match(h.view(),/Bilder erneut laden/);assert.doesNotMatch(h.view(),/data-choice=/);
 assert.equal(h.run('choiceImageState(currentOptions())'),'error');
 h.pick('#retry-images').listeners.click();assert.equal(h.images.length,3);h.pending();
 await h.finish(h.requested('dino-spuren-v02'));h.ready();
 console.log('PASS: Fehler blockiert alle Optionen, erneutes Laden repariert die Auswahl ohne Neustart.');

 // Decoding failure and timeout also offer retry.
 h=makeHarness();h.run("navigate('kind',5);heard=true;render()");
 const failing=h.requested('dino-spuren-v02');failing.onload();failing.decodeFailed(new Error('decode'));await h.flush();
 assert.match(h.view(),/Bilder erneut laden/);assert.doesNotMatch(h.view(),/data-choice=/);
 h=makeHarness();h.run("navigate('kind',5);heard=true;render()");
 const [timer]=[...h.timers.values()].filter(x=>x.ms===20000);timer.fn();await h.flush();
 assert.match(h.view(),/Bilder erneut laden/);assert.doesNotMatch(h.view(),/data-choice=/);
 console.log('PASS: Dekodierungsfehler und Zeitüberschreitung führen zu einer bedienbaren Wiederholoption.');

 // If child changes station during an outstanding request, it can't jump/reset.
 h=makeHarness();h.run("navigate('kind',5);heard=true;render();navigate('kind',2);heard=true;render()");
 assert.equal(h.run("step"),2);
 // Chapter 2 has emoji-only child choices, so no download dependency.
 h.ready();const snapshot=h.view();
 await h.finish(h.requested('dino-spuren-v02'));assert.equal(h.view(),snapshot);
 await h.finish(h.requested('dino-symbole'));assert.equal(h.view(),snapshot);
 assert.equal(h.run('step'),2);assert.equal(h.run('heard'),true);
 console.log('PASS: verspätete Antworten verändern kein anderes Kapitel.');

 // Adult role also starts preloading before display, and emoji-only groups remain immediately available.
 h=makeHarness();h.run("navigate('oma',2)");h.pending();
 await h.finish(h.requested('dino-symbole'));h.ready();
 h.run("choose(0,{})");assert.equal(h.run('solved'),true);
 h=makeHarness();h.run("navigate('oma',1)");h.ready();assert.equal(h.images.length,0);
 console.log('PASS: Erwachsenenrolle ebenfalls geschützt; Gruppen ohne Bilddateien erscheinen sofort.');

 // Prologue loads both assets in advance; entering a chapter reuses the loaded images.
 h=makeHarness();h.run("navigate('kind',0)");assert.equal(h.images.length,2);
 await h.finish(h.requested('dino-symbole'));await h.finish(h.requested('dino-spuren-v02'));
 h.run("navigate('kind',5);heard=true;render()");h.ready();assert.equal(h.images.length,2);
 console.log('PASS: Vorladen im Prolog und Wiederverwendung des Bildcaches.');
})().catch(err=>{console.error(err);process.exitCode=1;});
