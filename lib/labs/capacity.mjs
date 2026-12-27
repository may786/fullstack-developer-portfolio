function hours(value, field, allowZero=false) {
  const s=String(value).trim();
  if(!/^\d{1,3}(\.\d{1,2})?$/.test(s))throw new RangeError(field+' must use non-negative hours with up to two decimals.');
  const n=Math.round(Number(s)*100);
  if(n>50000||(!allowZero&&n===0))throw new RangeError(field+' must be '+(allowZero?'0':'more than 0')+' to 500 hours.');
  return n;
}
export function planCapacity({members,tasks}) {
  if(!Array.isArray(members)||!members.length||members.length>30||!Array.isArray(tasks)||tasks.length>100)throw new RangeError('Use 1–30 team members and at most 100 tasks.');
  const people=new Map();
  for(const member of members){
    const name=String(member.name??'').trim();
    if(!name||name.length>60||people.has(name.toLowerCase()))throw new RangeError('Member names must be unique and non-empty.');
    people.set(name.toLowerCase(),{name,capacity:hours(member.capacity,'Capacity',true),assigned:0});
  }
  const taskRows=tasks.map(task=>{
    const title=String(task.title??'').trim(), owner=String(task.owner??'').trim().toLowerCase();
    if(!title||title.length>120||!people.has(owner))throw new RangeError('Each task needs a title and an existing team member.');
    const planned=hours(task.hours,'Task hours');people.get(owner).assigned+=planned;return {title,owner:people.get(owner).name,hours:planned/100};
  });
  const rows=[...people.values()].map(p=>({name:p.name,capacity:p.capacity/100,assigned:p.assigned/100,remaining:(p.capacity-p.assigned)/100,overloaded:p.assigned>p.capacity}));
  return { rows,tasks:taskRows,totalCapacity:rows.reduce((a,p)=>a+p.capacity,0),totalAssigned:rows.reduce((a,p)=>a+p.assigned,0),overloaded:rows.filter(p=>p.overloaded).length };
}
