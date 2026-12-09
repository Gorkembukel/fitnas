// Uygulama durumu (S) ve kalıcılık sözleşmesi: serialize / applyState / migrasyonlar / kaydet.
// Yeni kalıcı alan: S + serialize + applyState + migrateV1 + eylemler.js/resetAll (bkz. /yeni-alan).
import {Cloud,cloudPush} from './bulut.js';
import {E,kCatalog} from './katalog.js';
import {kSessions,mergeCfg} from './sabitler.js';
import {render} from './ui/render.js';
import {dOnly} from './yardimcilar.js';

/* ══════════════ DURUM ══════════════ */
export const KEY='antrenman_takip_v2';
export const S={
  start:dOnly(new Date()), active:new Set(), logs:[], custom:[], signals:{}, metrics:[],
  overrides:{}, maxes:[], testInterval:28, schedLog:[], oneoff:[], pain:{}, painLog:[], painAction:[], cfg:mergeCfg(), sessionNames:{}, _idx:{},
  loadouts:[], programLog:[],
  rehab:{exercises:[],active:new Set(),logs:[]}, // ana sistemden tamamen izole: S.all()/S.ex()/sysRecovery/painStatus hiçbirinin girdisi değildir
  all(){return [...kCatalog.map(b=>this._idx[b.id]), ...this.custom.map(c=>this._idx[c.id])];},
  ex(id){return this._idx[id];},
  reindex(){this._idx={};for(const b of kCatalog)this._idx[b.id]=effective(b);for(const c of this.custom)this._idx[c.id]=c;},
};
export function sessionLabel(d){return S.sessionNames[d]||kSessions[d];}
export function cloneBandCfg(bc){const out={};if(!bc)return out;for(const k in bc){const r=bc[k];if(r&&(r.v!=null||r.rpe!=null))out[k]={...(r.v!=null?{v:+r.v}:{}),...(r.rpe!=null?{rpe:+r.rpe}:{})};}return out;}
export function cloneWeightMap(m){const out={};if(!m)return out;for(const k in m){const v=+m[k];if(!isNaN(v)&&v>0)out[k]=v;}return out;}
export function normalizeDef(d,fb){
  d=d||{};fb=fb||{};
  const unit=d.unit!=null?d.unit:(fb.unit||'tekrar');
  const daysSrc=Array.isArray(d.days)?d.days:(Array.isArray(fb.days)?fb.days:[]);
  const tgSrc=Array.isArray(d.targets)&&d.targets.length?d.targets:(Array.isArray(fb.targets)&&fb.targets.length?fb.targets:[{sets:3,v:10}]);
  const targets=tgSrc.map(t=>({sets:Math.max(0,parseInt(t.sets,10)||0),v:Math.max(0,+(t.v||0))}));
  while(targets.length<4)targets.push({...targets[targets.length-1]});
  return {
    name:String(d.name!=null?d.name:(fb.name||'')).trim(),
    note:String(d.note!=null?d.note:(fb.note||'')),
    pattern:String(d.pattern!=null?d.pattern:(fb.pattern||'Özel')).trim()||'Özel',
    unit:(unit==='sn'||unit==='dk')?unit:'tekrar',
    days:[...new Set(daysSrc.map(x=>+x).filter(x=>x>=1&&x<=7))].sort((a,b)=>a-b),
    rpe:Math.max(1,Math.min(10,+(d.rpe!=null?d.rpe:(fb.rpe??5))||5)),
    impact:d.impact!=null?!!d.impact:!!fb.impact,
    halfRec:d.halfRec!=null?!!d.halfRec:!!fb.halfRec,
    step:+(d.step!=null?d.step:(fb.step||0))||0,
    tempo:String(d.tempo!=null?d.tempo:(fb.tempo||'')),
    recovery:d.recovery!=null&&d.recovery!==''?+d.recovery:(fb.recovery!=null&&fb.recovery!==''?+fb.recovery:''),
    bandMode:d.bandMode!=null?d.bandMode:(fb.bandMode||''),
    band:d.band!==undefined?(d.band>0?+d.band:null):(fb.band??null),
    bandCfg:d.bandCfg!=null?cloneBandCfg(d.bandCfg):cloneBandCfg(fb.bandCfg),
    muscles:d.muscles!=null?cloneWeightMap(d.muscles):cloneWeightMap(fb.muscles),
    systems:d.systems!=null?cloneWeightMap(d.systems):cloneWeightMap(fb.systems),
    targets:targets.slice(0,4)
  };
}
export function effective(base){
  const ov=S.overrides[base.id]; if(!ov)return base;
  return Object.assign({},base,normalizeDef(ov,base));
}
export function defaultActive(){return kCatalog.filter(e=>e.block===null).map(e=>e.id);}
export function defOf(e){return normalizeDef(e);}
export function customToJ(e){return {id:e.id,def:defOf(e)};}
export function customFromJ(j){const d=normalizeDef(j.def);return E(j.id,d.name,Object.assign(d,{grp:'Özel',custom:true}));}
export function serialize(){return {start:S.start.toISOString(),active:[...S.active],logs:S.logs,metrics:S.metrics,
  signals:S.signals,overrides:S.overrides,maxes:S.maxes,testInterval:S.testInterval,schedLog:S.schedLog,oneoff:S.oneoff,pain:S.pain,painLog:S.painLog,painAction:S.painAction,cfg:S.cfg,sessionNames:S.sessionNames,custom:S.custom.map(customToJ),
  loadouts:S.loadouts,programLog:S.programLog,
  rehab:{exercises:S.rehab.exercises.map(customToJ),active:[...S.rehab.active],logs:S.rehab.logs},
  updatedAt:S._updatedAt||Date.now()};}
export function migrateTendon(){
  const tmap={squat:'tendonDiz',wallsit:'tendonDiz',wallpush:'tendonItme',chin:'tendonKol',pullNeg:'tendonKol',hang:'tendonKol',rdl1:'tendonKalca',sideplank:'tendonItme',wallhard:'tendonItme',bulgar:'tendonDiz',cossack:'tendonDiz',run:'tendonAsil',rope:'tendonAsil',nordic:'tendonKalca',pogo:'tendonAsil',archer:'tendonItme',clap:'tendonItme',carry:'tendonKol',pullup:'tendonKol'};
  const kmap={push:'kasItme',squat:'kasBacak',wallsit:'kasBacak',wallpush:'kasItme',chin:'kasCekme',pullNeg:'kasCekme',row1:'kasCekme',rdl1:'kasBacak',bridge1:'kasBacak',deadbug:'kasGovde',sideplank:'kasGovde',wallhard:'kasItme',bulgar:'kasBacak',cossack:'kasBacak',nordic:'kasBacak',archer:'kasItme',clap:'kasItme',carry:'kasCekme',pullup:'kasCekme',pallof:'kasGovde',shadow:'kasGovde',sprint:'kasBacak'};
  const fix=(sysObj,id,oldKey,map,fallback)=>{if(sysObj&&sysObj[oldKey]!=null){const to=map[id]||fallback;if(sysObj[to]==null)sysObj[to]=sysObj[oldKey];delete sysObj[oldKey];}};
  for(const id in S.overrides){if(S.overrides[id]){fix(S.overrides[id].systems,id,'tendon',tmap,'tendonKalca');fix(S.overrides[id].systems,id,'kas',kmap,'kasGovde');}}
  for(const c of S.custom){fix(c.systems,c.id,'tendon',tmap,'tendonKalca');fix(c.systems,c.id,'kas',kmap,'kasGovde');}
}
export function applyState(d){
  S.start=d.start?dOnly(new Date(d.start)):dOnly(new Date());
  S.overrides=d.overrides||{};
  S.custom=(d.custom||[]).map(customFromJ);
  migrateTendon();
  S.reindex();
  S.active=new Set(d.active&&d.active.length?d.active:defaultActive());
  S.logs=d.logs||[];S.metrics=d.metrics||[];S.signals=d.signals||{};
  S.maxes=d.maxes||[];S.testInterval=d.testInterval||28;S.schedLog=d.schedLog||[];S.oneoff=d.oneoff||[];S.pain=d.pain||{};S.painLog=d.painLog||[];S.painAction=d.painAction||[];S.cfg=mergeCfg(d.cfg);S.sessionNames=d.sessionNames||{};
  S.loadouts=Array.isArray(d.loadouts)?d.loadouts:[];S.programLog=Array.isArray(d.programLog)?d.programLog:[];
  const r=d.rehab||{};S.rehab={exercises:(r.exercises||[]).map(customFromJ),active:new Set(r.active||[]),logs:r.logs||[]};
  S._updatedAt=d.updatedAt||Date.now();
}
export function load(){
  let raw=null; try{raw=localStorage.getItem(KEY);}catch(e){}
  if(!raw){let v1=null;try{v1=localStorage.getItem('antrenman_takip_v1');}catch(e){}
    if(v1){try{migrateV1(JSON.parse(v1));save();return;}catch(e){}}
    S.active=new Set(defaultActive());S.reindex();save();return;}
  try{applyState(JSON.parse(raw));}
  catch(e){S.active=new Set(defaultActive());S.reindex();}
}
export function migrateV1(d){
  S.start=d.start?dOnly(new Date(d.start)):dOnly(new Date());
  S.logs=d.logs||[];S.metrics=d.metrics||[];S.signals=d.signals||{};
  S.overrides={};S.maxes=[];S.testInterval=28;S.schedLog=[];S.oneoff=[];S.pain={};S.painLog=[];S.painAction=[];S.cfg=mergeCfg();S.sessionNames={};
  S.loadouts=[];S.programLog=[];
  S.rehab={exercises:[],active:new Set(),logs:[]};
  S.custom=(d.custom||[]).map(j=>{const muscles={},systems={};for(const n of (j.m||[]))muscles[n]=1;for(const n of (j.s||[]))systems[n]=1;
    const t={sets:j.sets,v:j.v};return E(j.id,j.name,{pattern:j.pattern||'Özel',unit:j.unit,grp:'Özel',custom:true,muscles,systems,days:j.days,targets:[t,{...t},{...t},{...t}],rpe:j.rpe});});
  S.reindex();
  S.active=new Set(d.active&&d.active.length?d.active:defaultActive());
}
export function saveLocal(){try{localStorage.setItem(KEY,JSON.stringify(serialize()));}catch(e){}}
export function save(){if(!Cloud.applying)S._updatedAt=Date.now();saveLocal();if(!Cloud.applying)cloudPush();}
export function changed(){save();render();}
