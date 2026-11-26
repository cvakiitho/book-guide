import { L } from './content.mjs';

// The sector chart groups places by system; these coordinates are diagram positions.
const sector = (name, x, y) => ({ name, x, y });
export const sectors = {
  sol: sector(L('Sol','Slunce'), 23, 36),
  diadem: sector(L('Ross 248'), 53, 19),
  yellowstone: sector(L('Epsilon Eridani'), 57, 46),
  edge: sector(L('61 Cygni A'), 34, 14),
  resurgam: sector(L('Delta Pavonis'), 29, 66),
  hades: sector(L('Hades','Hádes'), 44, 67),
  ararat: sector(L('p Eridani A'), 74, 63),
  hela: sector(L('107 Piscium'), 84, 13),
  michael: sector(L('Michael'), 63, 89),
  charybdis: sector(L('Charybdis','Charybda'), 85, 89),
  golgotha: sector(L('Golgotha','Golgota'), 15, 89),
  turquoise: sector(L('Turquoise'), 39, 89),
};
const site = (name, system, kind, description) => ({ name, system, kind, description });
export const sites = {
  resurgam: site(L('Resurgam','Obroda'),'resurgam','planet',L('A colony established among the remains of the Amarantin, in the Delta Pavonis system.','Kolonie založená mezi pozůstatky Amarantů v soustavě Delty Pavonis.')),
  chasm: site(L('Chasm City','Kaldera'),'yellowstone','city',L('A city built around a great fissure on Yellowstone. Its streets and towers make a vertical landscape.','Město vybudované kolem obrovské průrvy na Žlutozemi. Jeho ulice a věže tvoří krajinu rozvrstvenou do výšky.')),
  infinity: site(L('Nostalgia for Infinity','Nostalgie po nekonečnu'),null,'ship',L('An interstellar ship large enough for its officers to lose touch with whole sections of the hull.','Mezihvězdná loď tak velká, že její důstojníci mohou ztratit přehled o celých částech trupu.')),
  cerberus: site(L('Cerberus','Kerberos'),'hades','planet',L('The object orbiting Hades. An observer can compare its surface with a prediction about what should be there.','Těleso obíhající Hádes. Pozorovatel může srovnat jeho povrch s tím, co by tam podle výpočtů mělo být.')),
  hades: site(L('Hades','Hádes'),'hades','star',L('A neutron star and the centre of the system containing Cerberus.','Neutronová hvězda ve středu soustavy, v níž obíhá Kerberos.')),
  nest: site(L('Conjoiner Nest','Hnízdo Spojených'),'yellowstone','habitat',L('A Conjoiner base in Yellowstone’s system. Information travels very differently inside and outside its collective.','Základna Spojených v soustavě Žlutozemě. Informace se uvnitř sdílené mysli šíří úplně jinak než za jejími hranicemi.')),
  rust: site(L('Yellowstone orbit','Oběžná dráha Žlutozemě'),'yellowstone','habitat',L('Arrivals meet the orbital settlements before they reach the planet. Their condition is a traveller’s first clue to the era.','Příchozí míjejí orbitální sídla ještě před příletem k planetě. Jejich stav cestovateli napoví, do jaké doby přilétá.')),
  ararat: site(L('Ararat'),'ararat','ocean',L('An ocean world in the p Eridani A system. Its seas are home to Pattern Jugglers.','Vodní svět v soustavě p Eridani A. V jeho mořích žijí Přetvářeči.')),
  hela: site(L('Hela'),'hela','planet',L('An icy moon of Haldora in the 107 Piscium system. From the ice, the giant planet dominates the sky.','Ledový měsíc Haldory v soustavě 107 Piscium. Při pohledu z povrchu vévodí obloze obří planeta.')),
  procession: site(L('Cathedral Way','Cesta katedrál'),'hela','city',L('The route of the mobile churches across Hela’s ice. Their course keeps the object of worship in view.','Trasa pohyblivých chrámů po ledu Hely. Zvolený směr udržuje předmět jejich úcty na obloze.')),
  haldora: site(L('Haldora'),'hela','planet',L('The gas giant around which Hela orbits. A measurement from the ground and one from a spacecraft can tell different stories.','Plynný obr, kolem něhož obíhá Hela. Měření z povrchu a měření z lodi o něm mohou vyprávět různé příběhy.')),
  sunhollow: site(L('Sun Hollow','Sluneční Dolina'),'michael','city',L('A human settlement concealed in the caverns of Michaelmas. The rock overhead is part of its defence.','Lidské sídlo ukryté v jeskyních Michaelinu. K jeho obraně patří i vrstva horniny nad hlavou.')),
  michaelmas: site(L('Michaelmas','Michaelin'),'michael','planet',L('A bleak world around the star Michael. Its surface offers little cover for anyone approaching a wreck.','Nehostinný svět obíhající kolem hvězdy Michael. Kdo se na povrchu blíží k vraku, těžko hledá úkryt.')),
  charybdis: site(L('Charybdis','Charybda'),'charybdis','planet',L('The destination reached by following an intelligence older than the surviving human colonies.','Cíl cesty, na který výpravu přivedou stopy inteligence starší než přeživší lidské kolonie.')),
  edge: site(L('Sky’s Edge','Skyovo vítězství'),'edge','planet',L('A settled world of 61 Cygni A. Its people disagree fiercely over the legacy of the fleet that brought their ancestors here.','Obydlený svět u 61 Cygni A. Jeho lidé se ostře přou o odkaz flotily, která přivezla jejich předky.')),
  flotilla: site(L('The flotilla','Kolonizační flotila'),null,'ship',L('Generation ships travelling towards 61 Cygni A. Children born aboard can grow old before the ships make landfall.','Generační lodě letící k 61 Cygni A. Děti narozené na palubě mohou zestárnout dřív, než lodě přistanou.')),
  canopy: site(L('The Canopy','Horní patra Kaldery'),'yellowstone','city',L('High parts of Chasm City where neighbouring towers have grown together. Wealth buys height above the streets.','Výšková čtvrť Kaldery, kde srostly sousední věže. Za peníze si tu člověk koupí odstup od ulic dole.')),
  perigal: site(L('House Perigal','Sídlo Perigalů'),'yellowstone','habitat',L('One of the independent communities in the Glitter Band. Its authority over its residents is bounded by the Common Articles.','Jedna z nezávislých obcí Třpytného pásu. Její pravomoc nad obyvateli omezují společně přijaté články.')),
  ruskin: site(L('Ruskin-Sartorious'),'yellowstone','habitat',L('An orbital habitat in the Glitter Band. Its polling records give investigators a way to reconstruct who was present.','Orbitální habitat v Třpytném pásu. Záznamy o hlasování pomáhají vyšetřovatelům určit, kdo byl přítomen.')),
  band: site(L('Glitter Band','Třpytný pás'),'yellowstone','habitat',L('Thousands of independent habitats circle Yellowstone. A short flight can take a prefect into an entirely different political system.','Kolem Žlutozemě krouží tisíce nezávislých habitatů. Krátký přelet může prefekta zavést do úplně jiného politického zřízení.')),
  core: site(L('Polling core tower','Věž hlasovacího jádra'),'yellowstone','city',L('A civic installation at the heart of a habitat. Its physical walls matter as much as its network connections.','Zařízení uprostřed habitatu. Jeho skutečné zdi mají stejný význam jako jeho síťová spojení.')),
  panoply: site(L('Panoply','Panoplie'),'yellowstone','habitat',L('The prefects operate from their own orbiting headquarters. From here they can request warrants and send cutters across the Band.','Prefekti pracují z vlastního velitelství na oběžné dráze. Odtud mohou žádat o příkazy a vysílat kutry napříč Pásem.')),
  reclamation: site(L('Reclamation site','Rozebíraný habitat'),'yellowstone','habitat',L('An old habitat being stripped for reuse. The people doing the work leave a different record from its former residents.','Starý habitat se rozebírá pro další využití. Stopy dnešních pracovníků se tu překrývají se stopami někdejších obyvatel.')),
  elysium: site(L('The Voi estate','Sídlo rodu Voi'),'yellowstone','habitat',L('The family home in the childhood strand of Elysium Fire. Household lessons echo questions the prefects are asking years later.','Rodinné sídlo v linii o dětství v románu Požár v Elysiu. Domácí výuka předjímá otázky, které si o léta později kladou prefekti.')),
  watchlist: site(L('Watchlisted habitat','Sledovaný habitat'),'yellowstone','habitat',L('One of the communities watched closely by Panoply. Entering it carries risks even for an experienced officer.','Jedna z obcí, které Panoplie pozorně sleduje. Vstup do ní představuje riziko i pro zkušené prefekty.')),
  spire: site(L('Blood Spire','Krvavá věž'),'golgotha','city',L('A solitary alien structure on Golgotha. Much of its history has to be read from what visitors have left at the doors.','Osamělá mimozemská stavba na Golgotě. Její minulost se musí vyčíst z toho, co návštěvníci zanechali u dveří.')),
  turquoise: site(L('Turquoise'),'turquoise','ocean',L('Human settlements share this ocean world with the Pattern Jugglers. A boat and a swimmer encounter quite different worlds here.','Lidská sídla sdílejí tuto oceánskou planetu s Přetvářeči. Z paluby člunu vypadá svět docela jinak než pod hladinou.')),
  moat: site(L('The Moat','Výzkumná stanice'),'turquoise','habitat',L('A research installation in the Juggler sea. Its boundary lets scientists compare an isolated sample with the ocean beyond.','Výzkumná stanice v moři Přetvářečů. Její hranice umožňuje porovnat oddělený vzorek s volným oceánem.')),
  mars: site(L('Mars'),'sol','planet',L('The Great Wall encloses a settlement on the surface. The military balance is set partly by machines in orbit.','Velká zeď obepíná sídlo na povrchu. O vojenské rovnováze zčásti rozhodují stroje na oběžné dráze.')),
  diadem: site(L('Diadem','Diadém'),'diadem','planet',L('An ice world with an apparently silent colony. Marks in the ice become as important as the base records.','Ledová planeta se zdánlivě ztichlou kolonií. Znaky v ledu začnou mít stejnou váhu jako záznamy základny.')),
  europa: site(L('Europa'),'sol','ocean',L('Jupiter’s icy moon. Its inhabited cities reach deep into the ocean below the crust.','Ledový měsíc Jupiteru. Jeho města sahají hluboko do oceánu pod ledovou kůrou.')),
  petronel: site(L('Petronel'),null,'ship',L('An Ultra ship powered by Conjoiner drives. Its engineers know how to operate machinery whose inner workings are a secret.','Loď ultranautů s pohonem Spojených. Technici umějí obsluhovat zařízení, o jehož vnitřním fungování vědí jen málo.')),
  pallas: site(L('Wild Pallas'),null,'ship',L('A ship carrying sleepers away from Yellowstone. A person woken during the voyage has only the ship’s account of the intervening years.','Loď odvážející spáče od Žlutozemě. Kdo se probudí během letu, má o uplynulých letech jen zprávy z palubního systému.')),
  nightingale: site(L('Nightingale'),'edge','ship',L('A hospital ship from the wars of Sky’s Edge. Its medical equipment has outlasted its original mission.','Nemocniční loď z válek u 61 Cygni. Její lékařské vybavení přečkalo původní poslání.')),
  north: site(L('Deep space','Mezihvězdný prostor'),null,'star',L('The title story ranges far beyond the nearby stars. One numbered stop here stands for a journey of many thousands of years.','Titulní povídka sahá daleko za okolní hvězdy. Jediná zastávka tu zastupuje cestu dlouhou mnoho tisíc let.')),
};

// Reading stops get a local chart even when the world chart cannot assign a
// ship in flight to a star. Revisits use the same point on both charts.
export function localPoints(placeIds) {
  const ids = [...new Set(placeIds)];
  return Object.fromEntries(ids.map((id, i) => {
    const angle = (-150 + i * 360 / ids.length) * Math.PI / 180;
    return [id, [Math.round(50 + 33 * Math.cos(angle)), Math.round(46 + 31 * Math.sin(angle))]];
  }));
}
const symbols = {
  star: '<circle r="15" fill="url(#sun)"/><path d="M0-32v10m0 44v10m-32-32h10m44 0h10" stroke="#e3bf80"/>',
  planet: '<circle r="28" fill="url(#planet)"/><path d="M-21-13q21 12 41 4M-25 5q17 12 40 9" fill="none" stroke="#c8d5d1" opacity=".4"/>',
  ocean: '<circle r="27" fill="url(#sea)"/><path d="M-23-8q8-8 20 0t20 0M-20 7q11-6 21 0t20-1" stroke="#afddd1" fill="none"/>',
  ship: '<path d="m-36 11 48-24 23 2-9 10-46 14z" fill="#8cabb6" stroke="#dae2cf"/><path d="m-35 14 14-1-23 9z" fill="#d09c68"/>',
  habitat: '<ellipse rx="28" ry="13" transform="rotate(-22)" fill="none" stroke="#b7cdd0" stroke-width="5"/><path d="m-23 10 46-20" stroke="#dfc092" stroke-width="3"/>',
  city: '<path d="M-27 18h55M-21 18V-3l8-4v25m1 0v-33l8-6 5 8v31m3 0V-5l8-5 7 5v23" fill="#436271" stroke="#d9ccb0" stroke-width="2"/>',
};
const sky = Array.from({length:140}, (_,i) => {
  const x = (i * 283 + i * i * 17 + 41) % 1000, y = (i * 89 + i * i * 13 + 29) % 600;
  return '<circle cx="'+x+'" cy="'+y+'" r="'+(i%7===0?1.6:.85)+'" opacity="'+(.24 + i%5*.12)+'"/>';
}).join('');
const orbitalGrid = [80,160,240,320,400].map(radius =>
  '<circle cx="500" cy="280" r="'+radius+'" fill="none" stroke="#77949c" opacity=".18" stroke-dasharray="2 6"/>').join('');
const xml = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function chart(title, lang, points) {
  const world = !points;
  const objects = world ? Object.values(sectors).map(({name,x,y}) =>
    '<g transform="translate('+x*10+' '+y*6+')"><circle r="11" fill="none" stroke="#d1aa6c" opacity=".5"/><circle r="4" fill="#ffe9b2"/><text y="29">'+xml(name[lang])+'</text></g>').join('')
    : Object.entries(points).map(([id,[x,y]]) => '<g transform="translate('+x*10+' '+y*6+')">'+symbols[sites[id].kind]+'</g>').join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600">
    <title>${xml(title[lang])}</title>
    <defs>
      <radialGradient id="sky" cx=".32" cy=".34" r=".95"><stop stop-color="#28434f"/><stop offset=".55" stop-color="#142936"/><stop offset="1" stop-color="#09141f"/></radialGradient>
      <radialGradient id="planet" cx=".28" cy=".2" r=".85"><stop stop-color="#f1d7a4"/><stop offset=".45" stop-color="#b78966"/><stop offset="1" stop-color="#243544"/></radialGradient>
      <radialGradient id="sea" cx=".25" cy=".2" r=".9"><stop stop-color="#c5e6dc"/><stop offset=".55" stop-color="#49838e"/><stop offset="1" stop-color="#163745"/></radialGradient>
      <radialGradient id="sun"><stop stop-color="#fff6d4"/><stop offset=".65" stop-color="#ebc290"/><stop offset="1" stop-color="#a97654"/></radialGradient>
      <pattern id="grid" width="100" height="75" patternUnits="userSpaceOnUse"><path d="M100 0H0V75" fill="none" stroke="#7393a0" opacity=".15"/></pattern>
    </defs>
    <style>text{fill:#f6e8cf;font:600 19px Georgia,serif;text-anchor:middle;paint-order:stroke;stroke:#142835;stroke-width:5px;stroke-linejoin:round}</style>
    <rect width="1000" height="600" fill="url(#sky)"/><rect width="1000" height="600" fill="url(#grid)"/>
    <g fill="#e8dac5">${sky}</g>${orbitalGrid}
    <path d="M32 54V32h23m890 0h23v22M32 546v22h23m890 0h23v-22" fill="none" stroke="#c6ac80" opacity=".65"/>
    ${world ? '<path d="M32 474h936" stroke="#8b9da0" opacity=".6"/><text x="500" y="501" style="font:16px system-ui">'+(lang==='en'?'Other settings · schematic positions':'Další dějiště · schematické polohy')+'</text>' : ''}
    ${objects}</svg>`;
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
}
