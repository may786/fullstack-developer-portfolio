'use client';
import {useEffect,useState} from 'react';
import styles from './labs.module.css';
const LABS=[
 {id:'invoice',title:'Invoice Studio',description:'Build itemised invoices with server-verified totals and configurable tax.'},
 {id:'expenses',title:'Expense Lens',description:'Track business expenses, category totals and remaining budget.'},
 {id:'csv',title:'Import Inspector',description:'Validate contact CSVs, find duplicates and review clean records.'},
 {id:'capacity',title:'Capacity Planner',description:'Allocate sprint work and identify overloaded team members.'}
];
const initial={
 invoice:{taxRate:'5',lines:[{description:'Website maintenance',quantity:'2',unitPrice:'450.00'},{description:'Hosting setup',quantity:'1',unitPrice:'125.00'}]},
 expenses:{budget:'3000',expenses:[{date:'2026-12-01',description:'Design software',category:'Software',amount:'160.00'},{date:'2026-12-04',description:'Network equipment',category:'Equipment',amount:'480.00'}]},
 csv:{csv:'name,email,status\nSample One,one@example.test,active\nSample Two,two@example.test,inactive\nSample Duplicate,one@example.test,active\nInvalid Record,invalid,unknown'},
 capacity:{members:[{name:'Developer A',capacity:'32'},{name:'Developer B',capacity:'24'}],tasks:[{title:'Implement API',owner:'Developer A',hours:'20'},{title:'Write integration tests',owner:'Developer A',hours:'15'},{title:'Dashboard UI',owner:'Developer B',hours:'16'}]}
};
const money=n=>new Intl.NumberFormat('en-AE',{style:'currency',currency:'AED'}).format(n/100);
const schemas={
 invoice:{name:'Invoice lines',key:'lines',fields:[['description','Description','text'],['quantity','Quantity','number'],['unitPrice','Unit price (AED)','number']],empty:{description:'',quantity:'1',unitPrice:'0.00'}},
 expenses:{name:'Expense entries',key:'expenses',fields:[['date','Date','date'],['description','Description','text'],['category','Category',['Travel','Equipment','Software','Office','Other']],['amount','Amount (AED)','number']],empty:{date:'2026-12-01',description:'',category:'Other',amount:'0.00'}},
 members:{name:'Team members',key:'members',fields:[['name','Member name','text'],['capacity','Capacity (hours)','number']],empty:{name:'',capacity:'32'}},
 tasks:{name:'Work allocation',key:'tasks',fields:[['title','Task','text'],['owner','Assignee','text'],['hours','Hours','number']],empty:{title:'',owner:'',hours:'1'}}
};
function RowEditor({schema,rows,onChange}) {
 return <section className={styles.editor}><div className={styles.sectionTitle}><h3>{schema.name}</h3><button type="button" className={styles.secondary} onClick={()=>onChange([...rows,{...schema.empty}])}>+ Add row</button></div>
  {rows.map((row,i)=><div className={styles.row} key={i}>{schema.fields.map(([key,label,type])=><label key={key}>{label}{Array.isArray(type)?<select value={row[key]} onChange={e=>onChange(rows.map((r,j)=>j===i?{...r,[key]:e.target.value}:r))}>{type.map(c=><option key={c}>{c}</option>)}</select>:<input type={type} value={row[key]} min={type==='number'?'0':undefined} step={type==='number'?'any':undefined} onChange={e=>onChange(rows.map((r,j)=>j===i?{...r,[key]:e.target.value}:r))}/>}</label>)}<button type="button" className={styles.remove} aria-label={'Remove row '+(i+1)} onClick={()=>onChange(rows.filter((_,j)=>i!==j))}>Remove</button></div>)}
  {rows.length===0&&<p className={styles.muted}>No entries. Add a row to begin.</p>}
 </section>;
}
function Stats({items}){return <div className={styles.stats}>{items.map(([label,val])=><div key={label}><small>{label}</small><strong>{val}</strong></div>)}</div>}
function DataTable({headers,rows}){return <div className={styles.tableWrap}><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>}
function Results({kind,result}){
 if(kind==='invoice')return <><Stats items={[[ 'Subtotal',money(result.subtotalCents)],['Tax',money(result.taxCents)],['Total due',money(result.totalCents)]]}/><DataTable headers={['Description','Quantity','Unit price','Line total']} rows={result.items.map(x=>[x.description,x.quantity,money(x.unitCents),money(x.lineCents)])}/></>;
 if(kind==='expenses')return <><Stats items={[[ 'Budget',money(result.budgetCents)],['Expenses',money(result.totalCents)],['Remaining',money(result.remainingCents)]]}/><DataTable headers={['Category','Amount']} rows={result.groups.map(x=>[x.category,money(x.amountCents)])}/></>;
 if(kind==='csv')return <><Stats items={[[ 'Rows checked',result.total],['Valid',result.valid],['Needs review',result.invalid]]}/><h3>Import issues</h3>{result.findings.length?<DataTable headers={['Record','Problems']} rows={result.findings.map(x=>[x.record,x.issues.join('; ')])}/>:<p>No validation issues.</p>}<h3>Validated records</h3><DataTable headers={['Name','Email','Status']} rows={result.clean.map(x=>[x.name,x.email,x.status])}/></>;
 return <><Stats items={[[ 'Team capacity',result.totalCapacity+' h'],['Assigned',result.totalAssigned+' h'],['Overloaded members',result.overloaded]]}/><DataTable headers={['Member','Capacity','Assigned','Remaining','Status']} rows={result.rows.map(x=>[x.name,x.capacity+' h',x.assigned+' h',x.remaining+' h',x.overloaded?'Over capacity':'Within capacity'])}/></>;
}
export default function Labs(){
 const [kind,setKind]=useState('invoice');
 const [data,setData]=useState(initial);
 const [result,setResult]=useState(null);
 const [error,setError]=useState('');
 const [loading,setLoading]=useState(false);
 const [ready,setReady]=useState(false);
 useEffect(()=>{const id=window.location.hash.slice(1);if(LABS.some(l=>l.id===id))setKind(id);},[]);
 useEffect(()=>{try{const old=localStorage.getItem('portfolio-business-labs-v1');if(old){const parsed=JSON.parse(old);setData({...initial,...parsed});}}catch{}setReady(true);},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem('portfolio-business-labs-v1',JSON.stringify(data));}catch{}},[data,ready]);
 const current=data[kind];
 function update(key,value){setData(old=>({...old,[kind]:{...old[kind],[key]:value}}));setResult(null);setError('');}
 function choose(id){window.history.replaceState(null,'','#'+id);setKind(id);setResult(null);setError('');}
 function reset(){setData(old=>({...old,[kind]:structuredClone(initial[kind])}));setResult(null);setError('');}
 async function submit(event){
   event.preventDefault();setLoading(true);setError('');setResult(null);
   try{const response=await fetch('/api/labs/'+kind,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(current)});const body=await response.json();if(!response.ok)throw new Error(body.error||'Request failed.');setResult(body);}
   catch(e){setError(e.message||'Unable to run the lab.');}
   finally{setLoading(false);}
 }
 const active=LABS.find(x=>x.id===kind);
 const schema=schemas[kind];
 return <><header><a href="/" className="brand">MN<span>.</span></a><nav><a href="/">Portfolio</a><a href="https://github.com/may786">GitHub ↗</a></nav></header><main className={styles.main}><div className={styles.intro}><p className={styles.kicker}>INTERACTIVE FULL-STACK LABS</p><h1>Practical business applications</h1><p>Four original portfolio demos with React interfaces, reusable validation and Next.js API endpoints. Use sample data or test your own synthetic examples.</p></div><div className={styles.tabs} role="tablist" aria-label="Project">{LABS.map(l=><button type="button" role="tab" aria-selected={kind===l.id} key={l.id} className={kind===l.id?styles.active:styles.tab} disabled={loading} onClick={()=>choose(l.id)}>{l.title}</button>)}</div>
 <div className={styles.workspace}><form onSubmit={submit} className={styles.panel}><div className={styles.sectionTitle}><h2>{active.title}</h2><button type="button" className={styles.secondary} disabled={loading} onClick={reset}>Reset demo</button></div><p className={styles.muted}>{active.description}</p><fieldset disabled={loading} className={styles.fields}>
 {kind==='invoice'&&<label>Tax rate (%)<input type="number" min="0" max="100" step=".01" value={current.taxRate} onChange={e=>update('taxRate',e.target.value)}/></label>}
 {kind==='expenses'&&<label>Budget (AED)<input type="number" min="0" step=".01" value={current.budget} onChange={e=>update('budget',e.target.value)}/></label>}
 {schema&&<RowEditor schema={schema} rows={current[schema.key]} onChange={rows=>update(schema.key,rows)}/>}
 {kind==='csv'&&<label>CSV input (name,email,status)<textarea rows={11} value={current.csv} onChange={e=>update('csv',e.target.value)} spellCheck={false}/></label>}
 {kind==='capacity'&&<><RowEditor schema={schemas.members} rows={current.members} onChange={rows=>update('members',rows)}/><RowEditor schema={schemas.tasks} rows={current.tasks} onChange={rows=>update('tasks',rows)}/></>}
 <button className={styles.primary} type="submit" disabled={loading}>{loading?'Processing...':'Run '+active.title}</button>
 </fieldset>{error&&<p className={styles.error} role="alert">{error}</p>}</form>
 <section className={styles.panel} aria-live="polite"><h2>Results</h2>{result?<Results kind={kind} result={result}/>:<p className={styles.muted}>Submit the form to view server-validated results.</p>}</section></div><p className={styles.note}>Inputs are stored in this browser. The server calculates results without storing records permanently. These are portfolio demonstrations, not production services or financial or tax advice.</p></main></>;
}
