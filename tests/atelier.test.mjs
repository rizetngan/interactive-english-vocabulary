import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {atelierArt,atlasThumb} from '../src/interactions/atelier-art.mjs';
import {showcaseMarkup,showcaseWords,isValidDrop} from '../src/interactions/showcase.mjs';
const data=JSON.parse(fs.readFileSync(new URL('../content/demo/showcase.json',import.meta.url)));
test('two layered atelier scenes use independent bitmap art without losing controls',()=>{
 for(const [word,part,items] of [['below','shoe',['below-room','shoe']],['pour','pour',['pour-room','bottle','glass','milk']]]){
   const art=atelierArt(word);
   assert.doesNotMatch(art,/<svg/);
   for(const item of items){
     assert.match(art,new RegExp(item+'\\.webp'));
     assert.ok(fs.existsSync(new URL('../assets/atelier/'+item+'.webp',import.meta.url)));
   }
   const s=showcaseMarkup(word,data);
   assert.match(s,new RegExp('data-part="'+part+'"'));
   assert.match(s,/data-showcase-help/);
 }
 assert.ok(isValidDrop('pour',64,48,64,48));
 assert.equal(isValidDrop('pour',20,10,64,48),false);
});
test('all eight thumbnails are self-hosted, only new art scenes replace the existing stage',()=>{
 for(const word of showcaseWords){
   assert.match(atlasThumb(word),new RegExp(word+'-tile\\.webp'));
   assert.ok(fs.existsSync(new URL('../assets/atelier/'+word+'-tile.webp',import.meta.url)));
 }
 assert.match(showcaseMarkup('repair',data),/<svg/);
});
