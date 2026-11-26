import { L, movement, check, link, term } from '../content.mjs';

export const revelation = {
  slug: 'revelation-space', title: L('Revelation Space', 'Odhalený vesmír'), year: 2000, badge: 'I',
  parts: [L('Three clocks', 'Trojí čas'), L('The Hades system', 'Soustava Hádu')],
  cast: { sylveste: 1, pascale: 1, khouri: 2, volyova: 3 },
  relations: [
    link(2, 'sylveste', 'pascale', L('gives interviews to', 'poskytuje rozhovory'), L('Writing a life', 'Životopis'), L('Pascale can put questions to the archaeologist even when his enemies control access to the dig.', 'Pascale může archeologovi klást otázky i v době, kdy o přístupu k vykopávkám rozhodují jeho odpůrci.')),
    link(3, 'volyova', 'khouri', L('recruits', 'přibírá na palubu'), L('A vacancy aboard ship', 'Volné místo na lodi'), L('Each woman needs something from the other. Their first agreement depends on what both leave unsaid.', 'Obě ženy od sebe něco potřebují. Jejich první dohoda závisí i na tom, co si zamlčí.'))
  ],
  terms: [
    term(1,L('Amarantin', 'Amaranti'),L('The winged inhabitants of ancient Resurgam. Their remains survive in layers of rock that Sylveste can date.', 'Okřídlení obyvatelé dávné Obrody. Jejich pozůstatky leží ve vrstvách hornin, jejichž stáří dokáže Sylveste určit.')),
    term(3,L('Reefersleep', 'Kryospánek'),L('Passengers can sleep through the decades of a crossing. People who stay awake age and remember those years.', 'Cestující mohou prospat desítky let letu. Kdo zůstane vzhůru, zestárne a ty roky si pamatuje.'))
  ],
  movements: [
    movement('resurgam', 2, L('The dig at Mantell', 'Vykopávky u Výspy'),
      L('A storm is about to bury the excavation. Dan Sylveste keeps his team working long enough to uncover an Amarantin obelisk. Back among the colonists, hunger and the cost of his expedition carry more weight than the discovery.', 'Blíží se bouře, která zasype vykopávky. Dan Sylveste přiměje tým vytrvat, dokud neodhalí amarantský obelisk. Pro kolonisty mají hlad a náklady na výpravu větší váhu než samotný objev.'),
      L('Watch who gets to decide when the dig is over.', 'Všímej si, kdo smí ukončit práci na vykopávkách.'),
      L('What would the obelisk have to tell the colonists to justify that risk?', 'Co by musel obelisk kolonistům prozradit, aby takové riziko stálo za to?'),
      check(L('Whose past is Sylveste excavating?', 'Čí minulost Sylveste odkrývá?'),L('The Amarantin’s','Amarantů'),L('The Ultras’','Ultranautů'),L('His family’s','Své rodiny'))
    ),
    movement('chasm', 3, L('A commission', 'Zakázka'),
      L('On Yellowstone, Ana Khouri makes a living hunting paying clients. The Mademoiselle offers her a different target, Sylveste, and claims to know what happened to the husband Khouri lost between the stars.', 'Na Žlutozemi se Ana Kuriová živí lovem platících klientů. Mademoiselle jí nabídne jiný cíl, Sylvesta, a tvrdí, že ví, co se stalo s manželem, kterého Ana ztratila při cestě mezi hvězdami.'),
      L('Check the year when the point of view changes.', 'Při změně vypravěče si všimni letopočtu.'),
      L('What makes the offer so hard for Khouri to refuse?', 'Proč je pro Anu tak těžké nabídku odmítnout?'),
      check(L('What does Khouri hope to learn about?', 'Co chce Ana zjistit?'),L('Her husband’s fate','Osud svého manžela'),L('A fossil','Stáří zkameněliny'),L('A stolen ship','Polohu ukradené lodi'))
    ),
    movement('infinity', 4, L('The gunnery', 'Zbraňové oddělení'),
      L('Ilia Volyova needs a replacement to handle the weapons aboard Nostalgia for Infinity. Khouri gets the berth. The ship is carrying a captain kept frozen to slow a plague, and the officers want the help of Sylveste’s father Calvin, a surgeon preserved as a simulation.', 'Ilja Voljovová hledá obsluhu zbraní na lodi Nostalgie po nekonečnu. Místo získá Ana. Kapitána udržuje posádka ve zmrazeném stavu, aby zpomalila postup tavomoru. Důstojníci hledají pomoc u Sylvestova otce Calvina, chirurga uchovaného v podobě simulace.'),
      L('A patient and an arsenal both need a caretaker. Notice who has the keys to each.', 'Pacient i zbrojnice potřebují správce. Kdo má ke kterému z nich přístup?'),
      L('How much does Volyova owe a recruit about the last person to hold the job?', 'Co má Voljovová novému člověku říct o jeho předchůdci?'),
      check(L('Why is the captain kept cold?', 'Proč udržují kapitána v chladu?'),L('To slow the plague','Aby zpomalili tavomor'),L('To pilot the ship','Aby mohl řídit loď'),L('To hide his age','Aby skryli jeho věk'))
    ),
    movement('resurgam', 4, L('Terms of passage', 'Podmínky přepravy'),
      L('The ship’s arrival gives Sylveste a way beyond the dig. With Pascale beside him, he bargains with the officers. They can have Calvin’s help with the captain if they will take him to the object called Cerberus.', 'Přílet lodi dává Sylvestovi možnost dostat se dál než k vykopávkám. S Pascale po boku vyjednává s důstojníky. Získají Calvinovu pomoc s léčbou kapitána, pokud Sylvesta dopraví ke Kerberu.'),
      L('Listen for the price attached to each promise.', 'Sleduj, co si kdo za svůj slib vyžádá.'),
      L('Which side can afford to walk away from this deal?', 'Která strana si může dovolit od dohody odstoupit?'),
      check(L('Where does Sylveste want passage?', 'Kam se chce Sylveste dostat?'),L('Cerberus','Ke Kerberu'),L('Mars','Na Mars'),L('Sky’s Edge','Na Skyovo vítězství'))
    ),
    movement('cerberus', 4, L('Reading the surface', 'Čtení povrchu'),
      L('The surface of Cerberus erases damage. Sylveste treats the shell as evidence of deliberate construction. Volyova and Khouri have another piece of the puzzle aboard ship, a presence named Sun Stealer that can act through machinery.', 'Povrch Kerberu sám zaceluje poškození. Sylveste v tom vidí důkaz, že plášť někdo postavil. Voljovová a Kuriová mají na lodi další dílek skládačky. Působí tam bytost zvaná Zloděj slunce, která může jednat prostřednictvím strojů.'),
      L('Compare what the surface preserves with what it wipes away.', 'Porovnej, co se na povrchu uchová a co z něj zmizí.'),
      L('What could an archaeologist infer from the absence of a crater?', 'Co může archeolog vyvodit z toho, že někde chybí kráter?'),
      check(L('What is unusual about the shell?', 'Čím je plášť zvláštní?'),L('It repairs itself','Sám se opravuje'),L('It is transparent','Je průhledný'),L('It is made of ice','Je z ledu'))
    ),
    movement('hades', 5, L('The last crossing', 'Poslední přechod'),
      L('Cerberus contains a trap for starfaring intelligence. Sylveste’s expedition trips it. Dan and Pascale survive in the Hades matrix, while Volyova and Khouri are left with a ship transformed by its captain and a warning already sent into space.', 'V Kerberu čeká past na civilizace schopné mezihvězdného letu. Sylvestova výprava ji spustí. Dan a Pascale přežijí v matrici Hádu. Voljovové a Kuriové zůstane loď proměněná kapitánem a do vesmíru už míří varovný signál.'),
      L('Follow the fates of the people on the ship and those who leave it.', 'Sleduj osudy těch, kdo zůstali na lodi, i těch, kdo ji opustili.'),
      L('If a mind survives a crossing that its body cannot, who has made the journey?', 'Kdo vlastně vykonal cestu, kterou přežila mysl, ale tělo ji nepřežilo?'),
      check(L('Where do Dan and Pascale endure?', 'Kde Dan a Pascale přežijí?'),L('In the Hades matrix','V matrici Hádu'),L('In Mantell','Ve Výspě'),L('In the gunnery','Ve zbraňovém oddělení'))
    )
  ]
};

export const redemption = {
  slug: 'redemption-ark', title: L('Redemption Ark','Archa'), year: 2002, badge: 'II',
  parts: [L('Orders','Rozkazy'),L('Passengers','Cestující')],
  cast: { clavain:1, skade:1, bax:2, scorpio:3, volyova:4, khouri:4 },
  relations: [link(3,'skade','clavain',L('pursues','pronásleduje'),L('Two Conjoiner fleets','Dvě flotily Spojených'),L('They once received the same orders. Desertion puts the same cache at the end of two different journeys.','Kdysi dostali týž rozkaz. Po Clavainově dezerci míří ke stejnému skladu dvě různé výpravy.')),link(4,'volyova','khouri',L('works with','spolupracuje'),L('The people below','Lidé na povrchu'),L('From orbit the two women can see the danger long before the colonists do.','Obě ženy mohou z oběžné dráhy rozeznat nebezpečí mnohem dřív než kolonisté.'))],
  terms: [term(1,L('Conjoiners','Spojení'),L('Their neural links allow a thought or calculation to pass among many minds. Skade can still keep a secret.','Jejich nervová spojení umožňují sdílet myšlenky a výpočty. I mezi nimi si však Skade může uchovat tajemství.')),term(4,L('Cache weapons','Zbraňové komplexy'),L('These machines travelled in the hold of the Infinity. Ownership, access and the ability to fire them are three different things.','Tyto stroje putovaly v nákladním prostoru Nostalgie. Vlastnit je, mít k nim přístup a umět je odpálit jsou tři různé věci.'))],
  movements: [
    movement('nest', 3, L('Orders from the Nest','Rozkazy z hnízda'),
      L('Skade wants Nevil Clavain to help recover a cache of weapons near Resurgam. Evidence that alien machines are stirring gives the Conjoiners reason to run, but only a few know who will have places aboard their ships.','Skade chce po Nevilu Clavainovi, aby jí pomohl získat zbraně u Obrody. Zprávy o probouzejících se strojích dávají Spojeným důvod k útěku. Jen málokdo ví, na koho při něm zbude místo.'),
      L('Trace who hears which part of the plan.','Sleduj, kdo zná kterou část plánu.'),
      L('Can a group mind give informed consent if its leaders withhold facts?','Může kolektivní mysl odpovědně souhlasit, když jí vedení tají fakta?'),
      check(L('What is Skade trying to recover?','Co chce Skade získat?'),L('A weapons cache','Zásobu zbraní'),L('Fossils','Zkameněliny'),L('A polling core','Hlasovací jádro'))
    ),
    movement('rust', 3, L('A pilot’s promise','Pilotčin slib'),
      L('Antoinette Bax flies with her father’s body aboard the Storm Bird. His wish for burial in a giant planet draws her across a military cordon. A private act of mourning brings a civilian pilot into the war.','Antoinette Baxová veze na lodi Storm Bird tělo svého otce. Chtěl být pohřben v obří planetě. Aby mu přání splnila, musí překročit vojenskou uzávěru. Válka tak dostihne civilní pilotku při docela soukromém letu.'),
      L('Keep the purpose of Bax’s flight in mind when others call it reckless.','Až někdo nazve let neuváženým, připomeň si, proč Baxová letí.'),
      L('What kind of promise is worth crossing a blockade for?','Kvůli jakému slibu stojí za to proletět blokádou?'),
      check(L('Whom is Bax carrying?','Koho Baxová převáží?'),L('Her father','Svého otce'),L('Skade'),L('A prefect','Prefekta'))
    ),
    movement('chasm', 4, L('A change of allegiance','Změna stran'),
      L('Clavain deserts rather than leave most of humanity behind. On Yellowstone he finds unlikely help from the criminal underworld and Scorpio, a hyperpig. They assemble a pursuit aboard Zodiacal Light.','Clavain dezertuje, protože nechce nechat většinu lidstva napospas osudu. Na Žlutozemi najde nečekanou pomoc v podsvětí a u hyperprasete Scorpia. Na lodi Zodiacal Light se vydají za Skade.'),
      L('Notice who can offer a ship and who can offer trust.','Rozlišuj, kdo může poskytnout loď a kdo důvěru.'),
      L('What does Scorpio risk by putting his people behind a deserter?','Co Scorpio riskuje, když své lidi svěří dezertérovi?'),
      check(L('Who changes sides?','Kdo přejde na druhou stranu?'),L('Clavain'),L('Volyova','Voljovová'),L('Khouri','Kuriová'))
    ),
    movement('resurgam', 4, L('A sun under construction','Přestavba slunce'),
      L('At Delta Pavonis, machines are taking apart a giant planet and using the material to work on the star. Volyova realises the target is Resurgam. Fighting for the guns will mean little unless someone can lift people off the surface.','U Delty Pavonis stroje rozebírají obří planetu a získanou hmotou zasahují do hvězdy. Voljovová pochopí, že cílem je Obroda. Získat zbraně nebude mít velký význam, pokud nikdo nedokáže dostat lidi z povrchu.'),
      L('Compare the time a star gives the colony with the time a ship needs.','Porovnej čas, který kolonii zbývá, s časem potřebným k odletu.'),
      L('Which is the scarcer resource now, weapons or room?','Čeho je teď větší nedostatek, zbraní, nebo místa?'),
      check(L('Which colony is in danger?','Která kolonie je ohrožena?'),L('Resurgam','Obroda'),L('Mars'),L('Turquoise'))
    ),
    movement('infinity', 5, L('A contested hold','Spor o náklad'),
      L('Clavain and Skade reach the system with rival claims on the cache. Volyova has lived with these weapons for years. As ships and crews turn on one another, the captain of the Infinity acts through the hull itself.','Clavain a Skade přilétají do soustavy a oba si nárokují zbraňové komplexy. Voljovová s nimi žije už léta. Když se lodě i posádky obrátí proti sobě, kapitán Nostalgie jedná prostřednictvím samotného trupu.'),
      L('Listen for moments when someone addresses a ship as a person.','Všimni si, kdy někdo k lodi promluví jako k člověku.'),
      L('Who can speak for the captain now?','Kdo nyní může mluvit za kapitána?'),
      check(L('What body can the captain act through?','Skrze jaké tělo může kapitán jednat?'),L('The ship','Skrze loď'),L('The star','Skrze hvězdu'),L('A cloned pilot','Skrze klon pilota'))
    ),
    movement('ararat', 4, L('Landfall','Přistání'),
      L('The Infinity carries refugees away from Resurgam. Many have been left behind. The ship comes down in the ocean of a Pattern Juggler world, where an evacuation fleet must begin the harder work of becoming a settlement.','Nostalgie odváží z Obrody uprchlíky. Mnoho lidí muselo zůstat na místě. Loď přistává v oceánu na planetě Přetvářečů a z evakuační výpravy se musí stát osada.'),
      L('Return to the question of places aboard a ship from the opening.','Vrať se k úvodní otázce, na koho zbude místo na palubě.'),
      L('What does rescue mean to someone who helped choose who boarded?','Co znamená záchrana pro člověka, který rozhodoval o nástupu na palubu?'),
      check(L('Where does the Infinity settle?','Kde Nostalgie přistane?'),L('In an ocean','V oceánu'),L('Inside a star','Uvnitř hvězdy'),L('On Mars','Na Marsu'))
    )
  ]
};

export const absolution = {
  slug:'absolution-gap', title:L('Absolution Gap','Údolí vykoupení'), year:2003, badge:'III',
  parts:[L('Two worlds','Dva světy'),L('The procession','Procesí')],
  cast:{scorpio:1,clavain:1,quaiche:2,khouri:3,rashmika:4},
  relations:[
    link(1,'scorpio','clavain',L('seeks out','vyhledá'),L('A reluctant adviser','Zdráhavý rádce'),L('Scorpio runs the settlement. A capsule from space sends him back to the man who withdrew from it.','Scorpio vede osadu. Kvůli pouzdru z vesmíru jde za mužem, který se rozhodl žít v ústraní.')),
    link(4,'rashmika','quaiche',L('questions','zpochybňuje'),L('Witnesses on Hela','Svědkové na Hele'),L('Quaiche has built a church around his observation. Rashmika brings the habits of someone who reads fossils for a living.','Quaiche na svém pozorování založil církev. Rašmika přistupuje ke svědectví jako někdo, kdo zkoumá zkameněliny.'))
  ],
  terms:[term(2,L('Haldora'),L('This gas giant fills much of the sky above its moon Hela. Looking away can mean missing the one observation you came to make.','Tento plynný obr zabírá velkou část oblohy svého měsíce Hely. Stačí odvrátit zrak a člověk může zmeškat právě ten jev, kvůli němuž se dívá.')),term(4,L('The moving cathedrals','Pohyblivé katedrály'),L('The churches travel over the ice so their observers can keep Haldora above the horizon. Worship here requires engines, fuel and a passable road.','Chrámy putují po ledu, aby pozorovatelům Haldora nezapadla za obzor. Bohoslužba tu vyžaduje motory, palivo a sjízdnou cestu.'))],
  movements:[
    movement('ararat', 3, L('The capsule','Pouzdro'),
      L('Twenty-three years after landfall, the refugees have a settlement on Ararat. Scorpio seeks out Clavain when a capsule arrives. The knock at a recluse’s door brings the wider war back into the colony.','Třiadvacet let po přistání už mají uprchlíci na Araratu osadu. Když dorazí pouzdro, Scorpio vyhledá Clavaina. Zaklepání na poustevníkovy dveře přivede do osady vzdálenou válku.'),
      L('Watch who makes decisions in Clavain’s absence.','Všímej si, kdo za Clavainovy nepřítomnosti rozhoduje.'),
      L('What can a leader give up by leaving office, and what follows him?','Čeho se vůdce může vzdát odchodem z úřadu a co si nese dál?'),
      check(L('Who seeks Clavain’s help?','Kdo hledá pomoc u Clavaina?'),L('Scorpio'),L('Quaiche'),L('Sylveste'))
    ),
    movement('hela', 4, L('A prospector’s sky','Obloha nad prospektorem'),
      L('In an earlier strand, Horris Quaiche goes prospecting on Hela while Morwenna is held hostage. Haldora disappears for an instant. A radio signal gets through at precisely the moment his instruments say a planet should be in its way.','Ve starší dějové linii se Horris Quaiche vydá na průzkum Hely, zatímco Morwenna zůstává rukojmím. Haldora na okamžik zmizí. Rádiový signál projde právě ve chvíli, kdy mu podle přístrojů měla stát v cestě planeta.'),
      L('Follow the line of sight between sender and receiver.','Sleduj, co leží mezi vysílačem a přijímačem.'),
      L('Why would two people give different meanings to the same signal?','Proč by dva lidé přisoudili témuž signálu jiný význam?'),
      check(L('What appears to vanish?','Co zdánlivě zmizí?'),L('Haldora'),L('Hela'),L('Ararat'))
    ),
    movement('ararat', 5, L('The ice around the ship','Led kolem lodi'),
      L('Khouri asks the colonists to recover her daughter Aura. Skade holds the child in a wreck locked in ice. Clavain dies securing her release, leaving Scorpio to decide what the settlement owes the child.','Kuriová prosí osadníky, aby zachránili její dceru Auru. Skade drží dítě ve vraku sevřeném ledem. Clavain při záchraně zemře. Na Scorpiovi nyní je, aby rozhodl, co osada dítěti dluží.'),
      L('Keep track of what each rescuer has promised.','Sleduj, k čemu se jednotliví zachránci zavázali.'),
      L('Can someone else inherit a promise they never made?','Může člověk zdědit slib, který sám nikdy nedal?'),
      check(L('Whom are the colonists trying to recover?','Koho se osadníci pokoušejí zachránit?'),L('Aura','Auru'),L('Pascale'),L('Morwenna','Morwennu'))
    ),
    movement('procession', 3, L('The pilgrim','Poutnice'),
      L('Years later on Hela, Rashmika Els joins the pilgrims heading for the travelling cathedrals. She wants news of her brother. Her eye for the fossils in Hela’s ice gives her another way to weigh the church’s account of the moon.','O řadu let později se Rašmika Elsová na Hele přidá k poutníkům mířícím za pojízdnými katedrálami. Pátrá po bratrovi. Díky zkamenělinám v ledu může posuzovat minulost měsíce i podle jiných svědectví, než je výklad církve.'),
      L('Notice the difference between the pilgrims’ reasons for travelling.','Všímej si různých důvodů, které přivedly poutníky na cestu.'),
      L('What can a fossil tell Rashmika that a cathedral cannot?','Co může Rašmice prozradit zkamenělina, co se v katedrále nedozví?'),
      check(L('What evidence does Rashmika study?','Co Rašmika zkoumá?'),L('Fossils','Zkameněliny'),L('Votes','Hlasy voličů'),L('Ship manifests','Lodní seznamy'))
    ),
    movement('haldora', 5, L('The offer','Nabídka'),
      L('The travellers from Ararat reach the world watched by Quaiche’s church. The Shadows offer help against the Inhibitors, but first they need a means of crossing over. Haldora itself is part of that machinery.','Cestovatelé z Araratu dorazí ke světu, který pozoruje Quaichova církev. Stíny nabízejí pomoc proti Zmarům, nejdřív však potřebují možnost přejít na druhou stranu. Součástí onoho zařízení je sama Haldora.'),
      L('Ask what a prospective ally needs in return.','Ptej se, co budoucí spojenec potřebuje na oplátku.'),
      L('What evidence could make such an offer trustworthy?','Jaké důkazy by mohly takové nabídce dodat věrohodnost?'),
      check(L('Who offers to intervene?','Kdo nabízí zásah?'),L('The Shadows','Stíny'),L('The Amarantin','Amaranti'),L('Panoply','Panoplie'))
    ),
    movement('hela', 5, L('What to take away','Co odnést'),
      L('Scorpio persuades Aura to leave the Shadows’ envoy behind. Fragments found on Hela and Ararat point to another intelligence watching them. The distant coda returns to Aura after the war, looking at a sky changed by greenfly.','Scorpio přesvědčí Auru, aby nechala vyslance Stínů na místě. Úlomky z Hely a Araratu svědčí o jiné inteligenci, která je pozoruje. V časově vzdáleném dovětku se vracíme k Auře po válce pod oblohou změněnou působením zelených strojů.'),
      L('Compare the sky in the closing pages with the sky in the prologue.','Porovnej oblohu na posledních stránkách s oblohou v prologu.'),
      L('How much can Aura know about the road she did not take?','Co může Aura vědět o cestě, po které se nevydala?'),
      check(L('What happens to the envoy?','Co se stane s vyslancem?'),L('It stays behind','Zůstane na místě'),L('It joins Panoply','Přidá se k Panoplii'),L('It pilots the Infinity','Řídí Nostalgii'))
    )
  ]
};

export const inhibitorPhase = {
  slug:'inhibitor-phase', title:L('Inhibitor Phase','Čas vlků'), year:2021, badge:'IV',
  parts:[L('Leaving shelter','Odchod z úkrytu'),L('Debts of memory','Dluhy paměti')],
  cast:{miguel:1,glass:2,pinky:3},
  relations:[link(2,'glass','miguel',L('claims a debt from','žádá protislužbu od'),L('A rescued passenger','Zachráněná pasažérka'),L('Bringing Glass inside gives her access to everything Miguel has spent decades defending.','Tím, že Miguel vezme Glass dovnitř, jí zpřístupní vše, co desítky let chránil.')),link(4,'miguel','pinky',L('gives his word to','dává slovo'),L('The price of passage','Cena za průchod'),L('Protecting Pinky becomes a test of what Miguel’s word is worth away from home.','Při ochraně Pinkyho se ukáže, jakou cenu má Miguelovo slovo daleko od domova.'))],
  terms:[term(1,L('Wolves','Vlci'),L('The survivors’ name for the Inhibitors. Even a friendly ship can leave a trail the machines will follow.','Tak říkají přeživší Zmarům. I přátelská loď může zanechat stopu, po které se stroje vydají.')),term(5,L('Pattern Jugglers','Přetvářeči'),L('A swimmer can leave a pattern of their mind in the ocean. A later visitor may encounter something of the first swimmer there.','Plavec může v oceánu zanechat otisk mysli. Příští návštěvník se tam může s částí prvního plavce setkat.'))],
  movements:[
    movement('sunhollow', 3, L('A light above the caves','Světlo nad jeskyněmi'),
      L('Miguel de Ruyter’s people live under the surface of Michaelmas, careful about every signal they send. An incoming ship could expose them to the wolves. Miguel goes up to make sure it cannot betray Sun Hollow.','Lidé Miguela de Ruytera žijí pod povrchem Michaelinu a hlídají každý signál, který vyšlou. Přilétající loď by na ně mohla upozornit vlky. Miguel vystoupí na povrch, aby neprozradila polohu Sluneční Doliny.'),
      L('Count the ordinary things a community must give up to stay invisible.','Všímej si, čeho všeho se osada zříká, aby ji nikdo neobjevil.'),
      L('What does Miguel owe strangers whose arrival puts his people at risk?','Co Miguel dluží cizincům, kteří svým příletem ohrožují jeho lidi?'),
      check(L('Where do Miguel’s people live?','Kde žijí Miguelovi lidé?'),L('Below Michaelmas','Pod povrchem Michaelinu'),L('Above Yellowstone','Nad Žlutozemí'),L('On a cathedral','Na katedrále'))
    ),
    movement('michaelmas', 4, L('One survivor','Jedna přeživší'),
      L('Miguel recovers a woman from a sleeper unit. Calling herself Glass, she soon has the settlement at her mercy. She wants its leader to come with her, and she has reasons for choosing him that he cannot remember.','Miguel vyprostí z kryogenické jednotky ženu. Říká si Glass a záhy má celou osadu v hrsti. Žádá, aby s ní Miguel odešel. Ví, proč si vybrala právě jeho, on si však na nic takového nevzpomíná.'),
      L('Notice when a guest starts giving orders.','Povšimni si, kdy začne host rozdávat rozkazy.'),
      L('Can a rescue put both people in debt?','Může záchrana zavázat oba zúčastněné?'),
      check(L('What does Glass demand from the settlement?','Co Glass požaduje od osady?'),L('Miguel’s company','Aby ji doprovodil Miguel'),L('A vote','Hlasování'),L('A cathedral','Katedrálu'))
    ),
    movement('rust', 4, L('Old acquaintances','Staří známí'),
      L('In the ruins of the Yellowstone system, Glass gathers allies, including the hyperpig Pinky. He knows the cost of going back to the place they must enter. Miguel has to judge his companions while his own memories of Mars begin to surface.','V troskách soustavy Žlutozemě získá Glass další společníky včetně hyperprasete Pinkyho. Pinky ví, co ho může stát návrat na místo, kam musejí proniknout. Miguel se snaží odhadnout nové druhy, zatímco se mu vracejí vzpomínky na Mars.'),
      L('Listen for names people hesitate to use.','Všímej si jmen, která se lidé zdráhají vyslovit.'),
      L('Who has the right to tell Miguel who he used to be?','Kdo má právo říci Miguelovi, kým býval?'),
      check(L('Which world appears in Miguel’s memories?','Který svět se vynořuje v Miguelových vzpomínkách?'),L('Mars'),L('Hela'),L('Resurgam','Obroda'))
    ),
    movement('chasm', 5, L('The Swinehouse','V sídle královny'),
      L('The party needs the Gideon stones held in the Swinehouse. Pinky is a prize its ruler wants back. Miguel enters a bargain in which the easiest way to get what the expedition needs would be to abandon the person beside him.','Výprava potřebuje Gideonovy kameny. Vládkyně sídla, kde jsou uloženy, chce zase dostat do rukou Pinkyho. Miguel přistoupí na obchod. Nejsnazší by přitom bylo získat kameny a nechat svého druha na pospas osudu.'),
      L('Keep track of the terms of the exchange.','Sleduj jednotlivé podmínky směny.'),
      L('What changes when a bargaining chip can speak for himself?','Co se změní, když může domnělá protihodnota promluvit sama za sebe?'),
      check(L('What has brought the party here?','Pro co si výprava přišla?'),L('The Gideon stones','Pro Gideonovy kameny'),L('A polling core','Pro hlasovací jádro'),L('A fossil','Pro zkamenělinu'))
    ),
    movement('ararat', 4, L('A second swimmer','Druhý plavec'),
      L('Miguel enters the Pattern Juggler sea on Ararat. Glass is counting on a trace left there by Nevil Clavain. The man who remembers being Nevil’s brother Warren has to seek help from the brother he once betrayed.','Miguel vstupuje na Araratu do moře Přetvářečů. Glass spoléhá na stopu, kterou tu zanechal Nevil Clavain. Muž, jenž se rozpomíná na život Nevilova bratra Warrena, musí požádat o pomoc bratra, kterého kdysi zradil.'),
      L('Ask whose memory a swimmer brings out of the water.','Ptej se, čí vzpomínku si plavec odnese z vody.'),
      L('Can an encounter with a memory put an old wrong right?','Lze při setkání se vzpomínkou napravit dávnou křivdu?'),
      check(L('Whose trace does Glass need?','Čí stopu Glass potřebuje?'),L('Nevil Clavain’s','Nevila Clavaina'),L('Dan Sylveste’s','Dana Sylvesta'),L('Tom Dreyfus’s','Toma Dreyfuse'))
    ),
    movement('charybdis', 5, L('The wreck','Vrak'),
      L('At Charybdis the trail leads inside a vast Nestbuilder structure. The expedition seeks the Incantor, a chance to fight the wolves. Getting that chance into human hands consumes lives and years the people in Sun Hollow will never see.','U Charybdy vede stopa do obrovské stavby mimozemských stavitelů hnízd. Výprava hledá zařízení Incantor, které dává lidem naději v boji proti vlkům. Cesta k němu stojí lidské životy i roky, o kterých se obyvatelé Sluneční Doliny nikdy nedozvědí.'),
      L('Measure the journey once by distance and once by the people lost along the way.','Změř cestu nejprve vzdáleností a potom lidmi, kteří při ní chybějí.'),
      L('How has Miguel’s idea of the people he protects changed?','Jak se změnila Miguelova představa o tom, koho vlastně chrání?'),
      check(L('Who built the structure?','Kdo stavbu vybudoval?'),L('The Nestbuilders','Stavitelé hnízd'),L('Panoply','Panoplie'),L('The Amarantin','Amaranti'))
    )
  ]
};
