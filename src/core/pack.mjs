// SPDX-License-Identifier: GPL-3.0-or-later
const str=(x,max=400)=>typeof x==='string'&&x.length<=max;
const id=x=>str(x,80)&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x);
export function validatePack(p){
 if(!p||p.version!==1||!id(p.id)||!str(p.title)||!p.title||!Array.isArray(p.themes)||!p.themes.length||p.themes.length>100||!Array.isArray(p.words)||!p.words.length||p.words.length>5000)throw Error('词库格式不正确');
 const themes=new Set(),words=new Set();
 const cleanThemes=p.themes.map(t=>{if(!t||!id(t.id)||themes.has(t.id)||!str(t.title)||!t.title)throw Error('主题格式不正确或重复');themes.add(t.id);return {id:t.id,title:t.title}});
 const cleanWords=p.words.map((w,i)=>{if(!w||!str(w.w,40)||!/^[a-z]+(?:[-'][a-z]+)*$/.test(w.w)||words.has(w.w)||!themes.has(w.theme)||!str(w.zh)||!w.zh||!['pos','ex','cn','ipa'].every(k=>str(w[k]))||!Array.isArray(w.blocks)||!w.blocks.length||!w.blocks.every(b=>str(b,40)&&b.length>0)||w.blocks.join('')!==w.w)throw Error('单词格式不正确：'+(i+1));words.add(w.w);return {w:w.w,zh:w.zh,pos:w.pos,ex:w.ex,cn:w.cn,ipa:w.ipa,blocks:w.blocks,theme:w.theme,number:i+1,day:Number.isInteger(w.day)&&w.day>0?w.day:1}});
 return {version:1,id:p.id,title:p.title,themes:cleanThemes,words:cleanWords};
}
export async function packKey(pack){const bytes=new TextEncoder().encode(JSON.stringify(pack));const digest=await crypto.subtle.digest('SHA-256',bytes);return 'vocab-garden-public-v1-'+pack.id+'-'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('').slice(0,24)}
