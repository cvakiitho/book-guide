import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { volumes } from '../series.mjs';
import { sites } from '../atlas.mjs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const pages = volumes.map(v => read('../'+v.slug+'.html'));
const data = (html, name) => JSON.parse(html.match(new RegExp('^\\s*var '+name+' = (.+);(?: *//.*)?$', 'm'))[1].trim());

test('Book Guide and both filenames of the first volume open the same offline reader', () => {
  assert.match(read('../../index.html'), /href="revelation-space\/index\.html"/);
  assert.equal(read('../index.html'),pages[0]);
  assert.equal(new Set(volumes.map(book=>book.slug)).size,10);
  const keys = new Set();
  for (const [i, html] of pages.entries()) {
    const links = data(html,'VOLUMES');
    assert.deepEqual(links.map(link=>link.file),volumes.map(v=>v.slug+'.html'));
    assert.deepEqual(links.filter(link=>link.current).map(link=>link.file),[volumes[i].slug+'.html']);
    keys.add(data(html,'BOOK').meta.key);
    assert.doesNotMatch(html,/__[A-Z0-9_]+__|<script[^>]+src=|(?:src|href)="https?:\/\//);
  }
  assert.equal(keys.size,10);
});

test('every published movement has both languages, a valid quiz and a stop on its map', () => {
  for (const [i, html] of pages.entries()) {
    const volume=volumes[i], book=data(html,'BOOK'), cast=data(html,'CAST');
    const max=volume.slug==='galactic-north'?8:6;
    assert.equal(book.CH.length,max);
    assert.equal(book.PLACES.length,max);
    assert.equal(book.meta.slug,volume.slug);
    // Only the cast of the open book may unlock, regardless of its position in the picker.
    assert.deepEqual(cast.map(c=>c.id),Object.keys(volume.cast));
    const intros=Object.fromEntries(cast.map(c=>[c.id,c.intro.gi]));
    for (const c of cast) {
      assert.equal(c.intro.vol,i+1);
      assert.ok(c.intro.gi>=1 && c.intro.gi<=max);
      for (const beat of c.arc?.beats||[]) assert.ok(beat.vol===i+1 && beat.gi>=c.intro.gi && beat.gi<=max);
    }
    for (const relation of book.relations.blocks) {
      assert.ok(relation.min>=1 && relation.min<=max);
      for (const node of relation.chain.filter(n=>n.id)) assert.ok(intros[node.id]<=relation.min);
    }
    for (const row of book.timeline) {
      assert.ok(row[3]>=1 && row[3]<=max);
      assert.ok(row[1].en && row[1].cs && row[2].en && row[2].cs);
    }
    for (const [j,c] of book.CH.entries()) {
      const stop=book.PLACES[j];
      assert.equal(stop.gi,j+1);
      assert.equal(stop.name.en,sites[volume.movements[j].place].name.en);
      assert.deepEqual(book.map.route[j],[...stop.region,j+1]);
      assert.ok(stop.region.every(n=>Number.isFinite(n) && n>0 && n<100));
      for (const lang of ['en','cs']) {
        const [q,answers,index]=c.quiz[lang][0];
        assert.equal(new Set(answers).size,3);
        assert.ok(q && answers[index]);
        assert.equal(answers[index],volume.movements[j].quiz.answers[0][lang]);
        assert.ok(c.title[lang] && c.q[lang][0] && c.fearnote[lang] && c.sum[lang].length>60);
        assert.equal(book.KIDSUM[j+1][lang][0],c.sum[lang]);
      }
    }
  }
});
