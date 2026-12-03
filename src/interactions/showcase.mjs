// SPDX-License-Identifier: GPL-3.0-or-later
import {E} from '../learning/spelling.mjs';
import {hasAtelierArt,atelierArt} from './atelier-art.mjs';
export const showcaseWords=['below','compare','kick','pour','repair','balance','breath','language'];
export const workflowWords=['pour','compare','repair'];
const specs={
 below:{label:'空间关系',hint:'把鞋子拖到架子下方。',parts:[['shoe','鞋子',8,66,25,23,61,77]],target:[41.7,48.8,38.9,37.6]},
 compare:{label:'图片对照',hint:'将两张图片分别拖入下方的对照框。',parts:[['a','左图',5,7,40,37,25,72],['b','右图',55,7,40,37,75,72]]},
 kick:{label:'动作语义',hint:'点击踢球者的脚，把球踢给同伴。',parts:[['kick','踢球',27,54,17,21]]},
 pour:{label:'液体流动',hint:'向右拖动牛奶瓶，倒入杯中。',parts:[['pour','牛奶瓶',13,24,32,58,64,48]]},
 repair:{label:'因果关系',hint:'先把链条拖回齿轮，再点击踏板检验。',parts:[['chain','脱落的链条',10,76,27,17,50,71],['pedal','踩踏板',55,72,12,13]]},
 balance:{label:'状态控制',hint:'将重心标记拖回双脚支撑范围。',parts:[['center','重心标记',60,56,21,30,51,75]]},
 breath:{label:'动态语义',hint:'点击胸口圆环，观察一次自然呼吸。',parts:[['breath','呼吸圆环',34,47,30,42]]},
 language:{label:'抽象关系',hint:'将三个英语表达拖入共享语言板。',parts:[['one','Hello',23.6,14.6,27,16,76,31],['two','Good morning',23.6,34.2,27,16,76,50],['three','Thank you',23.6,53.8,27,16,76,69]]}
};
export const completeShowcase=w=>({steps:specs[w].parts.map(p=>p[0])});
export const showcaseLabel=w=>specs[w]?.label||'';
export function hasShowcase(w,assets){return !!specs[w]&&!!assets?.[w]}
export function showcaseMarkup(w,assets,state={},done=false){
 const a=assets[w],spec=specs[w],steps=state.steps||[];
 const art=hasAtelierArt(w),paper=atelierArt(w);
 const available=spec.parts.find(([id])=>!steps.includes(id)&&(id!=='pedal'||steps.includes('chain')));
 return '<section class="vg-showcase'+(art?' atelier-showcase':'')+'" data-showcase="'+w+'"><div class="vg-showcase-stage v155-inline-game'+(art?' atelier-stage':'')+'" data-v155-word="'+w+'" data-state="'+(done?w:'idle')+'">'+(art?paper:'<div class="v155-svg-stage">'+a.svg.replace(/ data-act="v155-game-choice"/g,' data-legacy-act="v155-game-choice"').replace(/ tabindex="0"/g,' tabindex="-1"').replace(/ role="button"/g,'')+'</div>')+spec.parts.map(([id,label,x,y,ww,hh,tx,ty])=>'<button type="button" class="vg-hotspot '+(w==='language'?'vg-phrase':'')+'" data-part="'+id+'" aria-label="'+E(label)+'" style="left:'+x+'%;top:'+y+'%;width:'+ww+'%;height:'+hh+'%" '+(tx!==undefined?'data-tx="'+tx+'" data-ty="'+ty+'"':'')+' '+(done||steps.includes(id)||(id==='pedal'&&!steps.includes('chain'))?'disabled':'')+'>'+(w==='language'?E(label):'<span class="vg-hotspot-dot" aria-hidden="true"></span>')+'</button>').join('')+(w==='language'?'<span class="vg-language-title">English</span>':'')+(art?'<span class="atelier-success-mark" aria-hidden="true">✓ '+(w==='below'?'正确':'完成')+'</span>':'')+'</div><div class="vg-showcase-instruction"><span>'+E(spec.hint)+'</span><button type="button" class="vg-key-action" data-showcase-help '+(done?'hidden':'')+'>'+E(actionLabel(w,available?.[0]))+'</button></div><p class="vg-showcase-result" tabindex="-1" role="status" data-feedback="'+(done?'success':'idle')+'">'+(done?outcomeMarkup(w,a):'')+'</p></section>';
}
// Dragging is optional: every move also has a named button outside the image.
const alternatives={
 below:{shoe:'点按放置鞋子'},compare:{a:'放置左图',b:'放置右图'},
 kick:{kick:'踢球'},pour:{pour:'倾倒牛奶'},repair:{chain:'装回链条',pedal:'踩踏板'},
 balance:{center:'把重心移回中间'},breath:{breath:'观察一次呼吸'},
 language:{one:'加入 Hello',two:'加入 Good morning',three:'加入 Thank you'}
};
const actionLabel=(w,id)=>alternatives[w]?.[id]||'操作场景';
const outcomeMarkup=(w,a)=>w==='below'
 ? '<strong lang="en">The shoes are below the shelf.</strong><span>鞋子在架子的下方。</span>'
 : E(a.success);
export function isValidDrop(w,x,y,tx,ty){
 const bounds=specs[w]?.target;
 if(bounds){
   const [left,top,width,height]=bounds;
   return x>=left&&x<=left+width&&y>=top&&y<=top+height;
 }
 return Math.abs(x-tx)<22&&Math.abs(y-ty)<23;
}
const q=(svg,s)=>svg.querySelector(s);
const set=(svg,s,k,v)=>q(svg,s)?.setAttribute(k,v);
export function drawShowcase(root,w,state={},done=false){
 const svg=root.querySelector('svg'),stage=root.querySelector('.vg-showcase-stage'),steps=state.steps||[],has=id=>steps.includes(id);
 stage.dataset.state=done?w:'idle';
 if(svg){
 if(w==='below'){set(svg,'.svg-below-shoes','transform',has('shoe')?'translate(150 -5)':'');set(svg,'.svg-below-area','opacity',has('shoe')?'1':'0');set(svg,'.svg-below-reference','opacity',has('shoe')?'1':'0')}
 if(w==='compare'){for(const id of ['a','b'])set(svg,'.svg-compare-card-'+id,'transform',has(id)?'translate(0 118)':'');for(const s of ['common','different'])set(svg,'.svg-compare-'+s,'opacity',done?'1':'0')}
 if(w==='kick'){set(svg,'.svg-kick-leg','transform',done?'rotate(-38 108 142)':'');set(svg,'.svg-kick-ball','transform',done?'translate(117 7)':'');set(svg,'.svg-kick-trajectory','opacity',done?'1':'0')}
 if(w==='pour')svg.dataset.b02Poured=has('pour')?'yes':'no';
 if(w==='repair'){set(svg,'.svg-repair-broken-chain','opacity',has('chain')?'0':'1');set(svg,'.svg-repair-fixed-chain','opacity',has('chain')?'1':'0');set(svg,'.svg-repair-working','opacity',done?'1':'0');if(done)svg.classList.add('vg-repaired')}
 if(w==='balance')svg.dataset.b03Centered=has('center')?'yes':'no';
 if(w==='language'){for(const id of ['one','two','three']){set(svg,'.svg-language-phrase-'+id,'transform',has(id)?'translate(133 0)':'');const btn=root.querySelector('[data-part="'+id+'"]');if(btn&&has(id)){btn.style.left='60.6%';btn.classList.add('placed')}}set(svg,'.svg-language-connect','opacity',done?'1':'0')}
 }
 for(const btn of root.querySelectorAll('[data-part]'))btn.disabled=done||has(btn.dataset.part)||(btn.dataset.part==='pedal'&&!has('chain'));
}
const movingParts={
 below:{shoe:'.atelier-shoe'},compare:{a:'.svg-compare-card-a',b:'.svg-compare-card-b'},
 pour:{pour:'.atelier-bottle'},repair:{chain:'.svg-repair-broken-chain'},balance:{center:'.b069-marker'},
 language:{one:'.svg-language-phrase-one',two:'.svg-language-phrase-two',three:'.svg-language-phrase-three'}
};
export function mountShowcase(root,w,assets,state,done,onChange){
 if(!root)return;
 state.steps=Array.isArray(state.steps)?state.steps:[];
 let finished=!!done;
 const stage=root.querySelector('.vg-showcase-stage'),spec=specs[w];
 const result=root.querySelector('.vg-showcase-result'),alternative=root.querySelector('[data-showcase-help]');
 drawShowcase(root,w,state,finished);
 const current=()=>[...root.querySelectorAll('[data-part]:not(:disabled)')][0];
 const announce=(kind,text)=>{result.dataset.feedback=kind;result.textContent=text};
 function activate(id,initiator){
   if(finished||state.steps.includes(id)||(id==='pedal'&&!state.steps.includes('chain')))return;
   const moveFocus=document.activeElement===initiator;
   state.steps.push(id);
   finished=spec.parts.every(p=>state.steps.includes(p[0]));
   drawShowcase(root,w,state,finished);
   if(finished){result.dataset.feedback='success';result.innerHTML=outcomeMarkup(w,assets[w])}
   else announce('progress',w==='repair'?'链条已装回，点击踏板检验。':'已放置，继续操作剩余物件。');
   alternative.hidden=finished;
   if(!finished)alternative.textContent=actionLabel(w,current()?.dataset.part);
   if(moveFocus&&finished)result.focus({preventScroll:true});
   else if(moveFocus&&initiator!==alternative)current()?.focus({preventScroll:true});
   onChange(state,finished);
 }
 for(const btn of root.querySelectorAll('[data-part]')){
   let start=null,suppress=false;
   const wTarget=spec.target;
   const moving=movingParts[w]?.[btn.dataset.part];
   const object=moving?root.querySelector(moving):null;
   const clear=()=>{delete stage.dataset.drag;btn.style.transform='';if(object){object.style.transform='';object.style.transition='';object.style.removeProperty('--drag-x');object.style.removeProperty('--drag-y');object.style.removeProperty('--drag-angle')}};
   const valid=e=>{
     const r=stage.getBoundingClientRect();
     const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
     return isValidDrop(w,x,y,Number(btn.dataset.tx),Number(btn.dataset.ty));
   };
   btn.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0||btn.disabled||btn.dataset.tx===undefined)return;
     suppress=false;
     start={x:e.clientX,y:e.clientY,pointer:e.pointerId};
     btn.setPointerCapture(e.pointerId);
   });
   btn.addEventListener('pointermove',e=>{
     if(!start||start.pointer!==e.pointerId)return;
     const dx=e.clientX-start.x,dy=e.clientY-start.y;
     if(Math.hypot(dx,dy)<7)return;
     stage.dataset.drag=wTarget&&valid(e)?'ready':'moving';
     btn.style.transform='translate('+dx+'px,'+dy+'px)';
     if(object){
       const factor=360/stage.getBoundingClientRect().width;
       object.style.transition='none';
       if(hasAtelierArt(w)){
         object.style.setProperty('--drag-x',w==='pour'?Math.max(0,Math.min(stage.clientWidth*.12,dx*.32))+'px':dx+'px');
         object.style.setProperty('--drag-y',w==='pour'?'0px':dy+'px');
         object.style.setProperty('--drag-angle',Math.max(0,Math.min(67,dx*factor*.8))+'deg');
       }else object.style.transform='translate('+dx*factor+'px,'+dy*factor+'px)';
     }
   });
   const cancel=()=>{start=null;clear()};
   btn.addEventListener('pointercancel',cancel);
   btn.addEventListener('lostpointercapture',cancel);
   btn.addEventListener('pointerup',e=>{
     if(!start||start.pointer!==e.pointerId)return;
     const moved=Math.hypot(e.clientX-start.x,e.clientY-start.y)>=7;
     start=null;
     clear();
     if(!moved)return;
     suppress=true;
     if(valid(e))activate(btn.dataset.part,btn);
     else announce('retry',w==='below'?'再试一次，松手时把鞋子放到架子下方。':'再试一次，把物件移到目标区域。');
     setTimeout(()=>{suppress=false},0);
   });
   btn.addEventListener('click',()=>{if(!suppress)activate(btn.dataset.part,btn)});
 }
 alternative.addEventListener('click',()=>{const next=current();if(next)activate(next.dataset.part,alternative)});
}
