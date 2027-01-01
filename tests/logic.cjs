// Run without browser: node tests/logic.cjs
const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'../spiel.js'),'utf8');
const el=()=>({hidden:false,innerHTML:'',addEventListener(){},querySelectorAll(){return[]},querySelector(){return null},classList:{add(){}},setAttribute(){}});
const elements=new Map();const pick=id=>{if(!elements.has(id))elements.set(id,el());return elements.get(id)};
let location={href:'https://example.test/nochmal-oma/',search:''};
function goto(u){location.href=u;location.search=new URL(u).search;}
let ctx=vm.createContext({document:{querySelector:pick},window:{addEventListener(){},scrollTo(){}},history:{pushState(_,__,u){goto(u)},replaceState(_,__,u){goto(u)}},location,URL,URLSearchParams,setTimeout:f=>f(),clearTimeout(){},navigator:{},console});
vm.runInContext(html,ctx);const run=code=>vm.runInContext(code,ctx);
assert.match(pick('#app').innerHTML,/Der verschwundene Drache/);
const adult=[1,0,2,1,2,1],child=[[2],[1],[3,1],[2,1],[0],[2,0,1]];
for(let i=0;i<6;i++){
 for(const [role,answer] of [['kind',child[i]],['oma',[adult[i]]]]){
  run(`navigate('${role}',${i+1})`);assert.equal(run('solved'),false);assert.doesNotMatch(pick('#app').innerHTML,/id="next"/);
  if(role==='kind'){
    assert.match(pick('#app').innerHTML,/Tipp gehört! Jetzt lösen/);
    assert.doesNotMatch(pick('#app').innerHTML,/data-choice=/);
    run(`choose(${answer[0]}, {})`);assert.equal(run('picked.length'),0);
    run('heard=true;render()');assert.match(pick('#app').innerHTML,/data-choice=/);
  }
  const wrong=(answer[0]+1)%3;for(let j=0;j<2;j++)run(`choose(${wrong},{classList:{add(){}},setAttribute(){}})`);
  assert.equal(run('solved'),false);assert.match(pick('#app').innerHTML,/option hint/);
  for(const a of answer)run(`choose(${a},{})`);
  assert.equal(run('solved'),true);assert.match(pick('#app').innerHTML,/id="next"/);
  if(role==='oma')assert.match(pick('#app').innerHTML,/Das Drachenbuch hat den Hinweis gefunden/);
 }
 console.log('Station '+(i+1)+': both roles, wrong inputs, guided solutions, next gating OK');
}
run("navigate('kind',7)");assert.match(pick('#app').innerHTML,/Mumpf ist wieder da!/);run("navigate('oma',7)");assert.match(pick('#app').innerHTML,/Mumpf ist wieder da!/);
run("navigate('kind',1)");assert.match(location.search,/rolle=kind&s=1/);run("navigate('kind',0)");assert.match(pick('#app').innerHTML,/id="begin"/);assert.match(pick('#app').innerHTML,/Die Geschichte beginnt/);run('navigate(null)');assert.match(pick('#app').innerHTML,/Ich bin das Kind/);
console.log('PASS: all six stations, both roles, sequence, feedback, retry, finale and URL navigation. Browser layout and input still require live checks.');
