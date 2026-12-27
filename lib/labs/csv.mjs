export function parseCsv(source) {
  if (typeof source !== 'string' || source.length > 50000) throw new RangeError('Paste CSV text up to 50,000 characters.');
  const text = source.replace(/^\uFEFF/, '');
  let rows=[], row=[], field='', quoted=false, closed=false;
  const pushField=()=>{ row.push(field);field='';closed=false; };
  const pushRow=()=>{ pushField();rows.push(row);row=[]; if(rows.length>501) throw new RangeError('Maximum 500 data rows.'); };
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){
      if(c==='"'&&text[i+1]==='"'){field+='"';i++;}
      else if(c==='"'){quoted=false;closed=true;}
      else field+=c;
    }else if(c===',' ){pushField();}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;pushRow();}
    else if(c==='"'&&field===''&&!closed)quoted=true;
    else if(c==='"'||closed)throw new RangeError('Malformed quoted CSV field.');
    else field+=c;
  }
  if(quoted)throw new RangeError('Unclosed quoted CSV field.');
  if(field!==''||row.length||closed)pushRow();
  return rows;
}
export function auditContacts({csv}) {
  const rows=parseCsv(csv);
  const header=rows.shift()?.map(x=>x.trim().toLowerCase())??[];
  if(header.length!==3||new Set(header).size!==3||!['name','email','status'].every(x=>header.includes(x)))throw new RangeError('CSV header must contain name,email,status.');
  const index=Object.fromEntries(header.map((x,i)=>[x,i]));
  const seen=new Set(), findings=[], clean=[];
  rows.forEach((row,i)=>{
    const record=i+2, issues=[];
    if(row.length!==3){findings.push({record,issues:['Expected exactly three fields.']});return;}
    const name=row[index.name].trim(), email=row[index.email].trim().toLowerCase(), status=row[index.status].trim().toLowerCase();
    if(!name||name.length>120)issues.push('Name is required (maximum 120 characters).');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)issues.push('Invalid email format.');
    if(seen.has(email))issues.push('Duplicate email.');
    if(email)seen.add(email);
    if(!['active','inactive'].includes(status))issues.push('Status must be active or inactive.');
    if(issues.length)findings.push({record,issues});else clean.push({name,email,status});
  });
  return { total:rows.length,valid:clean.length,invalid:findings.length,findings,clean };
}
