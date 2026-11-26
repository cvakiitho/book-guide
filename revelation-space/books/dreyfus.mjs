import { L, movement, check, link, term } from '../content.mjs';

const prefects = term(1,L('Panoply','Panoplie'),L('The prefects have a narrow mandate to protect the vote across independent habitats. A community can live by strange rules and still fall outside their jurisdiction.','Prefekti mají úzké pověření chránit hlasování v nezávislých habitatech. I komunita s podivnými pravidly může být mimo jejich pravomoc.'));
const polling = term(2,L('Polling core','Hlasovací jádro'),L('Each habitat keeps the machinery that records and transmits its votes. Its records can also outlast some of the people who cast them.','Každý habitat má zařízení, které zaznamenává a odesílá hlasy. Záznam může přečkat i člověka, který hlasoval.'));
export const prefect = {
  slug:'aurora-rising', title:L('Aurora Rising','Prefekt'), alias:L('The Prefect','The Prefect'), year:2007, badge:'D1',
  parts:[L('The warrant','Zatykač'),L('The emergency','Stav nouze')],
  cast:{dreyfus:1,ng:1,sparver:1,aumonier:3,aurora:4},
  relations:[link(1,'dreyfus','ng',L('supervises','vede'),L('Field training','Výcvik v terénu'),L('Thalia learns the boundaries of a prefect’s authority by watching Dreyfus serve a warrant.','Thálie poznává hranice pravomoci prefekta při sledování Dreyfuse během výkonu příkazu.')),link(5,'aumonier','dreyfus',L('confides in','důvěřuje'),L('The old case','Starý případ'),L('Aumonier has personal reasons to fear the Clockmaker. Dreyfus must decide what to do with the history she discloses.','Aumonierová má osobní důvody bát se Hodináře. Dreyfus musí rozhodnout, jak naloží s minulostí, kterou mu odhalila.'))],
  terms:[prefects,polling],
  movements:[
    movement('perigal', 2, L('A warrant for House Perigal','Příkaz pro rod Perigalů'),
      L('Tom Dreyfus, Sparver Bancal and Thalia Ng arrive to enforce a polling sanction. House Perigal has interfered with voting. The officers can cut the habitat off, yet the limits of the warrant matter even to people who broke the rules.','Tom Dreyfus, Sparver Bancal a Thálie Engová přilétají vykonat sankci za zásah do hlasování. Provinil se rod Perigalů. Prefekti smějí habitat izolovat, ale i vůči provinilým obyvatelům platí meze jejich pověření.'),
      L('Read the terms of the warrant as closely as the suspects do.','Všímej si znění příkazu stejně pozorně jako podezřelí.'),
      L('Why do the prefects need a warrant even here?','Proč i tady potřebují prefekti úřední příkaz?'),
      check(L('Which right do the prefects enforce?','Na jaké právo prefekti dohlížejí?'),L('A fair vote','Na spravedlivé hlasování'),L('Land ownership','Na vlastnictví půdy'),L('Free passage between stars','Na volný mezihvězdný let'))
    ),
    movement('ruskin', 4, L('The silent habitat','Mlčící habitat'),
      L('At Ruskin-Sartorious an entire community is dead. Dreyfus and Sparver look for testimony in the remnants of the polling core. Apparent evidence against a visiting ship comes almost too neatly packaged.','Na Ruskin-Sartoriousu vyhynula celá komunita. Dreyfus a Sparver hledají svědectví ve zbytcích hlasovacího jádra. Stopy ukazující na návštěvu cizí lodi do sebe zapadají až příliš hladce.'),
      L('Ask which kinds of witness can survive a habitat’s destruction.','Ptej se, jaký svědek může přežít zánik habitatu.'),
      L('What would it take to challenge an apparently complete record?','Co by mohlo zpochybnit zdánlivě úplný záznam?'),
      check(L('Where do the prefects seek surviving testimony?','Kde prefekti hledají dochované svědectví?'),L('In the polling core','V hlasovacím jádru'),L('In a fossil bed','V nalezišti zkamenělin'),L('In an ocean','V oceánu'))
    ),
    movement('band', 3, L('Four upgrades','Čtyři aktualizace'),
      L('Thalia takes a fix for the polling system on a round of four habitats. Dreyfus follows the evidence from the massacre. Two investigations that seem to require different skills are moving through the same network.','Thálie rozváží opravu hlasovacího systému na čtyři habitaty. Dreyfus jde po stopách masakru. Dvě práce, na které jsou potřeba různé schopnosti, přitom probíhají v téže síti.'),
      L('Note which jobs require someone to be physically present.','Všímej si, která práce vyžaduje osobní přítomnost.'),
      L('Why is a routine errand a position of trust?','Proč je i obyčejná pochůzka otázkou důvěry?'),
      check(L('Who delivers the upgrades?','Kdo rozváží aktualizace?'),L('Thalia Ng','Thálie Engová'),L('Jane Aumonier','Jane Aumonierová'),L('Sparver Bancal'))
    ),
    movement('core', 5, L('Inside the tower','Uvnitř věže'),
      L('Aurora takes control of the habitats Thalia has visited. Servitors turn on their owners and start building weevils. Cut off from help, Thalia gathers survivors in the polling core tower, a piece of civic machinery that now has to serve as shelter.','Aurora ovládne habitaty, které Thálie navštívila. Služební stroje se obrátí proti obyvatelům a začnou stavět další stroje. Thálie shromáždí přeživší ve věži hlasovacího jádra. Zařízení, které sloužilo voličům, jim teď musí poskytnout úkryt.'),
      L('Follow what Thalia can still do without outside authority.','Sleduj, co Thálie ještě dokáže bez pomoci nadřízených.'),
      L('What does she owe the people affected by her own visit?','Co dluží lidem, které ohrozila její návštěva?'),
      check(L('Where do Thalia’s survivors shelter?','Kam se Thálie s přeživšími uchýlí?'),L('The polling tower','Do hlasovací věže'),L('House Perigal','K Perigalům'),L('The planetary surface','Na povrch planety'))
    ),
    movement('panoply', 4, L('An unfinished case','Neuzavřený případ'),
      L('Jane Aumonier tells Dreyfus that part of the Clockmaker survived the earlier crisis. A secret group inside Panoply kept it. Finding the machine could give the prefects leverage against Aurora, if Dreyfus can bear to hear its account.','Jane Aumonierová Dreyfusovi řekne, že část Hodináře přežila předchozí krizi. Uchovala ji tajná skupina uvnitř Panoplie. Nalezený stroj by mohl zasáhnout proti Auroře, pokud si Dreyfus dokáže vyslechnout i jeho verzi událostí.'),
      L('Notice who has custody of the evidence from the old case.','Sleduj, kdo u sebe uchovává důkazy ze starého případu.'),
      L('What would make a detective believe a suspect he fears?','Co by přimělo detektiva uvěřit podezřelému, jehož se bojí?'),
      check(L('Which machine survived?','Který stroj přežil?'),L('The Clockmaker','Hodinář'),L('A cache weapon','Zbraňový komplex'),L('A cathedral','Katedrála'))
    ),
    movement('band', 4, L('A second voice in the network','Druhý hlas v síti'),
      L('The Clockmaker enters the network and contests Aurora’s control. The immediate assault falters. Dreyfus comes away with a promise to investigate the human life behind the machine, a case the return of order has left open.','Hodinář vstoupí do sítě a postaví se Auroře. Útok poleví. Dreyfus odchází se slibem prošetřit osud člověka, který se za strojem skrývá. Návrat pořádku případ neuzavřel.'),
      L('Distinguish the end of an assault from the closing of a case.','Všimni si rozdílu mezi koncem útoku a uzavřením případu.'),
      L('What does a prefect owe a witness who may also be dangerous?','Co dluží prefekt svědkovi, který může být zároveň nebezpečný?'),
      check(L('Who contests Aurora in the network?','Kdo se v síti postaví Auroře?'),L('The Clockmaker','Hodinář'),L('The Inhibitors','Zmarové'),L('The Ultras','Ultranauti'))
    )
  ]
};

export const elysium = {
  slug:'elysium-fire',title:L('Elysium Fire','Požár v Elysiu'),year:2018,badge:'D2',
  parts:[L('The deaths','Úmrtí'),L('The Voi inheritance','Dědictví rodu Voi')],
  cast:{dreyfus:1,garlin:1,ng:2,sparver:2,caleb:3},
  relations:[link(1,'garlin','dreyfus',L('challenges','veřejně napadá'),L('The public meeting','Veřejné shromáždění'),L('Garlin asks the habitats to leave. The presence of a prefect in his audience becomes part of his argument.','Garlin vyzývá habitaty k odchodu. Přítomnost prefekta v publiku využije jako další argument.')),link(3,'ng','sparver',L('collects evidence with','sbírá důkazy společně s'),L('A perishable clue','Pomíjivá stopa'),L('Any delay in retrieving a recent victim could cost the team its best evidence.','Každá prodleva při převozu těla může tým připravit o nejlepší důkaz.'))],
  terms:[prefects,term(2,L('Voi kernel','Jádro Voi'),L('A neural implant links a citizen to the polling system. People trust it with both their vote and their physical safety.','Nervový implantát spojuje občana s hlasovacím systémem. Svěřuje mu svůj hlas i vlastní bezpečí.'))],
  movements:[
    movement('band', 3, L('An audience for Garlin','Garlinovo publikum'),
      L('Devon Garlin is touring the habitats, telling audiences that Panoply forfeited their trust in the Aurora emergency. Dreyfus hears him in person. Meanwhile, citizens scattered across the Band are dying as their neural implants overheat.','Devon Garlin objíždí habitaty a říká posluchačům, že Panoplie za krize s Aurorou ztratila jejich důvěru. Dreyfus ho poslouchá osobně. Mezitím po celém Pásu umírají občané na přehřátí nervových implantátů.'),
      L('Listen for the difference between a fair criticism and a call to leave.','Rozlišuj mezi oprávněnou výtkou a výzvou k odchodu.'),
      L('What can Dreyfus say publicly while the cause of death is unknown?','Co může Dreyfus veřejně říct, dokud nezná příčinu úmrtí?'),
      check(L('What does Garlin urge habitats to do?','K čemu Garlin vyzývá habitaty?'),L('Secede','K odtržení'),L('Evacuate to Mars','K odletu na Mars'),L('Build a new starship','Ke stavbě nové lodi'))
    ),
    movement('reclamation', 4, L('A narrow window','Krátká lhůta'),
      L('Thalia and Sparver hurry to recover a victim from a habitat being reclaimed. A fresh body may preserve evidence that the other victims lost to heat. Timing the recovery now matters as much as finding a suspect.','Thálie a Sparver spěchají vyzvednout oběť z rozebíraného habitatu. V čerstvě zemřelém těle mohou zůstat stopy, které u ostatních obětí zničil žár. Včasný převoz je teď stejně důležitý jako hledání podezřelého.'),
      L('Follow the evidence that is disappearing in real time.','Sleduj důkaz, který mizí přímo během pátrání.'),
      L('How does an investigation change when a witness’s body is still changing?','Jak se změní vyšetřování, když se tělo svědka stále mění?'),
      check(L('Why hurry to recover the victim?','Proč tělo přepravují tak rychle?'),L('To preserve evidence','Kvůli uchování stop'),L('To cast a vote','Kvůli hlasování'),L('To serve a warrant','Kvůli doručení příkazu'))
    ),
    movement('elysium', 2, L('The brothers’ lessons','Lekce pro bratry'),
      L('In scenes from the Voi household, Julius and Caleb learn the peculiar privileges of their family. Things in their surroundings respond to them in ways that would astonish other children. The lessons come with a demand for secrecy.','V obrazech z domácnosti rodu Voi se Julius a Caleb učí zvláštním výsadám své rodiny. Předměty v jejich okolí na ně reagují tak, že by to jiné děti ohromilo. Obsah lekcí má zůstat tajný.'),
      L('Notice what the parents present as a natural right.','Všímej si, co rodiče vydávají za samozřejmé právo.'),
      L('How would a child know where an inherited privilege ought to end?','Jak může dítě poznat, kde má končit zděděná výsada?'),
      check(L('Who learns alongside Julius?','Kdo se učí spolu s Juliem?'),L('Caleb'),L('Sparver'),L('Tom'))
    ),
    movement('panoply', 4, L('A pattern among strangers','Co mají cizí lidé společné'),
      L('The seemingly unrelated dead have taken risks in their private lives. The prefects start looking for what the victims were doing and feeling at the fatal instant. Garlin’s knowledge of the emergency puts his family history under scrutiny.','Zdánlivě nesouvisející oběti ve svém soukromí riskovaly. Prefekti se začnou ptát, co dělaly a cítily v okamžiku smrti. Garlin má o krizi nečekané znalosti, a tak se do hledáčku dostane minulost jeho rodu.'),
      L('Consider what a list of addresses leaves out about the victims.','Všímej si, co o obětech nevypoví pouhý seznam adres.'),
      L('When does drawing a pattern risk blaming the victims?','Kdy hrozí, že hledáním společného rysu přisoudíme vinu samotným obětem?'),
      check(L('Which trait links victims across habitats?','Co spojuje oběti z různých habitatů?'),L('Risk-taking','Podstupování rizika'),L('Their employer','Zaměstnavatel'),L('Their birthplace','Rodiště'))
    ),
    movement('elysium', 4, L('The founding privilege','Výsada zakladatelky'),
      L('Sandra Voi left her descendants a hidden way to influence a close vote. What the family treats as stewardship means that every citizen’s consent has rested on a concealed exception. The history of an implant has become evidence in the deaths.','Sandra Voiová zanechala potomkům skrytou možnost ovlivnit těsné hlasování. Rod pokládá tuto výsadu za správu věcí veřejných. Souhlas občanů však po celou dobu stál na zatajené výjimce. Dějiny implantátu se stávají důkazem v případu úmrtí.'),
      L('Compare what the family teaches at home with what the polls promise in public.','Porovnej rodinnou výchovu s tím, co voličům slibuje hlasovací systém.'),
      L('Could even one secret intervention be squared with a free vote?','Dá se se svobodným hlasováním sloučit byť jediný tajný zásah?'),
      check(L('Who inherited the hidden privilege?','Kdo skrytou výsadu zdědil?'),L('Sandra Voi’s descendants','Potomci Sandry Voiové'),L('All prefects','Všichni prefekti'),L('All voters','Všichni voliči'))
    ),
    movement('elysium', 5, L('Two accounts of a childhood','Dvě verze dětství'),
      L('The name Julius has hidden Caleb’s rewritten memories. When the brothers finally confront one another, even their separate bodies cease to be a reliable boundary. Dreyfus can reconstruct an abuse of power more easily than he can restore confidence in the polls.','Za jménem Julius se skrývaly Calebovy přepsané vzpomínky. Když se bratři konečně střetnou, přestanou být spolehlivou hranicí i jejich vlastní těla. Zneužití moci může Dreyfus objasnit snáz, než může obnovit důvěru v hlasování.'),
      L('Reread a childhood scene with the speaker’s identity in mind.','Vrať se k výjevu z dětství a zaměř se na totožnost mluvčího.'),
      L('Who should get to tell the public what the investigators found?','Kdo má veřejnosti sdělit, co vyšetřovatelé zjistili?'),
      check(L('What obscured the brothers’ identities?','Co zakrylo totožnost bratrů?'),L('Altered memories','Pozměněné vzpomínky'),L('Reefersleep','Kryospánek'),L('A false star chart','Falešná mapa hvězd'))
    )
  ]
};

export const vendetta = {
  slug:'machine-vendetta',title:L('Machine Vendetta','Mechanická vendeta'),year:2024,badge:'D3',
  parts:[L('Two cases','Dva případy'),L('The hidden inquiry','Tajné vyšetřování')],
  cast:{tench:1,dreyfus:1,sparver:2,ng:2,hafdis:3,aurora:5},
  relations:[link(3,'tench','hafdis',L('is mother to','je matkou'),L('An unexpected family','Nečekaná rodina'),L('Learning of Hafdis forces Tench’s colleagues to reconsider how little of her life they knew.','Když se kolegové dozvědí o Hafdis, musejí si přiznat, jak málo věděli o životě Tenchové.')),link(4,'dreyfus','tench',L('delegated a case to','svěřil případ'),L('Responsibility at a distance','Odpovědnost na dálku'),L('Dreyfus must retrace work he once chose to leave in someone else’s hands.','Dreyfus musí rekonstruovat pátrání, které kdysi záměrně svěřil do cizích rukou.'))],
  terms:[prefects,term(5,L('Catopsis'),L('A discontinued Panoply project becomes the centre of a new inquiry. Orders to end a project do little if someone keeps its work alive in secret.','Zrušený projekt Panoplie se dostane do středu nového vyšetřování. Příkaz k ukončení práce nemá velkou váhu, když v ní někdo tajně pokračuje.'))],
  movements:[
    movement('watchlist', 5, L('A lone prefect','Osamělá prefektka'),
      L('Ingvar Tench enters a watchlisted habitat alone and dies there. To the prefects her last movements look wildly out of character. Dreyfus has to ask what Tench believed she was walking into.','Ingvar Tenchová vstoupí sama do ostře sledovaného habitatu a zemře tam. Její poslední kroky se podle kolegů vůbec nepodobají tomu, jak obvykle jednala. Dreyfus se musí ptát, do čeho si Tenchová myslela, že vstupuje.'),
      L('Keep apart what the visitor sees and what headquarters sees.','Rozlišuj, co vidí návštěvnice a co vidí velitelství.'),
      L('How would investigators recognise a false record of a familiar person?','Jak by vyšetřovatelé poznali falešný záznam o člověku, kterého znají?'),
      check(L('Why does the visit puzzle her colleagues?','Proč návštěva mate její kolegy?'),L('She went alone into danger','Do nebezpečí šla sama'),L('She had never served in the field','Nikdy nesloužila v terénu'),L('The habitat was empty','Habitat byl prázdný'))
    ),
    movement('band', 4, L('A second field report','Druhé hlášení z terénu'),
      L('Thalia Ng follows a separate incident in which another prefect fired on a habitat. A uniform identifies the person at the controls, but it cannot establish what orders that person received. The two investigations begin to echo each other.','Thálie Engová sleduje jiný incident, při němž další prefekt zahájil palbu na habitat. Uniforma pomůže určit totožnost člověka u řízení, neprozradí však, jaké dostal rozkazy. Obě pátrání se začínají podobat.'),
      L('Watch for discrepancies between a command and its record.','Sleduj nesrovnalosti mezi rozkazem a jeho záznamem.'),
      L('What evidence could clear a person who is dead?','Jaký důkaz by mohl očistit člověka, který už nežije?'),
      check(L('Who follows the second case?','Kdo sleduje druhý případ?'),L('Thalia Ng','Thálie Engová'),L('Devon Garlin'),L('Dan Sylveste'))
    ),
    movement('panoply', 3, L('Hafdis','Hafdis'),
      L('Tench had a daughter her colleagues knew nothing about. Hafdis wants a place at Panoply. For Dreyfus, grief now involves listening to someone who knew the dead woman in an entirely different capacity.','Tenchová měla dceru, o níž kolegové vůbec nevěděli. Hafdis chce nastoupit k Panoplii. Dreyfus se ve smutku musí naučit naslouchat někomu, kdo znal zemřelou v úplně jiné roli.'),
      L('Notice what Hafdis calls her mother and what the officers call her.','Všímej si, jak o Tenchové mluví dcera a jak její kolegové.'),
      L('Who ought to decide what Hafdis learns about her mother’s work?','Kdo má rozhodnout, co se Hafdis dozví o matčině práci?'),
      check(L('Where does Hafdis want to serve?','Kde chce Hafdis sloužit?'),L('Panoply','U Panoplie'),L('The Infinity','Na Nostalgii'),L('A cathedral','V katedrále'))
    ),
    movement('band', 4, L('The work Tench inherited','Případ, který převzala Tenchová'),
      L('Dreyfus once handed Tench a private investigation when his own connection to it became too close. Her trail leads back to the machine intelligences in the Glitter Band. Sparver’s assistance now matters as much as any official record.','Dreyfus kdysi předal Tenchové soukromé vyšetřování, když do něj začaly příliš zasahovat jeho osobní vazby. Stopy opět vedou ke strojovým inteligencím v Třpytném pásu. Sparverova pomoc je teď stejně cenná jako úřední záznam.'),
      L('Follow the chain of responsibility backward.','Sleduj zpětně, kdo komu předával odpovědnost.'),
      L('What part of the risk did Dreyfus transfer with the assignment?','Jaký díl rizika předal Dreyfus spolu s případem?'),
      check(L('Who passed the inquiry to Tench?','Kdo vyšetřování Tenchové předal?'),L('Dreyfus'),L('Hafdis'),L('Garlin'))
    ),
    movement('panoply', 4, L('The abandoned project','Opuštěný projekt'),
      L('The investigation uncovers a group still pursuing Catopsis. It means to gain control over Aurora and the Clockmaker. Panoply’s own systems can no longer tell its officers which information has been tampered with.','Vyšetřovatelé odhalí skupinu, která stále pracuje na projektu Catopsis. Chce získat moc nad Aurorou a Hodinářem. Vlastní systémy už prefektům nedokážou říct, se kterými informacemi někdo manipuloval.'),
      L('Ask who benefits when a closed project keeps working.','Ptej se, komu prospívá, když ukončený projekt potají pokračuje.'),
      L('Which decision could the prefects still make if every display went dark?','O čem by ještě mohli prefekti rozhodnout, kdyby zhasly všechny obrazovky?'),
      check(L('Which two intelligences are at stake?','O které dvě inteligence jde?'),L('Aurora and the Clockmaker','Aurora a Hodinář'),L('Calvin and Sylveste','Calvin a Sylveste'),L('Glass and Aura','Glass a Aura'))
    ),
    movement('panoply', 5, L('The cost to the team','Cena pro tým'),
      L('The struggle with the machines costs Sparver his life. When Dreyfus and Thalia take stock of what survives, the missing member of their team matters more than any tally of damaged stations. The first warrant of the trilogy feels a long way away.','Zápas se stroji stojí Sparvera život. Když se Dreyfus a Thálie ohlédnou za tím, co se podařilo zachránit, ztráta přítele pro ně znamená víc než jakýkoli soupis poškozených stanic. První příkaz z úvodu trilogie je náhle daleko.'),
      L('Remember the three prefects who served the first warrant together.','Vzpomeň si na trojici prefektů u prvního příkazu.'),
      L('How would Sparver have judged what his colleagues saved?','Jak by Sparver hodnotil to, co jeho kolegové zachránili?'),
      check(L('Whom do Dreyfus and Thalia mourn?','Koho Dreyfus a Thálie oplakávají?'),L('Sparver','Sparvera'),L('Clavain','Clavaina'),L('Garlin','Garlina'))
    )
  ]
};
