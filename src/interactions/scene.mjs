// SPDX-License-Identifier: GPL-3.0-or-later
import {E} from '../learning/spelling.mjs';
const palette=['#75a696','#d8a36c','#86a6be'];
// SVG panels are generated from public content only. Each choice is a real keyboard-accessible button.
export function scene(config,selected,done){
 const kind=config.kind||'text';
 return '<div class="vg-scene" data-kind="'+E(kind)+'">'+config.options.map((label,i)=>{
 const x=120,y=76,c=palette[i%3];let art='';
 if(kind==='position'){const cy=i===0?39:i===1?107:76;art='<rect x="51" y="65" width="138" height="12" rx="6" fill="#a6b7a9"/><circle cx="'+(i===2?205:x)+'" cy="'+cy+'" r="18" fill="'+c+'"/>'}
 else if(kind==='bottom'){const cy=i===0?30:i===1?110:85;art='<path d="M57 48V130H183V48" fill="none" stroke="#789a89" stroke-width="7" stroke-linecap="round"/><circle cx="'+(i===2?212:120)+'" cy="'+cy+'" r="16" fill="'+c+'"/>'}
 else if(kind==='compare'){art='<path d="M120 35V120M77 120H163" stroke="#476c61" stroke-width="6" stroke-linecap="round"/><g transform="rotate('+(i===0?0:i===1?-14:14)+' 120 58)"><path d="M45 58H195" stroke="#476c61" stroke-width="6" stroke-linecap="round"/><rect x="40" y="35" width="40" height="20" rx="6" fill="'+c+'"/><rect x="160" y="35" width="40" height="20" rx="6" fill="'+c+'"/></g>'}
 else if(kind==='action'){art='<path d="M38 112H202" stroke="#b6c9bd" stroke-width="3" stroke-linecap="round"/><circle cx="83" cy="43" r="14" fill="#476c61"/><path d="M83 59V89L'+(i===1?105:72)+' 110M83 89L'+(i===0?122:92)+' 110M83 65L'+(i===2?127:52)+' 76" fill="none" stroke="#476c61" stroke-width="8" stroke-linecap="round"/><circle cx="'+(i===0?154:i===1?110:184)+'" cy="102" r="13" fill="'+c+'"/>'}
 else if(kind==='object'){const shape=label==='雨伞'?'<path d="M55 78Q120 0 185 78Z" fill="'+c+'"/><path d="M120 78V112Q120 128 136 118" fill="none" stroke="#476c61" stroke-width="5" stroke-linecap="round"/>':label==='蜡烛'?'<rect x="103" y="65" width="34" height="56" rx="5" fill="'+c+'"/><path d="M120 32Q145 58 120 61Q95 58 120 32" fill="#e9a653"/>':label==='词典'?'<rect x="77" y="30" width="86" height="92" rx="7" fill="'+c+'"/><path d="M92 32V120" stroke="#fff" stroke-width="3"/><text x="127" y="79" text-anchor="middle" fill="white" font-size="22" font-weight="bold">Aa</text>':label==='钱包'?'<rect x="61" y="48" width="118" height="67" rx="12" fill="'+c+'"/><rect x="134" y="71" width="46" height="22" rx="7" fill="#476c61"/><circle cx="144" cy="82" r="4" fill="white"/>':'<rect x="87" y="45" width="66" height="70" rx="12" fill="'+c+'"/>';art=shape}
 else if(kind!=='text'){art='<rect x="56" y="38" width="128" height="83" rx="18" fill="'+c+'" opacity=".22"/><path d="M88 79V64M104 92V51M120 100V43M136 92V51M152 79V64" stroke="#476c61" stroke-width="5" stroke-linecap="round"/>'}
 return '<button class="vg-choice '+(selected===i?(done?'correct':'wrong'):'')+'" data-act="choice" data-i="'+i+'" '+(done?'disabled':'')+' aria-label="'+E(label)+'">'+(art?'<svg viewBox="0 0 240 140" aria-hidden="true">'+art+'</svg>':'')+'<span>'+E(label)+'</span></button>';
 }).join('')+'</div>';
}
