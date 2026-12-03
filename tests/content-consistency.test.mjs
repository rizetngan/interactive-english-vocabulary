import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = name => JSON.parse(fs.readFileSync(new URL('../content/demo/' + name, import.meta.url)));
const pack = read('pack.json');
const interactions = read('interactions.json');
const scenes = read('showcase.json');
const word = id => {
  const item = pack.words.find(entry => entry.w === id);
  assert.ok(item, 'missing public word: ' + id);
  return item;
};

test('public bilingual vocabulary examples are complete', () => {
  assert.equal(pack.words.length, 22);
  for (const item of pack.words) {
    assert.ok(item.w && item.zh && item.ex && item.cn, item.w + ' needs EN/ZH content');
    assert.ok(item.ex.endsWith('.') || item.ex.endsWith('!') || item.ex.endsWith('?'), item.w + ' English example punctuation');
    assert.ok(/[\u4e00-\u9fff]/.test(item.cn), item.w + ' Chinese example must contain Chinese text');
  }
});

test('pour example, translation, interaction and scene all describe milk poured into a cup', () => {
  const item = word('pour'), choice = interactions.pour, scene = scenes.pour;
  assert.equal(item.ex, 'Pour milk into the cup.');
  assert.equal(item.cn, '把牛奶倒进杯子里。');
  assert.equal(choice.prompt, '怎样把牛奶倒进杯子？');
  assert.deepEqual(choice.options, ['盖住杯子', '倾斜牛奶瓶', '拿走杯子']);
  assert.equal(choice.answer, 1);
  assert.match(scene.title, /牛奶.*杯子/);
  assert.match(scene.instruction, /牛奶.*杯子/);
  assert.match(scene.success, /Pour milk into the cup\./);
  assert.match(scene.success, /把牛奶倒进杯子里/);
  assert.match(scene.svg, /牛奶瓶/);
  assert.doesNotMatch(scene.svg, /water bottle|水瓶/);
});

test('repair example, translation, interaction and scene all describe a bicycle repair', () => {
  const item = word('repair'), choice = interactions.repair, scene = scenes.repair;
  assert.equal(item.ex, 'We repair the broken bike.');
  assert.equal(item.cn, '我们修理坏了的自行车。');
  assert.equal(choice.prompt, '自行车链条脱落了，怎样处理？');
  assert.equal(choice.options[choice.answer], '修理');
  assert.match(scene.title, /自行车/);
  assert.match(scene.instruction, /链条.*齿轮/);
  assert.match(scene.success, /We repaired the bike\./);
  assert.match(scene.success, /我们修好了自行车/);
  assert.match(scene.svg, /自行车链条脱落/);
});

test('paint meaning matches the example sentence and choice', () => {
  assert.equal(word('paint').zh, '涂；给……上色');
  assert.equal(word('paint').ex, 'Paint the door green.');
  assert.equal(word('paint').cn, '把门涂成绿色。');
  assert.equal(interactions.paint.options[interactions.paint.answer], '上色');
});

test('the original 20-word migration fixture remains unchanged', () => {
  const legacy = JSON.parse(fs.readFileSync(new URL('../content/demo/legacy-v1.json', import.meta.url)));
  assert.equal(legacy.words.length, 20);
  assert.equal(legacy.words.find(item => item.w === 'pour').ex, 'Pour water into the glass.');
  assert.equal(legacy.words.find(item => item.w === 'repair').ex, 'We repair the broken chair.');
});

test('below uses the same shoes and shelf in the bilingual example and scene', () => {
  const item = word('below');
  assert.equal(item.ex, 'The shoes are below the shelf.');
  assert.equal(item.cn, '鞋子在架子的下方。');
  assert.match(interactions.below.prompt, /鞋子.*架子/);
  assert.match(scenes.below.success, /The shoes are below the shelf\. 鞋子在架子的下方。/);
});
