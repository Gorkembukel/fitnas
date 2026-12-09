// Basit spor notları (fikirler, eklenecek hareketler/sporlar vb.) — sheet arayüzü.
import {S} from '../durum.js';
import {addNote,clearDoneNotes,removeNote,toggleNote} from '../eylemler.js';
import {dm,esc} from '../yardimcilar.js';
import {openSheet,overlay} from './overlay.js';

/* ══════════════ NOTLAR SHEET ══════════════ */
export function openNotes(focusInput=false){
  const list=S.notes||[];
  const doneCount=list.filter(n=>n.done).length;
  const rows=list.map(n=>`<div class="noterow${n.done?' done':''}">
    <button type="button" class="notechk" data-ntog="${esc(n.id)}" title="${n.done?'Geri al':'Tamamlandı'}">${n.done?'✓':''}</button>
    <div style="flex:1;min-width:0">
      <div class="notetxt">${esc(n.text)}</div>
      <div class="tiny muted">${dm(new Date(n.t))}</div>
    </div>
    <button type="button" class="notedel" data-ndel="${esc(n.id)}" title="Sil">✕</button>
  </div>`).join('');
  openSheet(`<div style="display:flex;align-items:center;gap:8px">
    <div class="title-lg" style="flex:1">📝 Spor notları</div>
    ${doneCount?`<button class="text" id="ncleardone" style="padding:4px 8px;font-size:12.5px">Tamamlananları sil</button>`:''}
    <button class="text" data-close>Kapat</button>
  </div>
  <div class="muted small" style="margin:4px 0 12px">Denemek istediğin sporları, hareketleri ve kısa hatırlatmaları buraya not et.</div>
  <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
    <input type="text" id="notein" placeholder="Örn: Haftaya yüzme veya barfiks eklesem mi?">
    <button type="button" class="fill" id="noteadd" style="flex:none;padding:11px 16px">Ekle</button>
  </div>
  <div id="notelist">${rows||'<div class="muted small" style="text-align:center;padding:18px 0">Henüz not yok.</div>'}</div>`);
  const inp=overlay.querySelector('#notein');
  const submit=()=>{const v=inp?inp.value.trim():'';if(!v)return;addNote(v);openNotes(true);};
  const addBtn=overlay.querySelector('#noteadd');if(addBtn)addBtn.onclick=submit;
  if(inp){
    inp.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();submit();}};
    if(focusInput)inp.focus();
  }
  const clr=overlay.querySelector('#ncleardone');if(clr)clr.onclick=()=>{clearDoneNotes();openNotes();};
  overlay.querySelectorAll('[data-ntog]').forEach(b=>b.onclick=()=>{toggleNote(b.dataset.ntog);openNotes();});
  overlay.querySelectorAll('[data-ndel]').forEach(b=>b.onclick=()=>{removeNote(b.dataset.ndel);openNotes();});
}
