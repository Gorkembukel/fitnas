// Durumu değiştiren eylemler. Hepsi sonunda changed() çağırır (kaydet + çiz).
import {S,changed,defOf,defaultActive,normalizeDef} from './durum.js';
import {E} from './katalog.js';
import {buildAppliedSnapshot,snapshotProgram} from './mantik/program-paket.js';
import {mergeCfg} from './sabitler.js';
import {dOnly,dayKey,dt,sameDay} from './yardimcilar.js';

/* ── kayıt ── */
export function addLog(id,v,r,b){const row={e:id,t:Date.now(),v,r};if(b!=null&&b>0)row.b=+b;S.logs.push(row);changed();}
export function setExerciseBand(id,kg){const e=S.ex(id);if(!e)return;const b=kg>0?+kg:null;
  if(e.custom){const c=S.custom.find(x=>x.id===id);if(c)c.band=b;}
  else{const ov=S.overrides[id]||(S.overrides[id]=defOf(e));ov.band=b;}
  S.reindex();changed();}
export function undoLast(id){for(let i=S.logs.length-1;i>=0;i--){if(S.logs[i].e===id){S.logs.splice(i,1);break;}}changed();}
export function toggleActive(id){const e=S.ex(id),was=S.active.has(id);was?S.active.delete(id):S.active.add(id);if(e)logSched(id,was?e.days:[],was?[]:e.days);changed();}
export function removeCustom(id){S.custom=S.custom.filter(e=>e.id!==id);S.active.delete(id);delete S.overrides[id];S.schedLog=S.schedLog.filter(z=>z.e!==id);S.reindex();changed();}
export function addDay(id,d){const e=S.ex(id);if(!e)return;const def=defOf(e);if(!def.days.includes(d)){def.days=[...def.days,d].sort((a,b)=>a-b);}S.active.add(id);saveExercise(id,def);}
export function removeDay(id,d){const e=S.ex(id);if(!e)return;const def=defOf(e);def.days=def.days.filter(x=>x!==d);saveExercise(id,def);}
export function toggleSignal(key,area){const l=S.signals[key]||(S.signals[key]=[]);const i=l.indexOf(area);i>=0?l.splice(i,1):l.push(area);changed();}
export function addMetric(k,v){S.metrics.push({k,v,t:Date.now()});changed();}
export function setStart(d){S.start=dOnly(d);changed();}
export function setTestInterval(n){S.testInterval=n;changed();}
export function resetToday(){const t=dOnly(new Date());S.logs=S.logs.filter(l=>!sameDay(dt(l),t));delete S.signals[dayKey(t)];changed();}
export function resetAll(){S.logs=[];S.metrics=[];S.signals={};S.custom=[];S.overrides={};S.maxes=[];S.testInterval=28;S.schedLog=[];S.oneoff=[];S.pain={};S.painLog=[];S.painAction=[];S.cfg=mergeCfg();S.sessionNames={};S.loadouts=[];S.programLog=[];S.rehab={exercises:[],active:new Set(),logs:[]};S.reindex();S.active=new Set(defaultActive());S.start=dOnly(new Date());changed();}
export function setSessionName(d,name){name=(name||'').trim();if(name)S.sessionNames[d]=name;else delete S.sessionNames[d];changed();}
export function resetCfg(){S.cfg=mergeCfg();changed();}
/* ── egzersiz düzenleme ── */
export function logSched(id,oldD,newD){const now=Date.now(),o=new Set(oldD),n=new Set(newD);
  for(const d of n)if(!o.has(d))S.schedLog.push({e:id,d,op:'add',t:now});
  for(const d of o)if(!n.has(d))S.schedLog.push({e:id,d,op:'remove',t:now});}
export function saveExercise(id,def){
  const nd=normalizeDef(def);
  const wasActive=id?S.active.has(id):true;
  const prevDays=id&&wasActive&&S.ex(id)?[...S.ex(id).days]:[];
  let sid=id;
  if(id&&S.ex(id)&&S.ex(id).custom){const c=S.custom.find(x=>x.id===id);Object.assign(c,nd);}
  else if(id){S.overrides[id]=nd;}
  else{sid='c_'+Date.now();S.custom.push(E(sid,nd.name,Object.assign({},nd,{grp:'Özel',custom:true})));S.active.add(sid);}
  logSched(sid,prevDays,S.active.has(sid)?nd.days:[]);
  S.reindex();changed();
}
/* ── loadout ve toplu program güncelleme ── */
export function saveLoadout(name,note=''){
  const clean=(name||'').trim()||'Program '+new Date().toLocaleDateString('tr-TR');
  const lo={id:'lo_'+Date.now(),name:clean,savedAt:Date.now(),note:(note||'').trim(),snapshot:snapshotProgram()};
  S.loadouts.unshift(lo);
  changed();
  return lo;
}
export function deleteLoadout(id){S.loadouts=S.loadouts.filter(l=>l.id!==id);changed();}
export function renameLoadout(id,name){const l=S.loadouts.find(x=>x.id===id);if(l&&(name||'').trim()){l.name=name.trim();changed();}}
export function applyProgramDiff(diff,selection,{backupName,loadoutId,loadoutName,resetStart}={}){
  const cur=snapshotProgram();
  if(backupName&&backupName.trim()){
    S.loadouts.unshift({id:'lo_'+Date.now()+'_bak',name:backupName.trim(),savedAt:Date.now(),note:'Otomatik yedek',snapshot:cur});
  }
  const res=buildAppliedSnapshot(cur,diff,selection);
  if(!res.changes.length&&!resetStart)return res;
  const sp=res.snapshot;
  S.active=new Set(sp.active);
  S.overrides=sp.overrides;
  S.custom=(sp.custom||[]).map(j=>E(j.id,j.def.name,Object.assign(normalizeDef(j.def),{grp:'Özel',custom:true})));
  S.sessionNames=sp.sessionNames||{};
  for(const u of res.schedUpdates)logSched(u.id,u.oldDays,u.newDays);
  if(resetStart)S.start=dOnly(new Date());
  S.programLog.push({
    t:Date.now(),
    type:loadoutId?'loadout':'import',
    title:loadoutName||(diff.meta&&diff.meta.name)||'Program güncellemesi',
    loadoutId:loadoutId||null,
    counts:res.counts,
    changes:res.changes
  });
  S.reindex();changed();
  return res;
}
export function resetExercise(id){delete S.overrides[id];S.schedLog=S.schedLog.filter(z=>z.e!==id);S.reindex();changed();}
export function addMax(id,v,t,b){const row={e:id,v,t:t??Date.now()};if(b!=null&&b>0)row.b=+b;S.maxes.push(row);changed();}
export function setPain(s,lvl){lvl=Math.max(0,Math.min(3,lvl|0));if((S.pain[s]||0)===lvl)return;S.pain[s]=lvl;S.painLog.push({s,level:lvl,t:Date.now()});changed();}
export function setPainAction(id,mode){const key=dayKey(dOnly(new Date()));S.painAction=S.painAction.filter(x=>!(x.e===id&&x.d===key));if(mode&&mode!=='clear')S.painAction.push({e:id,d:key,mode});changed();}
export function addOneoff(id,key){if(!S.oneoff.some(o=>o.e===id&&o.d===key))S.oneoff.push({e:id,d:key});changed();}
export function removeOneoff(id,key){S.oneoff=S.oneoff.filter(o=>!(o.e===id&&o.d===key));changed();}
export function setCfg(path,val){const p=path.split('.');let o=S.cfg;for(let i=0;i<p.length-1;i++)o=o[p[i]];o[p[p.length-1]]=val;changed();}
/* ── rehabilitasyon: ana sistemden tamamen izole, S.logs/S.custom/S.active'e hiç dokunmaz ── */
export function saveRehabExercise(id,def){
  if(id){const e=S.rehab.exercises.find(x=>x.id===id);if(e)Object.assign(e,{name:def.name,unit:def.unit,days:def.days,targets:def.targets,step:def.step,rpe:def.rpe,tempo:def.tempo||'',note:def.note||'',muscles:def.muscles||{},systems:def.systems||{}});}
  else{const sid='rehab_'+Date.now();S.rehab.exercises.push(E(sid,def.name,{pattern:'Rehab',unit:def.unit,grp:'Rehab',custom:true,muscles:def.muscles||{},systems:def.systems||{},days:def.days,targets:def.targets,rpe:def.rpe,step:def.step,note:def.note||'',tempo:def.tempo||''}));S.rehab.active.add(sid);}
  changed();
}
export function removeRehabExercise(id){S.rehab.exercises=S.rehab.exercises.filter(e=>e.id!==id);S.rehab.active.delete(id);changed();}
export function toggleRehabActive(id){S.rehab.active.has(id)?S.rehab.active.delete(id):S.rehab.active.add(id);changed();}
export function addRehabLog(id,v,r){S.rehab.logs.push({e:id,t:Date.now(),v,r});changed();}
export function undoLastRehabLog(id){for(let i=S.rehab.logs.length-1;i>=0;i--){if(S.rehab.logs[i].e===id){S.rehab.logs.splice(i,1);break;}}changed();}
