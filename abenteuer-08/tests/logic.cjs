const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const js=fs.readFileSync(require('node:path').join(__dirname,'../spiel.js'),'utf8');
const els=new Map();const get=id=>{if(!els.has(id))els.set(id,{innerHTML:'',hidden:false,listeners:{},addEventListener(n,f){this.listeners[n]=f},querySelector(){return null},querySelectorAll(){return[]},classList:{add(){}},setAttribute(){}});return els.get(id)};
class Img{set src(s){this.onload()}}
let location={href:'https://example.test/abenteuer-08/',search:''};const change=u=>{location.href=u;location.search=new URL(u).search};
const ctx=vm.createContext({document:{querySelector:get},window:{addEventListener(){},scrollTo(){}},history:{pushState(_,__,u){change(u)},replaceState(_,__,u){change(u)}},location,URL,URLSearchParams,Image:Img,setTimeout:(f,n)=>{if(n<1000)f();return 1},clearTimeout(){},navigator:{},console});
vm.runInContext(js,ctx);const run=code=>vm.runInContext(code,ctx);
const view=()=>get('#app').innerHTML;
assert.match(view(),/Das Schloss der sieben Türen/);
const button=get('#button');
for(let i=1;i<=6;i++){
 run(`navigate('oma',${i})`);
 assert.equal(run('chapterDone()'),false);
 assert.doesNotMatch(view(),/class="scene-art scene-/);
 run('choose((STATIONS[step-1].adultCorrect+1)%3,document.querySelector("#button"))');
 assert.equal(run('solved'),false);
 run('choose(STATIONS[step-1].adultCorrect,document.querySelector("#button"))');
 assert.equal(run('solved'),true);
 assert.equal(run('chapterDone()'),false);
 assert.match(view(),/confirm-child/);
 get('#confirm-child').listeners.click();assert.equal(run('chapterDone()'),true);
 get('#next').listeners.click();
 assert.equal(run('step'),i+1);
 run(`navigate('kind',${i})`);
 assert.doesNotMatch(view(),/data-choice=/);
 assert.match(view(),/id="heard"/);
 run('choose(STATIONS[step-1].childCorrect[0],document.querySelector("#button"))');assert.equal(run('solved'),false);
 get('#heard').listeners.click();
 assert.equal((view().match(/data-choice=/g)||[]).length,3);
 if(i===2){
  run('for(const n of [0,1,2])choose(n,document.querySelector("#button"));checkCode()');assert.equal(run('solved'),false);
  run('for(const n of [1,0,2])choose(n,document.querySelector("#button"));checkCode()');
 }else{
  run('choose((STATIONS[step-1].childCorrect[0]+1)%3,document.querySelector("#button"))');assert.equal(run('solved'),false);
  run('choose(STATIONS[step-1].childCorrect[0],document.querySelector("#button"))');
 }
 assert.equal(run('chapterDone()'),true);
 get('#next').listeners.click();assert.equal(run('step'),i+1);
}
assert.match(view(),/Die siebte Tür ist offen/);assert.match(view(),/Euer Klopfzeichen/);assert.doesNotMatch(js,/speechSynthesis|SpeechSynthesisUtterance/);
console.log("Initial build: 12 tasks, transitions, failure paths and finale operational.");
