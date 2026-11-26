import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { seriesTemplate } from '../malazan/series-template.mjs';
import { L } from './content.mjs';
import { volumes, settings, atlasTitle, readingNotes, contentNotes } from './series.mjs';
import { chart, localPoints, sites, sectors } from './atlas.mjs';
import { cast } from './cast.mjs';
import { diaries } from './diary.mjs';
import { timelines } from './timelines.mjs';

const file = name => new URL(name, import.meta.url);
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const langPair = fn => L(fn('en'), fn('cs'));
const atlas = langPair(lang => chart(atlasTitle, lang));
const template = seriesTemplate(settings, '  var RACES = [], TL = [], LORE = [];');
const palette = ['#98621d','#496c88','#947344','#498483','#926849','#647b99','#897142','#4d7c71','#937047','#667d9a'];

for (const [index, volume] of volumes.entries()) {
  const { slug, title, branch, parts, movements } = volume;
  const order = index + 1;
  const points = localPoints(movements.map(m => m.place));
  const places = movements.map(({ place }, i) => {
    const { name, system, kind, description } = sites[place];
    const sector = sectors[system];
    const icons = { planet:'globe', city:'tower', ocean:'globe', star:'star', ship:'spire', habitat:'sun' };
    return { id:'stop-'+(i+1), gi:i+1, name, en:name.en, ic:icons[kind], region:points[place],
      x:sector?.x ?? null, y:sector?.y ?? null, dad:description, kid:description };
  });
  // Both halves are reader's groupings, independent of edition pagination.
  const half = movements.length / 2;
  const blocks = parts.map((part, i) => ({ label:i===0?'I':'II', count:half, title:part }));
  const opener = slug === 'galactic-north'
    ? L('Each movement is one complete story. The headings follow the contents page.', 'Každá část odpovídá jedné celé povídce. Pořadí nadpisů odpovídá obsahu sbírky.')
    : slug === 'diamond-dogs-turquoise-days'
    ? L('The first three movements follow Richard Swift. The last three follow Naqi Okpik in a second novella.', 'První tři části sledují Richarda Swifta. Poslední tři patří Naqi Okpik z druhé novely.')
    : L('Follow the scene headings as you read. Mark a movement when you have reached its scene.', 'Při čtení se řiď názvy scén. Část označ jako přečtenou, až se k příslušné scéně dostaneš.');
  const chapters = movements.map((m, i) => {
    const correct = (i + order) % 3;
    const quiz = langPair(lang => {
      const choices = m.quiz.answers.map(a => a[lang]);
      choices.splice(correct, 0, choices.shift());
      return [[m.quiz.prompt[lang], choices, correct]];
    });
    return { book: i < half ? 1 : 2, n: i % half + 1, title:m.title, en:m.title.en, fear:m.intensity,
      sum:m.recap, focus:langPair(lang => [m.focus[lang]]), q:langPair(lang => [m.discussion[lang]]),
      fearnote:contentNotes[slug][i], teaser:m.focus, quiz };
  });
  const characters = Object.entries(volume.cast).map(([id, gi]) => {
    const { name, role, introduction, icon } = cast[id];
    const beats = diaries[slug]?.[id] || [];
    return { id, name, en:name.en, race:'human', rlab:role, ic:icon, intro:{ vol:order, gi }, kid:introduction, dad:introduction,
      arc:beats.length ? { beats:beats.map(([n,text]) => ({ vol:order, gi:n, text })) } : null };
  });
  const portraits = {};
  for (const {id} of characters) {
    const portrait = file('./assets/portraits/'+id+'.jpg');
    if (existsSync(portrait)) portraits[id] = 'data:image/jpeg;base64,'+readFileSync(portrait).toString('base64');
  }

  const chartTitle = langPair(lang => lang === 'en' ? title.en+' · locations' : title.cs+' · místa děje');
  const ui = Object.fromEntries(['en','cs'].map(lang => [lang, {
    brand_sub: [title[lang] + (volume.alias ? ' ('+volume.alias[lang]+')' : ''), branch[lang], volume.year].join(' · '),
    info_summary:lang==='en'?'Reading order and guide notes':'Pořadí četby a poznámky k průvodci',
    info_names:settings[lang.toUpperCase()+'_INFO_NAMES']+' '+(lang==='en'?'See World for reading order and other editions.':'Pořadí četby a další vydání najdeš v části Svět.'),
    map_hint:lang==='en'?'Follow the numbered scenes in reading order. The globe opens the schematic star atlas.':'Čísla sledují pořadí scén v knize. Tlačítkem s glóbem otevřeš schematický atlas hvězd.',
    map_current:lang==='en'?'Reading order':'Pořadí četby',
    h_whats_next:lang==='en'?'As you read':'Při četbě'
  }]));
  const book = {
    meta:{ vol:order, slug, key:'revelation_space_'+slug }, ui, CH:chapters, PLACES:places, ILLUS:{}, SCENES:{},
    KIDSUM:Object.fromEntries(movements.map((m,i) => [i+1,langPair(lang=>[m.recap[lang]])])),
    KIDINTRO:Object.fromEntries(movements.map((m,i) => [i+1,langPair(lang => [
      i===0 ? opener[lang] : movements[i-1].recap[lang], m.focus[lang]
    ])])),
    relations:{blocks:volume.relations}, loreExtra:[...readingNotes, ...volume.terms],
    timeline:timelines[slug],
    map:{ title:chartTitle, labelsOnPins:true, route:places.map(p=>[...p.region,p.gi]) }
  };
  const worldRoute = places.filter(p=>p.x!==null).map(p=>[p.x,p.y,p.gi]);
  const replacements = {
    '/*__CAST_DATA__*/':'var CAST = '+json(characters)+';\n  var VOLBOOKS = '+json({[order]:blocks})+';',
    '/*__ROUTES_DATA__*/':'var ROUTES = '+json([{vol:order, color:palette[index], pts:worldRoute}])+';',
    '/*__BOOK_DATA__*/':'var BOOK = '+json(book)+';',
    '__VOLUMES_JSON__':json(volumes.map((v,i)=>({order:i+1,badge:v.badge,file:v.slug+'.html',short:v.title,current:v.slug===slug}))),
    '__PORTRAITS_JSON__':json(portraits), '__MAP_DATA_URI__':chart(chartTitle,'en',points),
    '__MAP_CS_DATA_URI__':chart(chartTitle,'cs',points), '__WORLD_DATA_URI__':atlas.en, '__WORLD_CS_DATA_URI__':atlas.cs
  };
  const html = template.replace(/\/\*__[A-Z0-9_]+__\*\/|__[A-Z0-9_]+__/g, token => {
    if (!(token in replacements)) throw new Error(slug+': unexpected template token '+token);
    return replacements[token];
  });
  writeFileSync(file(slug+'.html'),html);
  if (index===0) writeFileSync(file('index.html'),html);
  console.log('✓ '+slug+'.html');
}
