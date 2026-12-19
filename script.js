'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number = n => Number(n).toLocaleString('es-ES');
const date = (d,opts) => new Date(d).toLocaleString('es-ES',{timeZone:'Europe/Madrid',...opts});
const day = d=> date(d.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)/,'$1-$2-$3T$4:$5:$6'),{day:'numeric',month:'short',year:'numeric'});
const month = s=>date(s,{month:'long',year:'numeric'});
const league = s=>s.replace(' League','').replace(/Crystal|Gold|Silver|Bronze|Master|Champion|Titan|Legend|Unranked/g,x=>({Crystal:'Cristal',Gold:'Oro',Silver:'Plata',Bronze:'Bronce',Master:'Maestros',Champion:'Campeones',Titan:'Titanes',Legend:'Leyenda',Unranked:'Sin liga'}[x]));
// Para añadir fotos, guárdalas en fotos/ y añade {archivo:'fotos/victoria.jpg', texto:'Victoria'}.
const galeria = [];
function iniciarGaleria(fotos) {
  if (!fotos.length) return;
  const visor=$('visor');
  let indice=0;
  function mostrar(i){
    indice=(i+fotos.length)%fotos.length;
    const foto=fotos[indice];
    $('fotoGrande').src=foto.archivo;
    $('fotoGrande').alt=foto.texto||'Foto del clan';
    $('leyenda').textContent=[foto.texto,(indice+1)+' / '+fotos.length].filter(Boolean).join(' · ');
    if(!visor.open) visor.showModal();
  }
  $('fotos').replaceChildren(...fotos.map((foto,i)=>{
    const button=document.createElement('button');
    const img=new Image();
    img.loading='lazy';
    img.src=foto.archivo;
    img.alt=foto.texto||'Foto '+(i+1);
    button.append(img);
    button.onclick=()=>mostrar(i);
    return button;
  }));
  $('anterior').hidden=$('siguiente').hidden=fotos.length===1;
  $('cerrarFoto').onclick=()=>visor.close();
  $('anterior').onclick=()=>mostrar(indice-1);
  $('siguiente').onclick=()=>mostrar(indice+1);
  visor.onkeydown=e=>{
    if(e.key==='ArrowRight') mostrar(indice+1);
    if(e.key==='ArrowLeft') mostrar(indice-1);
  };
  visor.onclick=e=>{if(e.target===visor)visor.close()};
}
iniciarGaleria(galeria);

const familias=['Bronze','Silver','Gold','Crystal','Master','Champion','Titan'];
const divisiones=['III','II','I'];
const ligas=familias.flatMap(f=>divisiones.map(d=>f+' League '+d)).concat('Legend League');
const niveles=[1,5,10,12,14,16,18,20];
function copa(nombre){
  const [familia,,division]=String(nombre).split(' ');
  let archivo='unranked';
  if(familia==='Legend')archivo='legend_league';
  else if(familias.includes(familia)&&divisiones.includes(division))
    archivo=familia.toLowerCase()+'_league_'+(3-divisiones.indexOf(division));
  return '<img class="copa" src="ligas/'+archivo+'.png" alt="">';
}
function tramo(n){return niveles.filter(x=>x<=n).at(-1)||1}
function verNiveles(){
  const actual=db.profile.data.clanLevel;
  dialog('Niveles del clan','<p class="muted">El borde del escudo cambia al alcanzar estos niveles. Titarosca SL está en el nivel '+actual+'.</p><div class="insignias niveles">'+
    niveles.map((n,i)=>'<div class="'+(n===tramo(actual)?'actual':'')+'"><img alt="" src="niveles/level-'+n+'.webp"><span>Nivel '+n+(niveles[i+1]?'–'+(niveles[i+1]-1):'+')+'</span></div>').join('')+'</div>');
}
function verLigas(){
  const actual=db.profile.data.warLeague;
  dialog('Ligas de guerra','<p class="muted">Liga actual de Titarosca SL · '+esc(league(actual))+'</p><div class="insignias">'+
    ligas.map(l=>'<div class="'+(l===actual?'actual':'')+'">'+copa(l)+'<span>'+esc(league(l))+'</span></div>').join('')+'</div>');
}
function pintarDatos(c){
  const nivel='<img id="insignia" alt="" src="'+esc(c.badgeUrl||'niveles/titarosca.png')+'">';
  const stats=[
    ['Nivel del clan',c.clanLevel,nivel,'verNiveles'],
    ['Liga actual',league(c.warLeague),copa(c.warLeague),'verLigas'],
    ['Miembros',c.members.length+' / 50','<i aria-hidden="true">♟</i>'],
    ['Guerras ganadas',c.warWins,'<i aria-hidden="true">⚔</i>']
  ];
  $('stats').innerHTML=stats.map(([label,value,icon,id])=>{
    const item=icon+'<span>'+label+'<b>'+esc(value)+'</b></span>';
    return '<div>'+(id?'<button id="'+id+'" aria-haspopup="dialog">'+item+'</button>':item)+'</div>';
  }).join('');
  $('insignia').onerror=function(){this.onerror=null;this.src=c.clanLevel===8?'niveles/titarosca.png':'niveles/level-'+tramo(c.clanLevel)+'.webp'};
  $('verNiveles').onclick=verNiveles;
  $('verLigas').onclick=verLigas;
}

const game = (kind,tag)=>'https://link.clashofclans.com/es?action=Open'+kind+'Profile&tag='+encodeURIComponent(tag.slice(1));
const crest='<svg class="mini" viewBox="0 0 100 120" aria-hidden="true"><use href="#escudo"/></svg>';
let db=window.TITAROSCA, expanded=false, matches=[];
const modes=document.querySelectorAll('[data-mode]');
function style(mode) {
  document.documentElement.dataset.estilo=mode;
  modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
}
modes.forEach(b=>b.onclick=()=>{
  style(b.dataset.mode);
  try {
    localStorage.setItem('estilo',b.dataset.mode);
    const url=new URL(location.href);
    url.searchParams.set('estilo',b.dataset.mode);
    history.replaceState(null,'',url);
  } catch {}
});
style(document.documentElement.dataset.estilo);
function dialog(title,html) {
  $('modalTitle').textContent=title;
  $('content').innerHTML=html;
  if(!$('modal').open) $('modal').showModal();
  $('modal').scrollTop=0;
}
$('close').onclick=()=>$('modal').close();
$('modal').onclick=e=>{if(e.target===$('modal') && !e.target.matches(':hover')) $('modal').close()};
$('copy').onclick=async()=>{
  const tag=db.profile.data.tag;
  try {await navigator.clipboard.writeText(tag);$('copy').textContent='¡Copiado!';setTimeout(tagButton,1700)}
  catch {dialog('Etiqueta del clan','<p>Selecciona y copia la etiqueta.</p><input readonly value="'+esc(tag)+'">');$('content').querySelector('input').select()}
};
function tagButton(){
  $('copy').innerHTML=esc(db.profile.data.tag)+' <svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></svg>';
}
function players(){
  const q=$('find').value.trim().toLowerCase(), sort=$('sort').value, role=$('role').value;
  const list=db.profile.data.members.filter(m=>(!role||m.role===role)&&(m.name+' '+m.tag).toLowerCase().includes(q));
  const order=['Líder','Colíder','Veterano','Miembro'];
  list.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'es'):sort==='role'?order.indexOf(a.role)-order.indexOf(b.role):sort==='clanRank'?a.clanRank-b.clanRank:b[sort]-a[sort]);
  $('count').textContent=list.length;
  $('players').innerHTML=list.slice(0,expanded?list.length:8).map(m=>`
    <a class="row" href="${game('Player',m.tag)}" target="_blank" rel="noopener">
      <span>${m.clanRank}</span><b data-th="TH ${m.townHallLevel}">${esc(m.name)} <small>↗</small></b><span>${esc(m.role)}</span><span>TH ${m.townHallLevel}</span><span>${number(m.trophies)}</span>
    </a>`).join('')||'<p class="empty">Ningún jugador coincide con estos filtros.</p>';
  $('expand').hidden=list.length<=8;
  $('expand').textContent=expanded?'Mostrar menos ↑':'Ver los '+list.length+' jugadores ↓';
}
['find','role','sort'].forEach(id=>$(id).oninput=()=>{expanded=false;players()});
$('expand').onclick=()=>{expanded=!expanded;players();if(!expanded)$('plantilla').scrollIntoView()};
function outcome(w){
  if(w.state==='preparation') return 'Preparación';
  if(w.state!=='warEnded') return 'En guerra';
  const difference=w.clan.stars-w.opponent.stars||w.clan.destruction-w.opponent.destruction;
  return difference>0?'Victoria':difference<0?'Derrota':'Empate';
}
function score(w){
  return `<div class="score"><div>${crest}<strong>Titarosca SL</strong><small>${number(w.clan.destruction)} %</small></div>
    <b>${w.clan.stars} <i>–</i> ${w.opponent.stars}<small>Estrellas</small></b>
    <div><span class="rival">⚔</span><strong>${esc(w.opponent.name)}</strong><small>${number(w.opponent.destruction)} %</small></div></div>`;
}
function detail(i){
  const w=matches[i];
  dialog('Alineación · '+day(w.endTime),score(w)+`
    <div class="line"><b>${w.teamSize} contra ${w.teamSize}</b><span>${w.clan.attacks} ataques de ${w.teamSize*w.attacksPerMember}</span></div>
    <p class="muted">Cada ataque indica el objetivo, las estrellas y la destrucción.</p>`+
    w.members.map(m=>`<div class="fighter"><span>${m.pos}</span><b>${esc(m.name)}<small>TH ${m.th}</small></b>
      <div>${m.attacks.map(a=>`<span>↗ ${a.target??'—'} &nbsp; <strong>${a.stars} ★</strong> &nbsp; ${a.damage}%</span>`).join('')||'Sin ataques'}</div></div>`).join('')+
    '<button class="wide" data-back>Ver historial</button>');
}
function historyList(){
  dialog('Historial de guerras',matches.map((w,i)=>`<button class="line history" data-match="${i}"><span><small>${day(w.endTime)} · ${w.teamSize} vs ${w.teamSize}</small>${esc(w.opponent.name)}</span><b>${w.clan.stars} – ${w.opponent.stars}<small>${outcome(w)} ↗</small></b></button>`).join(''));
}
$('history').onclick=historyList;
$('content').onclick=e=>{
  const btn=e.target.closest('[data-match]');
  if(btn)detail(+btn.dataset.match);
  if(e.target.closest('[data-back]'))historyList();
};
function seasonCard(s){
  const rounds=s.rounds;
  return `<div class="line"><span>${month(s.season)}</span><span class="ligaNombre">${copa(s.warLeague?.name)}${esc(league(s.warLeague?.name||'Sin liga'))}</span></div>
    <div class="place"><b>${s.rank?s.rank+'.º':'—'}</b><span>${s.stars??'—'} estrellas<small>${rounds?rounds.won+' victorias · '+rounds.tied+' empates · '+rounds.lost+' derrotas':'En curso'}</small></span></div>`;
}
$('allSeasons').onclick=()=>dialog('Temporadas de liga',db.seasons.data.map(s=>'<article>'+seasonCard(s)+'</article>').join(''));
const when=t=>date(t,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
$('sources').onclick=()=>dialog('Actualizaciones',Object.entries({profile:'Plantilla y clan · ClashFlex',current:'Guerra · ClashFlex',history:'Historial · ClashKing',seasons:'Liga · ClashKing'}).map(([k,label])=>`<div class="line"><b>${label}</b><span>${db[k]?when(db[k].at):'Sin datos'}</span></div>`).join('')+'<p class="muted">Horas de Madrid. Cada fuente conserva su última lectura válida. El historial solo incluye las guerras registradas por ClashKing.</p>');
function render(){
  const c=db.profile.data;
  $('join').href=game('Clan',c.tag);
  tagButton();
  $('year').textContent=new Date().getFullYear();
  pintarDatos(c);
  $('stamp').textContent='Plantilla del '+when(db.profile.at);
  matches=[db.current?.data,...db.history.data].filter(Boolean).filter((w,i,arr)=>arr.findIndex(x=>x.endTime===w.endTime)===i).sort((a,b)=>b.endTime.localeCompare(a.endTime));
  const w=matches[0];
  const status=w.state==='warEnded'?'Última guerra':'Guerra actual';
  $('match').innerHTML=`<div class="line"><span>${status} · ${day(w.endTime)}</span><b class="badge">${outcome(w)}</b></div>${score(w)}
    <button class="wide" id="lineup">Alineación y ataques <span>↗</span></button>`;
  $('lineup').onclick=()=>detail(0);
  const last=db.seasons.data[0];
  $('season').innerHTML=seasonCard(last)+`<button class="wide" id="seasonInfo">Ver clasificación por temporada <span>↗</span></button>`;
  $('seasonInfo').onclick=$('allSeasons').onclick;
  const total=role=>c.members.filter(m=>m.role===role).length;
  $('ranks').textContent=['Líder','Colíder','Veterano','Miembro'].map((role,i)=>{
    const count=total(role);
    return count+' '+(count===1?role.toLowerCase():['líderes','colíderes','veteranos','miembros'][i]);
  }).join(' · ');
  $('balance').textContent='Balance del clan · '+c.warWins+' victorias, '+c.warTies+' empates y '+c.warLosses+' derrotas.';
  players();
}
async function refresh(){
  $('refresh').disabled=true;
  $('refresh').textContent='Consultando…';
  try {
    const branch=location.hostname==='titarosca-sl.github.io'?'main':'pruebas/clashking-dos-estilos';
    const url='https://raw.githubusercontent.com/titarosca-sl/titarosca-sl.github.io/'+branch+'/datos.js';
    const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(9000)});
    if(!r.ok) throw Error();
    const data=JSON.parse((await r.text()).replace(/^window\.TITAROSCA = /,'').trim().replace(/;$/,''));
    if(data.profile.data.tag!==db.profile.data.tag) throw Error();
    for(const k of Object.keys(db)) if(data[k]?.at>db[k].at)db[k]=data[k];
    render();
  } catch { $('stamp').textContent='Copia guardada · '+when(db.profile.at) }
  finally { $('refresh').disabled=false;$('refresh').textContent='↻ Actualizar' }
}
$('refresh').onclick=refresh;
render();
if(Date.now()-Date.parse(db.profile.at)>300000)refresh();
