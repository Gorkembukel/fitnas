// Program paketi: JSON şablon/dışa aktarım, doğrulama, deklaratif PR diff ve loadout yönetimi.
import {S,cloneBandCfg,cloneWeightMap,customToJ,normalizeDef} from '../durum.js';
import {kCatalog} from '../katalog.js';
import {MINFO,M_ORDER,SINFO,S_ORDER,kDayShort,kSessions} from '../sabitler.js';
import {fmt} from '../yardimcilar.js';

export const PROGRAM_FORMAT='antrenman_takip_program_v1';
const CAT_IDS=new Set(kCatalog.map(e=>e.id));
const deepClone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const eqJson=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

export function snapshotProgram(){
  return {
    active:[...S.active],
    overrides:deepClone(S.overrides),
    custom:S.custom.map(customToJ),
    sessionNames:{...S.sessionNames}
  };
}
export function snapshotToMap(snap){
  const act=new Set(snap.active||[]),ov=snap.overrides||{},map=new Map();
  for(const b of kCatalog){
    const def=ov[b.id]?normalizeDef(ov[b.id],b):normalizeDef(b);
    map.set(b.id,{id:b.id,custom:false,active:act.has(b.id),def});
  }
  for(const c of (snap.custom||[])){
    if(!c||!c.id)continue;
    map.set(c.id,{id:c.id,custom:true,active:act.has(c.id),def:normalizeDef(c.def)});
  }
  return {sessionNames:{...(snap.sessionNames||{})},map};
}
function itemToExportObj(item){
  const d=item.def;
  return {
    id:item.id,name:d.name,active:item.active,pattern:d.pattern,unit:d.unit,
    days:d.days,targets:d.targets,step:d.step,rpe:d.rpe,
    halfRec:d.halfRec,impact:d.impact,tempo:d.tempo,recovery:d.recovery,
    bandMode:d.bandMode,band:d.band,bandCfg:d.bandCfg,
    muscles:d.muscles,systems:d.systems,note:d.note
  };
}
export function exportProgramJson(name='Güncel Program',note=''){
  const {sessionNames,map}=snapshotToMap(snapshotProgram());
  const exercises=[];
  for(const item of map.values()){
    if(item.active||item.custom||S.overrides[item.id])exercises.push(itemToExportObj(item));
  }
  return JSON.stringify({
    format:PROGRAM_FORMAT,
    mode:'replace',
    meta:{name,note,exportedAt:new Date().toISOString().slice(0,10)},
    sessionNames,
    exercises
  },null,2);
}
export function emptyProgramTemplate(){
  const tmpl={
    format:PROGRAM_FORMAT,
    mode:'patch',
    meta:{name:'Yeni Program Bloğu',note:'Kısa açıklama'},
    resetStart:false,
    sessionNames:{'1':'Kuvvet A','2':'Koşu günü','3':'Toparlanma ve yoga','4':'Kuvvet B: tendon','5':'İp ve gölge boks','6':'Uzun Zone 2','7':'Toparlanma ve yoga'},
    exercises:[
      {
        id:'push',action:'upsert',active:true,name:'Şınav',pattern:'Yatay itme',unit:'tekrar',
        days:[1,2,3,4,5,6,7],
        targets:[{sets:6,v:5},{sets:6,v:6},{sets:6,v:7},{sets:6,v:4}],
        step:2,rpe:4,halfRec:true,impact:false,tempo:'',recovery:'',
        bandMode:'',band:null,bandCfg:{},
        muscles:{gogus:1,triseps:1,omuz:0.5,core:0.5},systems:{sinir:1,kasItme:0.5},
        note:'Günün içine yay.'
      },
      {
        id:'yeni_bantli_kurek',action:'upsert',active:true,name:'Bantlı Yüz Çekişi (Face Pull)',pattern:'Yatay çekme',unit:'tekrar',
        days:[1,4],
        targets:[{sets:3,v:12},{sets:3,v:14},{sets:3,v:15},{sets:2,v:10}],
        step:1,rpe:6,halfRec:false,impact:false,tempo:'2-1-1-0',recovery:'',
        bandMode:'resist',band:15,bandCfg:{'10':{v:15,rpe:5},'15':{v:12,rpe:6},'25':{v:8,rpe:8}},
        muscles:{ustSirt:1,omuz:0.5},systems:{kasCekme:1,sinir:0.5},
        note:'Dirsekler yukarıda, üstte 1 sn sık.'
      }
    ]
  };
  const json=JSON.stringify(tmpl,null,2);
  const prompt=[
    'Aşağıdaki JSON şemasını kullanarak benim için antrenman programı üret/güncelle ve YALNIZCA geçerli JSON döndür.',
    '',
    'Kurallar:',
    '- format: "antrenman_takip_program_v1"',
    '- mode: "patch" (sadece değiştirmek/eklemek istediklerin) veya "replace" (tam haftalık program; listede olmayan aktifler pasife alınır)',
    '- Mevcut yerleşik bir egzersizi güncellemek için aynı id\'yi kullan (ör. push, squat, wallsit, wallpush, chin, pullNeg, hang, row1, towelRow, rdl1, bridge1, deadbug, sideplank, wallhard, bulgar, cossack, hip9090, bike, run, rope, shadow, zone2, yoga, pallof, nordic, pogo, sprint, archer, clap, carry, pullup). Yeni hareket için benzersiz yeni bir id ver.',
    '- action: "upsert" (varsayılan) veya "remove" (programdan çıkar).',
    '- unit: "tekrar" | "sn" | "dk" · days: 1 (Pzt) .. 7 (Paz) · targets: tam 4 eleman [{sets,v}] (Hafta1, Hafta2, Hafta3, Deload).',
    '- bandMode: "" | "resist" (dirençli) | "assist" (destekli) · bandCfg: {"15":{"v":12,"rpe":6}}.',
    `- İzin verilen kas anahtarları (1=ana, 0.5=yardımcı): ${M_ORDER.join(', ')}`,
    `- İzin verilen sistem anahtarları (1=ana, 0.5=yardımcı): ${S_ORDER.join(', ')}`,
    '',
    'Şablon JSON:',
    '```json',
    json,
    '```'
  ].join('\n');
  return {json,prompt};
}
function stripFences(raw){
  let s=(raw||'').trim();
  const m=s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if(m)return m[1].trim();
  const a=s.indexOf('{'),b=s.lastIndexOf('}');
  if(a>=0&&b>a)return s.slice(a,b+1);
  return s;
}
function sanitizeWeights(rawMap,validObj,kindLabel,exName,warnings){
  const out={};
  if(!rawMap||typeof rawMap!=='object')return out;
  for(const k in rawMap){
    const val=+rawMap[k];
    if(isNaN(val)||val<=0)continue;
    if(!validObj[k]){warnings.push(`${exName}: bilinmeyen ${kindLabel} anahtarı "${k}" yoksayıldı`);continue;}
    out[k]=val;
  }
  return out;
}
export function parseProgramInput(rawText){
  const clean=stripFences(rawText);
  if(!clean)return {ok:false,error:'JSON metni boş.'};
  let data;
  try{data=JSON.parse(clean);}catch(e){return {ok:false,error:'Geçersiz JSON: '+e.message};}
  if(!data||typeof data!=='object')return {ok:false,error:'JSON bir nesne olmalıdır.'};
  if(!Array.isArray(data.exercises))return {ok:false,error:'"exercises" dizisi bulunamadı.'};
  const warnings=[];
  const mode=data.mode==='replace'?'replace':'patch';
  const meta={name:String((data.meta&&data.meta.name)||'Yeni Program').trim(),note:String((data.meta&&data.meta.note)||'')};
  const sessionNames={};
  if(data.sessionNames&&typeof data.sessionNames==='object'){
    for(let d=1;d<=7;d++)if(data.sessionNames[d]!=null&&String(data.sessionNames[d]).trim())sessionNames[d]=String(data.sessionNames[d]).trim().slice(0,40);
  }
  const exercises=[],seen=new Set();
  for(let i=0;i<data.exercises.length;i++){
    const raw=data.exercises[i];
    if(!raw||typeof raw!=='object'){warnings.push(`exercises[${i}] nesne değil, atlandı`);continue;}
    const id=String(raw.id||'').trim()||('c_imp_'+Date.now()+'_'+i);
    if(seen.has(id)){warnings.push(`Yinelenen id "${id}" atlandı`);continue;}
    seen.add(id);
    const action=raw.action==='remove'?'remove':'upsert';
    const baseCat=kCatalog.find(x=>x.id===id)||null;
    const prev=S.ex(id)||baseCat;
    if(action==='remove'){exercises.push({id,action:'remove',name:raw.name||(prev?prev.name:id)});continue;}
    const fb=prev?normalizeDef(prev):null;
    if(!fb&&(!raw.name||!String(raw.name).trim()))return {ok:false,error:`Yeni egzersiz (${id}) için "name" zorunlu.`};
    const mergedInput=Object.assign({},raw);
    if(raw.muscles)mergedInput.muscles=sanitizeWeights(raw.muscles,MINFO,'kas',raw.name||id,warnings);
    if(raw.systems)mergedInput.systems=sanitizeWeights(raw.systems,SINFO,'sistem',raw.name||id,warnings);
    const def=normalizeDef(mergedInput,fb||{});
    if(!def.name)return {ok:false,error:`Egzersiz (${id}) adı boş olamaz.`};
    if(!Object.keys(def.muscles).length)warnings.push(`${def.name}: kas grubu boş`);
    if(!Object.keys(def.systems).length)warnings.push(`${def.name}: sistem alanı boş`);
    const active=raw.active!==undefined?!!raw.active:(prev?S.active.has(id):true);
    exercises.push({id,action:'upsert',active,def});
  }
  return {ok:true,bundle:{format:PROGRAM_FORMAT,mode,meta,resetStart:!!data.resetStart,sessionNames,exercises},warnings};
}
export function loadoutToBundle(loadout){
  const snap=loadout&&loadout.snapshot?loadout.snapshot:{active:[],overrides:{},custom:[],sessionNames:{}};
  const {sessionNames,map}=snapshotToMap(snap);
  const exercises=[];
  for(const item of map.values()){
    if(item.active||item.custom||(snap.overrides&&snap.overrides[item.id])){
      exercises.push({id:item.id,action:'upsert',active:item.active,def:normalizeDef(item.def)});
    }
  }
  return {format:PROGRAM_FORMAT,mode:'replace',meta:{name:loadout.name||'Loadout',note:loadout.note||''},resetStart:false,sessionNames,exercises};
}

const fmtDays=ds=>ds&&ds.length?ds.map(d=>kDayShort[d-1]).join(', '):'—';
const fmtTargets=tg=>(tg||[]).map(t=>`${t.sets}×${fmt(t.v)}`).join(' / ');
const fmtWMap=(m,info)=>Object.keys(m||{}).sort().map(k=>`${info[k]?info[k].label:k}(${fmt(m[k])})`).join(', ')||'—';
const fmtBandCfg=bc=>Object.keys(bc||{}).map(Number).sort((a,b)=>a-b).map(k=>{const r=bc[k];return `${fmt(k)}kg:${r.v!=null?fmt(r.v):'oto'}@RPE${r.rpe!=null?r.rpe:'oto'}`;}).join(', ')||'—';
const fmtBandMode=m=>m==='resist'?'Dirençli (+kg zor)':m==='assist'?'Destekli (+kg kolay)':'Yok';

export const DIFF_FIELDS=[
  {key:'active',label:'Durum',equal:(a,b)=>!!a===!!b,fmt:v=>v?'Aktif':'Pasif'},
  {key:'name',label:'Ad',equal:(a,b)=>a===b,fmt:v=>v||'—'},
  {key:'pattern',label:'Kalıp',equal:(a,b)=>a===b,fmt:v=>v||'—'},
  {key:'unit',label:'Birim',equal:(a,b)=>a===b,fmt:v=>v},
  {key:'days',label:'Günler',equal:eqJson,fmt:fmtDays},
  {key:'targets',label:'Blok hedefleri',equal:eqJson,fmt:fmtTargets},
  {key:'step',label:'Döngü artışı',equal:(a,b)=>(+a||0)===(+b||0),fmt:v=>'+'+fmt(v||0)},
  {key:'rpe',label:'Varsayılan RPE',equal:(a,b)=>+a===+b,fmt:v=>'RPE '+v},
  {key:'bandMode',label:'Bant yönü',equal:(a,b)=>(a||'')===(b||''),fmt:fmtBandMode},
  {key:'band',label:'Aktif bant',equal:(a,b)=>(a||null)===(b||null),fmt:v=>v?fmt(v)+' kg':'—'},
  {key:'bandCfg',label:'Bant tablosu',equal:(a,b)=>eqJson(cloneBandCfg(a),cloneBandCfg(b)),fmt:fmtBandCfg},
  {key:'halfRec',label:'Çar/Paz yarım hacim',equal:(a,b)=>!!a===!!b,fmt:v=>v?'Açık':'Kapalı'},
  {key:'impact',label:'Darbeli',equal:(a,b)=>!!a===!!b,fmt:v=>v?'Evet':'Hayır'},
  {key:'tempo',label:'Tempo',equal:(a,b)=>(a||'')===(b||''),fmt:v=>v||'—'},
  {key:'recovery',label:'İyileşme (sa)',equal:(a,b)=>String(a||'')===String(b||''),fmt:v=>v?v+' sa':'Otomatik'},
  {key:'muscles',label:'Kaslar',equal:(a,b)=>eqJson(cloneWeightMap(a),cloneWeightMap(b)),fmt:v=>fmtWMap(v,MINFO)},
  {key:'systems',label:'Sistemler',equal:(a,b)=>eqJson(cloneWeightMap(a),cloneWeightMap(b)),fmt:v=>fmtWMap(v,SINFO)},
  {key:'note',label:'Not',equal:(a,b)=>(a||'')===(b||''),fmt:v=>v||'—'}
];
function wrapItem(item){return Object.assign({},item.def,{active:item.active});}
export function diffProgramBundle(currentSnap,bundle,modeOverride){
  const mode=modeOverride||bundle.mode||'patch';
  const cur=snapshotToMap(currentSnap);
  const items=[],touched=new Set();
  for(const ex of bundle.exercises){
    touched.add(ex.id);
    const oldItem=cur.map.get(ex.id)||null;
    if(ex.action==='remove'){
      if(!oldItem||(!oldItem.active&&!oldItem.custom))continue;
      items.push({id:ex.id,name:oldItem.def.name,kind:'rem',prev:oldItem,next:null,removeCustom:oldItem.custom,
        hunks:[{key:'active',label:'Programdan çıkar',oldVal:true,newVal:false,oldText:'Aktif',newText:oldItem.custom?'Sil / Çıkar':'Pasif'}]});
      continue;
    }
    const nextItem={id:ex.id,custom:!CAT_IDS.has(ex.id),active:ex.active,def:ex.def};
    if(!oldItem){
      items.push({id:ex.id,name:ex.def.name,kind:'add',prev:null,next:nextItem,
        hunks:DIFF_FIELDS.filter(f=>f.key==='days'||f.key==='targets'||f.key==='rpe'||(f.key==='bandMode'&&ex.def.bandMode)).map(f=>({key:f.key,label:f.label,oldVal:null,newVal:wrapItem(nextItem)[f.key],oldText:'—',newText:f.fmt(wrapItem(nextItem)[f.key])}))});
      continue;
    }
    const oW=wrapItem(oldItem),nW=wrapItem(nextItem),hunks=[];
    for(const f of DIFF_FIELDS){
      if(!f.equal(oW[f.key],nW[f.key]))hunks.push({key:f.key,label:f.label,oldVal:oW[f.key],newVal:nW[f.key],oldText:f.fmt(oW[f.key]),newText:f.fmt(nW[f.key])});
    }
    if(!oldItem.active&&nextItem.active&&hunks.length===1&&hunks[0].key==='active'){
      items.push({id:ex.id,name:ex.def.name,kind:'add',prev:oldItem,next:nextItem,hunks});
    }else if(oldItem.active&&!nextItem.active&&hunks.length===1&&hunks[0].key==='active'){
      items.push({id:ex.id,name:oldItem.def.name,kind:'rem',prev:oldItem,next:nextItem,hunks});
    }else if(hunks.length){
      items.push({id:ex.id,name:ex.def.name,kind:'mod',prev:oldItem,next:nextItem,hunks});
    }else{
      items.push({id:ex.id,name:ex.def.name,kind:'same',prev:oldItem,next:nextItem,hunks:[]});
    }
  }
  if(mode==='replace'){
    for(const oldItem of cur.map.values()){
      if(touched.has(oldItem.id)||!oldItem.active)continue;
      items.push({id:oldItem.id,name:oldItem.def.name,kind:'rem',prev:oldItem,next:{id:oldItem.id,custom:oldItem.custom,active:false,def:oldItem.def},
        hunks:[{key:'active',label:'Durum (replace)',oldVal:true,newVal:false,oldText:'Aktif',newText:'Pasif'}]});
    }
  }
  const sessions=[];
  for(let d=1;d<=7;d++){
    const o=cur.sessionNames[d]||kSessions[d],n=bundle.sessionNames[d]||null;
    if(n&&n!==o)sessions.push({d,oldVal:o,newVal:n});
  }
  const summary={
    add:items.filter(x=>x.kind==='add').length,
    mod:items.filter(x=>x.kind==='mod').length,
    rem:items.filter(x=>x.kind==='rem').length,
    same:items.filter(x=>x.kind==='same').length,
    sess:sessions.length
  };
  return {mode,meta:bundle.meta,resetStart:bundle.resetStart,items,sessions,summary};
}
export function buildAppliedSnapshot(currentSnap,diff,selection){
  const cur=snapshotToMap(currentSnap);
  const nextAct=new Set(currentSnap.active||[]),nextOv=deepClone(currentSnap.overrides||{}),nextCustom=new Map();
  for(const c of (currentSnap.custom||[]))nextCustom.set(c.id,deepClone(c));
  const nextSess={...(currentSnap.sessionNames||{})};
  const schedUpdates=[],changes=[];
  const catBase=id=>kCatalog.find(x=>x.id===id)||null;

  for(const it of diff.items){
    if(it.kind==='same')continue;
    const sel=selection?selection[it.id]:true;
    if(!sel)continue;
    const oldActDays=it.prev&&it.prev.active?it.prev.def.days:[];
    if(it.kind==='rem'){
      nextAct.delete(it.id);
      if(it.removeCustom)nextCustom.delete(it.id);
      schedUpdates.push({id:it.id,oldDays:oldActDays,newDays:[]});
      changes.push({id:it.id,name:it.name,kind:'rem',hunks:['Pasife alındı']});
      continue;
    }
    if(it.kind==='add'){
      const d=normalizeDef(it.next.def);
      if(it.next.active)nextAct.add(it.id);else nextAct.delete(it.id);
      if(it.next.custom)nextCustom.set(it.id,{id:it.id,def:d});
      else{
        const b=catBase(it.id);
        if(b&&eqJson(normalizeDef(b),d))delete nextOv[it.id];
        else nextOv[it.id]=d;
      }
      schedUpdates.push({id:it.id,oldDays:oldActDays,newDays:it.next.active?d.days:[]});
      changes.push({id:it.id,name:it.name,kind:'add',hunks:[`${d.targets[0]?d.targets[0].sets+'×'+fmt(d.targets[0].v)+' '+d.unit:''} · ${fmtDays(d.days)}`]});
      continue;
    }
    // kind === 'mod': hunk bazlı kısmi veya tam uygulama
    const allowed=sel instanceof Set?sel:new Set(it.hunks.map(h=>h.key));
    const appliedHunks=it.hunks.filter(h=>allowed.has(h.key));
    if(!appliedHunks.length)continue;
    const merged=wrapItem(it.prev),src=wrapItem(it.next);
    for(const h of appliedHunks)merged[h.key]=deepClone(src[h.key]);
    const finalActive=!!merged.active;
    delete merged.active;
    const d=normalizeDef(merged);
    if(finalActive)nextAct.add(it.id);else nextAct.delete(it.id);
    if(it.prev.custom)nextCustom.set(it.id,{id:it.id,def:d});
    else{
      const b=catBase(it.id);
      if(b&&eqJson(normalizeDef(b),d))delete nextOv[it.id];
      else nextOv[it.id]=d;
    }
    schedUpdates.push({id:it.id,oldDays:oldActDays,newDays:finalActive?d.days:[]});
    changes.push({id:it.id,name:it.name,kind:'mod',hunks:appliedHunks.map(h=>`${h.label}: ${h.oldText} → ${h.newText}`)});
  }
  const sessSel=!selection||selection._sessions!==false;
  if(sessSel){
    for(const s of diff.sessions){
      nextSess[s.d]=s.newVal;
      changes.push({id:'_s'+s.d,name:kDayShort[s.d-1]+' etiketi',kind:'mod',hunks:[`${s.oldVal} → ${s.newVal}`]});
    }
  }
  const counts={add:changes.filter(c=>c.kind==='add').length,mod:changes.filter(c=>c.kind==='mod').length,rem:changes.filter(c=>c.kind==='rem').length};
  return {
    snapshot:{active:[...nextAct],overrides:nextOv,custom:[...nextCustom.values()],sessionNames:nextSess},
    schedUpdates,
    changes,
    counts
  };
}
