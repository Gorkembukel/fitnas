// Olay delegasyonu: data-act / data-nav tıklamaları.
import {S} from './durum.js';
import {addDay,addLog,addOneoff,addRehabLog,removeCustom,removeDay,removeOneoff,resetExercise,resetToday,setExerciseBand,setPain,setPainAction,toggleActive,toggleRehabActive,toggleSignal,undoLast,undoLastRehabLog} from './eylemler.js';
import {oneoffTarget,target} from './mantik/program.js';
import {rehabEx} from './mantik/rehab.js';
import {openLog,openPainMenu} from './sayfalar/bugun.js';
import {openGroupDetail} from './sayfalar/denge.js';
import {openDay,openMetric} from './sayfalar/ozet.js';
import {openDayPicker,openOneoffPicker,openSessionEditor} from './sayfalar/program.js';
import {openRehabEditor,openRehabLog} from './sayfalar/rehab.js';
import {openInterval,openMax} from './sayfalar/rekor.js';
import {openSettings,openPtPrompt} from './ui/ayarlar.js';
import {U} from './ui/durum-ui.js';
import {openEditor} from './ui/editor.js';
import {openNotes} from './ui/notlar.js';
import {closeOverlay,openDialog,overlay,showToast} from './ui/overlay.js';
import {render} from './ui/render.js';
import {openMetro,openTimer} from './ui/zamanlayici.js';
import {addMonths,dOnly,dayKey,fmt,monthStart} from './yardimcilar.js';

/* ══════════════ OLAYLAR ══════════════ */
document.body.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-nav],[data-act]');if(!el)return;
  if(el.dataset.nav!==undefined){window._sc=0;U.tab=+el.dataset.nav;render();return;}
  const act=el.dataset.act,id=el.dataset.id;window._sc=document.getElementById('content').scrollTop;
  switch(act){
    case 'settings':openSettings();break;
    case 'notes':openNotes();break;
    case 'ptprompt':openPtPrompt();break;
    case 'resettoday':openDialog(`<div class="title-md">Bugünkü veriler sıfırlansın mı?</div><div class="muted small" style="margin-top:8px">Bugün kaydettiğin setler ve işaretler silinir. Program, geçmiş, rekorlar ve ölçümler etkilenmez.</div><div style="display:flex;justify-content:flex-end;gap:6px;margin-top:18px"><button class="text" data-close>Vazgeç</button><button class="fill" id="tdo2">Bugünü sıfırla</button></div>`);overlay.querySelector('#tdo2').onclick=()=>{resetToday();closeOverlay();};break;
    case 'sig':toggleSignal(dayKey(dOnly(new Date())),el.dataset.area);break;
    case 'addset':{const e=S.ex(id),t=target(e,dOnly(new Date()))||oneoffTarget(e,dOnly(new Date()));const r=t.rpe??e.rpe;addLog(id,t.v,r,t.band);showToast(`${e.name}${t.band?` (${fmt(t.band)} kg)`:''}: ${fmt(t.v)} ${e.unit} kaydedildi`,()=>undoLast(id));break;}
    case 'setband':setExerciseBand(id,+el.dataset.kg);break;
    case 'undoset':{undoLast(id);const e=S.ex(id);showToast(`${e?e.name:'Set'}: son set geri alındı`);break;}
    case 'timer':{const e=S.ex(id),t=target(e,dOnly(new Date()))||oneoffTarget(e,dOnly(new Date()));openTimer(e,t.v,null,null,t.rpe??e.rpe,t.band);break;}
    case 'metro':{const e=S.ex(id),t=target(e,dOnly(new Date()))||oneoffTarget(e,dOnly(new Date()));openMetro(e,t.v,null,null,t.rpe??e.rpe,t.band);break;}
    case 'spread':U.spreadOn=!U.spreadOn;render();break;
    case 'addoneoff':openOneoffPicker();break;
    case 'painmenu':openPainMenu(S.ex(id));break;
    case 'setpain':setPainAction(id,el.dataset.mode);closeOverlay();break;
    case 'balmode':U.balMode=+el.dataset.v;render();break;
    case 'groupdetail':openGroupDetail(+el.dataset.g);break;
    case 'setpainlvl':setPain(el.dataset.sys,+el.dataset.lvl);break;
    case 'rmoneoff':removeOneoff(id,dayKey(dOnly(new Date())));break;
    case 'pickoneoff':addOneoff(id,dayKey(dOnly(new Date())));openOneoffPicker();break;
    case 'log':{const e=S.ex(id),t=target(e,dOnly(new Date()))||oneoffTarget(e,dOnly(new Date()));openLog(e,t.v);break;}
    case 'metric':openMetric();break;
    case 'progmode':U.progMode=+el.dataset.v;render();break;
    case 'hmweeks':U.hmWeeks=U.hmWeeks===26?16:26;render();break;
    case 'panelprev':U.panelMonth=addMonths(U.panelMonth||monthStart(new Date()),-1);render();break;
    case 'panelnext':U.panelMonth=addMonths(U.panelMonth||monthStart(new Date()),1);render();break;
    case 'calprev':U.calMonth=addMonths(U.calMonth||monthStart(new Date()),-1);render();break;
    case 'calnext':U.calMonth=addMonths(U.calMonth||monthStart(new Date()),1);render();break;
    case 'dayopen':openDay(el.dataset.date);break;
    case 'addmax':openMax(null);break;
    case 'retest':openMax(id);break;
    case 'interval':openInterval();break;
    case 'libmode':U.libMode=+el.dataset.v;render();break;
    case 'addday':openDayPicker(+el.dataset.d);break;
    case 'editsession':openSessionEditor(+el.dataset.d);break;
    case 'rmday':removeDay(id,+el.dataset.d);break;
    case 'pickday':addDay(id,+el.dataset.d);openDayPicker(+el.dataset.d);break;
    case 'fs':U.filterS=el.dataset.v||null;render();break;
    case 'fm':U.filterM=el.dataset.v||null;render();break;
    case 'toggle':toggleActive(id);break;
    case 'delcustom':removeCustom(id);break;
    case 'addcustom':openEditor(null);break;
    case 'edit':openEditor(id);break;
    case 'resetex':resetExercise(id);break;
    case 'rehabmode':U.rehabMode=+el.dataset.v;render();break;
    case 'rehabadd':openRehabEditor(null);break;
    case 'rehabedit':openRehabEditor(id);break;
    case 'rehabtoggle':toggleRehabActive(id);break;
    case 'rehablog':{const e=rehabEx(id),t=target(e,dOnly(new Date()));openRehabLog(e,t.v);break;}
    case 'rehabaddset':{const e=rehabEx(id),t=target(e,dOnly(new Date()));addRehabLog(id,t.v,e.rpe);showToast(`${e.name}: ${fmt(t.v)} ${e.unit} kaydedildi`,()=>undoLastRehabLog(id));break;}
    case 'rehabundo':{undoLastRehabLog(id);const e=rehabEx(id);showToast(`${e?e.name:'Set'}: son set geri alındı`);break;}
    case 'rehabtimer':{const e=rehabEx(id),t=target(e,dOnly(new Date()));openTimer(e,t.v,addRehabLog,undoLastRehabLog);break;}
    case 'rehabmetro':{const e=rehabEx(id),t=target(e,dOnly(new Date()));openMetro(e,t.v,addRehabLog,undoLastRehabLog);break;}
  }
});
document.body.addEventListener('change',ev=>{const el=ev.target.closest('[data-act="toggle-sw"]');
  if(el){window._sc=document.getElementById('content').scrollTop;toggleActive(el.dataset.id);}});
overlay.addEventListener('click',ev=>{if(ev.target.dataset.close!==undefined)closeOverlay();});
