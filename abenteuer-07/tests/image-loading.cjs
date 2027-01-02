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
 let location={href:'https://example.test/nochmal-oma/abenteuer-07/',search:''};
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
 // Basic single-atlas question.
 let h=makeHarness();h.run("navigate('kind',3)");
 assert.equal(h.images.length,1);assert.doesNotMatch(h.view(),/data-choice=/);
 h.run("heard=true;render()");h.pending();
 h.run("choose(0,{})");assert.equal(h.run('picked.length'),0);
 let im=h.requested('piraten-symbole');im.onload();await h.flush();h.pending();
 im.decoded();await h.flush();h.ready();h.run("choose(0,{})");assert.equal(h.run('chapterDone()'),true);
 // Landing map needs both atlases. No clue or options until both decode.
 h=makeHarness();h.run("navigate('kind',1);heard=true;render()");assert.equal(h.images.length,2);
 h.pending();assert.doesNotMatch(h.view(),/landing-map/);
 await h.finish(h.requested('piraten-kartenzeichen'));h.pending();assert.doesNotMatch(h.view(),/landing-map/);
 await h.finish(h.requested('piraten-symbole'));h.ready();assert.match(h.view(),/landing-map/);
 console.log('PASS: alle Optionen und Karte erst nach Dekodierung; keine Wahl davor.');
 // Retry only failed atlas, not successful one.
 h=makeHarness();h.run("navigate('kind',1);heard=true;render()");
 await h.finish(h.requested('piraten-symbole'));h.requested('piraten-kartenzeichen').onerror();await h.flush();
 assert.match(h.view(),/Bilder erneut laden/);assert.doesNotMatch(h.view(),/data-choice=|landing-map/);
 h.pick('#retry-images').listeners.click();assert.equal(h.images.length,3);h.pending();
 await h.finish(h.requested('piraten-kartenzeichen'));h.ready();assert.match(h.view(),/landing-map/);
 console.log('PASS: fehlerhaftes Bild erneut laden; vollständiges Bildmaterial.');
 h=makeHarness();h.run("navigate('kind',3);heard=true;render()");
 const failing=h.requested('piraten-symbole');failing.onload();failing.decodeFailed(new Error('decode'));await h.flush();
 assert.match(h.view(),/Bilder erneut laden/);
 h=makeHarness();h.run("navigate('kind',3);heard=true;render()");
 const [timer]=[...h.timers.values()].filter(x=>x.ms===20000);timer.fn();await h.flush();assert.match(h.view(),/Bilder erneut laden/);
 // Late request must not alter another station.
 h=makeHarness();h.run("navigate('kind',1);heard=true;render();navigate('kind',5);heard=true;render()");
 h.ready();const snapshot=h.view();await h.finish(h.requested('piraten-symbole'));await h.finish(h.requested('piraten-kartenzeichen'));assert.equal(h.view(),snapshot);assert.equal(h.run('step'),5);
 // Adult picture choices, no image file required in fleet-count diagram.
 h=makeHarness();h.run("navigate('oma',1)");h.pending();await h.finish(h.requested('piraten-symbole'));h.ready();
 h=makeHarness();h.run("navigate('oma',6)");h.ready();assert.equal(h.images.length,0);
 // Prologue preloads all three atlases and subsequent chapters reuse them.
 h=makeHarness();h.run("navigate('kind',0)");assert.equal(h.images.length,3);
 for(const img of h.images)await h.finish(img);
 for(const n of [1,2,3,4,5,6]){h.run(`navigate('kind',${n});heard=true;render()`);h.ready();assert.equal(h.images.length,3);}
 console.log('PASS: Dekodierungsfehler, Timeout, Kapitelwechsel, beide Rollen und Cache.');
})().catch(err=>{console.error(err);process.exitCode=1;});
