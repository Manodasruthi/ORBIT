const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const els={};const el=s=>els[s]??={textContent:'',innerHTML:'',value:'power',classList:{toggle(){},add(){},remove(){},contains(){return true}}};
const ctx=vm.createContext({document:{querySelector:el,querySelectorAll:()=>[]},setTimeout:()=>{},setInterval:()=>{},console,Blob,URL,Math,Date});
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'app.js'),'utf8'),ctx);
for(const kind of ['power','thermal','comms']){vm.runInContext(`$('#reset').onclick();$('#scenario').value='${kind}';inject();execute();`,ctx);assert.equal(vm.runInContext('state.incident.status',ctx),'detected');vm.runInContext("state.incident.option='unsafe';validate();approve();execute();",ctx);assert.equal(vm.runInContext('state.incident.validation.pass',ctx),false);vm.runInContext("state.incident.option='safe';validate();",ctx);assert.equal(vm.runInContext('state.incident.status',ctx),'validated');vm.runInContext('approve();execute();',ctx);assert.equal(vm.runInContext('state.incident.status',ctx),'resolved');assert.ok(vm.runInContext('runbook().includes("Verified simulated metrics")',ctx));}
console.log('PASS: all three recovery scenarios, unsafe blocking, approval gate, runbook results.');
vm.runInContext("$('#reset').onclick();startGuided();guideTest();guideApprove();$('#option').onchange({target:{value:'unsafe'}});",ctx);
assert.equal(vm.runInContext('state.incident.approval',ctx),null);
assert.equal(vm.runInContext('state.incident.validation',ctx),null);
vm.runInContext('guideTest();chooseSafe();guideTest();guideApprove();guideExecute();',ctx);
assert.equal(vm.runInContext('state.incident.status',ctx),'resolved');
assert.ok(vm.runInContext('resultCards(state.incident).includes("38.0 →")',ctx));
console.log('PASS: guided flow, candidate approval invalidation, safe-option retry, before/after results.');
