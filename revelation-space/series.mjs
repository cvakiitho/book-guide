import { L } from './content.mjs';
import { revelation, redemption, absolution, inhibitorPhase } from './books/inhibitors.mjs';
import { prefect, elysium, vendetta } from './books/dreyfus.mjs';
import { chasmCity } from './books/chasm-city.mjs';
import { dogs, north } from './books/stories.mjs';

const inhibitors = L('The Inhibitor Sequence','Cyklus o Zmarech');
const dreyfus = L('The Prefect Dreyfus Emergencies','Případy prefekta Dreyfuse');
export const volumes = [
  ...[revelation, redemption, absolution, inhibitorPhase].map(v => ({...v, branch:inhibitors})),
  {...chasmCity, branch:L('Standalone novel','Samostatný román')},
  ...[prefect, elysium, vendetta].map(v => ({...v, branch:dreyfus})),
  {...dogs, branch:L('Two novellas','Dvě novely')},
  {...north, branch:L('Eight stories','Osm povídek')},
];

export const atlasTitle = L('Atlas of Revelation Space','Atlas Odhaleného vesmíru');
export const settings = {
  DESCRIPTION:'An English and Czech reading companion to Alastair Reynolds’s Revelation Space universe, with star charts, characters, reading notes and quizzes.',
  PAGE_TITLE:'Revelation Space — Book Guide',
  CREST:'<svg class="crest" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor"><circle cx="24" cy="24" r="10" stroke-width="2"/><ellipse cx="24" cy="24" rx="22" ry="6" transform="rotate(-33 24 24)" stroke-width="2"/><path d="m38 3 1.3 3.7L43 8l-3.7 1.3L38 13l-1.3-3.7L33 8l3.7-1.3Z" fill="currentColor" stroke="none"/></svg>',
  PREFS_KEY:'revelation_space_preferences',
  MAP_ALT:atlasTitle.en, EN_MAP_ALT:atlasTitle.en, CS_MAP_ALT:atlasTitle.cs,
  EN_BRAND_TITLE:'Revelation Space', CS_BRAND_TITLE:'Odhalený vesmír',
  EN_BRAND_SUB:'A reader’s guide to Alastair Reynolds', CS_BRAND_SUB:'Čtenářský průvodce dílem Alastaira Reynoldse',
  EN_MAP_TITLE:atlasTitle.en, CS_MAP_TITLE:atlasTitle.cs,
  EN_WORLD_INTRO:'Reading order, places and ideas from this book. In Reader mode, notes about the plot open as you read.',
  CS_WORLD_INTRO:'Pořadí četby, místa a pojmy z této knihy. V režimu Čtenář se poznámky o ději odkrývají podle postupu v knize.',
  EN_INFO_NAMES:'<b>Reading alongside the book.</b> Each novel has six movements. Mark one as read when you reach its scene. The badges follow each series separately. The diamond marks Chasm City and S marks the short fiction.',
  CS_INFO_NAMES:'<b>Při četbě.</b> Každý román má šest částí. Část označ jako přečtenou, až k příslušné scéně dojdeš. Číslování odpovídá pořadí v jednotlivých cyklech. Kosočtverec označuje Kalderu, písmeno S krátké prózy.',
  EN_FOOTER:'An unofficial reading companion to the fiction of Alastair Reynolds',
  CS_FOOTER:'Neoficiální čtenářský průvodce světem Alastaira Reynoldse',
  EN_ARTIFACT_NAME:'Artefact', CS_ARTIFACT_NAME:'Artefakt',
  EN_WORLD_RACES:'People and societies', CS_WORLD_RACES:'Lidé a společnosti',
  EN_WORLD_HISTORY:'History', CS_WORLD_HISTORY:'Dějiny'
};
export const readingNotes = [
  {ic:'book',title:L('Where to begin','Kde začít'),text:L('Start the Inhibitor Sequence with Revelation Space, then read Redemption Ark, Absolution Gap and Inhibitor Phase. Chasm City stands on its own. Read it after Revelation Space if you want to explore Yellowstone before continuing with Redemption Ark.','Cyklus o Zmarech otevři Odhaleným vesmírem. Následují Archa, Údolí vykoupení a Čas vlků. Kaldera stojí samostatně. Pokud se chceš před Archou podívat na Žlutozemi zblízka, sáhni po ní po Odhaleném vesmíru.')},
  {ic:'eye',title:L('The Dreyfus investigations','Dreyfusovy případy'),text:L('For a detective’s way into the setting, start with Aurora Rising, originally published as The Prefect. Elysium Fire and Machine Vendetta follow the same officers. Their cases take place earlier in Yellowstone’s history.','Detektivní cestu do tohoto světa nabízí Prefekt, v originále The Prefect a v novějších vydáních Aurora Rising. Případy stejných vyšetřovatelů pokračují romány Požár v Elysiu a Mechanická vendeta. Odehrávají se v dřívějších dějinách Žlutozemě.')},
  {ic:'scroll',title:L('Reading the short fiction','Jak číst krátké prózy'),text:L('Diamond Dogs, Turquoise Days pairs two novellas. Galactic North has eight stories. Its title story reaches into the far future, so save it until after the novels if you want to discover that future there first.','Diamond Dogs, Turquoise Days obsahuje dvě novely. V Galactic North je osm povídek. Titulní Galaktický sever sahá do daleké budoucnosti. Chceš-li ji nejprve poznat v románech, nech si povídku až po nich.')},
  {ic:'book',title:L('The Revelation Space Collection (2025)','The Revelation Space Collection (2025)'),text:L('The two-volume edition gathers both earlier collections and five further stories. In Volume 2 look for Monkey Suit, The Last Log of the Lachrimosa, Night Passage, Open and Shut and Plague Music. Open and Shut is a short Dreyfus case that fits between Aurora Rising and Elysium Fire.','Dvousvazkové vydání spojuje obě starší sbírky a pět dalších povídek. Ve druhém svazku najdeš Monkey Suit, The Last Log of the Lachrimosa, Night Passage, Open and Shut a Plague Music. Krátký Dreyfusův případ Open and Shut patří mezi Prefekta a Požár v Elysiu.')}
];

export const contentNotes = {
  'revelation-space': [L('Exposure and a dangerous dig.','Ohrožení v bouři při vykopávkách.'),L('Stalking, coercion and threats to a loved one.','Pronásledování, nátlak a ohrožení blízkého člověka.'),L('Invasive technology and illness.','Invazivní technika a nemoc.'),L('Hostages and threats to civilians.','Rukojmí a ohrožení civilistů.'),L('Loss of bodily autonomy.','Ztráta kontroly nad vlastním tělem.'),L('Death, transformation and extinction.','Smrt, proměna těla a vyhynutí.')],
  'redemption-ark':[L('War memories and life-altering injuries.','Vzpomínky na válku a vážná zranění.'),L('Bereavement and a dangerous flight.','Zármutek a nebezpečný let.'),L('Captivity and coercion.','Zajetí a nátlak.'),L('Civilian populations in danger.','Ohrožení civilního obyvatelstva.'),L('Violent deaths and bodily transformation.','Násilná úmrtí a tělesné proměny.'),L('Mass displacement and loss.','Hromadné vysídlení a ztráty na životech.')],
  'absolution-gap':[L('Isolation and memories of war.','Osamění a vzpomínky na válku.'),L('Confinement and the death of a hostage.','Věznění a smrt rukojmí.'),L('Torture, death and an endangered child.','Mučení, smrt a ohrožení dítěte.'),L('Religious coercion.','Náboženský nátlak.'),L('Hostages and mass destruction.','Rukojmí a rozsáhlá zkáza.'),L('Bereavement and planetary devastation.','Ztráta blízkých a zpustošení planet.')],
  'inhibitor-phase':[L('Fear of detection and harm to refugees.','Strach z odhalení a ohrožení uprchlíků.'),L('Threats against a whole community.','Vyhrožování celé obci.'),L('Trauma and intrusive memories.','Trauma a vtíravé vzpomínky.'),L('Captivity and the threat of being eaten.','Věznění a hrozba pozření.'),L('Loss of self and forced recollection.','Ztráta vlastní identity a vynucené vzpomínání.'),L('Fatal injuries and sacrifice.','Smrtelná zranění a obětování života.')],
  'chasm-city':[L('Murder and grief.','Vražda a zármutek.'),L('Disorientation and illness.','Dezorientace a nemoc.'),L('Childhood trauma and violence aboard ship.','Trauma z dětství a násilí na lodi.'),L('Humans hunted for sport.','Lov lidí pro zábavu.'),L('Exploitation of a living creature.','Zneužívání živého tvora.'),L('Torture and violation of memory.','Mučení a zásahy do paměti.')],
  'aurora-rising':[L('Threats during an arrest.','Výhrůžky při zásahu.'),L('Mass death at a crime scene.','Místo činu s velkým počtem obětí.'),L('Threats to witnesses.','Ohrožení svědků.'),L('Violence against trapped civilians.','Násilí vůči uvězněným civilistům.'),L('Traumatic recollections.','Traumatické vzpomínky.'),L('Machine violence and loss of life.','Násilí strojů a ztráty na životech.')],
  'elysium-fire':[L('Sudden deaths.','Náhlá úmrtí.'),L('Graphic handling of human remains.','Podrobný popis zacházení s lidskými ostatky.'),L('Parental pressure.','Nátlak rodičů.'),L('Fatal brain injuries.','Smrtelná poranění mozku.'),L('Manipulation and family abuse.','Manipulace a zneužívání v rodině.'),L('Body horror and loss of identity.','Tělesné proměny a ztráta identity.')],
  'machine-vendetta':[L('The violent death of an officer.','Násilná smrt prefektky.'),L('An attack on a habitat.','Útok na habitat.'),L('A child bereaved.','Zármutek po smrti matky.'),L('Grief and guilt.','Žal a pocit viny.'),L('Loss of control and lethal machines.','Ztráta kontroly a smrtící stroje.'),L('Death of a close colleague.','Smrt blízkého kolegy.')],
  'diamond-dogs-turquoise-days':[L('Unease and obsession.','Neklid a posedlost.'),L('Graphic surgery and mutilation.','Podrobné popisy operací a zmrzačení.'),L('Irreversible surgery and death.','Nevratné tělesné zásahy a smrt.'),L('Loss of a sibling.','Ztráta sourozence.'),L('Violence at a research station.','Násilí na výzkumné stanici.'),L('Deaths at sea and destruction of settlements.','Úmrtí na moři a ničení osad.')],
  'galactic-north':[L('War and an attack on a child’s home.','Válka a útok na domov dítěte.'),L('Corpses and the loss of a colony.','Mrtvá těla a zánik kolonie.'),L('Betrayal and underwater violence.','Zrada a násilí pod vodou.'),L('Imprisonment and painful separation.','Věznění a bolestné odloučení.'),L('Invasive surgery and disorientation.','Invazivní operace a dezorientace.'),L('Cruelty to captive beings.','Krutost vůči vězněným tvorům.'),L('Forced surgery and severe body horror.','Vynucené operace a drastické tělesné proměny.'),L('Piracy, torture and the loss of worlds.','Pirátství, mučení a zánik světů.')]
};
