const fs=require('fs');
const {execSync}=require('child_process');
const lock=JSON.parse(fs.readFileSync('./package-lock.json'));
const cutoff=new Date("2026-07-29T00:39:00Z");
let violations=0;
function check(pkg){
 const name=pkg.name; const ver=pkg.version;
 try{
  const metaJSON=execSync(`npm view ${name} time --json`).toString();
  const meta=JSON.parse(metaJSON);
  if(!meta[ver]){ console.warn(`${name}@${ver} not in registry`); return; }
  const t=new Date(meta[ver]);
  if(t<cutoff){ console.error(`${name}@${ver} published ${t.toISOString()}`); violations++;}
 }catch(e){console.warn(`skip ${name}: ${e.message}`);} 
}
Object.values(lock.packages||{}).forEach(check);
process.exit(violations?1:0);
