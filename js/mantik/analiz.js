// Yük ve denge analizi: kas/sistem yükü, kalıp sayımı, boşluk puanı, aylık özet, PT prompt dışa aktarımı.
import {S,sessionLabel} from '../durum.js';
import {effSets,painNow,painStatus} from './agri.js';
import {activeBand,bandListFor,countOn,currentChain,doneSetsOn,plannedSets,streak,target,weekDate,weekNo} from './program.js';
import {rehabAll} from './rehab.js';
import {lastMax,prereqMet} from './rekor.js';
import {sysRecovery,sysThreshold} from './toparlanma.js';
import {MINFO,M_ORDER,PAIN_AREAS,PAIN_LVL,SINFO,S_ORDER,kDayNames,kDayShort,kGrpOrder} from '../sabitler.js';
import {dOnly,dayKey,dm,dt,fmt,weekday} from '../yardimcilar.js';

export function status(v){const c=S.cfg;return v<c.openBelow?{t:'Açıkta',c:'var(--red)'}:v<c.lowBelow?{t:'Düşük',c:'var(--orange)'}:{t:'İyi',c:'var(--green)'};}
export function muscleLoad(days){days=days??S.cfg.window;const from=Date.now()-days*86400000;const r={};for(const m of M_ORDER)r[m]=0;
  for(const l of S.logs){if(l.t<from)continue;const e=S.ex(l.e);if(!e)continue;for(const m in e.muscles)r[m]+=e.muscles[m];}return r;}
export function systemLoad(days){days=days??S.cfg.window;const from=Date.now()-days*86400000;const r={};for(const s of S_ORDER)r[s]=0;
  for(const l of S.logs){if(l.t<from)continue;const e=S.ex(l.e);if(!e)continue;for(const s in e.systems)r[s]+=e.systems[s];}return r;}
export function patternSets(key,days){days=days??S.cfg.window;const from=Date.now()-days*86400000;let n=0;
  for(const l of S.logs){if(l.t<from)continue;const e=S.ex(l.e);if(e&&e.pattern.includes(key))n++;}return n;}
export function gapScore(e,ml,sl){const R=S.cfg;
  const sc=(load,w)=>{const pts=load<R.openBelow?R.gapOpen:load<R.lowBelow?R.gapLow:0;return R.gapAux?pts*w:(w>=1?pts:0);};
  let g=0;for(const m in e.muscles)g+=sc(ml[m],e.muscles[m]);for(const s in e.systems)g+=sc(sl[s],e.systems[s]);return g;}
export function monthAgg(y,mo){
  const logs=S.logs.filter(l=>{const d=dt(l);return d.getFullYear()===y&&d.getMonth()===mo;});
  const days=new Set(logs.map(l=>dayKey(dt(l))));
  const ex=new Set(logs.map(l=>l.e));
  const repsByUnit={};
  for(const l of logs){const e=S.ex(l.e);const u=e?e.unit:'tekrar';repsByUnit[u]=(repsByUnit[u]||0)+(l.v||0);}
  const avgRpe=logs.length?logs.reduce((a,l)=>a+l.r,0)/logs.length:0;
  const ml={};for(const m of M_ORDER)ml[m]=0;const sl={};for(const s of S_ORDER)sl[s]=0;
  for(const l of logs){const e=S.ex(l.e);if(!e)continue;for(const m in e.muscles)ml[m]+=e.muscles[m];for(const s in e.systems)sl[s]+=e.systems[s];}
  // uyum: gün gün planlanan vs yapılan (bugüne kadar)
  const today=dOnly(new Date());let plan=0,done=0;
  const dim=new Date(y,mo+1,0).getDate();
  for(let dn=1;dn<=dim;dn++){const dd=new Date(y,mo,dn);if(dd>today)break;const p=plannedSets(dd);plan+=p;done+=Math.min(p,doneSetsOn(dd));}
  return {logs,daysTrained:days.size,sets:logs.length,ex:ex.size,repsByUnit,avgRpe,ml,sl,plan,done};
}
function fmtBandMap(e,refDay){
  if(!e.bandMode)return '';
  const dir=e.bandMode==='assist'?'destekli':'dirençli',cur=activeBand(e);
  const parts=bandListFor(e).map(kg=>{const bt=target(e,refDay,kg);return bt?`${fmt(kg)}kg:${bt.v}@RPE${bt.rpe}`:'';}).filter(Boolean);
  return ` | Bant (${dir}, aktif ${fmt(cur)} kg): ${parts.join(', ')}`;
}
export function buildPtPrompt({days=14}={}){
  const today=dOnly(new Date()),wk=weekNo(today),ph=(wk-1)%4,todayWd=weekday(today);
  const phaseTxt=ph===3?'Deload haftası (yük %30-40 az)':`Yükleme haftası ${ph+1}/3`;
  const lines=['Aşağıda antrenman takip uygulamamdaki GÜNCEL haftalık programım, seçili bant kg değerlerim, son antrenman kayıtlarım, toparlanma/ağrı durumum ve hedeflerim yer alıyor. Programımı ve gidişatımı bir PT gözüyle analiz edip önerilerini paylaşır mısın?',''];
  lines.push('## 1. Güncel Durum');
  lines.push(`- Tarih: ${dayKey(today)} (${kDayNames[todayWd-1]}) | Program başlangıcı: ${dayKey(S.start)}`);
  lines.push(`- Güncel hafta: Hafta ${wk} (${phaseTxt}) | Seri: ${streak()} gün | Plan zinciri: ${currentChain()} gün`);
  const metKinds=[...new Set(S.metrics.map(m=>m.k))];
  if(metKinds.length){
    const ms=metKinds.map(k=>{const arr=S.metrics.filter(m=>m.k===k);const last=arr[arr.length-1];return `${k}: ${fmt(last.v)} (${dm(new Date(last.t))})`;}).join(' · ');
    lines.push(`- Vücut ölçümleri: ${ms}`);
  }
  lines.push('',`## 2. Güncel Haftalık Program (Hafta ${wk})`);
  for(let d=1;d<=7;d++){
    const refDay=weekDate(wk,d);
    const list=S.all().filter(e=>S.active.has(e.id)&&e.days.includes(d)&&target(e,refDay)!==null)
      .sort((a,b)=>(kGrpOrder[a.grp]??9)-(kGrpOrder[b.grp]??9));
    lines.push(`### ${kDayNames[d-1]} — ${sessionLabel(d)}${d===todayWd?' [BUGÜN]':''}`);
    if(!list.length){lines.push('- Planlı egzersiz yok (dinlenme).');continue;}
    for(const e of list){
      const t=target(e,refDay),es=d===todayWd?effSets(e,today):t.sets;
      const blok=e.targets.map(x=>`${x.sets}×${fmt(x.v)}`).join(' / ');
      const todayInfo=d===todayWd?` | Bugün: ${countOn(e.id,today)}/${es} set${painStatus(e,today).mode!=='normal'?' ('+painStatus(e,today).mode+')':''}`:'';
      const stepTxt=e.step?` | Döngü +${fmt(e.step)}`:'';
      const halfTxt=e.halfRec&&S.cfg.halfDays.includes(d)?' | Yarım hacim günü':'';
      const noteTxt=e.note?` | Not: ${e.note}`:'';
      lines.push(`- **${e.name}** (${e.pattern}): ${es}×${fmt(t.v)} ${e.unit} · RPE ${t.rpe??e.rpe} | Blok [H1/H2/H3/DL]: ${blok}${stepTxt}${halfTxt}${fmtBandMap(e,refDay)}${todayInfo}${noteTxt}`);
    }
  }
  const from=Date.now()-days*86400000,recLogs=S.logs.filter(l=>l.t>=from);
  lines.push('',`## 3. Son ${days} Gün Antrenman Özeti`);
  if(!recLogs.length)lines.push(`- Son ${days} günde kayıtlı set yok.`);
  else{
    const trDays=new Set(recLogs.map(l=>dayKey(dt(l)))).size;
    const avgR=recLogs.reduce((a,l)=>a+l.r,0)/recLogs.length;
    lines.push(`- Antrenman günü: ${trDays} | Toplam set: ${recLogs.length} | Ortalama RPE: ${avgR.toFixed(1)}`);
    const byEx={};
    for(const l of recLogs){const g=byEx[l.e]||(byEx[l.e]={n:0,v:0,r:0,b:{}});g.n++;g.v+=(l.v||0);g.r+=(l.r||0);if(l.b>0)g.b[l.b]=(g.b[l.b]||0)+1;}
    for(const id in byEx){const e=S.ex(id),g=byEx[id];if(!e)continue;
      const bks=Object.keys(g.b).map(Number).sort((a,b)=>a-b);
      const bTxt=bks.length?` · bantlar: ${bks.map(k=>fmt(k)+'kg('+g.b[k]+' set)').join(', ')}`:'';
      lines.push(`- ${e.name}: ${g.n} set · ort. ${fmt(+(g.v/g.n).toFixed(1))} ${e.unit} · ort. RPE ${(g.r/g.n).toFixed(1)}${bTxt}`);
    }
  }
  const W=S.cfg.window,ml=muscleLoad(W);
  const lowM=M_ORDER.filter(m=>ml[m]<S.cfg.lowBelow).map(m=>`${MINFO[m]?MINFO[m].label:m} (${fmt(ml[m])} · ${status(ml[m]).t})`);
  const busySys=S_ORDER.map(s=>({s,rec:sysRecovery(s),thr:sysThreshold(s)})).filter(x=>x.rec>=1);
  const pains=PAIN_AREAS.map(a=>({a,lvl:painNow(a.sys)})).filter(x=>x.lvl>0);
  lines.push('',`## 4. Toparlanma, Denge (Son ${W} Gün) ve Ağrı`);
  lines.push(`- Aktif ağrı: ${pains.length?pains.map(x=>`${x.a.label}: ${PAIN_LVL[x.lvl].t}`).join(', '):'Yok'}`);
  lines.push(`- Toparlanma borcu olan sistemler: ${busySys.length?busySys.map(x=>`${SINFO[x.s].label} ~${Math.round(x.rec)} sa${x.rec>x.thr?' (AŞIRI, eşik '+Math.round(x.thr)+' sa)':''}`).join(', '):'Tüm sistemler hazır'}`);
  lines.push(`- Açıkta / düşük kas grupları (<${S.cfg.lowBelow} ağırlıklı set): ${lowM.length?lowM.join(', '):'Yok'}`);
  const pairs=[['İtme','itme','Çekme','çekme'],['Diz baskın','Diz baskın','Kalça baskın','Kalça baskın'],['Dikey çekme','Dikey çekme','Yatay çekme','Yatay çekme']];
  const imb=[];for(const p of pairs){const a=patternSets(p[1],W),b=patternSets(p[3],W);if(a>0&&b<a*S.cfg.balanceRatio)imb.push(`${p[0]} ${a} vs ${p[2]} ${b}`);else if(b>0&&a<b*S.cfg.balanceRatio)imb.push(`${p[2]} ${b} vs ${p[0]} ${a}`);}
  lines.push(`- Kalıp dengesi: ${imb.length?imb.join(' | '):'Dengeli'}`);
  const maxRows=S.all().map(e=>({e,m:lastMax(e.id)})).filter(x=>x.m);
  if(maxRows.length){
    lines.push('','## 5. Kayıtlı Rekorlar (Max)');
    for(const x of maxRows)lines.push(`- ${x.e.name}: ${fmt(x.m.v)} ${x.e.unit}${x.m.b?` (${fmt(x.m.b)} kg bant)`:''} (${dm(new Date(x.m.t))})`);
  }
  const cands=S.all().filter(e=>!S.active.has(e.id));
  if(cands.length){
    lines.push('','## 6. Henüz Programa Alınmamış Aday Egzersizler');
    for(const e of cands){const met=prereqMet(e);const st=met===true?'kriter hazır':met===false?'kriter bekliyor':'kriter yok';
      lines.push(`- ${e.name} (${e.days.map(d=>kDayShort[d-1]).join(',')||'—'} · ${st}${e.prereqText?': '+e.prereqText:''})`);}
  }
  const rAll=rehabAll();
  if(rAll.length){
    lines.push('','## 7. Ayrı Rehab Takibi (Ana Programdan İzole)');
    for(const re of rAll)if(S.rehab.active.has(re.id))lines.push(`- ${re.name}: ${re.days.map(d=>kDayShort[d-1]).join(',')} · ${re.targets[0]?re.targets[0].sets+'×'+fmt(re.targets[0].v)+' '+re.unit:''}`);
  }
  return lines.join('\n');
}
