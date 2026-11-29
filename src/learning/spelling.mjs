// SPDX-License-Identifier: GPL-3.0-or-later
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function stage17ClozeMask(word,fullWord=false){
 const chars=Array.from(String(word||'').toLowerCase());
 const positions=chars.map((ch,i)=>/^[a-z]$/.test(ch)?i:-1).filter(i=>i>=0);
 const count=positions.length;
 const knownCount=fullWord?0:(count<=3?Math.max(0,count-1):Math.min(count-1,Math.max(2,Math.round(count*.4))));
 const known=new Set();
 for(let k=0;k<knownCount;k++)known.add(positions[Math.round(k*(count-1)/Math.max(1,knownCount-1))]);
 return {chars,positions,blanks:positions.filter(i=>!known.has(i)),known};
}

function stage17DraftValue(mask,value){
 const v=String(value||'').toLowerCase().replace(/[^a-z]/g,'');
 if(v.length>mask.blanks.length&&v.length===mask.positions.length)return mask.blanks.map(pos=>v[mask.positions.indexOf(pos)]||'').join('');
 return v.slice(0,mask.blanks.length);
}

function stage17ClozeAssemble(mask,typed){
 const result=mask.chars.slice();mask.blanks.forEach((pos,i)=>result[pos]=typed[i]||'');
 return result.join('');
}

function stage17SpellingEntry(id,word,value,fullWord=false){
 const mask=stage17ClozeMask(word,fullWord),typed=stage17DraftValue(mask,value);
 const cells=mask.chars.map((ch,i)=>{
  const index=mask.blanks.indexOf(i);
  if(index<0)return '<span class="v18-cell stage17-cloze-known">'+E(ch)+'</span>';
  return '<span class="v18-cell stage17-cloze-blank '+(index<typed.length?'entered':'')+' '+(index===typed.length?'next-cell':'')+'" data-letter-index="'+index+'">'+E(typed[index]||'')+'</span>';
 }).join('');
 return '<div class="v18-letter-entry v18-full-spell stage17-cloze" style="--word-length:'+mask.chars.length+';--blank-length:'+mask.blanks.length+'" data-entry-id="'+id+'"><div class="stage17-cloze-track" aria-hidden="true">'+cells+'</div><input id="'+id+'" class="v18-real-input" type="text" value="'+E(typed)+'" maxlength="'+mask.blanks.length+'" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="'+(fullWord?'不看提示，按顺序写出完整单词':'看着已给出的字母，按顺序填写缺少的'+mask.blanks.length+'个字母')+'" /></div>';
}

function syncLetterEntry(input){const row=input?.closest('.v18-letter-entry');if(!row)return;
 const value=String(input.value||'').toLowerCase().replace(/[^a-z]/g,'').slice(0,Number(input.maxLength)||50);
 if(input.value!==value)input.value=value;
 row.querySelectorAll(row.classList.contains('stage17-cloze')?'.stage17-cloze-blank':'.v18-cell').forEach((cell,i)=>{cell.textContent=value[i]||'';cell.classList.toggle('entered',i<value.length);cell.classList.toggle('next-cell',i===value.length)});
}
export {E,stage17ClozeMask,stage17DraftValue,stage17ClozeAssemble,stage17SpellingEntry,syncLetterEntry};
