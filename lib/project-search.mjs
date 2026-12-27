/** Keep a single directory entry per repository. */
export function uniqueProjects(projects) {
  const seen=new Set();
  return projects.filter(p=>{if(seen.has(p.repo))return false;seen.add(p.repo);return true;});
}
export function technologyOptions(projects) {
  return [...new Set(projects.flatMap(p=>p.stack))].sort((a,b)=>a.localeCompare(b));
}
/** Every search word must appear in the project title, type, stack, description, or slug. */
export function searchProjects(projects,query='',technology='') {
  const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return projects.filter(p=>{
    if(technology&&!p.stack.includes(technology))return false;
    const index=[p.title,p.type,p.repo,p.description,...p.stack].join(' ').toLowerCase();
    return terms.every(term=>index.includes(term));
  });
}
