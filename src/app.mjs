// SPDX-License-Identifier: GPL-3.0-or-later
import {createLearningEngine} from './core/learning-engine.mjs';
import {validatePack,packKey} from './core/pack.mjs';
import {E,stage17ClozeMask,stage17ClozeAssemble,stage17SpellingEntry,syncLetterEntry} from './learning/spelling.mjs';
import {scene} from './interactions/scene.mjs';
import {atlasThumb,hasAtelierArt} from './interactions/atelier-art.mjs';
import {showcaseWords,workflowWords,showcaseLabel,hasShowcase,showcaseMarkup,mountShowcase,completeShowcase} from './interactions/showcase.mjs';
const params=new URLSearchParams(location.search);const mode=params.get('demo');const isDemo=mode==='workflow'||mode==='gallery';
const memoryStorage=(()=>{const m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v)}})();
const $=id=>document.getElementById(id), host=$('app-content');
const load=async url=>{const r=await fetch(url);if(!r.ok)throw Error('无法加载词库');return r.json()};
let pack,engine,key,session,page='today',selectedWord=null,filter='',theme='all',toastTimer,demo,configs={},preview=false,assets={},legacyKey=null,galleryWord=showcaseWords.includes(params.get('word'))?params.get('word'):'pour',galleryState={},galleryDone=false,homeState={},homeDone=false;
// The previous public pack keyed progress by full content. Keep that release's record key readable.
const previousPublicKey='vocab-garden-public-v1-demo-en-zh-df43797155877090fa953316';
const atlasWords=showcaseWords;
const folio=w=>String(atlasWords.indexOf(w)+1).padStart(2,'0');
const btn=(label,act,kind='main',attrs='')=>'<button type="button" class="btn btn-'+kind+'" data-act="'+act+'" '+attrs+'>'+label+'</button>';
const speaker='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Zm12 0a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const pronunciation=(w)=>btn(speaker,'speak','outline','data-txt="'+E(w)+'" aria-label="朗读 '+E(w)+'"');
const sentence=(txt,w)=>{const at=txt.toLowerCase().indexOf(w.toLowerCase());return at<0?E(txt):E(txt.slice(0,at))+'<mark>'+E(txt.slice(at,at+w.length))+'</mark>'+E(txt.slice(at+w.length))};
const title=(tag,h,sub='')=>'<div class="task-lead"><span class="step-eyebrow">'+tag+'</span><h1>'+h+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div>';
const word=()=>pack.words.find(w=>w.w===task()?.w),task=()=>session?.queue[session.index];
const pct=(n,d)=>d?Math.round(100*n/d):0;
function toast(s){$('toast').textContent=s;$('toast').classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.add('hidden'),2600)}
function persist(){engine.setSession(session);if(!engine.storageAvailable())toast('本地存储不可用，请导出学习记录')}
async function usePack(raw){const valid=validatePack(raw),nextKey=await packKey(valid),nextEngine=createLearningEngine(valid,isDemo?{storageKey:'vocab-garden-showcase',storage:memoryStorage}:{storageKey:nextKey});pack=valid;key=nextKey;engine=nextEngine;session=engine.getState().active;filter='';theme='all';selectedWord=null;preview=false;page=mode==='gallery'?'gallery':mode==='workflow'?'workflow':'today';if(!isDemo){try{localStorage.setItem('vocab-garden-public-active-pack-v1',JSON.stringify(valid))}catch{}}render()}
function speak(txt){if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){toast('当前浏览器不支持英语朗读');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='en-US';u.rate=.83;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('朗读不可用，请检查系统语音')};speechSynthesis.speak(u)}
function plan(){const reviews=engine.dueWords().slice(0,9),groups=engine.groupSelection(engine.dueWords().length>9?4:8,new Set(reviews.map(w=>w.w)));return{reviews,groups}}
function nav(){
 const ids=['side-nav','mobile-nav'];
 const stats=engine.stats();
 const done=session&&!session.finished?page==='study'?session.index:stats.seen:stats.seen;
 const total=page==='study'?session.queue.length:pack.words.length;
 $('header-progress').innerHTML='<a class="atelier-meter" href="'+(isDemo?'./':'#progress')+'" '+(isDemo?'':'data-act="page" data-page="growth"')+' aria-label="学习进度 '+done+' / '+total+'"><i style="--meter:'+pct(done,total)+'%" aria-hidden="true"></i><small>'+done+' / '+total+'</small></a>';
 if(isDemo){for(const id of ids)$(id).innerHTML='<a href="?demo=workflow" '+(mode==='workflow'?'aria-current="page"':'')+'>学习流程</a><a href="?demo=gallery" '+(mode==='gallery'?'aria-current="page"':'')+'>互动展厅</a><a href="./">正式应用</a>';return}
 const items=[['today','学习','page'],['explore','词鉴','page'],['review','复习','start-review'],['growth','进度','page']];
 for(const id of ids)$(id).innerHTML=items.map(([p,n,act])=>'<button type="button" class="'+(page===p?'active':'')+'" data-act="'+act+'" data-page="'+p+'" '+(page===p?'aria-current="page"':'')+'>'+n+'</button>').join('');
}
function home(){
 const p=plan(),fresh=p.groups.flat(),s=engine.getState(),has=session&&!session.finished;
 const nativePack=key===demo.key;
 const plate=nativePack?`<section class="atlas-feature" aria-labelledby="atlas-feature-title">
   <header class="atlas-plate-label"><span>FIG. 01 <span class="atlas-dot">·</span> SPACE & POSITION</span><span>互动标本</span></header>
   <div class="atelier-wordplate"><div class="atlas-feature-word"><h2 id="atlas-feature-title" lang="en">below</h2>${pronunciation('below')}<span>在……下方</span></div><p lang="en">The shoes are <mark>below</mark> the shelf.</p></div>
   ${showcaseMarkup('below',assets,homeState,homeDone)}
   <div class="atlas-plate-footer">${homeDone?btn('重放场景','home-reset','quiet'):'<span>动手试一试</span>'}<a href="?demo=gallery&amp;word=below">浏览八个场景 <span aria-hidden="true">↗</span></a></div>
 </section>`:`<section class="atlas-feature atlas-pack"><span class="atlas-kicker">YOUR COLLECTION · 当前词库</span><h2>${E(pack.title)}</h2><p>在自己的词库里逐个认识、拼写和复习。</p>${btn('浏览词库 →','page','outline','data-page="explore"')}</section>`;
 return `<div class="atlas-home">
   <div class="atlas-hero">
     <section class="atlas-intro">
       <p class="atlas-kicker"><span aria-hidden="true"></span> WORD ATLAS / 互动词义图鉴</p>
       <h1>动手试一试，<br>记住一个词。</h1>
       <p class="atlas-intro-copy">先在场景里理解词义，再听发音、练拼写。学过的单词会在合适的时候回来。</p>
       <div class="atlas-launch"><label class="vg-theme atlas-theme">学习主题<select id="theme-choice">${pack.themes.map(t=>'<option value="'+E(t.id)+'" '+(s.themeMode!=='random'&&s.themeChoice===t.id?'selected':'')+'>'+E(t.title)+'</option>').join('')}<option value="random" ${s.themeMode==='random'?'selected':''}>随机主题</option></select></label>
       <div class="atlas-home-actions">${btn(has?'继续上次学习 →':'开始今日学习 →',has?'resume':'start')}${session?.pending?.length?btn('继续延迟默写（'+session.pending.length+' 词）','pending','outline'):''}</div></div>
     </section>
     ${plate}
     <div class="atlas-study-plan" aria-label="今日学习建议"><button type="button" data-act="start-new"><strong>${fresh.length}</strong><span>建议新词</span><small>只学新词 ↗</small></button><button type="button" data-act="start-review"><strong>${p.reviews.length}</strong><span>建议复习</span><small>只复习 ↗</small></button><span class="atlas-plan-total"><strong>${pack.words.length}</strong><span>词库词汇</span><small>进度本地保存</small></span></div>
   </div>
   ${nativePack?`<section class="atlas-index" aria-labelledby="atlas-index-title"><div class="atlas-index-head"><div><div class="atlas-kicker">SCENE INDEX / 互动目录</div><h2 id="atlas-index-title">八个词，八种动作。</h2></div><a href="?demo=workflow">试用完整学习流程 ↗</a></div><div class="atlas-index-grid">${atlasWords.map(id=>`<a href="?demo=gallery&amp;word=${id}">${atlasThumb(id)}<span>${folio(id)}</span><strong lang="en">${id}</strong><small>${E(showcaseLabel(id))}</small><svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M6 4h6v6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`).join('')}</div></section>`:'<div class="vg-demo-links"><a href="?demo=workflow">学习流程演示</a><a href="?demo=gallery">浏览八个互动场景</a></div>'}
 </div>`
}
function start(mode,id){if(session&&!session.finished&&!confirm('开始新学习会替换当前未完成队列，已保存的掌握记录保留。继续？'))return;let p=plan();if(mode==='workflow')p={reviews:[],groups:[workflowWords.map(id=>pack.words.find(w=>w.w===id))]};if(mode==='new')p={reviews:[],groups:p.groups};if(mode==='review')p={reviews:engine.reviewCandidates().slice(0,12),groups:[]};if(mode==='single'){const single=pack.words.find(w=>w.w===id);if(!single)return;p={reviews:[],groups:[[single]]}}const queue=engine.makeQueue(p.reviews,p.groups.flat(),p.groups);if(!queue.length){toast('目前没有待学习的单词');return}const pending=session?.pending||[];session={queue,index:0,started:Date.now(),clean:0,missed:[],pending,finished:false};page='study';persist();render()}
function advance(){session.index++;if(session.index>=session.queue.length){session.finished=true;page='study'}persist();render()}
function configuration(w){if(pack.id===demo.id&&key===demo.key&&configs[w.w])return configs[w.w];const distractors=[...new Set(pack.words.filter(x=>x.zh!==w.zh).map(x=>x.zh))].slice(0,2);const a=(w.number||1)%(distractors.length+1);distractors.splice(a,0,w.zh);return {kind:'text',prompt:'读一读例句，选择正确的词义。',options:distractors,answer:a}}
function concept(t,w){
 const c=configuration(w);
 if((isDemo||key===demo.key)&&hasShowcase(w.w,assets))return `<section class="atlas-lesson${hasAtelierArt(w.w)?' atelier-object-lesson':''}">
   <header class="atlas-lesson-head"><div class="atlas-kicker">FIG. ${folio(w.w)} <span class="atlas-dot">·</span> ${E(showcaseLabel(w.w))}</div>
   <div class="atlas-lesson-word"><h1 lang="en">${E(w.w)}</h1>${pronunciation(w.w)}<span>${E(w.ipa)}</span></div><p class="atelier-definition">${E(w.zh)}</p><p class="atelier-sentence" lang="en">${sentence(w.ex,w.w)}</p></header>
   ${showcaseMarkup(w.w,assets,t.showcase||{},t.done)}
   <details class="atlas-example"><summary>例句与释义</summary><p lang="en">${E(w.ex)}</p><p>${E(w.cn)} · ${E(w.zh)}</p></details>
 </section>`;
 return '<div class="concept-word-banner"><strong>'+E(w.w)+'</strong>'+btn('♫','speak','outline','data-txt="'+E(w.w)+'" aria-label="朗读单词"')+'</div>'+title('理解意思',E(c.prompt),E(w.ex))+scene(c,t.selected,t.done)+'<p class="vg-feedback" role="status">'+(t.done?E(w.zh)+' · '+E(w.cn):t.selected!==undefined?'再试一次，看看例句里的线索。':'')+'</p>'
}
function phonics(w){return title('认识英文',E(w.w),E(w.zh)+' · '+E(w.ipa))+'<div class="vg-controls">'+btn('♫ 听整词','speak','outline','data-txt="'+E(w.w)+'"')+btn('♫ 听例句','speak','outline','data-txt="'+E(w.ex)+'"')+'</div><div class="vg-phonics" aria-label="拼写分块">'+w.blocks.map(x=>'<span>'+E(x)+'</span>').join('')+'</div><p class="vg-muted">拼写分块参考 · 整词语音由浏览器提供</p><div class="ordinary-meaning"><p>'+E(w.ex)+'</p><p>'+E(w.cn)+'</p></div>'}
function spell(t,w){const full=t.kind!=='recall',mask=stage17ClozeMask(w.w,full);return title(full?'整词默写':'听音补全',E(w.zh),full?'听一听，写出整个单词。':'听一听，补上缺少的字母。')+'<div class="vg-controls">'+btn('♫ 再听一遍','speak','outline','data-txt="'+E(w.w)+'"')+'</div>'+stage17SpellingEntry('spell-input',w.w,t.draft||'',full).replace('class="v18-real-input"','class="v18-real-input vg-spell-input"')+'<p class="vg-feedback" role="status">'+(t.showHint?E('拼写参考：'+w.w):t.feedback?E(t.feedback):'')+'</p>'}
function study(){if(!session)return home();if(session.finished)return '<div class="session-shell"><div class="studycard complete-card"><div class="complete-mark">✓</div><h1>这一轮学习完成了。</h1><div class="complete-stats"><div><strong>'+session.clean+'</strong><span>独立整词拼对</span></div><div><strong>'+new Set(session.missed).size+'</strong><span>需要再巩固</span></div></div><div class="task-actions">'+(isDemo?(session.pending?.length?btn('继续延迟默写','pending'):'')+btn('重新体验','workflow-reset')+'<a class="btn btn-outline" href="?demo=gallery">互动展厅</a>':btn('返回首页','leave')+btn('我的进步','page','outline','data-page="growth"'))+'</div></div></div>';const t=task(),w=word();if(!t)return home();let body='',actions='';const isScene=!preview&&['concept','meaning-review'].includes(t.phase)&&(isDemo||key===demo.key)&&hasShowcase(w?.w,assets);if(preview){const prior=session.queue[session.index-1],prevWord=pack.words.find(x=>x.w===prior?.w);body=prevWord?phonics(prevWord):title('上一任务','上一组学习已完成。');actions=btn('返回当前任务 →','back-preview');}else
if(t.kind==='dictation-gate'){body=title('GROUP REVIEW','这一组学完了。','这组 '+t.words.length+' 个词，准备好后可以整词默写。');actions=btn('现在默写','next')+btn('稍后默写','defer','outline')}
else if(t.phase==='concept'||t.phase==='meaning-review'){body=concept(t,w);actions=t.done?btn(t.kind==='review'?'继续复习 →':'认识英文 →','concept-next'):btn('看看示范','example','outline')+btn('这次先继续','skip','quiet')}
else if(t.phase==='bridge'){body=phonics(w);actions=btn('开始补全单词 →','next')}
else if(t.phase==='result'){body=title(t.outcome==='clean'?'独立完成':'练习完成',E(w.w),E(w.zh))+'<div class="vg-controls">'+btn('♫ 听单词','speak','outline','data-txt="'+E(w.w)+'"')+'</div>';actions=btn(t.kind==='recall'?'遮住英文，主动回想 →':'下一个 →',t.kind==='recall'?'recall':'next')}
else if(t.phase==='recall'){body=title('主动回想',E(w.zh),t.revealed?'回想答案：':'先在心里回想完整英文单词。')+(t.revealed?'<div class="word-focus"><h1>'+E(w.w)+'</h1></div>':'');actions=btn(t.revealed?'下一个 →':'揭晓英文',t.revealed?'next':'recall-reveal')}
else {body=spell(t,w);actions=btn('检查拼写','submit')+btn(t.showHint?'隐藏提示':'查看提示','hint','outline')+btn('这次先继续','skip','quiet')}
return '<div class="session-shell v16-study v18-study vg-study'+(isScene?' atlas-scene-study':'')+'"><div class="studybar v18-topbar">'+btn('退出学习','leave','quiet')+'<span class="micro">步骤 '+(session.index+1)+' / '+session.queue.length+'</span></div><div class="v149-overall-track"><i style="width:'+pct(session.index,session.queue.length)+'%"></i></div><div class="studycard v16-card vg-card"><div class="v16-head"><span class="pill">第 '+t.group+' 组</span><span class="v16-stage">'+(t.kind==='review'?'到期复习':'词汇学习')+'</span></div><div class="v18-task-scroll"><div class="unified-pane">'+body+'</div></div></div><div class="v18-action-dock"><div class="v18-main-actions">'+(!preview&&session.index>0?btn('← 上一步','back','outline'):'')+actions+'</div></div></div>'}
function explore(){const words=pack.words.filter(w=>(theme==='all'||w.theme===theme)&&(w.w.includes(filter.toLowerCase())||w.zh.includes(filter)));return '<div class="editorial-page"><div class="pagehead"><div class="eyebrow">EXPLORE / '+pack.words.length+' WORDS</div><h1>发现更多单词。</h1></div><input class="vg-search" id="search" aria-label="搜索单词" placeholder="搜索英文或中文" value="'+E(filter)+'"><label class="vg-theme">主题<select id="filter-theme"><option value="all">全部主题</option>'+pack.themes.map(t=>'<option value="'+E(t.id)+'" '+(theme===t.id?'selected':'')+'>'+E(t.title)+'</option>').join('')+'</select></label>'+(selectedWord?detail(): '')+'<div class="wordgrid vg-word-grid">'+words.map(w=>'<button class="word-tile" data-act="word" data-word="'+E(w.w)+'">'+(key===demo.key?atlasThumb(w.w):'')+'<strong>'+E(w.w)+'</strong><span>'+E(w.zh)+'</span><small>'+E(engine.statusName(w.w))+'</small></button>').join('')+'</div></div>'}
function detail(){const w=pack.words.find(w=>w.w===selectedWord);return w?'<section class="vg-drawer">'+phonics(w)+'<div class="actions">'+btn('练习这个词','single','main','data-word="'+E(w.w)+'"')+btn('关闭','close','outline')+'</div></section>':''}
function growth(){const s=engine.stats();return '<div class="editorial-page growth-page"><div class="pagehead"><div class="eyebrow">YOUR PROGRESS</div><h1>每个单词，<br>都算进步。</h1></div><div class="growth-overview"><div class="growth-feature"><span class="small-label">WORDS YOU CAN SPELL</span><div class="atelier-ring" style="--meter:'+pct(s.known,pack.words.length)+'%"><strong>'+pct(s.known,pack.words.length)+'%</strong></div><p>'+s.known+' 个单词已经能独立拼写</p></div><div class="growth-side"><div><span>跨天稳定掌握</span><strong>'+s.stable+'</strong></div><div><span>待加强</span><strong>'+s.work+'</strong></div><div><span>已经接触</span><strong>'+s.seen+' / '+pack.words.length+'</strong></div></div></div><section class="panel section"><h2>数据与词库</h2><p class="vg-status">'+E(pack.title===demo?.title?pack.title.replace("Vocab Garden","Interactive English Vocabulary"):pack.title)+' · '+(engine.storageAvailable()?'本地存储可用':'本地存储不可用')+'</p><div class="actions">'+btn('导出学习记录','export')+btn('导入学习记录','import','outline')+btn('导入自定义词库','pack','outline')+btn('恢复示例词库','demo','outline')+btn('清空当前词库进度','reset','outline')+'</div></section></div>'}
function workflow(){return '<section class="vg-demo-hero"><div class="eyebrow">WORKFLOW DEMO</div><h1>从操作，到记住。</h1><p>体验3个单词的完整学习闭环，演示记录与正式应用隔离。</p><div class="vg-demo-cards">'+workflowWords.map(w=>'<div>'+atlasThumb(w)+'<strong>'+w+'</strong><span>'+E(showcaseLabel(w))+'</span></div>').join('')+'</div><div class="actions">'+btn('开始演示 →','workflow-start')+'<a class="btn btn-outline" href="?demo=gallery">自由体验8个互动</a></div></section>'}
function gallery(){
 const w=pack.words.find(x=>x.w===galleryWord);
 return `<section class="vg-gallery atlas-gallery">
   <div class="atlas-kicker">WORD ATLAS / 互动词义图鉴</div><h1>用动作理解单词。</h1>

   <div class="vg-gallery-card atlas-gallery-card"><div class="atlas-gallery-meta"><p class="atlas-kicker">FIG. ${folio(galleryWord)} <span class="atlas-dot">·</span> ${E(showcaseLabel(galleryWord))}</p><div class="atelier-gallery-heading"><h2 lang="en">${galleryWord}</h2>${pronunciation(galleryWord)}</div><p class="atlas-gallery-meaning">${E(w.zh)} <span>${E(w.ipa)}</span></p>
   <p lang="en" class="atlas-gallery-example">${sentence(w.ex,galleryWord)}</p>
   <div class="vg-gallery-actions">${btn('重新体验','gallery-reset','quiet')}<a class="btn btn-main" href="?demo=workflow">完整学习流程 →</a></div></div>
   ${showcaseMarkup(galleryWord,assets,galleryState,galleryDone)}</div>
   <nav class="vg-gallery-tabs atlas-gallery-tabs" aria-label="选择互动单词">${atlasWords.map(id=>`<button data-act="gallery-select" data-word="${id}" aria-pressed="${id===galleryWord}">${atlasThumb(id)}<span>${folio(id)}</span><strong lang="en">${id}</strong></button>`).join('')}</nav>
 </section>`
}
function render(){
 nav();
 document.body.classList.toggle('in-session',page==='study');
 document.body.dataset.atelierPage=page;
 host.innerHTML=page==='study'?study():page==='workflow'?workflow():page==='gallery'?gallery():page==='explore'?explore():page==='growth'?growth():home();
 const el=host.querySelector('[data-showcase]');if(!el)return;
 if(page==='today'){mountShowcase(el,'below',assets,homeState,homeDone,(state,done)=>{homeState=state;homeDone=done;const footer=host.querySelector('.atlas-plate-footer');if(done)footer.firstElementChild.outerHTML=btn('重放场景','home-reset','quiet')});return}
 if(page==='gallery'){mountShowcase(el,galleryWord,assets,galleryState,galleryDone,(state,done)=>{galleryState=state;galleryDone=done});return}
 const t=task(),w=word();if(!t||!w)return;
 t.showcase||={};mountShowcase(el,w.w,assets,t.showcase,t.done,(state,done)=>{t.showcase=state;if(done){t.done=true;engine.markSeen(w.w,true);const actions=host.querySelector('.v18-main-actions');if(actions)actions.innerHTML=(session.index>0?btn('← 上一步','back','outline'):'')+btn(t.kind==='review'?'继续复习 →':'认识英文 →','concept-next')}persist()})
}
function outcome(t,w,correct){if(correct){if(t.kind!=='recall'&&!t.hinted&&!t.wrong){engine.markClean(w.w);session.clean++;t.outcome='clean'}else{if(t.hinted||t.wrong){engine.markAssistedSpelling(w.w);session.missed.push(w.w)}else engine.markSeen(w.w,true);t.outcome='assisted'}}else{engine.markSkip(w.w);session.missed.push(w.w);t.outcome='deferred'}t.phase='result';persist();render()}
function submit(){const t=task(),w=word();if(!t||!w||t.phase!=='spell')return;const mask=stage17ClozeMask(w.w,t.kind!=='recall'),value=$('spell-input')?.value.toLowerCase().replace(/[^a-z]/g,'')||'';t.draft=value;if(value.length!==mask.blanks.length){t.feedback='请先补全所有空格。';persist();render();return}if(stage17ClozeAssemble(mask,value)===w.w)outcome(t,w,true);else{t.wrong=true;t.feedback='还有字母不正确，再听一次试试看。';engine.markPractice(w.w);session.missed.push(w.w);persist();render();$('spell-input')?.focus()}}
function backup(){const data={app:'vocab-garden',version:1,packKey:key,records:engine.getState().records};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='interactive-english-vocabulary-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
document.addEventListener('click',async ev=>{const n=ev.target.closest('[data-act]');if(!n)return;if(n.closest('.atelier-menu'))n.closest('.atelier-menu').open=false;const a=n.dataset.act,t=task(),w=word();switch(a){
case 'workflow-start':if(session&&!session.finished){page='study';render()}else start('workflow');break;case 'workflow-reset':session=null;engine.replaceRecords({});page='workflow';render();break;case 'gallery-select':galleryWord=n.dataset.word;galleryState={};galleryDone=false;{const url=new URL(location.href);url.searchParams.set('word',galleryWord);history.replaceState(null,'',url)}render();host.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});host.querySelector('.atlas-gallery-card')?.scrollIntoView({block:'nearest'});break;case 'gallery-reset':galleryState={};galleryDone=false;render();host.querySelector('[data-act="gallery-reset"]')?.focus();break;case 'home-reset':homeState={};homeDone=false;render();host.querySelector('[data-showcase-help]')?.focus({preventScroll:true});break;case 'page':preview=false;page=isDemo?(mode==='gallery'?'gallery':'workflow'):n.dataset.page;render();break;case 'start':start('daily');break;case 'start-new':start('new');break;case 'start-review':start('review');break;case 'single':start('single',n.dataset.word);break;case 'resume':page='study';render();break;case 'leave':preview=false;page=mode==='workflow'?'workflow':'today';persist();render();break;
case 'choice':if(!t||t.done)break;t.selected=Number(n.dataset.i);if(t.selected===configuration(w).answer){t.done=true;engine.markSeen(w.w,!t.wrong)}else{t.wrong=true;engine.markMeaningMiss(w.w)}persist();render();break;
case 'example':if((isDemo||key===demo.key)&&hasShowcase(w.w,assets))t.showcase=completeShowcase(w.w);t.done=true;t.selected=configuration(w).answer;t.hinted=true;engine.markSeen(w.w,false);persist();render();break;
case 'concept-next':if(t.kind==='review')advance();else{t.phase='bridge';persist();render()}break;
case 'back':if(t?.phase==='bridge'){t.phase='concept';persist();render()}else if(session.index>0){preview=true;render()}break;case 'back-preview':preview=false;render();break;case 'next':advance();break;case 'recall':t.phase='recall';persist();render();break;case 'recall-reveal':t.revealed=true;persist();render();break;
case 'defer':session.pending=[...new Set([...(session.pending||[]),...t.words])];session.queue.splice(session.index,1+t.words.length);if(session.index>=session.queue.length)session.finished=true;persist();render();break;
case 'pending':if(session&&!session.finished&&!confirm('开始延迟默写会替换未完成队列，继续？'))break;{const words=session.pending;session={queue:words.map(w=>({w,kind:'dictation',phase:'spell',group:1,draft:''})),index:0,clean:0,missed:[],pending:[],finished:false,started:Date.now()};page='study';persist();render()}break;
case 'skip':if(t.phase==='concept'||t.phase==='meaning-review'){engine.markSkip(w.w);session.missed.push(w.w);advance()}else outcome(t,w,false);break;
case 'hint':t.hinted=true;t.showHint=!t.showHint;persist();render();break;case 'submit':submit();break;case 'speak':speak(n.dataset.txt);break;
case 'word':selectedWord=n.dataset.word;render();host.querySelector('.vg-drawer')?.scrollIntoView({behavior:'smooth',block:'nearest'});break;case 'close':selectedWord=null;render();break;case 'export':backup();break;case 'import':$('import-file').click();break;case 'pack':$('pack-file').click();break;case 'demo':await usePack(demo);break;case 'reset':if(confirm('永久清空当前词库的学习记录？')){engine.replaceRecords({});session=null;render()}break;
}});
document.addEventListener('input',ev=>{if(ev.target.id==='spell-input'){syncLetterEntry(ev.target);task().draft=ev.target.value;persist()}if(ev.target.id==='search'){filter=ev.target.value;render();const el=$('search');el.focus();el.setSelectionRange(filter.length,filter.length)}});
document.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.id==='spell-input'){ev.preventDefault();submit()}});
document.addEventListener('change',ev=>{if(ev.target.id==='theme-choice'){engine.setTheme(ev.target.value);render()}if(ev.target.id==='filter-theme'){theme=ev.target.value;render()}});
$('import-file').addEventListener('change',async ev=>{try{const f=ev.target.files[0];if(!f)return;if(f.size>5000000)throw Error('文件过大');const data=JSON.parse(await f.text());if(data.app!=='vocab-garden'||data.version!==1||(data.packKey!==key&&!(key===demo.key&&[previousPublicKey,legacyKey].includes(data.packKey)))||!data.records||typeof data.records!=='object'||Array.isArray(data.records))throw Error('备份与当前词库不匹配');if(confirm('替换当前词库学习记录？')){engine.replaceRecords(data.records);session=null;render();toast('已导入记录')}}catch(e){toast(e.message)}finally{ev.target.value=''}});
$('pack-file').addEventListener('change',async ev=>{try{const f=ev.target.files[0];if(!f)return;if(f.size>5000000)throw Error('文件过大');await usePack(JSON.parse(await f.text()));toast('词库已加载')}catch(e){toast(e.message)}finally{ev.target.value=''}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){const menu=document.querySelector('.atelier-menu[open]');if(menu){menu.open=false;menu.querySelector('summary')?.focus()}}});
try{demo=validatePack(await load('content/demo/pack.json'));demo.key=await packKey(demo);configs=await load('content/demo/interactions.json');assets=await load('content/demo/showcase.json');const legacy=validatePack(await load('content/demo/legacy-v1.json'));legacyKey=await packKey(legacy);let initial=demo;if(!isDemo){try{const saved=localStorage.getItem('vocab-garden-public-active-pack-v1');if(saved){const p=validatePack(JSON.parse(saved));if(![previousPublicKey,legacyKey].includes(await packKey(p)))initial=p}if(await packKey(validatePack(initial))===demo.key&&!localStorage.getItem(demo.key)){const old=JSON.parse(localStorage.getItem(previousPublicKey)||localStorage.getItem(legacyKey)||'null');if(old?.version===1)localStorage.setItem(demo.key,JSON.stringify(old))}}catch{}}await usePack(initial)}catch(e){host.textContent='启动失败：'+e.message}
