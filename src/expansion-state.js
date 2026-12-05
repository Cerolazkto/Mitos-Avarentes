// Availability is separate from definition lifetime. Archived entries remain resolvable.
const inactive=new Set();
export const isAvailable=id=>!inactive.has(id);
export const isNameAvailable=(type,name)=>isAvailable(type+':'+name);
export function setInactive(ids){inactive.clear();for(const id of ids)inactive.add(id);}
