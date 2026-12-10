// Ayarlar ve "Analiz ve kurallar" ekranı.
import {S,applyState,changed,serialize} from '../durum.js';
import {resetAll,resetCfg,resetToday,setCfg,setStart,setTestInterval} from '../eylemler.js';
import {kCatalog} from '../katalog.js';
import {buildPtPrompt} from '../mantik/analiz.js';
import {weekNo} from '../mantik/program.js';
import {M_ORDER,SINFO,S_ORDER,kDayShort,kIntervals} from '../sabitler.js';
import {cloudStatusText,openCloud} from './bulut-ekrani.js';
import {sec} from './html.js';
import {closeOverlay,openDialog,openSheet,overlay,showToast} from './overlay.js';
import {render} from './render.js';
import {PALETTES,paletteLabel,palettePref,setPalette,setTheme,themeLabel,themePref} from './tema.js';
import {dayKey,dm,esc,fmt} from '../yardimcilar.js';

/* ── settings sheet ── */
export function openSettings(){
  const sv=`${dm(S.start)}.${S.start.getFullYear()}`;
  openSheet(`<div style="padding:0 12px">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px"><div style="font-size:22px">📆</div>
      <div style="flex:1"><div style="font-weight:500">Program başlangıcı</div><div class="muted small">${sv} · şu an hafta ${weekNo(new Date())}</div></div>
      <input type="date" id="sdate" value="${dayKey(S.start)}" style="width:auto"></div>
    <hr class="d">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px"><div style="font-size:22px">⏱️</div>
      <div style="flex:1"><div style="font-weight:500">Max test aralığı</div><div class="muted small">Rekorları ne sıklıkla yeniden test edersin</div></div>
      <select id="sint" style="width:auto">${kIntervals.map(o=>`<option value="${o}" ${S.testInterval===o?'selected':''}>${o} gün</option>`).join('')}</select></div>
    <hr class="d">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px;cursor:pointer" id="scloud"><div style="font-size:22px">☁️</div>
      <div style="flex:1"><div style="font-weight:500">Bulut senkron</div><div class="muted small">${cloudStatusText()}</div></div>
      <span style="font-size:20px">›</span></div>
    <hr class="d">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px;cursor:pointer" id="scfg"><div style="font-size:22px">🎛️</div>
      <div style="flex:1"><div style="font-weight:500">Analiz ve kurallar</div><div class="muted small">Toparlanma, eşikler, öneri ve denge hesabının tüm sabitleri</div></div>
      <span style="font-size:20px">›</span></div>
    <hr class="d">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px;cursor:pointer" id="stheme"><div style="font-size:22px">🎨</div>
      <div style="flex:1"><div style="font-weight:500">Tema ve görünüm</div><div class="muted small">${paletteLabel()} · ${themeLabel()}</div></div>
      <span style="font-size:20px">›</span></div>
    <hr class="d">
    <div class="swrow" style="padding:10px 4px">
      <label class="sw"><input type="checkbox" id="snotesfab" ${S.cfg.notesFab?'checked':''}><span class="tr"></span><span class="kn"></span></label>
      <div style="flex:1"><div style="font-weight:500">Yüzen not butonu</div><div class="muted small">Sağ altta hızlı not ekleme butonu göster</div></div>
    </div>
    <hr class="d">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px;cursor:pointer" id="spt"><div style="font-size:22px">🤖</div>
      <div style="flex:1"><div style="font-weight:500">PT için program özeti al</div><div class="muted small">Güncel program, bantlar, son kayıtlar ve ağrı promptu</div></div>
      <span style="font-size:20px">›</span></div>
    <hr class="d">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px;cursor:pointer" id="sbackup"><div style="font-size:22px">💾</div>
      <div style="flex:1"><div style="font-weight:500">Yedek al / geri yükle</div><div class="muted small">Tüm veriyi JSON olarak indir veya yedekten geri yükle</div></div>
      <span style="font-size:20px">›</span></div>
    <hr class="d">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px;cursor:pointer" id="stoday"><div style="font-size:22px">↺</div>
      <div style="flex:1"><div style="font-weight:500">Bugünü sıfırla</div><div class="muted small">Sadece bugünkü set kayıtları ve işaretler silinir</div></div></div>
    <hr class="d">
    <div style="display:flex;align-items:center;gap:16px;padding:12px 4px;cursor:pointer" id="sreset"><div style="font-size:22px">🗑️</div>
      <div style="flex:1"><div style="font-weight:500">Tüm verileri sıfırla</div><div class="muted small">Kayıtlar, ölçümler, rekorlar, özel/düzenlenmiş egzersizler silinir</div></div></div>
  </div>`);
  overlay.querySelector('#stoday').onclick=()=>{
    openDialog(`<div class="title-md">Bugünkü veriler sıfırlansın mı?</div><div class="muted small" style="margin-top:8px">Bugün kaydettiğin setler ve sertlik/ağrı işaretleri silinir. Program, geçmiş, rekorlar ve ölçümler etkilenmez.</div>
      <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:18px"><button class="text" data-close>Vazgeç</button><button class="fill" id="tdo">Bugünü sıfırla</button></div>`);
    overlay.querySelector('#tdo').onclick=()=>{resetToday();closeOverlay();};};
  overlay.querySelector('#sdate').onchange=ev=>{if(ev.target.value){setStart(new Date(ev.target.value+'T00:00:00'));closeOverlay();}};
  overlay.querySelector('#sint').onchange=ev=>setTestInterval(+ev.target.value);
  overlay.querySelector('#stheme').onclick=()=>openThemeSheet();
  overlay.querySelector('#snotesfab').onchange=ev=>setCfg('notesFab',ev.target.checked);
  overlay.querySelector('#spt').onclick=()=>openPtPrompt();
  overlay.querySelector('#sbackup').onclick=()=>openBackupSheet();
  overlay.querySelector('#scloud').onclick=()=>openCloud();
  overlay.querySelector('#scfg').onclick=()=>openConfig();
  overlay.querySelector('#sreset').onclick=()=>{
    openDialog(`<div class="title-md">Tüm veriler silinsin mi?</div><div class="muted small" style="margin-top:8px">Bu işlem geri alınamaz.</div>
      <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:18px"><button class="text" data-close>Vazgeç</button><button class="fill" id="rdo">Sil</button></div>`);
    overlay.querySelector('#rdo').onclick=()=>{resetAll();closeOverlay();};};
}
export function openConfig(){
  const c=S.cfg;
  const num=(label,id,val,step)=>`<div style="display:flex;align-items:center;gap:10px;padding:5px 0"><div style="flex:1;font-size:13.5px">${label}</div><input type="number" inputmode="decimal" id="${id}" value="${fmt(val)}" step="${step||1}" style="width:84px;text-align:center;padding:8px"></div>`;
  let sys='';for(const s of S_ORDER)sys+=num(SINFO[s].icon+' '+esc(SINFO[s].label),'cf_rec_'+s,c.recovery[s],6);
  const dayChips=[1,2,3,4,5,6,7].map(d=>`<button type="button" class="chip ${c.halfDays.includes(d)?'sel':''}" data-hd="${d}">${kDayShort[d-1]}</button>`).join('');
  openSheet(`<div style="display:flex;align-items:center;gap:8px"><div class="title-lg" style="flex:1">🎛️ Analiz ve kurallar</div><button class="text" id="cfgreset">Varsayılan</button></div>
   <div class="muted small" style="margin:6px 0 2px">Öneri, denge ve toparlanma hesaplarının tamamı bu değerlere göre çalışır. Değişiklikler anında uygulanır ve buluta eşitlenir.</div>
   ${sec('Toparlanma süreleri (saat)','Sistemin toparlanma tabanı ve aşırı-yüklenme eşiği. Her egzersizin kendi iyileşme süresi editörde ayarlanır; boşsa sistemlerinden türetilir.')}${sys}
   ${num('Aşırı yüklenme eşiği çarpanı (eşik = sistem saati × çarpan)','cf_overloadMult',c.overloadMult,0.1)}
   ${num('Set katkısı (her set → iyileşme süresi × bu oran)','cf_setContrib',c.setContrib,0.05)}
   ${sec('Yük eşikleri (haftalık ağırlıklı set)')}
   ${num('“Açıkta”: bu değerin altı','cf_openBelow',c.openBelow,0.5)}
   ${num('“Düşük”: bu değerin altı','cf_lowBelow',c.lowBelow,1)}
   ${num('Analiz penceresi (gün)','cf_window',c.window,1)}
   ${sec('Öneri (boşluk) puanlama')}
   <div class="swrow"><label class="sw"><input type="checkbox" id="cf_gapAux" ${c.gapAux?'checked':''}><span class="tr"></span><span class="kn"></span></label><div>Yardımcı (0,5) katkıları da hesaba kat</div></div>
   ${num('Açıkta kalan hedefe puan','cf_gapOpen',c.gapOpen,1)}
   ${num('Düşük kalan hedefe puan','cf_gapLow',c.gapLow,1)}
   ${sec('Kalıp dengesi')}
   ${num('Dengesizlik oranı (küçük taraf < oran × büyük)','cf_balanceRatio',c.balanceRatio,0.05)}
   ${sec('Toparlanma modeli','RPE değerine göre süre çarpanı — 1 = tam toparlanma süresi')}
   ${num('RPE 8+ çarpanı','cf_rpe_f8',c.rpe.f8,0.05)}
   ${num('RPE 7 çarpanı','cf_rpe_f7',c.rpe.f7,0.05)}
   ${num('RPE 6 çarpanı','cf_rpe_f6',c.rpe.f6,0.05)}
   ${num('RPE 5 çarpanı','cf_rpe_f5',c.rpe.f5,0.05)}
   ${num('RPE 4 ve altı çarpanı','cf_rpe_f0',c.rpe.f0,0.05)}
   ${num('Darbe min çarpanı (tendon/kemik/reaktif)','cf_impactFactor',c.impactFactor,0.05)}
   ${num('Geriye bakış penceresi (saat)','cf_lookbackHours',c.lookbackHours,12)}
   ${sec('Diğer')}
   ${num('Ardışık gün uyarısı eşiği (saat)','cf_spaceMinHours',c.spaceMinHours,6)}
   ${num('GtG eşiği: RPE bu ve altı sık yayılabilir','cf_gtgRpe',c.gtgRpe,1)}
   <div style="font-size:12.5px;color:var(--onvar);margin:10px 2px 4px">Yarım hacim günleri — “Çar/Paz yarım hacim” açık egzersizlerde set yarıya iner</div>
   <div class="chipwrap" id="cf_halfDays">${dayChips}</div>
   ${sec('Ağrı / durum','Ağrı derecesi (1 hafif, 2 orta, 3 şiddetli) hangi aksiyona yol açar ve toparlanmaya kaç saat ekler')}
   ${num('Yarım yük eşiği (bu derece ve üstü)','cf_painHalfLevel',c.painHalfLevel,1)}
   ${num('Pasif (atla) eşiği (bu derece ve üstü)','cf_painSkipLevel',c.painSkipLevel,1)}
   ${num('Hafif (1) → toparlanmaya + saat','cf_painStrain1',c.painStrain[1],6)}
   ${num('Orta (2) → toparlanmaya + saat','cf_painStrain2',c.painStrain[2],6)}
   ${num('Şiddetli (3) → toparlanmaya + saat','cf_painStrain3',c.painStrain[3],6)}
   ${sec('Direnç bandı ayarları','Bantlı egzersizlerde özel tablo boş bırakıldığında kg farkına göre tekrar, RPE ve toparlanma bu kurallarla ölçeklenir')}
   <div style="padding:5px 0"><label class="fld">Bantlar (kg, virgülle ayır)</label><input type="text" id="cf_bandList" value="${esc((c.bands&&c.bands.list||[5,10,15,25,35]).join(', '))}"></div>
   ${num('Referans bant (kg — hedeflerin baz alındığı bant)','cf_bandRefKg',c.bands.refKg,5)}
   ${num('Her 5 kg farkta hedef değişimi (%)','cf_bandRepPct',c.bands.repPctPer5Kg,5)}
   ${num('Her 5 kg farkta RPE değişimi','cf_bandRpe',c.bands.rpePer5Kg,0.5)}
   ${num('Her 5 kg farkta toparlanma değişimi (%)','cf_bandRecPct',c.bands.recPctPer5Kg,5)}
   <div style="height:16px"></div>`);
  const nmap={cf_openBelow:'openBelow',cf_lowBelow:'lowBelow',cf_window:'window',cf_gapOpen:'gapOpen',cf_gapLow:'gapLow',cf_balanceRatio:'balanceRatio',cf_impactFactor:'impactFactor',cf_lookbackHours:'lookbackHours',cf_overloadMult:'overloadMult',cf_setContrib:'setContrib',cf_spaceMinHours:'spaceMinHours',cf_gtgRpe:'gtgRpe',cf_painHalfLevel:'painHalfLevel',cf_painSkipLevel:'painSkipLevel',cf_painStrain1:'painStrain.1',cf_painStrain2:'painStrain.2',cf_painStrain3:'painStrain.3',cf_rpe_f8:'rpe.f8',cf_rpe_f7:'rpe.f7',cf_rpe_f6:'rpe.f6',cf_rpe_f5:'rpe.f5',cf_rpe_f0:'rpe.f0',cf_bandRefKg:'bands.refKg',cf_bandRepPct:'bands.repPctPer5Kg',cf_bandRpe:'bands.rpePer5Kg',cf_bandRecPct:'bands.recPctPer5Kg'};
  for(const id in nmap){const el=overlay.querySelector('#'+id);if(el)el.onchange=()=>{const v=parseFloat((el.value||'').replace(',','.'));if(!isNaN(v))setCfg(nmap[id],v);};}
  const blEl=overlay.querySelector('#cf_bandList');if(blEl)blEl.onchange=()=>{const arr=blEl.value.split(/[,;\s]+/).map(x=>parseFloat(x)).filter(x=>!isNaN(x)&&x>0).sort((a,b)=>a-b);if(arr.length){setCfg('bands.list',[...new Set(arr)]);}};
  for(const s of S_ORDER){const el=overlay.querySelector('#cf_rec_'+s);if(el)el.onchange=()=>{const v=parseFloat(el.value);if(!isNaN(v)&&v>0)setCfg('recovery.'+s,v);};}
  const ga=overlay.querySelector('#cf_gapAux');if(ga)ga.onchange=()=>{S.cfg.gapAux=ga.checked;changed();};
  overlay.querySelectorAll('#cf_halfDays [data-hd]').forEach(b=>b.onclick=()=>{const d=+b.dataset.hd,i=S.cfg.halfDays.indexOf(d);if(i>=0)S.cfg.halfDays.splice(i,1);else S.cfg.halfDays.push(d);b.classList.toggle('sel');changed();});
  overlay.querySelector('#cfgreset').onclick=()=>{resetCfg();openConfig();};
}
export function openThemeSheet(){
  const curT=themePref(),curP=palettePref();
  const modeBtns=[['system','Sistem'],['light','Açık'],['dark','Koyu']].map(([v,l])=>`<button type="button" class="${curT===v?'on':''}" data-th="${v}">${l}</button>`).join('');
  const palCards=PALETTES.map(p=>`<div class="palcard ${curP===p.id?'sel':''}" data-pal="${p.id}">
    <div class="swatches">${p.sw.map(c=>`<i style="background:${c}"></i>`).join('')}</div>
    <div style="flex:1"><div style="font-weight:600;font-size:14.5px">${esc(p.name)}</div><div class="muted tiny">${esc(p.desc)}</div></div>
    <div class="palchk">${curP===p.id?'✓':''}</div></div>`).join('');
  openSheet(`<div style="display:flex;align-items:center;gap:8px"><div class="title-lg" style="flex:1">🎨 Tema ve görünüm</div><button class="text" id="thback">‹ Ayarlar</button></div>
    <div class="muted small" style="margin:6px 0 12px">Görünüm modunu ve renk paletini seç. Değişiklikler anında uygulanır.</div>
    <label class="fld">Görünüm modu</label>
    <div class="seg" id="thmodes">${modeBtns}</div>
    ${sec('Renk paletleri')}
    <div id="thpals">${palCards}</div>`);
  overlay.querySelector('#thback').onclick=()=>openSettings();
  overlay.querySelectorAll('#thmodes [data-th]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.th);openThemeSheet();});
  overlay.querySelectorAll('#thpals [data-pal]').forEach(c=>c.onclick=()=>{setPalette(c.dataset.pal);openThemeSheet();});
}
export function openPtPrompt(days=14){
  const txt=buildPtPrompt({days});
  const dBtns=[7,14,30].map(d=>`<button type="button" class="chip ${days===d?'sel':''}" data-ptd="${d}">Son ${d} gün</button>`).join('');
  openSheet(`<div style="display:flex;align-items:center;gap:8px"><div class="title-lg" style="flex:1">🤖 PT için program özeti</div><button class="text" data-close>Kapat</button></div>
    <div class="muted small" style="margin:6px 0 10px">Canlı haftalık programın, seçili bant kg'lerin, son set kayıtların, ağrı ve toparlanma durumun tek metinde toplandı. Başka bir PT ajanına yapıştırabilirsin.</div>
    <div class="chipwrap" id="ptdays" style="margin-bottom:10px">${dBtns}</div>
    <textarea id="pttxt" readonly rows="12" style="font-size:12px;line-height:1.45;font-family:ui-monospace,Consolas,monospace"></textarea>
    <div style="height:10px"></div>
    <button class="fill block" id="ptcopy">📋 Panoya kopyala</button>`);
  const ta=overlay.querySelector('#pttxt');if(ta)ta.value=txt;
  overlay.querySelectorAll('#ptdays [data-ptd]').forEach(b=>b.onclick=()=>openPtPrompt(+b.dataset.ptd));
  const cp=overlay.querySelector('#ptcopy');
  if(cp)cp.onclick=async()=>{
    let ok=false;
    try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(txt);ok=true;}}catch(e){}
    if(!ok&&ta){try{ta.focus();ta.select();ok=!!(document.execCommand&&document.execCommand('copy'));}catch(e){}}
    showToast(ok?'PT özeti panoya kopyalandı':'Metni kutudan seçip kopyalayabilirsin');
  };
}
export function buildBackupSchema(){
  const cat=kCatalog.map(e=>`${e.id} (${e.name})`).join(', ');
  return `Antrenman Takip JSON Yedek Formatı (applyState):
{
  "start": "YYYY-MM-DDT00:00:00.000Z", // Program başlangıç tarihi (ISO)
  "active": ["push", "squat"],            // Aktif egzersiz ID'leri
  "logs": [                               // Set kayıtları (t: ms timestamp, v: tekrar/sn/dk, r: RPE 1-10, b?: bant kg)
    { "e": "push", "t": 1733788800000, "v": 10, "r": 6 }
  ],
  "overrides": {                          // Yerleşik egzersiz düzenlemeleri (isteğe bağlı)
    "push": {
      "name": "Şınav", "note": "", "pattern": "İtme · yatay", "unit": "tekrar",
      "days": [1, 3, 5], "rpe": 6, "impact": false, "halfRec": true, "step": 1,
      "tempo": "2-0-1-0", "recovery": "",
      "muscles": { "gogus": 1, "triseps": 0.5 },
      "systems": { "kasItme": 1, "tendonItme": 0.5 },
      "targets": [{"sets":3,"v":8},{"sets":3,"v":10},{"sets":3,"v":12},{"sets":2,"v":8}]
    }
  },
  "custom": [                             // Özel egzersizler: [{ "id": "c_1", "def": { ...overrides ile aynı... } }]
  ],
  "notes": [                              // Spor notları
    { "id": "n_1", "text": "Not metni", "done": false, "t": 1733788800000 }
  ],
  "metrics": [ { "k": "Kilo (kg)", "v": 78.5, "t": 1733788800000 } ],
  "maxes": [ { "e": "push", "v": 25, "t": 1733788800000 } ],
  "testInterval": 28,
  "sessionNames": { "1": "Üst itme" },
  "pain": {}, "painLog": [], "painAction": [], "schedLog": [], "oneoff": [],
  "signals": {},
  "updatedAt": 1733788800000
}

Geçerli kas anahtarları (muscles, 1=ana, 0.5=yardımcı):
${M_ORDER.join(', ')}

Geçerli sistem anahtarları (systems, 1=ana, 0.5=yardımcı):
${S_ORDER.join(', ')}

Yerleşik egzersiz ID'leri:
${cat}`;
}
export function openBackupSheet(){
  const schema=buildBackupSchema();
  openSheet(`<div style="display:flex;align-items:center;gap:8px"><div class="title-lg" style="flex:1">💾 Yedek al / geri yükle</div><button class="text" id="bkback">‹ Ayarlar</button></div>
    <div class="muted small" style="margin:6px 0 12px">Tüm programın, kayıtların, notların ve ayarların tek bir JSON dosyasında saklanır.</div>
    <button class="fill block" id="bkdl">⬇️ Yedeği indir (JSON)</button>
    <div style="height:14px"></div>
    <label class="fld">Yedekten geri yükle (JSON yapıştır)</label>
    <textarea id="bktxt" rows="6" placeholder='{"start":...,"logs":[...]}'></textarea>
    <div class="errmsg" id="bkerr" style="display:none"></div>
    <div style="height:8px"></div>
    <button class="out block" id="bkload">♻️ JSON'dan geri yükle</button>
    <div style="height:12px"></div>
    <details class="ex"><summary style="display:flex;align-items:center;gap:8px"><span style="flex:1;font-weight:600;font-size:13.5px">📋 JSON formatı (başka ajanlar için)</span><span class="chev">▾</span></summary>
      <div class="body">
        <textarea id="bksch" readonly rows="10" style="font-size:11.5px;line-height:1.4;font-family:ui-monospace,Consolas,monospace"></textarea>
        <div style="height:8px"></div>
        <button type="button" class="tonal block" id="bkcopy">📋 Formatı kopyala</button>
      </div>
    </details>`);
  const schEl=overlay.querySelector('#bksch');if(schEl)schEl.value=schema;
  overlay.querySelector('#bkcopy').onclick=async()=>{
    let ok=false;
    try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(schema);ok=true;}}catch(e){}
    if(!ok&&schEl){try{schEl.focus();schEl.select();ok=!!(document.execCommand&&document.execCommand('copy'));}catch(e){}}
    showToast(ok?'JSON formatı panoya kopyalandı':'Metni kutudan seçip kopyalayabilirsin');
  };
  overlay.querySelector('#bkback').onclick=()=>openSettings();
  overlay.querySelector('#bkdl').onclick=()=>{
    const json=JSON.stringify(serialize(),null,2);
    const blob=new Blob([json],{type:'application/json'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download=`antrenman-yedek-${dayKey(new Date())}.json`;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    showToast('Yedek indirildi');
  };
  overlay.querySelector('#bkload').onclick=()=>{
    const errEl=overlay.querySelector('#bkerr'),raw=(overlay.querySelector('#bktxt').value||'').trim();
    try{
      const d=JSON.parse(raw);
      if(!d||typeof d!=='object'||!Array.isArray(d.logs))throw new Error('Geçersiz yedek biçimi');
      applyState(d);S._updatedAt=Date.now();changed();render();closeOverlay();
      showToast('Yedek geri yüklendi');
    }catch(e){errEl.textContent=e.message||'JSON okunamadı';errEl.style.display='block';}
  };
}
