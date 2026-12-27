import test from 'node:test';
import assert from 'node:assert/strict';
import {cents,invoice} from '../lib/labs/invoice.mjs';
import {expenseReport} from '../lib/labs/expenses.mjs';
import {parseCsv,auditContacts} from '../lib/labs/csv.mjs';
import {planCapacity} from '../lib/labs/capacity.mjs';
import {runLab} from '../lib/labs/index.mjs';
test('money converts precisely',()=>{assert.equal(cents('12.03'),1203);assert.equal(cents('12.3'),1230);assert.throws(()=>cents('1.999'));});
test('invoice computes subtotal and tax in cents',()=>assert.deepEqual(invoice({taxRate:'5',lines:[{description:'Service',quantity:2,unitPrice:'10.21'}]}),{items:[{description:'Service',quantity:2,unitCents:1021,lineCents:2042}],subtotalCents:2042,taxCents:102,totalCents:2144}));
test('invoice validation',()=>{assert.throws(()=>invoice({taxRate:'101',lines:[{description:'x',quantity:1,unitPrice:'10'}]}));assert.throws(()=>invoice({taxRate:0,lines:[{description:'a',quantity:0,unitPrice:2}]}));});
test('expense aggregation',()=>{const r=expenseReport({budget:'100',expenses:[{date:'2026-12-01',description:'Pass',category:'Travel',amount:'10.25'},{date:'2026-12-02',description:'Cable',category:'Equipment',amount:'52.33'}]});assert.equal(r.totalCents,6258);assert.equal(r.remainingCents,3742);assert.equal(r.groups.find(x=>x.category==='Travel').amountCents,1025);});
test('budget overrun and invalid dates',()=>{assert.equal(expenseReport({budget:'10',expenses:[{date:'2026-12-01',description:'Pass',category:'Travel',amount:'11'}]}).remainingCents,-100);assert.throws(()=>expenseReport({budget:50,expenses:[{date:'2026-02-30',description:'Bad',category:'Other',amount:1}]}));});
test('quoted CSV, escaped quotes and CRLF',()=>assert.deepEqual(parseCsv('name,email,status\r\n"Jane, \""JJ\""",j@example.test,active\r\n'),[['name','email','status'],['Jane, "JJ"','j@example.test','active']]));
test('CSV detects invalid and duplicate records',()=>{const r=auditContacts({csv:'name,email,status\nA,a@example.test,active\nB,a@example.test,inactive\nC,broken,unknown'});assert.equal(r.valid,1);assert.equal(r.invalid,2);assert.match(r.findings[0].issues[0],/Duplicate/);});
test('CSV rejects malformed input',()=>{assert.throws(()=>parseCsv('"incomplete'));assert.throws(()=>auditContacts({csv:'bad,header\na,b'}));});
test('capacity totals and overload',()=>{const r=planCapacity({members:[{name:'A',capacity:10},{name:'B',capacity:8}],tasks:[{title:'API',owner:'a',hours:12},{title:'UI',owner:'B',hours:3}]});assert.equal(r.totalAssigned,15);assert.equal(r.overloaded,1);assert.equal(r.rows[0].remaining,-2);});
test('capacity rejects duplicate people and unknown assignments',()=>{assert.throws(()=>planCapacity({members:[{name:'A',capacity:10},{name:'a',capacity:10}],tasks:[]}));assert.throws(()=>planCapacity({members:[{name:'A',capacity:10}],tasks:[{title:'API',owner:'B',hours:1}]}));});
test('unknown lab and invalid request rejected',()=>{assert.throws(()=>runLab('constructor',{}));assert.throws(()=>runLab('invoice',null));});
import {POST} from '../app/api/labs/[kind]/route.js';
async function requestLab(kind,data){return POST(new Request('http://localhost/api/labs/'+kind,{method:'POST',body:JSON.stringify(data),headers:{'Content-Type':'application/json'}}),{params:Promise.resolve({kind})});}
test('API dispatches four working lab endpoints',async()=>{
 const inputs={invoice:{taxRate:'0',lines:[{description:'Service',quantity:1,unitPrice:'2'}]},expenses:{budget:'100',expenses:[]},csv:{csv:'name,email,status\nA,a@example.test,active'},capacity:{members:[{name:'A',capacity:10}],tasks:[]}};
 for(const [kind,input] of Object.entries(inputs)){
  const response=await requestLab(kind,input);
  assert.equal(response.status,200,kind);
  assert.deepEqual(await response.json(),runLab(kind,input));
 }
});
test('API rejects invalid data and unknown routes',async()=>{
 assert.equal((await requestLab('invoice',{})).status,400);
 assert.equal((await requestLab('missing',{})).status,404);
 const invalid=await POST(new Request('http://localhost/api/labs/invoice',{method:'POST',body:'{'}),{params:Promise.resolve({kind:'invoice'})});
 assert.equal(invalid.status,400);
 assert.equal((await requestLab('csv',{csv:'x'.repeat(100001)})).status,413);
});
