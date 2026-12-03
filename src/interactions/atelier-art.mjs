// SPDX-License-Identifier: GPL-3.0-or-later
const asset = name => 'assets/atelier/' + name + '.webp';
export const hasAtelierArt = w => w === 'below' || w === 'pour';
const img=(name,cls)=>'<img class="'+cls+'" src="'+asset(name)+'" alt="" aria-hidden="true" draggable="false">';
export const atlasThumb = word => {
 const allowed = ['below','pour','compare','kick','repair','balance','breath','language'];
 return allowed.includes(word)
   ? '<img class="atelier-thumb" src="'+asset(word+'-tile')+'" alt="" width="300" height="210" loading="lazy" decoding="async">'
   : '';
};
export function atelierArt(word){
 if(!hasAtelierArt(word))return '';
 if(word==='below')return '<div class="atelier-layer" aria-hidden="true">'+img('below-room','atelier-room')+'<i class="atelier-drop-cue"></i>'+img('shoe','atelier-shoe')+'</div>';
 return '<div class="atelier-layer" aria-hidden="true">'+img('pour-room','atelier-room')+'<i class="atelier-glass-shadow"></i><i class="atelier-glass-fill"></i>'+img('glass','atelier-glass')+img('milk','atelier-stream')+img('bottle','atelier-bottle')+'</div>';
}
