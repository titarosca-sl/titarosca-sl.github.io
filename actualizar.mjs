// Ejecutar con Node 22+ en GitHub Actions o en local. Sin credenciales.
import { readFile, writeFile } from 'node:fs/promises';
const tag = '#2CGGYRUJJ';
const id = encodeURIComponent(tag);
const flex = 'https://clashflex.com/api/clan/' + id;
const king = 'https://api.clashk.ing/v2/';
const file = new URL('./datos.js', import.meta.url);
const prefix = 'window.TITAROSCA = ';
const old = JSON.parse((await readFile(file, 'utf8').catch(()=>prefix+'{}')).slice(prefix.length).trim().replace(/;$/, ''));
const now = new Date().toISOString();
const roles = {'대표':'Líder','공동 대표':'Colíder','장로':'Veterano','일반':'Miembro',leader:'Líder',coLeader:'Colíder',admin:'Veterano',member:'Miembro'};
function check(ok) { if (!ok) throw Error('Formato o clan inesperado'); }
function perfil(c) {
  check(c.tag===tag && c.members.length===c.memberCount && c.warLeague && c.clanLevel);
  const {name,clanLevel,warLeague,warWins,warTies,warLosses,warWinStreak,clanPoints,clanCapitalPoints,capitalLeague}=c;
  const members=c.members.map(({name,tag,townHallLevel,clanRank,role,trophies})=>{
    check(name && tag && townHallLevel && roles[role]);
    return {name,tag,townHallLevel,clanRank,role:roles[role],trophies};
  });
  const badgeUrl = /^https:\/\/api-assets\.clashofclans\.com\/badges\/\d+\/[\w-]+\.png$/.test(c.badgeUrl) ? c.badgeUrl : undefined;
  return {tag,name,clanLevel,warLeague,warWins,warTies,warLosses,warWinStreak,clanPoints,clanCapitalPoints,capitalLeague,members,badgeUrl};
}
function guerra(w) {
  if(w.state==='notInWar') return null;
  let {clan,opponent,state,endTime,startTime,teamSize,attacksPerMember}=w;
  if(opponent.tag===tag) [clan,opponent]=[opponent,clan];
  check(clan.tag===tag && opponent.name && endTime && teamSize && clan.members?.length);
  function side(c) {
    return {name:c.name,stars:c.stars,destruction:c.destructionPercentage,attacks:c.totalAttacks??c.attacks};
  }
  const positions=new Map(opponent.members?.map(m=>[m.tag,m.mapPosition]));
  const members=clan.members.map(m=>({
    name:m.name, tag:m.tag, pos:m.mapPosition, th:m.townhallLevel??m.townHallLevel,
    attacks:(m.attacks||[]).map(a=>({target:positions.get(a.defenderTag),stars:a.stars,damage:a.destructionPercentage}))
  })).sort((a,b)=>a.pos-b.pos);
  return {state,endTime,startTime,teamSize,attacksPerMember,league:!!w.tag,clan:side(clan),opponent:side(opponent),members};
}
const sources={
  profile:[flex+'/members',perfil],
  current:[flex+'/war',guerra],
  history:[king+'clan/'+id+'/wars?limit=12',r=>{check(r.items.length);return r.items.map(guerra)}],
  seasons:[king+'cwl/'+id+'/seasons?limit=6',r=>{check(r.items.length);return r.items}]
};
async function download(url) {
  const res=await fetch(url,{signal:AbortSignal.timeout(18000)});
  if(!res.ok) throw Error('HTTP '+res.status);
  return res.json();
}
const next={...old};
const results=await Promise.allSettled(Object.entries(sources).map(async ([key,[url,transform]])=>{
  const data=transform(await download(url));
  next[key]={at:now,data};
  console.log(key,'OK');
}));
results.forEach((result,i)=>{
  if(result.status==='rejected'){
    console.warn('::warning::'+Object.keys(sources)[i]+' conserva su última lectura. '+result.reason.message);
  }
});
check(next.profile && next.history && next.seasons);
if(results.every(r=>r.status==='rejected')) throw Error('No se pudo actualizar ninguna fuente');
await writeFile(file,prefix+JSON.stringify(next).replaceAll('<','\\u003c')+';\n');
if(results.some(r=>r.status==='rejected')) process.exitCode=1;