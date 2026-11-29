// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (c) 2026 Rizet Ngan
// Extracted learning and review algorithms.
export function createLearningEngine(pack, options = {}) {
  const WORDS = pack.words, THEMES = pack.themes;
  const BYWORD = Object.assign(Object.create(null),Object.fromEntries(WORDS.map(w => [w.w, w])));
  const BYTHEME = Object.assign(Object.create(null),Object.fromEntries(THEMES.map(t => [t.id, t])));
  const KEY = options.storageKey || "vocab-garden-public-v1";
  let localStorage;try{localStorage=options.storage ?? globalThis.localStorage}catch{localStorage=undefined}
  let storageWorks = true;
  let state = {version:1, records:Object.create(null), themeChoice:THEMES[0]?.id, themeMode:"fixed", shuffleSeed:18731, active:null};
  try { const old=JSON.parse(localStorage?.getItem(KEY)||"null"); if(old?.version===1) state={...state,...old,records:Object.assign(Object.create(null),safeRecs(old.records))}; } catch { storageWorks=false; }
function day(){let d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}

function addDays(input,n){const d=new Date(input+'T12:00:00');d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}

function safeRecs(recs){let out=Object.create(null);if(!recs||typeof recs!=='object')return out;for(let [word,r] of Object.entries(recs)){if(!BYWORD[word]||!r||typeof r!=='object')continue;out[word]={...r,stage:Math.min(3,Math.max(0,Number(r.stage)||0)),errors:Math.max(0,Number(r.errors)||0),tries:Math.max(0,Number(r.tries)||0),correct:Math.max(0,Number(r.correct)||0),assisted:Math.max(0,Number(r.assisted)||0)}}return out}

function save(){state.lastSaved=Date.now();try{localStorage.setItem(KEY,JSON.stringify(state));storageWorks=true;return true}catch(err){storageWorks=false;return false}}

function R(w){return state.records[w]||null}

function editR(w){if(!BYWORD[w])throw new Error('Unknown vocabulary word');if(!state.records[w])state.records[w]={stage:0,recognized:false,seenDay:null,due:null,lastDay:null,lastSuccessDay:null,cleanDays:0,errors:0,meaningErrors:0,tries:0,correct:0,assisted:0,needsWork:false};return state.records[w]}

function stage(w){return R(w)?.stage||0}

function statusName(w){const r=R(w);if(!r?.seenDay)return'未学习';if(r.needsWork)return'待加强';return ['未学习','初步认识','可独立拼写','稳定掌握'][r.stage]||'初步认识'}

function stats(){const s={seen:0,known:0,stable:0,work:0,due:0};for(let w of WORDS){let r=R(w.w);if(r?.seenDay)s.seen++;if(r?.stage>=2)s.known++;if(r?.stage===3)s.stable++;if(r?.needsWork)s.work++;if(r?.due&&r.due<=day())s.due++}return s}

function markSeen(w,recognized=false){let r=editR(w);r.seenDay??=day();r.lastDay=day();r.stage=Math.max(r.stage,1);if(recognized)r.recognized=true;if(!r.due)r.due=addDays(day(),1);save()}

function markMeaningMiss(w){const r=editR(w);r.meaningErrors=(r.meaningErrors||0)+1;markSeen(w,false)}

function markClean(w){const r=editR(w),t=day();r.seenDay??=t;r.lastDay=t;r.recognized=true;r.tries++;r.correct++;r.needsWork=false;if(r.lastSuccessDay!==t){r.cleanDays=(Number(r.cleanDays)||Number(r.reps)||0)+1;r.lastSuccessDay=t}r.stage=r.cleanDays>=3?3:2;const gap=[0,1,3,7,14,30,45][Math.min(r.cleanDays,6)]||45;r.due=addDays(t,gap);save()}

function markPractice(w,wrong=true){const r=editR(w);r.seenDay??=day();r.lastDay=day();r.tries++;if(wrong)r.errors++;else r.assisted++;r.stage=1;r.cleanDays=0;r.reps=0;r.lastSuccessDay=null;r.needsWork=true;r.due=addDays(day(),1);save()}

function markSkip(w){let r=editR(w);r.seenDay??=day();r.lastDay=day();r.needsWork=true;r.stage=1;r.cleanDays=0;r.reps=0;r.lastSuccessDay=null;r.skipped=(r.skipped||0)+1;r.due=addDays(day(),1);save()}

function markAssistedSpelling(w){const r=editR(w);r.tries++;r.correct++;r.assisted++;r.seenDay??=day();r.lastDay=day();if(r.stage<1)r.stage=1;r.needsWork=true;r.due=addDays(day(),1);save()}

function reviewPriority(a,b){const ra=R(a.w)||{},rb=R(b.w)||{};const tier=r=>{const overdue=!!r.due&&r.due<day();return r.needsWork&&overdue?0:overdue?1:r.needsWork?2:3};return tier(ra)-tier(rb)||String(ra.due||'9999-99-99').localeCompare(String(rb.due||'9999-99-99'))}

function dueWords(){return WORDS.filter(w=>{const r=R(w.w);return r?.due&&r.due<=day()}).sort(reviewPriority)}

function reviewCandidates(){return WORDS.filter(w=>{const r=R(w.w);return r?.seenDay&&((r.due&&r.due<=day())||r.needsWork)}).sort(reviewPriority)}

function activeTheme(){const chosen=state.themeChoice||THEMES[0]?.id;if(WORDS.some(w=>w.theme===chosen&&!R(w.w)?.seenDay))return chosen;return THEMES.find(t=>WORDS.some(w=>w.theme===t.id&&!R(w.w)?.seenDay))?.id||chosen}

function availableNew(exclude){return WORDS.filter(w=>!R(w.w)?.seenDay&&!exclude?.has(w.w))}

function groupSelection(limit,exclude=new Set(),startGroup=0){
 let available=availableNew(exclude),groups=[],last='',seed=Number(state.shuffleSeed)||18731;
 while(available.length&&groups.reduce((n,g)=>n+g.length,0)<limit){
  const candidates=THEMES.filter(t=>available.some(w=>w.theme===t.id));
  if(!candidates.length)break;
  let theme;
  if(state.themeMode==='random'){
    const options=candidates.filter(t=>t.id!==last);
    const list=options.length?options:candidates;
    const hash=Math.abs(Math.sin(seed+(startGroup+groups.length+1)*34.277)*100000);
    theme=list[Math.floor(hash)%list.length]?.id;
  }else{
    const chosen=state.themeChoice||THEMES[0]?.id;
    theme=candidates.some(t=>t.id===chosen)?chosen:candidates[0].id;
  }
  let pool=available.filter(w=>w.theme===theme);if(state.active?.previewingRecommendation&&state.themeMode!=='random'&&pool.length>1){const offset=Math.abs(Math.floor(Math.sin(seed+(startGroup+groups.length+1)*91.73)*100000))%pool.length;pool=pool.slice(offset).concat(pool.slice(0,offset))}const group=pool.slice(0,Math.min(4,limit-groups.reduce((n,g)=>n+g.length,0)));
  if(!group.length)break;
  groups.push(group);last=theme;const ids=new Set(group.map(w=>w.w));available=available.filter(w=>!ids.has(w.w));
 }
 return groups;
}

function themeInfo(id){return BYTHEME[id]?.title||'未命名主题'}

function reviewPhase(w){const r=R(w.w)||{};if(!r.seenDay||!r.recognized||Number(r.stage||0)<2||r.needsWork)return'concept';return'meaning-review'}

function makeQueue(reviews,fresh,groupLists){
 const q=[],groups=groupLists||Array.from({length:Math.ceil(fresh.length/4)},(_,i)=>fresh.slice(i*4,i*4+4));
 // Each new word closes its own concept→cloze→active-recall loop; each group then offers optional full-word dictation.
groups.forEach((grp,i)=>{const group=i+1;for(const w of grp){q.push({kind:'intro',w:w.w,phase:'concept',flowV149:true,group,stage17Loop:true});q.push({kind:'recall',w:w.w,phase:'spell',draft:'',attempts:[],group,stage17Loop:true})}if(grp.length){const words=grp.map(w=>w.w);q.push({kind:'dictation-gate',group,words});for(const w of grp)q.push({kind:'dictation',w:w.w,phase:'spell',draft:'',attempts:[],group,fullWordDictation:true})}});
 const reviewGroups=Array.from({length:Math.ceil(reviews.length/4)},(_,i)=>reviews.slice(i*4,i*4+4));
 reviewGroups.forEach((grp,i)=>{const group=groups.length+i+1;for(const w of grp)q.push({kind:'review',reviewStep:'meaning',w:w.w,phase:reviewPhase(w),draft:'',attempts:[],group});for(const w of grp)q.push({kind:'review',reviewStep:'spelling',w:w.w,phase:'spell',draft:'',attempts:[],group})});return q;
}
  function setSession(active){state.active=structuredClone(active);save()}
  function setTheme(id){if(!BYTHEME[id]&&id!=="random")return;state.themeMode=id==="random"?"random":"fixed";if(id!=="random")state.themeChoice=id;save()}
  function replaceRecords(records){state.records=safeRecs(records);state.active=null;save()}
  return { setSession, setTheme, replaceRecords, day, addDays, safeRecs, save, R, editR, stage, statusName, stats, markSeen, markMeaningMiss, markClean, markPractice, markSkip, markAssistedSpelling, reviewPriority, dueWords, reviewCandidates, activeTheme, availableNew, groupSelection, themeInfo, reviewPhase, makeQueue, getState:()=>structuredClone(state), storageAvailable:()=>storageWorks };
}
