import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {showcaseWords,workflowWords,hasShowcase,completeShowcase,showcaseMarkup,isValidDrop} from '../src/interactions/showcase.mjs';
const data=JSON.parse(fs.readFileSync(new URL('../content/demo/showcase.json',import.meta.url)));
const pack=JSON.parse(fs.readFileSync(new URL('../content/demo/pack.json',import.meta.url)));
test('eight public original SVG scenes and only three workflow words',()=>{assert.deepEqual(Object.keys(data).sort(),[...showcaseWords].sort());assert.equal(showcaseWords.length,8);assert.equal(workflowWords.length,3);for(const w of showcaseWords){assert.ok(pack.words.some(x=>x.w===w));assert.ok(hasShowcase(w,data));assert.ok(completeShowcase(w).steps.length>0)}});
test('showcase has no external media or private references',()=>{for(const a of Object.values(data)){assert.ok(a.svg.startsWith('<svg'));assert.doesNotMatch(a.svg.replaceAll('http://www.w3.org/2000/svg',''),/<image\b|<script\b|data:image|https?:|\bhref\s*=/i)}});
test('multi-step repair and compare expose accessible actions',()=>{assert.deepEqual(completeShowcase('repair').steps,['chain','pedal']);assert.deepEqual(completeShowcase('compare').steps,['a','b']);const markup=showcaseMarkup('repair',data,{},false);assert.match(markup,/data-part="chain"/);assert.match(markup,/data-part="pedal"[^>]*disabled/);assert.match(markup,/aria-label=/)});

test('below only accepts the space below the shelf and provides a tap alternative',()=>{
 assert.ok(isValidDrop('below',61,77,61,77));
 assert.equal(isValidDrop('below',61,36,61,77),false);
 assert.equal(isValidDrop('below',35,77,61,77),false);
 assert.match(showcaseMarkup('below',data),/data-showcase-help[^>]*>点按放置鞋子/);
 assert.match(showcaseMarkup('below',data,completeShowcase('below'),true),/data-feedback="success"[^>]*><strong lang="en">The shoes are below the shelf\.<\/strong><span>鞋子在架子的下方。/);
});
