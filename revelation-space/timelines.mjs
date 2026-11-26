import { L } from './content.mjs';

// Chronological within each book. The last field is the movement that reveals
// the event; this can differ from chronological order in interleaved stories.
export const timelines = {
  'revelation-space':[
    ['2524',L('Yellowstone','Žlutozemě'),L('Khouri makes a living in Chasm City while the trail of her husband grows cold.','Kuriová se živí v Kaldeře a stopa po jejím manželovi chladne.'),2],
    ['2551',L('Resurgam','Obroda'),L('Sylveste works the Mantell dig. The ruins he studies are already nearly a million years old.','Sylveste vede vykopávky u Výspy. Ruiny, které zkoumá, jsou už téměř milion let staré.'),1],
    ['2566',L('Arrival','Přílet'),L('The Infinity reaches Resurgam. The stories told against different clocks finally meet.','Nostalgie přilétá k Obrodě. Příběhy líčené v různých časech se konečně protnou.'),4],
    ['2567',L('Hades','Hádes'),L('The expedition crosses to Cerberus. A human lifetime intersects the far longer history of the Inhibitors.','Výprava se dostává ke Kerberu. Čas lidského života se protne s mnohem delšími dějinami Zmarů.'),6]
  ],
  'redemption-ark':[
    ['2605',L('Galiana’s return','Galianin návrat'),L('A returning deep-space expedition brings the Nest evidence of what is stirring outside human space.','Výprava z hlubin vesmíru přiváží do hnízda důkazy o tom, co se probouzí za hranicemi lidského prostoru.'),1],
    ['2615',L('Yellowstone','Žlutozemě'),L('Clavain breaks ranks and looks beyond the Nest for a ship and allies.','Clavain se vzepře velení a hledá loď a spojence mimo hnízdo.'),3],
    ['2633',L('Delta Pavonis'),L('The rival expeditions reach the system where Volyova holds the cache.','Obě soupeřící výpravy dorazí do soustavy, kde má Voljovová zbraně.'),5],
    [L('Mid-27th century','Polovina 27. století'),L('Ararat'),L('The evacuees begin life in another system. Nearly a generation has passed since the confrontation.','Evakuovaní začínají žít v jiné soustavě. Od střetu mezitím uplynula téměř celá generace.'),6]
  ],
  'absolution-gap':[
    ['2615',L('Hela'),L('Quaiche makes the observation that pilgrims will spend their lives trying to repeat.','Quaiche pozoruje jev, který se poutníci budou celý život snažit znovu spatřit.'),2],
    ['2675',L('Ararat'),L('A capsule reaches the settlement after more than two decades on the ocean world.','Po více než dvou desetiletích života na vodní planetě přiletí k osadě pouzdro.'),1],
    [L('The later Hela strand','Pozdější děj na Hele'),L('The cathedrals','Katedrály'),L('Rashmika can travel as a pilgrim because Quaiche’s observation has become an institution.','Rašmika se může vydat za katedrálami jako poutnice, protože z Quaichova pozorování vyrostla celá instituce.'),4],
    [L('Centuries later','O staletí později'),L('The frame story','Rámcový příběh'),L('An older Aura looks back on the choice made on Hela.','Zestárlá Aura se ohlíží za rozhodnutím na Hele.'),6]
  ],
  'inhibitor-phase':[
    [L('Before Sun Hollow','Před založením osady'),L('Mars'),L('The memories surfacing in Miguel belong to a much earlier chapter of human expansion.','Vzpomínky, které se Miguelovi vynořují, patří k mnohem starší kapitole lidského osidlování vesmíru.'),3],
    ['2780',L('Michaelmas','Michaelin'),L('Miguel has spent decades keeping the settlement hidden when the incoming ship appears.','Když se objeví přilétající loď, má Miguel za sebou desítky let strávených ochranou úkrytu.'),1],
    [L('Across the following decades','V dalších desetiletích'),L('From Ararat to Charybdis','Od Araratu k Charybdě'),L('Each crossing takes time away from the lives Miguel and his companions left behind.','Každá další cesta vzdaluje Miguela a jeho druhy od životů, které zanechali doma.'),6]
  ],
  'chasm-city':[
    ['2083',L('The founding voyage','Zakladatelská výprava'),L('The flotilla leaves for 61 Cygni A. Generations will live aboard before anyone reaches its destination.','Flotila vyráží k 61 Cygni A. Než někdo dorazí do cíle, prožije na palubě svůj život několik generací.'),3],
    ['2510',L('Yellowstone','Žlutozemě'),L('The outbreak of the Melding Plague divides the city’s history into a before and an after.','Propuknutí tavomoru rozdělí dějiny města na dobu před katastrofou a po ní.'),2],
    ['2517',L('Arrival','Příjezd'),L('Tanner comes to a city whose great disaster is already seven years in the past.','Tanner přichází do města, od jehož katastrofy už uplynulo sedm let.'),2]
  ],
  'aurora-rising':[
    [L('Nine years before the case','Devět let před případem'),L('The Clockmaker','Hodinář'),L('An earlier disaster left Aumonier with an injury and Panoply with unfinished business.','Předchozí katastrofa zanechala Aumonierové zranění a Panoplii neuzavřený případ.'),5],
    ['2427',L('The Glitter Band','Třpytný pás'),L('The Perigal sanction and the investigation at Ruskin-Sartorious take place while the Band is flourishing.','Sankce proti Perigalům a vyšetřování na Ruskin-Sartoriousu probíhají v dobách rozkvětu Pásu.'),2]
  ],
  'elysium-fire':[
    [L('One generation earlier','O generaci dříve'),L('The Voi household','Domácnost rodu Voi'),L('The brothers learn the privileges they will carry into public life.','Bratři poznávají rodové výsady, které si později odnesou do veřejného života.'),3],
    ['2429',L('Two years after Aurora','Dva roky po Auroře'),L('Garlin can still draw a crowd by reminding voters what their prefects did in the emergency.','Garlin stále dokáže přilákat dav, když voličům připomene kroky prefektů za poslední krize.'),1]
  ],
  'machine-vendetta':[
    [L('Four years before Tench’s death','Čtyři roky před smrtí Tenchové'),L('A case changes hands','Předání případu'),L('Dreyfus passes a personal inquiry to a colleague. Only later can he trace the consequences.','Dreyfus svěří pátrání, které se ho osobně týká, kolegyni. Důsledky pochopí až zpětně.'),4],
    [L('After Elysium Fire','Po Požáru v Elysiu'),L('The third emergency','Třetí krize'),L('The network still bears the marks of Panoply’s earlier bargains with machine minds.','V síti zůstávají stopy dávnějších dohod Panoplie se strojovými inteligencemi.'),5]
  ],
  'diamond-dogs-turquoise-days':[
    [L('Before the expedition','Před výpravou'),L('Chasm City','Kaldera'),L('Swift and Childe renew a rivalry that began with the games of their youth.','Swift a Childe se vracejí k soupeření, které začalo hrami v mládí.'),1],
    [L('Years before the visitors','Několik let před návštěvou lodi'),L('The dive','Ponor'),L('Naqi and Mina go into the sea together. Naqi is the one who has to live ashore afterwards.','Naqi s Minou se společně ponoří do moře. Na souši pak musí žít sama Naqi.'),4],
    ['2541',L('Turquoise'),L('Voice of Evening arrives at a world with a memory of its own.','Voice of Evening připluje ke světu, který má vlastní paměť.'),5]
  ],
  'galactic-north':[
    ['2205',L('Mars'),L('The attempt to escape the blockade begins a new era of interstellar voyages.','Pokus uniknout blokádě otevírá nové období mezihvězdných cest.'),1],
    ['2217',L('Diadem','Diadém'),L('Clavain encounters an earlier human settlement and an older, stranger intelligence.','Clavain narazí na starší lidskou kolonii a ještě starší, podivnější inteligenci.'),2],
    ['2303',L('Hirondelle'),L('An attack on Irravel’s ship begins a pursuit that runs across the rest of the collection’s timespan.','Útok na loď kapitánky Irravel odstartuje pronásledování přesahující čas všech ostatních povídek sbírky.'),8],
    [L('Far future','Daleká budoucnost'),L('Galactic North','Galaktický sever'),L('Irravel travels long enough to see familiar star systems cease to exist in their old form.','Irravel putuje tak dlouho, až důvěrně známé hvězdné soustavy přestanou existovat ve své někdejší podobě.'),8]
  ]
};
