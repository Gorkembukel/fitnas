// Tema ve renk paleti tercihi (sistem / açık / koyu + kürasyonlu paletler).
export const PALETTES=[
  {id:'klasik',name:'Klasik İndigo',desc:'Dengeli, sade Material görünümü',sw:['#4a56c4','#dfe0ff','#faf9ff']},
  {id:'telemetri',name:'Telemetri',desc:'Koyu karbon & elektrik zümrüt',sw:['#2de2a6','#12382e','#090b0f']},
  {id:'organik',name:'Organik',desc:'Sıcak toprak, krem & adaçayı',sw:['#c85a3a','#fbe3db','#faf7f2']},
  {id:'atlet',name:'Pro Atlet',desc:'Yüksek kontrastlı çelik & kobalt',sw:['#1d63ed','#dbe7ff','#0e1218']},
  {id:'minimal',name:'Klinik Veri',desc:'Keskin mat yüzey & mücevher moru',sw:['#6b4ce6','#eae4ff','#121215']}
];
export function themePref(){try{return localStorage.getItem('theme')||'system';}catch(e){return 'system';}}
export function themeLabel(){return {system:'Sistem',light:'Açık',dark:'Koyu'}[themePref()]||'Sistem';}
export function palettePref(){try{const p=localStorage.getItem('palette')||'klasik';return PALETTES.some(x=>x.id===p)?p:'klasik';}catch(e){return 'klasik';}}
export function paletteLabel(){const p=PALETTES.find(x=>x.id===palettePref());return p?p.name:'Klasik İndigo';}
export function applyTheme(){
  const t=themePref(),p=palettePref(),el=document.documentElement;
  if(t==='system')el.removeAttribute('data-theme');else el.setAttribute('data-theme',t);
  if(p==='klasik')el.removeAttribute('data-palette');else el.setAttribute('data-palette',p);
}
export function setTheme(t){try{localStorage.setItem('theme',t);}catch(e){}applyTheme();}
export function setPalette(p){if(!PALETTES.some(x=>x.id===p))p='klasik';try{localStorage.setItem('palette',p);}catch(e){}applyTheme();}
export function cycleTheme(){const o=['system','light','dark'];const n=o[(o.indexOf(themePref())+1)%3];setTheme(n);}
