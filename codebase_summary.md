# Codebase summary: E:\temps\fitnas

Generated with local model `kodcu`.

## summarize_codebase.py

Purpose: This script walks a codebase, summarizes each file with a local Ollama model, and writes one combined Markdown report. It's meant as a cheap pre-processor so only the summary (not raw code) gets sent to a paid model like Claude.

Key symbols:
- `DEFAULT_EXCLUDE_DIRS`: A set of directory names to skip during the walk.
- `DEFAULT_EXTENSIONS`: A set of file extensions to include during the walk.
- `PROMPT_TEMPLATE`: A template string for the prompt sent to Ollama.
- `ollama_generate`: A function to generate a response from Ollama.
- `iter_files`: A generator function to iterate over files in a directory.
- `main`: The main function that parses command-line arguments, walks the codebase, and generates the report.

Dependencies:
- `argparse`: For parsing command-line arguments.
- `json`: For encoding and decoding JSON data.
- `os`: For interacting with the file system.
- `sys`: For exiting the program.
- `urllib.request`: For making HTTP requests to Ollama.

Risks/TODOs: None noticed. The code appears to be well-structured and follows best practices for error handling and logging. It also includes a prompt template that is designed to be concise and to the point, which should help Ollama generate accurate and useful summaries. However, it's worth noting that the script assumes that Ollama is running locally and that the user has the necessary permissions to access it. Additionally, the script does not handle cases where Ollama is not available or is not responding, which could lead to errors or crashes. It would be a good idea to add some error handling and logging to the script to make it more robust and reliable.

## js\bulut.js

Purpose: This file contains code for Firebase cloud synchronization (an optional layer; localStorage is the primary source). It handles Firebase configuration, authentication, and data synchronization.

Key symbols:
- `CFGKEY`: A constant string for the local storage key used to store Firebase configuration.
- `Cloud`: An object containing various properties related to Firebase cloud synchronization, such as configuration, authentication, and synchronization status.
- `cloudByo()`: A function that retrieves Firebase configuration from local storage.
- `cloudGetCfg()`: A function that retrieves Firebase configuration, either from local storage or embedded configuration if available.
- `cloudUsingEmbedded()`: A function that checks if Firebase configuration is using embedded configuration.
- `cloudLibReady()`: A function that checks if the Firebase library is ready.
- `parseCfg()`: A function that parses a configuration string into a JavaScript object.
- `cloudInit()`: A function that initializes Firebase cloud synchronization.
- `cloudSubscribe()`: A function that subscribes to Firebase data changes and updates the local state.
- `cloudPush()`: A function that pushes local state changes to Firebase.
- `cloudConfigure()`: A function that configures Firebase with a given configuration string.
- `cloudForget()`: A function that forgets Firebase configuration by removing it from local storage.
- `cloudAuth()`: A function that handles Firebase authentication.
- `cloudSignOut()`: A function that signs out from Firebase.
- `fbErr()`: A function that handles Firebase error messages.
- `renderIfSettings()`: A function that renders the cloud settings if the cloud is open and the overlay is shown.

Dependencies:
- `S`, `applyState`, `saveLocal`, `serialize`: Imported from `./durum.js`.
- `EMBEDDED_FB_CONFIG`, `HAS_EMBEDDED`: Imported from `./firebase-ayar.js`.
- `openCloud`: Imported from `./ui/bulut-ekrani.js`.
- `U`: Imported from `./ui/durum-ui.js`.
- `overlay`: Imported from `./ui/overlay.js`.
- `render`: Imported from `./ui/render.js`.

Risks/TODOs:
- None noticed. The code appears to be well-structured and follows best practices.

## js\eylemler.js

Purpose: This file contains functions related to changing the state of the application. These functions are used to modify various aspects of the application's state, such as adding or removing logs, toggling active exercises, adding or removing days from exercises, toggling signals, adding metrics, setting the start date, setting the test interval, resetting the state of the day, resetting the entire state, resetting the configuration, logging scheduling changes, saving exercises, resetting exercises, adding maxes, setting pain levels, setting pain actions, adding one-offs, removing one-offs, and setting configuration values.

Key symbols:
- addLog: Adds a log entry to the application's state.
- undoLast: Removes the last log entry from the application's state.
- toggleActive: Toggles the active status of an exercise.
- removeCustom: Removes a custom exercise from the application's state.
- addDay: Adds a day to an exercise.
- removeDay: Removes a day from an exercise.
- toggleSignal: Toggles a signal.
- addMetric: Adds a metric to the application's state.
- setStart: Sets the start date of the application.
- setTestInterval: Sets the test interval of the application.
- resetToday: Resets the state of the day.
- resetAll: Resets the entire state of the application.
- resetCfg: Resets the configuration of the application.
- logSched: Logs scheduling changes.
- saveExercise: Saves an exercise to the application's state.
- resetExercise: Resets an exercise in the application's state.
- addMax: Adds a max to the application's state.
- setPain: Sets the pain level of a specific area.
- setPainAction: Sets the pain action for a specific exercise.
- addOneoff: Adds a one-off exercise to the application's state.
- removeOneoff: Removes a one-off exercise from the application's state.
- setCfg: Sets a configuration value in the application's state.

Dependencies:
- S: An object containing the application's state.
- changed: A function that triggers a change event.
- defOf: A function that returns the default definition of an exercise.
- E: An object containing exercise definitions.
- mergeCfg: A function that merges configuration values.
- dOnly: A function that returns the date only.
- dayKey: A function that returns the day key.
- dt: A function that returns the date.
- sameDay: A function that checks if two dates are on the same day.

Risks/TODOs:
- None noticed.

## js\firebase-ayar.js

Purpose: This file contains the configuration for Firebase, a cloud-based platform for building web and mobile applications. It provides the necessary credentials to connect to Firebase services.

Key symbols:
- EMBEDDED_FB_CONFIG: An object containing the Firebase configuration details.
- HAS_EMBEDDED: A boolean indicating whether the EMBEDDED_FB_CONFIG object is defined and contains valid API key and project ID.

Dependencies:
- None

Risks/TODOs:
- None noticed

## js\katalog.js

Purpose: This file defines an exercise catalog for a fitness application, including various exercises categorized by muscle groups, systems, and other attributes.

Key symbols:
- `T`: A function that maps an array of sets to an array of objects with `sets` and `v` properties.
- `E`: A function that creates an exercise object with specified properties.
- `kCatalog`: An array of exercise objects, each representing a different exercise with its attributes.

Dependencies:
- `sabitler.js`: Contains constants used in the exercise definitions.
- `yeni-egzersizler.js`: Contains additional exercise definitions.

Risks/TODOs:
- None noticed. The code appears to be well-structured and clearly defines each exercise with its attributes.

## js\main.js

Purpose: The main.js file serves as the entry point for the application, initializing various components such as event handling, applying theme, loading state, rendering, and starting the cloud service.

Key symbols:
- applyTheme: Applies the theme to the application.
- load: Loads the application state.
- render: Renders the application.
- cloudInit: Initializes the cloud service.

Dependencies:
- './olaylar.js': Event handling module.
- './ui/tema.js': Theme-related functions.
- './durum.js': State loading module.
- './ui/render.js': Rendering module.
- './bulut.js': Cloud service module.

Risks/TODOs: None noticed. The code appears to be straightforward and complete, with no obvious bugs, security issues, or incomplete work. However, it is essential to thoroughly test the application to ensure its functionality and security.

## js\yardimcilar.js

Purpose: This file provides utility functions for date manipulation, formatting, and HTML escaping. It is self-contained and does not depend on any other modules.

Key symbols:
- `pad`: Pads a number with leading zeros to ensure it has at least two digits.
- `dOnly`: Returns a new Date object with the time set to midnight.
- `weekday`: Calculates the day of the week for a given date.
- `diffDays`: Calculates the number of days between two dates.
- `dayKey`: Generates a string representing the date in the format "YYYY-MM-DD".
- `dm`: Formats a date as "DD.MM".
- `fmt`: Formats a number with one decimal place.
- `sameDay`: Checks if two dates are on the same day.
- `esc`: Escapes special characters in a string for HTML.
- `daysSince`: Calculates the number of days since a given timestamp.
- `dt`: Creates a new Date object from a log entry.
- `monthStart`: Returns the first day of the month for a given date.
- `addMonths`: Adds a specified number of months to a date.

Dependencies:
- None

Risks/TODOs:
- None noticed

## js\yeni-egzersizler.js

Purpose: This file contains a function that defines a set of predefined exercises for a fitness application. These exercises are intended to be used in conjunction with the "Yeni egzersiz oluştur" mechanism, which is likely a skill or feature within the application that allows users to create their own exercises.

Key symbols:
- E: A function that defines an exercise, taking parameters such as ID, name, pattern, muscles, systems, days, targets, RPE (Rate of Perceived Exertion), and note.
- T: A function that defines the target sets and reps for each exercise, in the format [[set, reps], ...].

Dependencies:
- This file does not explicitly import or call any functions from other files, but it is likely dependent on the "katalog.js" file, which contains a catalog of exercises.

Risks/TODOs:
- None noticed: The code appears to be complete and does not contain any obvious bugs, security issues, or incomplete work. However, it is important to note that this is a single file and may not represent the entire application, so there could be dependencies or other issues that are not immediately apparent. It is recommended to review the entire codebase for potential risks and TODOs.

## js\mantik\agri.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Ağrı / durum: bölge ağrısının egzersizlere etkisi (yarım / atla / dikkat).
import {S} from '../durum.js';
import {target} from './program.js';
import {dOnly,dayKey,sameDay} from '../yardimcilar.js';

/* ── ağrı / durum ── */
export function painNow(s){return S.pain[s]||0;}
export function painAt(s,X){const evs=S.painLog.filter(z=>z.s===s).sort((a,b)=>a.t-b.t);if(!evs.length)return 0;const Xend=dOnly(X).getTime()+86400000-1;let last=0;for(const z of evs){if(z.t<=Xend)last=z.level;else break;}return last;}
export function painActionOf(id,key){const a=S.painAction.find(x=>x.e===id&&x.d===key);return a?a.mode:null;}
export function painStatus(e,date){
  const key=dayKey(date),man=painActionOf(e.id,key);
  if(man==='skip')return {mode:'skip',source:'manual'};
  if(man==='half')return {mode:'half',source:'manual'};
  if(man==='normal')return {mode:'normal',source:'manual'};
  const today=sameDay(date,new Date());let lvl=0;
  for(const s in e.systems)if(e.systems[s]>=1){const pl=today?painNow(s):painAt(s,date);if(pl>lvl)lvl=pl;}
  const C=S.cfg;
  if(lvl>=C.painSkipLevel)return {mode:'skip',source:'system',level:lvl};
  if(lvl>=C.painHalfLevel)return {mode:'half',source:'system',level:lvl};
  if(lvl>=1)return {mode:'flag',source:'system',level:lvl};
  return {mode:'normal'};
}
export function effSets(e,date){const t=target(e,date);if(!t)return 0;const ps=painStatus(e,date);if(ps.mode==='skip')return 0;if(ps.mode==='half')return Math.max(1,Math.ceil(t.sets/2));return t.sets;}
export function painExercises(sys){return S.all().filter(e=>S.active.has(e.id)&&(e.systems[sys]||0)>=1);}

```

## js\mantik\program.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Yardımcı fonksiyonlar
import {S} from '../durum.js';
import {effSets} from './agri.js';
import {kGrpOrder} from '../sabitler.js';
import {dOnly,dayKey,diffDays,dt,pad,sameDay,weekday} from '../yardimcilar.js';

/* ── program mantığı ── */
export function weekNo(d){return Math.floor(Math.max(0,diffDays(d,S.start))/7)+1;}
export function target(e,d){
  if(!e.targets.length)return null;
  const w=weekNo(d), t=e.targets[(w-1)%e.targets.length];
  if(t.sets===0)return null;
  const cycle=Math.floor((w-1)/4);
  let v=t.v+e.step*cycle, sets=t.sets, wd=weekday(d);
  if(e.halfRec&&S.cfg.halfDays.includes(wd))sets=Math.max(1,Math.ceil(sets/2));
  return {sets,v};
}
export const catIndex=e=>S.all().indexOf(e);
export function autoTargets(sets,base,inc,pct){const dl=Math.max(1,Math.round(base*pct/100));
  return [{sets,v:base},{sets,v:base+inc},{sets,v:base+2*inc},{sets,v:dl}];}
export function detectAuto(tg){if(tg.length<4)return null;const s=tg[0].sets;if(s<1||!tg.every(t=>t.sets===s))return null;
  const inc=tg[1].v-tg[0].v;if(inc<0||tg[2].v-tg[1].v!==inc)return null;const base=tg[0].v;if(base<=0||tg[3].v>base)return null;
  return {sets:s,base,inc,pct:Math.round(tg[3].v/base*100)};}
export function weekDate(week,wd){const b=new Date(S.start.getTime()+(week-1)*7*86400000);const off=(wd-weekday(b)+7)%7;return dOnly(new Date(b.getTime()+off*86400000));}
export function todayList(d){const wd=weekday(d);
  const l=S.all().filter(e=>S.active.has(e.id)&&e.days.includes(wd)&&target(e,d)!==null);
  l.sort((a,b)=>{const c=(kGrpOrder[a.grp]??9)-(kGrpOrder[b.grp]??9);return c!==0?c:catIndex(a)-catIndex(b);});return l;}
/* ── sorgular ── */
export function countOn(id,d){return S.logs.filter(l=>l.e===id&&sameDay(dt(l),d)).length;}
export function streak(){let d=dOnly(new Date());const days=new Set(S.logs.map(l=>dayKey(dt(l))));
  if(!days.has(dayKey(d)))d=new Date(d.getTime()-86400000);let n=0;while(days.has(dayKey(d))){n++;d=new Date(d.getTime()-86400000);}return n;}
/* ── takvim / plan (tarihe duyarlı) ── */
export function scheduledAt(e,wd,X){
  const evs=S.schedLog.filter(z=>z.e===e.id&&z.d===wd).sort((a,b)=>a.t-b.t);
  if(!evs.length)return e.days.includes(wd);
  const Xend=dOnly(X).getTime()+86400000-1;let last=null;
  for(const z of evs){if(z.t<=Xend)last=z;else break;}
  if(last)return last.op==='add';
  return evs[0].op==='remove';
}
export function phaseOf(X){if(dOnly(X)<S.start)return null;return (weekNo(X)-1)%4;}
export function plannedOn(X){if(dOnly(X)<S.start)return [];const wd=weekday(X);
  return S.all().filter(e=>S.active.has(e.id)&&scheduledAt(e,wd,X)&&target(e,X)!==null);}
export function plannedSets(X){let s=0;for(const e of plannedOn(X)){const t=target(e,X);s+=t?t.sets:0;}return s;}
export function doneSetsOn(X){return S.logs.filter(l=>sameDay(dt(l),X)).length;}
export function doneMap(X){const m={};for(const l of S.logs)if(sameDay(dt(l),X))m[l.e]=(m[l.e]||0)+1;return m;}
export function schedChangesOn(X){return S.schedLog.filter(z=>sameDay(new Date(z.t),X));}
/* ── bugüne özel (oneoff) ── */
export function oneoffIds(key){return S.oneoff.filter(o=>o.d===key).map(o=>o.e);}
export function oneoffsOn(key){return oneoffIds(key).map(id=>S.ex(id)).filter(Boolean);}
export function oneoffTarget(e,day){return target(e,day)||{sets:(e.targets[0]?e.targets[0].sets:3),v:(e.targets[0]?e.targets[0].v:10)};}
/* ── gün içine yayma (spread) ── */
export function spreadPlan(today){
  const rem=[];
  for(const e of todayList(today)){const es=effSets(e,today);const t=target(e,today);const half=painStatus(e,today).mode==='half';const left=es-countOn(e.id,today);if(left>0)rem.push({e,total:es,left,v:t.v,extra:false,half});}
  for(const e of oneoffsOn(dayKey(today))){if(todayList(today).some(x=>x.id===e.id))continue;const es=effSets(e,today);const t=oneoffTarget(e,today);const half=painStatus(e,today).mode==='half';const left=es-countOn(e.id,today);if(left>0)rem.push({e,total:es,left,v:t.v,extra:true,half});}
  const seq=[],recM={},recS={};let idx=0;const total=rem.reduce((a,r)=>a+r.left,0);
  while(seq.length<total){
    let best=null,bs=-1e9;
    for(const r of rem){if(r.left<=0)continue;let s=r.left*0.6;
      if(seq.length&&seq[seq.length-1].e.id===r.e.id)s-=100;
      const cd=Math.max(2,Math.round(r.e.rpe/2));
      for(const m in r.e.muscles)if(r.e.muscles[m]>=1&&recM[m]!=null){const g=idx-recM[m];if(g<cd)s-=(cd-g)*4;}
      for(const sy in r.e.systems)if(r.e.systems[sy]>=1&&recS[sy]!=null){const g=idx-recS[sy];if(g<cd)s-=(cd-g)*4;}
      if(s>bs){bs=s;best=r;}}
    if(!best)break;best.left--;
    seq.push({e:best.e,setNo:best.total-best.left,total:best.total,v:best.v,extra:best.extra,half:best.half});
    for(const m in best.e.muscles)if(best.e.muscles[m]>=1)recM[m]=idx;
    for(const sy in best.e.systems)if(best.e.systems[sy]>=1)recS[sy]=idx;
    idx++;}
  return seq;
}
export function spreadTime(i,n,startH,endH){const h=n<=1?startH:startH+i*(endH-startH)/(n-1);let hh=Math.floor(h),mm=Math.round((h-hh)*60);if(mm>=60){hh++;mm-=60;}return pad(Math.min(23,hh))+':'+pad(mm);}
export function currentChain(){let d=dOnly(new Date()),n=0,first=true;
  while(d>=S.start){const p=plannedSets(d),done=doneSetsOn(d);
    if(p===0){}else if(done>0){n++;}else{if(!first)break;}
    first=false;d=new Date(d.getTime()-86400000);}
  return n;}

```

## js\mantik\rekor.js

Purpose: This file contains functions related to tracking maximum values (maxes) and their associated timestamps (t) for specific entities (e). It also includes functions for checking if maximum values have been reached, determining the best value among logs and maxes, and verifying prerequisite conditions.

Key symbols:
- maxHistory(id): Returns an array of maxes for a given entity ID, sorted by timestamp.
- lastMax(id): Returns the last max for a given entity ID.
- maxDue(id): Checks if the maximum value for a given entity ID has been reached based on the test interval.
- bestOf(id): Determines the best value among logs and maxes for a given entity ID.
- prereqMet(e): Checks if the prerequisite condition for an entity is met based on the best value of its prerequisite entity.

Dependencies:
- S: An object containing various properties and arrays, including maxes and logs.
- daysSince: A function for calculating the number of days since a given timestamp.

Risks/TODOs:
- None noticed

## js\mantik\toparlanma.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Toparlanma modeli: sistem başına birikmiş iyileşme borcu (saat) ve eşik.
import {S} from '../durum.js';
import {painNow} from './agri.js';
import {CFG_DEFAULT} from '../sabitler.js';
import {dayKey,dt} from '../yardimcilar.js';

export function recHours(s){return S.cfg.recovery[s]!=null?S.cfg.recovery[s]:CFG_DEFAULT.recovery[s];}
export function rpeFactor(r){const R=S.cfg.rpe;return r>=8?R.f8:r===7?R.f7:r===6?R.f6:r===5?R.f5:R.f0;}
export function exRecovery(e){const v=parseFloat(e.recovery);if(!isNaN(v)&&v>0)return v;let m=0;for(const sy in e.systems)if(e.systems[sy]>=1)m=Math.max(m,recHours(sy));return m||recHours('mobilite');}
export function sysThreshold(s){return recHours(s)*(S.cfg.overloadMult||1);}
// birikmiş: son antrenmanlardan gelen kalan iyileşmelerin toplamı (egzersiz-gün başına bir kez)
export function sysRecovery(s){const now=Date.now(),R=S.cfg,cap=Math.max(R.lookbackHours,30*24),groups={};
  for(let i=S.logs.length-1;i>=0;i--){const l=S.logs[i];const ageH=(now-l.t)/3600000;if(ageH>cap)break;
    const e=S.ex(l.e);if(!e)continue;const w=e.systems[s]||0;if(w<=0)continue;
    const key=l.e+'|'+dayKey(dt(l));const g=groups[key]||(groups[key]={t:0,r:0,e,w,n:0});if(l.t>g.t)g.t=l.t;if(l.r>g.r)g.r=l.r;g.n++;}
  let sum=0;for(const k in groups){const g=groups[k];let f=rpeFactor(g.r);
    if(g.e.impact&&(s.indexOf('tendon')===0||s==='kemik'||s==='reaktif'))f=Math.max(f,R.impactFactor);
    const setC=(R.setContrib!=null?R.setContrib:0.5);
    const rem=exRecovery(g.e)*g.w*f*setC*g.n-(now-g.t)/3600000;if(rem>0)sum+=rem;}
  const pl=painNow(s);if(pl>0)sum+=(R.painStrain[pl]||0);
  return sum;}

```

## js\sayfalar\bugun.js

Purpose:**
The file contains code related to rendering and interacting with the "Today" tab in a fitness application. It handles displaying information about the user's workout progress, handling user interactions, and managing pain status.

**Key Symbols:**

* `renderToday`: Renders the main content of the "Today" tab.
* `spreadView`: Displays a view of the workout plan spread throughout the day.
* `painBanner`: Shows a banner indicating any active pain areas.
* `exTile`: Generates a tile representing an exercise in the workout plan.
* `openPainMenu`: Opens a menu for adjusting pain status for a specific exercise.
* `openLog`: Opens a sheet for logging a completed workout session.

**Dependencies:**

* Imports various utility functions and constants from other files, such as `durum.js`, `eylemler.js`, `agri.js`, `program.js`, and `sabitler.js`.

**Risks/TODOs:**

* None noticed. The code appears to be well-structured and follows best practices. However, it may be worth considering adding more detailed comments or documentation to improve readability and maintainability. Additionally, it would be beneficial to have unit tests to ensure the functionality remains correct over time.

## js\sayfalar\denge.js

Purpose: This file provides functions for rendering and handling balance-related information in a user interface. It includes rendering balance analysis, status, and group details.

Key symbols:
- renderBalance: Renders the balance section of the user interface.
- renderBalanceAnaliz: Renders the balance analysis section.
- renderStatus: Renders the status section.
- openGroupDetail: Opens a detailed view of a system group.
- renderStatus: Renders the status section.

Dependencies:
- S: An object containing configuration and data.
- painExercises, painNow: Functions related to pain.
- gapScore, muscleLoad, patternSets, status, systemLoad: Functions related to analysis.
- sysRecovery, sysThreshold: Functions related to recovery and threshold.
- MINFO, M_ORDER, PAIN_AREAS, PAIN_LVL, SINFO, SYS_GROUPS, S_ORDER: Constants and arrays.
- U: An object containing UI-related functions.
- barHtml, noteBox, sec, tag: Functions for creating HTML elements.
- openSheet: A function for opening a sheet.
- esc, fmt: Functions for escaping and formatting strings.

Risks/TODOs:
- None noticed. The code appears to be well-structured and follows the provided guidelines.

## js\sayfalar\ozet.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Özet sekmesi: Panel | Takvim | Egzersiz.
import {S} from '../durum.js';
import {addMetric} from '../eylemler.js';
import {painAt,painStatus} from '../mantik/agri.js';
import {monthAgg} from '../mantik/analiz.js';
import {currentChain,doneMap,doneSetsOn,oneoffIds,oneoffTarget,oneoffsOn,phaseOf,plannedOn,plannedSets,schedChangesOn,streak,target,weekNo} from '../mantik/program.js';
import {bestOf} from '../mantik/rekor.js';
import {M_ORDER,PAIN_AMBER,PAIN_AREAS,PAIN_LVL,PHASE,SINFO,S_ORDER,kDayNames,kGrpOrder,kKinds,kMonths,kSessions} from '../sabitler.js';
import {U} from '../ui/durum-ui.js';
import {barHtml,exTags,noteBox,sec,statTile} from '../ui/html.js';
import {closeOverlay,openDialog,openSheet,overlay} from '../ui/overlay.js';
import {addMonths,dOnly,dayKey,daysSince,dm,dt,esc,fmt,monthStart,sameDay,weekday} from '../yardimcilar.js';

/* ══════════════ ÖZET (Panel / Takvim / Egzersiz) ══════════════ */
export function renderProgress(){
  let h=`<div style="height:8px"></div><div class="seg">
    <button class="${U.progMode===0?'on':''}" data-act="progmode" data-v="0">📊 Panel</button>
    <button class="${U.progMode===1?'on':''}" data-act="progmode" data-v="1">📆 Takvim</button>
    <button class="${U.progMode===2?'on':''}" data-act="progmode" data-v="2">📈 Egzersiz</button></div><div style="height:8px"></div>`;
  h+=U.progMode===0?renderPanel():U.progMode===1?renderCalendar():renderExProgress();
  return h;
}
export function renderPanel(){
  if(!U.panelMonth)U.panelMonth=monthStart(new Date());
  const y=U.panelMonth.getFullYear(),mo=U.panelMonth.getMonth();
  const A=monthAgg(y,mo),prev=addMonths(U.panelMonth,-1),P=monthAgg(prev.getFullYear(),prev.getMonth());
  const adh=A.plan?Math.round(A.done*100/A.plan):0,padh=P.plan?Math.round(P.done*100/P.plan):0;
  const sysCov=S_ORDER.filter(s=>A.sl[s]>0).length,musCov=M_ORDER.filter(m=>A.ml[m]>0).length;
  const delta=(a,b,suf='')=>{if(b===0&&a===0)return '';const d=a-b;const c=d>=0?'var(--green)':'var(--red)';return ` <span style="color:${c};font-size:11px">${d>=0?'▲':'▼'}${fmt(Math.abs(d))}${suf}</span>`;}
  let h=`<div class="card tight"><div style="display:flex;align-items:center">
     <button class="iconbtn" data-act="panelprev">‹</button>
     <div style="flex:1;text-align:center;font-weight:600">${kMonths[mo]} ${y}</div>
     <button class="iconbtn" data-act="panelnext">›</button></div></div>`;
  h+=sec('Nicelik','Bu ay ne kadar çalıştın');
  h+=`<div class="stats">${statTile('Antrenman günü',A.daysTrained)}${statTile('Toplam set',A.sets)}${statTile('Farklı egzersiz',A.ex)}</div>`;
  const unitOrder=['tekrar','sn','dk'],activeUnits=unitOrder.filter(u=>A.repsByUnit[u]);
  const repsV=activeUnits.length?activeUnits.map(u=>`<div>${fmt(A.repsByUnit[u])} <span style="font-size:11px;font-weight:400;color:var(--onvar)">${u}</span></div>`).join(''):'—';
  h+=`<div class="stats" style="margin-top:8px"><div class="stat"><div class="l">Toplam tekrar/sn</div><div class="v" style="line-height:1.3">${repsV}</div></div>${statTile('Seri (gün)',currentChain())}${statTile('Uyum',adh+'%')}</div>`;
  h+=sec('Nitelik','Nasıl geçti');
  h+=`<div class="card tight">
    <div class="mrow"><div style="flex:1">Plana uyum</div><div style="font-weight:600">${adh}%${delta(adh,padh,'%')}</div></div>
    <div class="mrow"><div style="flex:1">Ortalama RPE (efor)</div><div style="font-weight:600">${A.avgRpe?A.avgRpe.toFixed(1):'—'}${A.avgRpe&&P.avgRpe?delta(+A.avgRpe.toFixed(1),+P.avgRpe.toFixed(1)):''}</div></div>
    <div class="mrow"><div style="flex:1">Sistem kapsamı</div><div style="font-weight:600">${sysCov}/8</div></div>
    <div class="mrow"><div style="flex:1">Kas grubu kapsamı</div><div style="font-weight:600">${musCov}/14</div></div>
    <div class="mrow" style="border:none"><div style="flex:1">Önceki aya göre set</div><div style="font-weight:600">${A.sets}${delta(A.sets,P.sets)}</div></div></div>`;
  h+=sec('Sistem uyaranı','Bu ay her sisteme kaç ağırlıklı set geldi');
  const maxS=Math.max(1,...Object.values(A.sl));
  for(const s of S_ORDER){h+=`<div class="mrow"><div class="ml" style="width:120px">${SINFO[s].icon} ${esc(SINFO[s].label)}</div><div style="flex:1">${barHtml(A.sl[s]/maxS,{color:SINFO[s].color,cls:'md',bg:'var(--surfhi)'})}</div><div class="mv">${fmt(A.sl[s])}</div></div>`;}
  h+=sec('Kalıp dengesi','Bu ay set sayısı');
  const pm=k=>{let n=0;for(const l of A.logs){const e=S.ex(l.e);if(e&&e.pattern.includes(k))n++;}return n;};
  for(const p of [['İtme','itme','Çekme','çekme'],['Diz baskın','Diz baskın','Kalça baskın','Kalça baskın']]){
    const a=pm(p[1]),b=pm(p[3]);const low=a>0&&b<a*S.cfg.balanceRatio?p[2]:(b>0&&a<b*S.cfg.balanceRatio?p[0]:null);
    h+=noteBox(`${p[0]} ${a} · ${p[2]} ${b}${low?'  →  '+low+' geride':''}`,{color:low?'var(--orange)':'var(--green)',icon:low?'⚖️':'✓'});}
  if(A.sets===0)h+=noteBox('Bu ay henüz kayıt yok.',{icon:'📭'});
  return h;
}
export function renderCalendar(){
  if(!U.calMonth)U.calMonth=monthStart(new Date());
  const y=U.calMonth.getFullYear(),mo=U.calMonth.getMonth();
  const first=new Date(y,mo,1),lead=weekday(first)-1,dim=new Date(y,mo+1,0).getDate(),today=new Date();
  let mplan=0,mdone=0;for(let dn=1;dn<=dim;dn++){const dd=new Date(y,mo,dn);if(dd>dOnly(today))break;const p=plannedSets(dd);mplan+=p;mdone+=Math.min(p,doneSetsOn(dd));}
  const adh=mplan?Math.round(mdone*100/mplan):0;
  let h=`<div class="card tight"><div style="display:flex;align-items:center">
     <button class="iconbtn" data-act="calprev">‹</button>
     <div style="flex:1;text-align:center;font-weight:600">${kMonths[mo]} ${y}</div>
     <button class="iconbtn" data-act="calnext">›</button></div></div>`;
  h+=`<div class="stats"><div class="stat"><div class="l">Zincir</div><div class="v">${currentChain()} <span style="font-size:13px">🔥</span></div></div>${statTile('Ay uyumu',adh+'%')}${statTile('Bu ay gün',new Set(S.logs.filter(l=>{const d=dt(l);return d.getFullYear()===y&&d.getMonth()===mo;}).map(l=>dayKey(dt(l)))).size)}</div>`;
  h+=`<div style="height:10px"></div><div class="cal">`+['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(w=>`<div class="wh">${w}</div>`).join('');
  for(let i=0;i<lead;i++)h+=`<div class="cell empty"></div>`;
  for(let dn=1;dn<=dim;dn++){
    const date=new Date(y,mo,dn),pre=dOnly(date)<S.start,ph=phaseOf(date);
    const planned=plannedSets(date),done=doneSetsOn(date),isToday=sameDay(date,today);
    const ch=schedChangesOn(date),hasAdd=ch.some(c=>c.op==='add'),hasRem=ch.some(c=>c.op==='remove');
    const hasExtra=oneoffIds(dayKey(date)).length>0;
    const pd=painDay(date);
    const fresh=ch.some(c=>daysSince(c.t)<=3);
    const bg=ph!==null?`background:color-mix(in srgb,${PHASE[ph].c} 16%,transparent);box-shadow:inset 3px 0 0 ${PHASE[ph].c};`:'';
    const fill=planned>0?Math.min(1,done/planned):(done>0?1:0);
    h+=`<div class="cell${pre?' pre':''}${isToday?' today':''}" style="${bg}" data-act="dayopen" data-date="${dayKey(date)}">
      <div class="dn">${dn}</div>
      ${(planned>0||done>0)?`<div class="frac">${done}/${planned}</div>`:''}
      ${planned>0&&done>=planned?'<div class="chk">✓</div>':''}
      ${(planned>0||done>0)?`<div class="dot"><i style="width:${fill*100}%"></i></div>`:''}
      ${hasExtra?'<span class="mk extra"></span>':''}
      ${hasAdd?`<span class="mk add${fresh?' fresh':''}"></span>`:''}
      ${hasRem?`<span class="mk rem${fresh?' fresh':''}"></span>`:''}
      ${pd.skip?`<span class="mk pain" style="background:var(--red);color:var(--red)"></span>`:pd.half?`<span class="mk pain" style="background:${PAIN_AMBER};color:${PAIN_AMBER}"></span>`:''}</div>`;
  }
  h+=`</div>`;
  h+=`<div class="card tight" style="margin-top:12px"><div class="subhdr" style="padding-top:0">Renkler ve işaretler</div>
    <div class="lgd">${PHASE.map(p=>`<span><span class="sw" style="background:color-mix(in srgb,${p.c} 55%,transparent)"></span>${p.t}</span>`).join('')}</div>
    <div class="lgd" style="margin-top:8px"><span><span class="d" style="background:var(--green)"></span>eklendi</span><span><span class="d" style="background:var(--red)"></span>çıkarıldı</span><span><span class="d" style="background:#8e6cf0"></span>ekstra</span><span><span class="d" style="background:${PAIN_AMBER}"></span>ağrı: yarım</span><span><span class="d" style="background:var(--red)"></span>ağrı: atlandı</span></div></div>`;
  return h;
}
export function painDay(date){let half=false,skip=false;for(const e of plannedOn(date)){const m=painStatus(e,date).mode;if(m==='skip')skip=true;else if(m==='half')half=true;}
  for(const a of S.painAction)if(a.d===dayKey(date)){if(a.mode==='skip')skip=true;else if(a.mode==='half')half=true;}return {half,skip};}
export function openDay(key){
  const date=new Date(key+'T12:00:00'),ph=phaseOf(date),wd=weekday(date);
  const planned=plannedOn(date),dmap=doneMap(date),ch=schedChangesOn(date);
  const offs=oneoffsOn(key),offIds=new Set(offs.map(e=>e.id));
  const doneExtra=Object.keys(dmap).filter(id=>!planned.some(e=>e.id===id)&&!offIds.has(id));
  const dayLogs=S.logs.filter(l=>sameDay(dt(l),date));
  const avg=dayLogs.length?(dayLogs.reduce((a,l)=>a+l.r,0)/dayLogs.length).toFixed(1):null;
  let rows='';
  for(const e of planned){const t=target(e,date),got=dmap[e.id]||0,ok=got>=t.sets,ps=painStatus(e,date);
    const pl=ps.mode==='skip'?`<span class="badge" style="background:color-mix(in srgb,var(--red) 20%,transparent);color:var(--red)">ağrı: atlandı</span>`:ps.mode==='half'?`<span class="badge" style="background:color-mix(in srgb,${PAIN_AMBER} 22%,transparent);color:${PAIN_AMBER}">ağrı: yarım</span>`:'';
    rows+=`<div class="row"><div style="flex:1">${esc(e.name)} ${pl} <span class="muted tiny">${got}/${t.sets}×${fmt(t.v)} ${esc(e.unit)}</span></div><div style="color:${ok?'var(--green)':got>0?'var(--orange)':'var(--onvar)'};font-weight:700">${ok?'✓':got>0?'◑':'○'}</div></div>`;}
  for(const e of offs){const t=oneoffTarget(e,date),got=dmap[e.id]||0,ok=got>=t.sets;
    rows+=`<div class="row"><div style="flex:1">${esc(e.name)} <span class="badge" style="background:color-mix(in srgb,#8e6cf0 20%,transparent);color:#8e6cf0">ekstra</span> <span class="muted tiny">${got}/${t.sets}×${fmt(t.v)} ${esc(e.unit)}</span></div><div style="color:${ok?'var(--green)':got>0?'var(--orange)':'var(--onvar)'};font-weight:700">${ok?'✓':got>0?'◑':'○'}</div></div>`;}
  for(const id of doneExtra){const e=S.ex(id);if(!e)continue;rows+=`<div class="row"><div style="flex:1">${esc(e.name)} <span class="muted tiny">${dmap[id]} set · plan dışı</span></div><div style="color:var(--primary)">＋</div></div>`;}
  let chTxt='';
  const adds=ch.filter(c=>c.op==='add'),rems=ch.filter(c=>c.op==='remove');
  const nm=id=>S.ex(id)?S.ex(id).name:'—';
  if(adds.length)chTxt+=noteBox('Bu gün programa eklendi: '+[...new Set(adds.map(c=>nm(c.e)))].join(', '),{color:'var(--green)',icon:'＋'});
  if(rems.length)chTxt+=noteBox('Bu gün programdan çıkarıldı: '+[...new Set(rems.map(c=>nm(c.e)))].join(', '),{color:'var(--red)',icon:'－'});
  const painActs=S.painAction.filter(a=>a.d===key);
  if(painActs.length)chTxt+=noteBox('Elle ağrı ayarı: '+painActs.map(a=>`${nm(a.e)} (${a.mode==='skip'?'atla':a.mode==='half'?'yarım':'normal'})`).join(', '),{color:PAIN_AMBER,icon:'🩹'});
  const painState=PAIN_AREAS.filter(a=>painAt(a.sys,date)>0).map(a=>`${a.label}: ${PAIN_LVL[painAt(a.sys,date)].t}`);
  if(painState.length)chTxt+=noteBox('O günkü ağrı durumu — '+painState.join(' · '),{color:PAIN_AMBER,icon:'🩹'});
  openSheet(`<div class="dsheet"><div style="display:flex;align-items:center;gap:8px">
     <div class="title-lg" style="flex:1">${date.getDate()} ${kMonths[date.getMonth()]}, ${kDayNames[wd-1]}</div>
     ${ph!==null?`<span class="dpill" style="background:color-mix(in srgb,${PHASE[ph].c} 20%,transparent);color:${PHASE[ph].c}">${PHASE[ph].t}</span>`:'<span class="dpill" style="background:var(--surfhi);color:var(--onvar)">program öncesi</span>'}</div>
     <div class="muted small" style="margin-top:4px">${esc(kSessions[wd])}${avg?' · ort. RPE '+avg:''}</div>
     <div style="height:10px"></div>${chTxt}
     ${rows||'<div class="muted small">Bu gün için planlı egzersiz yok.</div>'}</div>`);
}
export function renderExProgress(){
  const today=dOnly(new Date());
  const ws=new Date(today.getTime()-(weekday(today)-1)*86400000);
  const weekSets=S.logs.filter(l=>dOnly(dt(l))>=ws).length;
  let h=`<div class="stats">${statTile('Program haftası',weekNo(today))}${statTile('Bu hafta set',weekSets)}${statTile('Seri (gün)',streak())}</div>`;
  h+=sec('Vücut ölçümleri','Kilo, bel çevresi ve nabzı buradan takip et. Egzersiz maksimumları için Rekor sekmesi.');
  h+=metricsCard();
  h+=sec('Egzersiz ilerlemesi','Son 4 hafta set sayısı ve son 7 gün uyumu');
  const list=S.all().filter(e=>S.active.has(e.id)).sort((a,b)=>(kGrpOrder[a.grp]??9)-(kGrpOrder[b.grp]??9));
  for(const e of list)h+=exProgress(e,today,ws);
  return h;
}
export function metricsCard(){
  let rows='';const kinds=[...new Set([...S.metrics.map(m=>m.k)])];
  for(const k of kinds){const ms=S.metrics.filter(m=>m.k===k);if(!ms.length)continue;
    const last=ms[ms.length-1],first=ms[0],d=last.v-first.v;
    const right=ms.length>1?`${d>=0?'+':''}${fmt(d)} (${ms.length} ölçüm)`:dm(new Date(last.t));
    rows+=`<div class="mrow"><div style="flex:1;font-size:13.5px">${esc(k)}</div><div style="font-weight:600">${fmt(last.v)}</div><div style="width:96px;text-align:right;font-size:12px;color:var(--onvar)">${esc(right)}</div></div>`;}
  return `<div class="card tight">${rows||'<div class="muted small">Henüz ölçüm yok. Kilo ve bel çevresi haftalık ortalama olarak tek ölçümden daha anlamlı.</div>'}<div style="margin-top:6px"><button class="text" data-act="metric">＋ Ölçüm ekle</button></div></div>`;
}
export function exProgress(e,today,ws){
  const counts=[];for(let i=0;i<4;i++){const s=new Date(ws.getTime()-7*(3-i)*86400000);const en=new Date(s.getTime()+7*86400000);
    counts.push(S.logs.filter(l=>l.e===e.id&&dOnly(dt(l))>=s&&dOnly(dt(l))<en).length);}
  const mx=Math.max(0,...counts),best=bestOf(e.id);
  let expected=0;for(let i=0;i<7;i++){const d=new Date(today.getTime()-i*86400000);if(e.days.includes(weekday(d))){const t=target(e,d);expected+=t?t.sets:0;}}
  const from=Date.now()-7*86400000,recent=S.logs.filter(l=>l.e===e.id&&l.t>from);
  const done=recent.length,pct=expected===0?0:Math.round(done*100/expected);
  const avgRpe=recent.length?recent.reduce((a,l)=>a+l.r,0)/recent.length:null;
  let msg,col;
  if(expected===0){msg='Bu hafta planda yok.';col='var(--onvar)';}
  else if(pct>=90&&avgRpe!==null&&avgRpe<=6){msg='Hedefi rahat tamamlıyorsun. Bir sonraki hafta hedefine geçmeye hazırsın.';col='var(--green)';}
  else if(avgRpe!==null&&avgRpe>=9){msg='Ortalama efor çok yüksek. Hacmi düşürmeyi düşün.';col='var(--orange)';}
  else if(pct<60){msg='Uyum düşük. Yeni bir şey ekleme, mevcut hedefi tamamla.';col='var(--orange)';}
  else{msg='Yolundasın. Aynı hedefle devam.';col='var(--primary)';}
  let bars='';for(let i=0;i<4;i++){const hgt=3+28*(mx===0?0:counts[i]/mx);
    bars+=`<div class="b"><div style="font-size:10.5px">${counts[i]}</div><div class="col" style="height:${hgt}px;opacity:${i===3?1:.43}"></div><div class="tiny muted" style="font-size:10px">${i===3?'bu':'-'+(3-i)+'h'}</div></div>`;}
  return `<div class="card tight"><div style="display:flex;align-items:flex-start;gap:8px">
    <div style="flex:1"><div style="font-weight:600;font-size:15px">${esc(e.name)}</div>
      <div class="muted" style="font-size:12.5px;margin-top:2px">Son 7 gün: ${done}/${expected} set (${pct}%)${avgRpe!==null?' · ort. RPE '+avgRpe.toFixed(1):''}${best!==null?' · en iyi '+fmt(best)+' '+esc(e.unit):''}</div></div>
    <div class="bars">${bars}</div></div>
    <div style="margin-top:8px">${exTags(e)}</div>
    <div style="margin-top:8px;font-size:13px;color:${col};font-weight:500">${esc(msg)}</div></div>`;
}
/* ── metric dialog ── */
export function openMetric(){
  const opts=kKinds.map(k=>`<option value="${esc(k)}">${esc(k)}</option>`).join('');
  openDialog(`<div class="title-md" style="margin-bottom:14px">Ölçüm ekle</div><select id="mk">${opts}</select>
    <div style="height:12px"></div><label class="fld">Değer</label><input type="number" inputmode="decimal" id="mv">
    <div class="errmsg" id="merr" style="display:none">Bir sayı gir</div>
    <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:18px"><button class="text" data-close>Vazgeç</button><button class="fill" id="msave">Kaydet</button></div>`);
  overlay.querySelector('#msave').onclick=()=>{const v=parseFloat(overlay.querySelector('#mv').value.replace(',','.'));
    if(isNaN(v)){overlay.querySelector('#merr').style.display='block';return;}addMetric(overlay.querySelector('#mk').value,v);closeOverlay();};
}

```

## js\sayfalar\program.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Program sekmesi: Haftalık | Öneriler | Egzersizler.
import {S} from '../durum.js';
import {gapScore,muscleLoad,status,systemLoad} from '../mantik/analiz.js';
import {oneoffIds,target,todayList,weekDate} from '../mantik/program.js';
import {bestOf,prereqMet} from '../mantik/rekor.js';
import {recHours} from '../mantik/toparlanma.js';
import {MINFO,M_ORDER,SINFO,S_ORDER,kDayNames,kDayShort,kGrpOrder,kSessions} from '../sabitler.js';
import {U} from '../ui/durum-ui.js';
import {exTags,noteBox,sec,tag} from '../ui/html.js';
import {openSheet} from '../ui/overlay.js';
import {dOnly,dayKey,esc,fmt} from '../yardimcilar.js';

/* ══════════════ PROGRAM ══════════════ */
export function renderLibrary(){
  let h=`<div style="height:8px"></div><div class="seg">
    <button class="${U.libMode===0?'on':''}" data-act="libmode" data-v="0">🗓️ Haftalık</button>
    <button class="${U.libMode===1?'on':''}" data-act="libmode" data-v="1">🧭 Öneriler</button>
    <button class="${U.libMode===2?'on':''}" data-act="libmode" data-v="2">≣ Egzersizler</button></div><div style="height:8px"></div>`;
  h+=U.libMode===0?libWeekly():U.libMode===1?libNext():libBrowse();return h;
}
export function daySystems(exs,d){const set=[];for(const e of exs){const t=target(e,weekDate(1,d));if(!t)continue;for(const s in e.systems)if(e.systems[s]>=1&&!set.includes(s))set.push(s);}return set;}
export function libWeekly(){
  let h=sec('Haftalık program','Bir egzersizi eklediğin/çıkardığın gün, tekrar eden haftalık şablona işlenir ve Bugün, Denge, İlerleme ile eşitlenir.');
  h+=programAdvice();
  for(let d=1;d<=7;d++){
    const exs=S.all().filter(e=>S.active.has(e.id)&&e.days.includes(d)&&target(e,weekDate(1,d))!==null);
    let sets=0;for(const e of exs){const t=target(e,weekDate(1,d));sets+=t?t.sets:0;}
    const sys=daySystems(exs,d);
    h+=`<div class="card tight">
      <div style="display:flex;align-items:center;gap:8px">
        <div style="flex:

## js\sayfalar\rekor.js

Purpose: The source file provides functionality for managing and displaying maximum values (rekor) for exercises. It includes rendering the maximum values, opening a sheet for entering new maximum values, and setting the maximum test interval.

Key symbols:
- renderMax: Renders the maximum values for exercises.
- maxCard: Creates a card for displaying a maximum value.
- openMax: Opens a sheet for entering a new maximum value.
- openInterval: Opens a dialog for setting the maximum test interval.

Dependencies:
- S: An object containing exercise data.
- addMax, setTestInterval: Functions for adding a maximum value and setting the test interval.
- lastMax, maxDue, maxHistory: Functions for retrieving maximum value history and determining if a maximum value is due.
- kIntervals: An array of maximum test intervals.
- noteBox, sec: Functions for creating note boxes and sections.
- closeOverlay, openDialog, openSheet, overlay: Functions for managing overlays and dialogs.
- dOnly, dayKey, daysSince, dm, esc, fmt: Functions for formatting dates and values.

Risks/TODOs:
- None noticed. The code appears to be well-structured and follows best practices.

## js\ui\ayarlar.js

Purpose:**
The file contains two functions, `openSettings` and `openConfig`, which are used to open a settings sheet and a configuration sheet, respectively. The settings sheet allows users to set the program start date, maximum test interval, cloud synchronization status, configuration settings, and reset options. The configuration sheet provides detailed settings for analysis and rules, including recovery times, overload thresholds, gap scoring, balance models, and other parameters.

**Key Symbols:**
- `openSettings`: Opens a settings sheet with various options for program settings.
- `openConfig`: Opens a configuration sheet with detailed settings for analysis and rules.
- `setStart`: Sets the program start date.
- `setTestInterval`: Sets the maximum test interval.
- `cloudStatusText`: Returns the current cloud synchronization status.
- `openCloud`: Opens the cloud synchronization dialog.
- `openSheet`: Opens a sheet with the provided HTML content.
- `overlay`: The overlay element used to display the sheet.
- `setCfg`: Sets a configuration setting.
- `resetAll`: Resets all data.
- `resetToday`: Resets today's data.
- `cycleTheme`: Cycles through the available themes.
- `themeLabel`: Returns the current theme label.
- `sec`: A helper function to create a section with a title and content.
- `fmt`: A helper function to format a number.

**Dependencies:**
- `durum.js`: Provides the `S` object and the `changed` function.
- `eylemler.js`: Provides functions for setting start date, test interval, and resetting data.
- `mantik/program.js`: Provides the `weekNo` function.
- `sabitler.js`: Provides constants for intervals, days, and configuration settings.
- `bulut-ekrani.js`: Provides the `cloudStatusText` and `openCloud` functions.
- `html.js`: Provides the `sec` and `fmt` functions.
- `overlay.js`: Provides functions for opening dialogs and sheets.
- `tema.js`: Provides the `cycleTheme` and `themeLabel` functions.
- `yardimcilar.js`: Provides the `dayKey`, `dm`, `esc`, and `fmt` functions.

**Risks/TODOs:**
- None noticed.

## js\ui\bulut-ekrani.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Durum UI
import {U} from './durum.js';
import {noteBox} from './html.js';
import {openSheet,overlay} from './overlay.js';
import {esc} from '../yardimcilar.js';

export function durumStatusText(){
  if(!U.durumLibReady())return 'Kapalı · GitHub Pages\'te aç';
  switch(U.durumStatus){
    case 'synced':case 'syncing':return 'Bağlı';
    case 'signedout':return 'Bağlı · giriş yapılmadı';
    case 'noconfig':return 'Firebase bağlanmadı';
    case 'nolib':return 'Kütüphane yüklenmedi (önizlemede çalışmaz)';
    case 'error':return 'Hata';
    default:return 'Kapalı';
  }
}
export function durumCfgFooter(){
  return `<div style="text-align:center;margin-top:14px"><button class="text" id="dadv" style="color:var(--onvar)">Gelişmiş: kendi Firebase projeni kullan</button></div>
    <div id="dadvbox" style="display:none;margin-top:8px">
      <label class="fld">Kendi Firebase config'in (bu cihazda geçerli olur)</label>
      <textarea id="dcfg" style="min-height:110px" placeholder='{ "apiKey": "...", "projectId": "..." }'></textarea>
      <div class="errmsg" id="derr2" style="display:none"></div>
      <button class="fill block" id="dsave" style="margin-top:8px">Bu projeyi kullan</button></div>`;
}
export function openDurum(){
  U.durumOpen=true;
  const lib=U.durumLibReady(),cfg=U.durumGetCfg();
  let body='';
  if(!lib){
    body=noteBox('Firebase kütüphanesi bu ortamda yüklenemedi. Bu, claude.ai önizlemesinde ve çevrimdışıyken beklenen bir durum. Dosyayı GitHub Pages\'e yükleyip oradan açtığında bulut senkronu çalışır.',{color:'var(--orange)',icon:'⚠️'});
    if(U.durumByo())body+=`<div style="text-align:center;margin-top:8px"><button class="text" id="dforget" style="color:var(--red)">${U.HAS_EMBEDDED?'Ortak projeye dön':'Firebase bağlantısını bu cihazdan kaldır'}</button></div>`;
  } else if(!cfg){
    body=noteBox('Durum için bir Firebase projesi gerekli. Kendi ücretsiz projenin config bilgisini yapıştır (bu bilgi gizli değildir; güvenlik Firestore kuralları ve girişinle sağlanır).',{icon:'☁️'})
      +`<label

## js\ui\durum-ui.js

Purpose: This file contains a JavaScript object named `U` which serves as a shared, mutable UI state across different modules. This state is transient and not persisted.

Key symbols:
- `tab`: The currently active sub-tab.
- `spreadOn`: Indicates whether the "Today" feature has been spread across the day.
- `balMode`: Determines the mode of the "Balance" feature, either 0 for Analysis or 1 for Status.
- `progMode`: Controls the mode of the "Summary" feature, including segment and month navigation.
- `libMode`: Manages the mode of the "Program" feature, involving segment and filter settings.
- `timerInt`: Holds the interval ID for a timer or metronome.
- `cloudOpen`: Tracks whether the cloud screen is open.

Dependencies:
- None, as it is a standalone object with no external dependencies.

Risks/TODOs:
- None noticed. The code appears to be straightforward and complete, with no apparent bugs, security issues, or incomplete work.

## js\ui\editor.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/

## js\ui\html.js

Purpose: This file contains various HTML components used for displaying tags, notes, sections, bars, and statistics.

Key symbols:
- tag: Creates a styled tag with text, color, and optional icon.
- exTags: Generates a div containing tags based on the provided entity's muscles and systems.
- sec: Creates a section with a title and optional subtitle.
- noteBox: Creates a note box with text, color, and optional icon.
- barHtml: Creates a bar with a value, color, and optional background.
- statTile: Creates a statistics tile with a label and value.

Dependencies:
- Imports MINFO and SINFO from '../sabitler.js'.
- Imports esc from '../yardimcilar.js'.

Risks/TODOs:
- None noticed.

## js\ui\overlay.js

Purpose: This file provides functions for managing overlays, specifically sheets, dialogs, and toasts in a user interface.

Key symbols:
- `overlay`: The overlay element where sheets, dialogs, and toasts are displayed.
- `openSheet(html)`: Opens a sheet with the provided HTML content.
- `openDialog(html)`: Opens a dialog with the provided HTML content.
- `closeOverlay()`: Closes the overlay and clears its content.
- `toastEl`: The element where toasts are displayed.
- `showToast(msg, undo)`: Displays a toast with the provided message and an optional undo button.
- `hideToast()`: Hides the currently displayed toast.

Dependencies:
- `U`: An object containing various UI-related properties and methods.
- `esc`: A function for escaping HTML content.

Risks/TODOs:
- None noticed.

## js\ui\render.js

Purpose: This file contains the rendering logic for various pages in the application, including navigation and tab switching.

Key symbols:
- TABS: An array of tab names.
- NAVIC: An array of tab icons.
- PAGES: An array of functions that render the content for each tab.
- render: The main function that renders the content and navigation based on the current tab.

Dependencies:
- '../sayfalar/bugun.js': The module that contains the rendering function for the "Bugün" tab.
- '../sayfalar/denge.js': The module that contains the rendering function for the "Denge" tab.
- '../sayfalar/ozet.js': The module that contains the rendering function for the "Özet" tab.
- '../sayfalar/rekor.js': The module that contains the rendering function for the "Rekor" tab.
- '../sayfalar/program.js': The module that contains the rendering function for the "Program" tab.
- './durum-ui.js': The module that contains the U object, which holds the current tab index.

Risks/TODOs:
- None noticed.

## js\ui\tema.js

Purpose: This file contains functions related to theme preferences, including retrieving the user's preferred theme, labeling themes, applying the theme to the document, and cycling through different themes.

Key symbols:
- `themePref`: Retrieves the user's preferred theme from local storage or returns 'system' if not found.
- `themeLabel`: Returns a label for the current theme based on the user's preference.
- `applyTheme`: Applies the user's preferred theme to the document by setting the 'data-theme' attribute.
- `cycleTheme`: Cycles through the available themes ('system', 'light', 'dark') and updates the user's preference in local storage.

Dependencies:
- `localStorage`: Used to retrieve and store the user's theme preference.

Risks/TODOs:
- None noticed. The code appears to be straightforward and functional.

## js\ui\zamanlayici.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Saniye zamanlayıcısı ve tempo metronomu (Web Audio).
import {addLog,undoLast} from '../eylemler.js';
import {U} from './durum-ui.js';
import {openSheet,overlay,showToast} from './overlay.js';
import {esc} from '../yardimcilar.js';

export let soundOn=true,audioCtx=null,metroTickOn=true,metroEndVolIdx=2;
export const METRO_END_VOLS=[0,0.15,0.3,0.5],METRO_END_LBL=['Kapalı','Kısık','Normal','Yüksek'];
export function ensureAudio(){try{if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();}catch(e){}}
export function beep(freq,dur,vol){try{ensureAudio();if(!audioCtx)return;const t=audioCtx.currentTime;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=freq||660;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol||0.2,t+0.005);g.gain.exponentialRampToValueAtTime(0.0001,t+(dur||0.08));o.connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+(dur||0.08)+0.02);}catch(e){}}
export function vibrate(ms){try{if(navigator&&navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
export function openTimer(e,secs){
  secs=Math.max(1,Math.round(secs||1));let rem=secs,running=false;
  openSheet(`<div class="title-lg" style="text-align:center">${esc(e.name)}</div>
    <div class="muted small" style="text-align:center;margin-top:2px">Hedef ${secs} sn · her saniye bip, bitince uzun bip ve titreşim</div>
    <div id="tmv" style="font-size:66px;font-weight:600;text-align:center;margin:16px 0;font-variant-numeric:tabular-nums">${secs}</div>
    <div style="display:flex;gap:12px;justify-content:center;align-items:center">
      <button class="roundbtn" id="tmreset" title="Sıfırla">⟲</button>
      <button class="fill" id="tmtoggle" style="min-width:140px">▶ Başlat</button>
      <button class="roundbtn" id="tmsound" title="Ses aç/kapa">${soundOn?'🔊':'🔇'}</button></div>
    <div id="tmmsg" class="muted small" style="text-align:center;margin-top

## js\durum.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Yardımcı fonksiyonlar
import {E} from './katalog.js';
import {S} from './durum.js';
import {dOnly} from './sabitler.js';
import {render} from './ui/render.js';

export function dOnly(d){return d instanceof Date?d:(d?new Date(d):new Date());}
export function dDiff(d1,d2){return Math.abs(dOnly(d1).getTime()-dOnly(d2).getTime());}
export function dAdd(d,n){return dOnly(dOnly(d).setDate(dOnly(d).getDate()+n));}
export function dSub(d,n){return dOnly(dOnly(d).setDate(dOnly(d).getDate()-n));}
export function dAddDays(d,n){return dOnly(dOnly(d).setDate(dOnly(d).getDate()+n));}
export function dSubDays(d,n){return dOnly(dOnly(d).setDate(dOnly(d).getDate()-n));}
export function dAddWeeks(d,n){return dOnly(dOnly(d).setDate(dOnly(d).getDate()+n*7));}
export function dSubWeeks(d,n){return dOnly(dOnly(d).setDate(dOnly(d).getDate()-n*7));}
export function dAddMonths(d,n){return dOnly(dOnly(d).setMonth(dOnly(d).getMonth()+n));}
export function dSubMonths(d,n){return dOnly(dOnly(d).setMonth(dOnly(d).getMonth()-n));}
export function dAddYears(d,n){return dOnly(dOnly(d).setFullYear(dOnly(d).getFullYear()+n));}
export function dSubYears(d,n){return dOnly(dOnly(d).setFullYear(dOnly(d).getFullYear()-n));}
export function dAddHours(d,n){return dOnly(dOnly(d).setHours(dOnly(d).getHours()+n));}
export function dSubHours(d,n){return dOnly(dOnly(d).setHours(dOnly(d).getHours()-n));}
export function dAddMinutes(d,n){return dOnly(dOnly(d).setMinutes(dOnly(d).getMinutes()+n));}
export function dSubMinutes(d,n){return dOnly(dOnly(d).setMinutes(dOnly(d).getMinutes()-n));}
export function dAddSeconds(d,n){return dOnly(dOnly(d).setSeconds(dOnly(d).getSeconds()+n));}
export function dSubSeconds(d,n){return dOnly(dOnly(d).setSeconds(dOnly(d).getSeconds()-n));}
export function dAddMilliseconds(d,n){return dOnly(dOnly(d).setMilliseconds(dOnly(d).getMilliseconds()+n));}
export function dSubMilliseconds(d,n){return dOnly(dOnly(d).setMilliseconds(dOnly(d).getMilliseconds()-n));}
export function dAddWeeks(d,n){return dOnly(dOnly(d).setDate(dOnly(d).getDate()+n*7));}
export function dSubWeeks(d,n){return dOnly(dOnly(d).setDate(dOnly(d).getDate()-n*7

## js\olaylar.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Yardımcı fonksiyonlar
import {S} from './durum.js';
import {addLog,addOneoff,addDay,removeDay,removeOneoff,removeCustom,resetExercise,resetToday,setPain,setPainAction,toggleActive,toggleSignal,undoLast} from './eylemler.js';
import {oneoffTarget,target} from './mantik/program.js';
import {openLog,openPainMenu} from './sayfalar/bugun.js';
import {openGroupDetail} from './sayfalar/denge.js';
import {openDay,openMetric} from './sayfalar/ozet.js';
import {openDayPicker,openOneoffPicker} from './sayfalar/program.js';
import {openInterval,openMax} from './sayfalar/rekor.js';
import {openSettings} from './ui/ayarlar.js';
import {U} from './ui/durum-ui.js';
import {openEditor} from './ui/editor.js';
import {closeOverlay,openDialog,overlay,showToast} from './ui/overlay.js';
import {render} from './ui/render.js';
import {addMonths,dOnly,dayKey,fmt,monthStart} from './yardimcilar.js';

/* ══════════════ OLAYLAR ══════════════ */
document.body.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-nav],[data-act]');if(!el)return;
  if(el.dataset.nav!==undefined){window._sc=0;U.tab=+el.dataset.nav;render();return;}
  const act=el.dataset.act,id=el.dataset.id;window._sc=document.getElementById('content').scrollTop;
  switch(act){
    case 'settings':openSettings();break;
    case 'resettoday':openDialog(`<div class="title-md">Bugünkü veriler sıfırlansın mı?</div><div class="muted small" style="margin-top:8px">Bugün kaydettiğin setler ve işaretler silinir. Program, geçmiş, rekorlar ve ölçümler etkilenmez.</div><div style="display:flex;justify-content:flex-end;gap:6px;margin-top:18px"><button class="text" data-close>Vazgeç</button><button class="fill" id="tdo2">Bugünü sıfırla</button></div>`);overlay.querySelector('#tdo2').onclick=()=>{resetToday();closeOverlay();};break;
    case 'sig':toggleSignal(dayKey(dOnly(new Date())),el.dataset.area);break;
    case 'addset':{const e=S.ex(id),t=target(e,dOnly(new Date()))||oneoffTarget(e,dOnly(new Date()));addLog(id,t.v,e.rpe);showToast(`${e.name}: ${fmt(t.v)} ${e.unit} kaydedildi`,()=>undoLast(id));break;}
    case 'undoset':{undoLast(id);const e

## js\sabitler.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
// Sabit taksonomi (kas/sistem), gün/ay adları, ağrı seviyeleri, analiz ayarlarının varsayılanları.
// Hiçbir modüle bağımlı değildir (import eklemeyin: döngüsel yüklemede kCatalog/S hazır olmaz).
/* ══════════════ SABİTLER ══════════════ */
export const M_ORDER=['gogus','omuz','triseps','lat','ustSirt','biseps','onkol','kuadriseps','hamstring','gluteus','baldir','core','coreRot','kalcaYan'];
export const S_ORDER=['sinir','kasItme','kasCekme','kasBacak','kasGovde','tendonKol','tendonItme','tendonDiz','tendonAsil','tendonKalca','kemik','mobilite','reaktif','aerobik','anaerobik'];
export const MINFO={
  gogus:{label:'Göğüs',region:'Üst vücut: itme'},omuz:{label:'Omuz',region:'Üst vücut: itme'},triseps:{label:'Triseps',region:'Üst vücut: itme'},
  lat:{label:'Sırt (lat)',region:'Üst vücut: çekme'},ustSirt:{label:'Üst sırt / arka omuz',region:'Üst vücut: çekme'},biseps:{label:'Biseps',region:'Üst vücut: çekme'},onkol:{label:'Ön kol / kavrama',region:'Üst vücut: çekme'},
  kuadriseps:{label:'Kuadriseps',region:'Alt vücut'},hamstring:{label:'Hamstring',region:'Alt vücut'},gluteus:{label:'Glüte',region:'Alt vücut'},baldir:{label:'Baldır / Aşil',region:'Alt vücut'},kalcaYan:{label:'Kalça yan / adduktör',region:'Alt vücut'},
  core:{label:'Core (bastırma)',region:'Gövde'},coreRot:{label:'Core (rotasyon / yan)',region:'Gövde'},
};
export const SINFO={
  sinir:{label:'Sinir sistemi',desc:'Koordinasyon, motor ünite devşirme, hız',hours:48,color:'#8e6cf0',icon:'⚡'},
  kasItme:{label:'İtme kasları',desc:'Göğüs, omuz, triseps (kesit/kuvvet)',hours:48,color:'#4a90e2',icon:'🏋️'},
  kasCekme:{label:'Çekme kasları',desc:'Sırt, biseps, ön kol (kesit/kuvvet

## js\mantik\analiz.js

Purpose: one or two sentences on what this file does.
- Key symbols: the main functions/classes/exports and what each does (short bullet list).
- Dependencies: notable imports/external calls.
- Risks/TODOs: anything that looks like a bug, security issue, or incomplete work. Write "None noticed" if nothing stands out.

Code:
```
import {S,load} from '../durum.js';
import {M_ORDER,S_ORDER} from '../sabitler.js';
import {dOnly,dayKey,dt} from '../yardimcilar.js';

export function plannedSets(d){const c=S.cfg;const y=d.getFullYear();const mo=d.getMonth();
  const plan=c.plan;const p=plan[y]?.[mo];if(!p)return 0;
  const today=dOnly(d);let n=0;
  for(let dn=1;dn<=new Date(y,mo+1,0).getDate();dn++){const dd=new Date(y,mo,dn);if(dd>today)break;n+=p[dayKey(dd)];}
  return n;}
export function doneSetsOn(d){const c=S.cfg;const y=d.getFullYear();const mo=d.getMonth();
  const today=dOnly(d);let n=0;
  for(const l of S.logs){const d=dt(l);if(d.getFullYear()!==y||d.getMonth()!==mo)continue;if(d>today)break;n+=l.v;}
  return n;}
export function doneSets(d){const c=S.cfg;const y=d.getFullYear();const mo=d.getMonth();
  const today=dOnly(d);let n=0;
  for(const l of S.logs){const d=dt(l);if(d.getFullYear()!==y||d.getMonth()!==mo)continue;if(d>today)break;n+=l.v;}
  return n;}
export function doneSetsByUnit(d){const c=S.cfg;const y=d.getFullYear();const mo=d.getMonth();
  const today=dOnly(d);const r={};for(const u of M_ORDER)r[u]=0;
  for(const l of S.logs){const d=dt(l);if(d.getFullYear()!==y||d.getMonth()!==mo)continue;if(d>today)break;r[l.u]+=l.v;}
  return r;}
export function doneSetsByEx(d){const c=S.cfg;const y=d.getFullYear();const mo=d.getMonth();
  const today=dOnly(d);const r={};for(const e of S_ORDER)r[e]=0;
  for(const l of S.logs){const d=dt(l);if(d.getFullYear()!==y||d.getMonth()!==mo)continue;if(d>today)break;r[l.e]+=l.v;}
  return r;}
export function doneSetsByMuscle(d){const c=S.cfg;const y=d.getFullYear();const mo=d.getMonth();
  const today=dOnly(d);const r={};for(const m of M_ORDER)r[m]=0;
  for(const l of S.logs){const d=dt(l);if(d.getFullYear()!==y||d.getMonth()!==mo)continue;if(d>today)break;const e=S.ex(l.e);if(!e)continue;for(const m in e.muscles)r[m]+=e.muscles[m];}
  return r;}
export function doneSetsBySystem(d){const c=S.cfg;const y=d.getFullYear();const mo=d.getMonth();
  const today=dOnly(d);const r={};for(const s of S_ORDER)r

