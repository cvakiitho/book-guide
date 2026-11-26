import { L, movement, check, link, term } from '../content.mjs';

export const chasmCity = {
  slug:'chasm-city', title:L('Chasm City','Kaldera'), year:2001, badge:'◇',
  parts:[L('The man in pursuit','Muž na stopě'),L('Borrowed lives','Vypůjčené životy')],
  cast:{tanner:1,reivich:1,sky:3,cahuella:1},
  relations:[link(1,'tanner','reivich',L('hunts','pronásleduje'),L('The trail from home','Stopa z domova'),L('Tanner holds Reivich responsible for the loss of Gitta, his employer’s wife. He carries that certainty a long way.','Tanner viní Reiviche ze smrti Gitty, manželky svého zaměstnavatele. Tuto jistotu si odnáší až ke vzdálené hvězdě.')),link(6,'sky','cahuella',L('lives on as','žije dál jako'),L('The names of one life','Jména jednoho života'),L('Haussmann survived his supposed execution and took other names. Reassembling the names changes who can be held to account.','Haussmann přežil svou údajnou popravu a přijímal jiná jména. Když se jména spojí, změní se i odpověď na otázku viny.'))],
  terms:[term(2,L('Melding Plague','Tavomor'),L('A catastrophe for machines that build or repair themselves. In Chasm City it has frozen whole buildings in the act of changing shape.','Pohroma pro stroje, které se samy stavějí nebo opravují. V Kaldeře znehybnila celé domy uprostřed proměny.')),term(4,L('Canopy','Horní patra Kaldery'),L('The city’s wealthy live high in the interlocked towers. People below can see the underside of their neighbours’ world.','Bohatí žijí vysoko v propletených věžích. Lidem dole se svět jejich sousedů ukazuje jen zespodu.'))],
  movements:[
    movement('edge', 4, L('The trail off-world','Stopa mimo planetu'),
      L('Tanner Mirabel remembers working for Cahuella on Sky’s Edge. Gitta is dead, and Argent Reivich is leaving the system. Tanner follows, carrying a bodyguard’s sense of failure into a place where nobody knows his name.','Tanner Mirabel vzpomíná na službu u Cahuelly na Skyově vítězství. Gitta je mrtvá a Argent Reivich opouští soustavu. Tanner se za ním vydá. Pocit, že jako osobní strážce selhal, si nese i tam, kde ho nikdo nezná.'),
      L('Listen to the way Tanner introduces himself.','Poslechni si, jak se Tanner představuje.'),
      L('Which parts of his account could another witness confirm?','Které části jeho výpovědi by mohl potvrdit další svědek?'),
      check(L('Whom is Tanner pursuing?','Koho Tanner pronásleduje?'),L('Argent Reivich','Argenta Reiviche'),L('Dan Sylveste','Dana Sylvesta'),L('Tom Dreyfus','Toma Dreyfuse'))
    ),
    movement('rust', 3, L('Waking at Yellowstone','Probuzení u Žlutozemě'),
      L('After reefersleep Tanner needs help piecing himself back together. The system waiting for him has suffered a catastrophe during the voyage. The Glitter Band of his expectations is a Rust Belt of surviving stations.','Po kryospánku potřebuje Tanner pomoc, aby si poskládal vzpomínky. Během jeho letu postihla cílovou soustavu katastrofa. Místo očekávaného Třpytného pásu jej vítá pás zrezivělých stanic.'),
      L('Compare the imagined destination with the arrival hall.','Porovnej vysněný cíl cesty s příletovou halou.'),
      L('Who can a traveller trust when even the guidebooks are out of date?','Komu může cestovatel věřit, když zastaraly i průvodce?'),
      check(L('What ruined the habitats?','Co poničilo habitaty?'),L('The Melding Plague','Tavomor'),L('A volcanic eruption','Sopečná erupce'),L('The pilgrims','Poutníci'))
    ),
    movement('flotilla', 4, L('A child of the fleet','Dítě flotily'),
      L('Another life runs through Tanner’s sleep. Sky Haussmann grows up aboard a generation ship in a flotilla bound for the planet Tanner calls home. The founder of a colony was once a child who had never stood on a planet.','Tannerovými sny prochází jiný život. Sky Haussmann vyrůstá na generační lodi mířící ve flotile k Tannerovu domovu. Zakladatel kolonie býval dítětem, které nikdy nevkročilo na povrch planety.'),
      L('Track how time is measured aboard the flotilla.','Sleduj, podle čeho lidé ve flotile měří čas.'),
      L('What does arriving first mean to people born on the journey?','Co znamená být první v cíli pro lidi, kteří se narodili cestou?'),
      check(L('Where does Sky grow up?','Kde Sky vyrůstá?'),L('A generation ship','Na generační lodi'),L('A canopy apartment','V bytě ve výškové čtvrti'),L('An ocean station','Na oceánské stanici'))
    ),
    movement('canopy', 4, L('The Game','Hra'),
      L('The pursuit takes Tanner from the streets into the orbit of the Canopy’s wealthy hunters. In the Game, people from below can become prey. The social distance between two neighbourhoods is suddenly a matter of who gets to go home alive.','Pátrání zavede Tannera z ulic mezi bohaté lovce z vyšších pater. Při Hře se mohou lidé zdola stát kořistí. Rozdíl mezi dvěma čtvrtěmi najednou rozhoduje o tom, kdo se domů vrátí živý.'),
      L('Look at who sets the rules and who learns them too late.','Všímej si, kdo stanovuje pravidla a kdo se je dozví příliš pozdě.'),
      L('Does the name “Game” tell you more about the hunters or their prey?','Co vypovídá pojmenování „Hra“ o lovcích a co o kořisti?'),
      check(L('Where do the wealthy hunters live?','Kde žijí bohatí lovci?'),L('The Canopy','V horních patrech města'),L('The flotilla','Ve flotile'),L('Mars','Na Marsu'))
    ),
    movement('chasm', 5, L('Below the city','Pod městem'),
      L('Following the trade in Dream Fuel brings Tanner beneath the architecture twisted by the plague. The substance that the wealthy buy has a living source. What seemed like an urban luxury now links Yellowstone to the stranger things seen on Sky’s voyage.','Stopa vzácné látky přivádí Tannera pod město zkroucené tavomorem. Zboží, které bohatí kupují, má živý zdroj. Městský přepych tak získává souvislost s podivnými setkáními na Skyově cestě.'),
      L('Follow the supply of Dream Fuel all the way back.','Sleduj cestu vzácné látky až k jejímu počátku.'),
      L('Whose survival pays for the life available in the Canopy?','Čím životem se platí za blahobyt v horních patrech?'),
      check(L('What lies at the source of Dream Fuel?','Co se skrývá u zdroje vzácné látky?'),L('A living creature','Živý tvor'),L('A voting machine','Hlasovací stroj'),L('A mineral seam','Minerální žíla'))
    ),
    movement('chasm', 5, L('The name he keeps','Jméno, které si ponechá'),
      L('The man telling the story has been Cahuella and, before that, Sky Haussmann. He took Tanner’s memories during the pursuit. The opening confession now reads differently, because an honest memory can belong to someone other than the man speaking.','Vypravěč byl Cahuellou a před ním Skyem Haussmannem. Během pronásledování převzal Tannerovy vzpomínky. Úvodní zpověď teď zní jinak. I upřímná vzpomínka může patřit někomu jinému než tomu, kdo právě mluví.'),
      L('Go back to the first use of “I” after the last revelation.','Po závěrečném odhalení se vrať k prvnímu vypravěčovu „já“.'),
      L('Which obligations survive a change of name and memory?','Které závazky přetrvají změnu jména i vzpomínek?'),
      check(L('Whose memories did Cahuella take?','Čí vzpomínky Cahuella převzal?'),L('Tanner’s','Tannerovy'),L('Reivich’s','Reivichovy'),L('Gitta’s','Gittiny'))
    )
  ]
};
