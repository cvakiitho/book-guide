import { L, movement, check, link, term } from '../content.mjs';

export const dogs = {
  slug:'diamond-dogs-turquoise-days',title:L('Diamond Dogs, Turquoise Days'),year:2003,badge:'S1',
  parts:[L('Diamond Dogs'),L('Turquoise Days')],
  cast:{swift:1,childe:1,trintignant:2,naqi:4,mina:4},
  relations:[link(1,'childe','swift',L('invites','zve na výpravu'),L('An old challenge','Dávná výzva'),L('Roland knows exactly how hard it is for his old friend to leave a puzzle unanswered.','Roland ví, jak těžké je pro jeho dávného přítele nechat hádanku bez odpovědi.')),link(4,'naqi','mina',L('dives with','potápí se společně s'),L('Sisters at sea','Sestry na moři'),L('For the sisters the ocean is both a place to work and the only witness to what happened on their dive.','Pro obě sestry je oceán pracovištěm a také jediným svědkem toho, co se při jejich ponoru stalo.'))],
  terms:[term(2,L('Blood Spire','Krvavá věž'),L('A tower of chambers on Golgotha. Passing a threshold commits the visitor to the puzzle on the other side.','Věž složená z komnat na Golgotě. Překročením prahu se návštěvník zaváže vyřešit úlohu na druhé straně.')),term(4,L('Pattern Jugglers','Přetvářeči'),L('Organisms in the ocean of Turquoise can retain a pattern of a swimmer’s mind. The shore is a less definite boundary than it appears.','Organismy v oceánu na planetě Turquoise mohou uchovat otisk plavcovy mysli. Hranice mezi vodou a souší proto není tak jednoznačná, jak vypadá.'))],
  movements:[
    movement('chasm', 2, L('The invitation','Pozvání'),
      L('Richard Swift meets Roland Childe again in Chasm City. Once they competed over puzzles. Now Roland has found a tower on another world and offers Richard a place on the expedition to find what lies at its top.','Richard Swift se v Kaldeře znovu setká s Rolandem Childem. Kdysi spolu soupeřili v řešení hádanek. Teď Roland objevil na jiném světě věž a nabízí Richardovi místo ve výpravě, která má zjistit, co je na jejím vrcholu.'),
      L('Listen for the old rivalry in a friendly invitation.','V přátelském pozvání naslouchej ozvěnám dávného soupeření.'),
      L('Does Richard want the answer or the chance to beat Roland to it?','Chce Richard najít odpověď, nebo především předstihnout Rolanda?'),
      check(L('Who invites Richard?','Kdo pozve Richarda?'),L('Roland Childe'),L('Nevil Clavain'),L('Naqi Okpik'))
    ),
    movement('spire', 5, L('A door with a question','Dveře s otázkou'),
      L('Each chamber of the Blood Spire sets a problem and allows less time to solve it. A wrong answer costs flesh. Dr Trintignant can alter the explorers to make them faster, and his successes make refusing the next operation harder.','Každá komnata Krvavé věže klade úlohu a nechává méně času na řešení. Za chybu se platí vlastním tělem. Doktor Trintignant umí průzkumníky zrychlit a po každém úspěchu je těžší odmítnout další zákrok.'),
      L('Notice when a technical improvement changes a person’s sense of what is acceptable.','Sleduj, kdy technické vylepšení změní i představu člověka o tom, co je přijatelné.'),
      L('Who sets the price of continuing, the tower or the expedition?','Kdo určuje cenu dalšího postupu, věž, nebo výprava?'),
      check(L('What grows shorter inside the tower?','Co se ve věži zkracuje?'),L('Time to answer','Čas na odpověď'),L('The journey home','Cesta domů'),L('The list of riddles','Seznam hádanek'))
    ),
    movement('spire', 5, L('The way back','Zpáteční cesta'),
      L('The dead explorers in the tower are copies of Childe. Richard turns back, but the surgeon who could have reversed his changes is gone. Back home he books another passage, still unable to put the unanswered question away.','Mrtví průzkumníci ve věži jsou Childeovy kopie. Richard se vrátí, ale chirurg, který ho mohl proměnit zpět, už nežije. Ani doma se Richard nezbaví nezodpovězené otázky a zamluví si další let.'),
      L('Compare the cost of turning around at the first door and the last.','Porovnej cenu návratu u prvních a u posledních dveří.'),
      L('At what point would leaving have counted as winning?','Kdy by bylo možné považovat odchod za vítězství?'),
      check(L('Whose copies preceded the expedition?','Čí kopie předcházely výpravu?'),L('Childe’s','Childeovy'),L('Swift’s','Swiftovy'),L('Trintignant’s','Trintignantovy'))
    ),
    movement('turquoise', 4, L('Two sisters in the water','Dvě sestry ve vodě'),
      L('Naqi and Mina Okpik study the Pattern Jugglers of Turquoise. After a swim only Naqi comes back ashore. For Naqi, the possibility that the sea has retained her sister makes every later dive personal.','Naqi a Mina Okpikovy studují Přetvářeče na planetě Turquoise. Z jednoho ponoru se vrátí na břeh jen Naqi. Možnost, že moře uchovalo její sestru, dává pro Naqi každému dalšímu ponoru osobní význam.'),
      L('Watch how a scientist describes an experience she cannot repeat.','Všímej si, jak vědkyně popisuje zkušenost, kterou nemůže zopakovat.'),
      L('What would count as evidence that a person is still present in the water?','Co by bylo důkazem, že ve vodě dál přebývá člověk?'),
      check(L('Who returns to shore?','Kdo se vrátí na břeh?'),L('Naqi'),L('Mina'),L('Both sisters','Obě sestry'))
    ),
    movement('moat', 4, L('Visitors at the Moat','Návštěvníci na stanici'),
      L('The passengers of Voice of Evening ask to study the sea. They want access to the Moat, where local scientists can work on isolated Juggler samples. Once ashore, the visitors turn a request for cooperation into a seizure of the station.','Cestující z lodi Voice of Evening žádají o možnost prozkoumat moře. Chtějí na stanici, kde mohou místní vědci odděleně studovat vzorky Přetvářečů. Po příjezdu promění žádost o spolupráci v násilné obsazení pracoviště.'),
      L('Watch who asks permission and who is in a position to refuse it.','Sleduj, kdo žádá o svolení a kdo je vůbec může odmítnout.'),
      L('Who can give a visitor permission to enter a living archive?','Kdo může návštěvníkovi udělit souhlas ke vstupu do živého archivu?'),
      check(L('What is the Moat used for?','K čemu slouží stanice?'),L('Juggler research','K výzkumu Přetvářečů'),L('Counting votes','Ke sčítání hlasů'),L('Ship repairs','K opravám lodí'))
    ),
    movement('turquoise', 5, L('The final swim','Poslední ponor'),
      L('The visitors mean to copy their dead leader out of the sea. Naqi learns that stopping them by destroying the archive would also destroy what remains of Mina. The ocean survives the attack, turns against the settlements, and receives Naqi on her last swim.','Návštěvníci chtějí z moře zkopírovat svého mrtvého vůdce. Naqi zjistí, že zničením archivu by zahubila i to, co zůstalo z Miny. Oceán útok přežije, obrátí se proti osadám a přijme Naqi při jejím posledním ponoru.'),
      L('Keep the sea’s own interests in view as the human plans unfold.','Vedle lidských plánů sleduj také zájmy samotného moře.'),
      L('How does Naqi’s last swim change the meaning of the first one?','Jak Naqin poslední ponor změní význam toho prvního?'),
      check(L('Whose mind do the visitors seek?','Čí mysl návštěvníci hledají?'),L('Their dead leader’s','Svého mrtvého vůdce'),L('Mina’s','Mininu'),L('Childe’s','Childeovu'))
    )
  ]
};

export const north = {
  slug:'galactic-north',title:L('Galactic North'),year:2006,badge:'S2',
  parts:[L('From Mars to the lighthuggers','Od Marsu ke světlohoncům'),L('From Yellowstone to the far future','Od Žlutozemě do daleké budoucnosti')],
  cast:{clavain:1,galiana:1,felka:1,inigo:4,weather:4,irravel:8},
  relations:[link(1,'galiana','clavain',L('negotiates with','vyjednává s'),L('A gap in the blockade','Mezera v blokádě'),L('A meeting across enemy lines gives each side a chance to learn what the other calls freedom.','Setkání na opačné straně fronty ukáže oběma stranám, co si ta druhá představuje pod slovem svoboda.')),link(4,'inigo','weather',L('listens to','naslouchá'),L('A name that can be spoken','Vyslovitelné jméno'),L('Inigo tries to translate the experience of someone whose name an isolated mind cannot hold.','Inigo hledá slova pro zkušenost někoho, jehož jméno osamocená mysl ani neobsáhne.'))],
  terms:[term(1,L('Great Wall','Velká zeď'),L('The Martian enclosure gives Galiana’s people a place to live under blockade. A wall that shelters a population also marks it as a target.','Marťanská stavba poskytuje Galianiným lidem útočiště za blokády. Zeď, která obyvatele chrání, je zároveň vyznačuje jako cíl.')),term(8,L('Relativistic travel','Relativistické cestování'),L('At speeds near that of light, a crew experiences less time than the societies it passes. A pursuit can outlive whole civilisations.','Při rychlostech blízkých rychlosti světla uplyne posádce méně času než společnostem podél její trasy. Pronásledování může přečkat celé civilizace.'))],
  movements:[
    movement('mars', 4, L('Great Wall of Mars'),
      L('Nevil Clavain descends to negotiate with Galiana while his brother Warren favours war. Inside the wall, young Felka’s absorbing game looks quite different once Clavain understands what she can perceive. He chooses the people trying to escape the blockade.','Nevil Clavain sestoupí k jednání s Galianou, zatímco jeho bratr Warren prosazuje válku. Za zdí zaujme Nevila malá Felka svou hrou. Teprve když pochopí, co může dívka vnímat, uvidí její hru jinak. Přidá se k lidem, kteří se pokoušejí uniknout blokádě.'),
      L('Watch what Felka does with her hands.','Sleduj, co Felka dělá rukama.'),
      L('What might a military observer mistake for play?','Co by mohl vojenský pozorovatel mylně pokládat za hru?'),
      check(L('Whom does Clavain meet inside the wall?','S kým se Clavain setká za zdí?'),L('Galiana','S Galianou'),L('Volyova','S Voljovovou'),L('Dreyfus','S Dreyfusem'))
    ),
    movement('diadem', 4, L('Glacial'),
      L('Clavain and Galiana find a dead colony on Diadem. A frozen survivor and a name scratched in ice suggest a murder mystery. It changes shape when the tunnels of tiny worms prove capable of processing information on a planetary scale.','Clavain a Galiana na Diadému najdou vymřelou kolonii. Zmrazený přeživší a jméno vyškrábané do ledu slibují objasnit vraždu. Případ dostane nový rozměr, když se ukáže, že chodbičky drobných červů zpracovávají informace v měřítku celé planety.'),
      L('Consider how long a thought might take in a field of ice.','Uvažuj, jak dlouho může v ledovém poli vznikat jediná myšlenka.'),
      L('How would you recognise a mind that thinks on another timescale?','Jak by se dala rozpoznat mysl, která přemýšlí v úplně jiném čase?'),
      check(L('What makes the tunnels in the ice?','Co hloubí chodbičky v ledu?'),L('Worms','Červi'),L('Mining lasers','Důlní lasery'),L('Plant roots','Kořeny rostlin'))
    ),
    movement('europa', 4, L('A Spy in Europa'),
      L('An agent enters the ocean cities of Europa to acquire a secret. Out in the water he meets the Denizens, people adapted for undersea work and then confined by their creators. The spy discovers that he too has been used as a courier.','Agent pronikne do oceánských měst Europy pro tajnou informaci. Ve vodě potká lidi přizpůsobené práci pod hladinou, které jejich tvůrci následně uvěznili. I ze samotného špiona se bez jeho vědomí stal posel.'),
      L('Look for the people who have no voice in the official rivalry.','Hledej lidi, kteří do oficiálního soupeření nemohou mluvit.'),
      L('Whose escape matters most by the end?','Na čím útěku nakonec záleží nejvíc?'),
      check(L('Where are the cities built?','Kde jsou města postavena?'),L('Under Europa’s ice','Pod ledem Europy'),L('Above Mars','Nad Marsem'),L('On Diadem','Na Diadému'))
    ),
    movement('petronel', 3, L('Weather'),
      L('Inigo takes a Conjoiner survivor aboard Petronel. His captain has personal reasons to distrust her. When the drive needs help, the prisoner can understand the mind inside it in a way no one in the crew can.','Inigo vezme na palubu Petronelu přeživší ženu ze Spojených. Kapitán má osobní důvody jí nevěřit. Když pohon selže, vězeňkyně jako jediná na lodi dokáže porozumět mysli uvnitř.'),
      L('Notice what Inigo is trying to translate when he gives her a name.','Všimni si, co se Inigo pokouší vystihnout jménem, které pro ni zvolí.'),
      L('How does the duty of a rescuer change when the rescued person can save the ship?','Jak se mění povinnosti zachránce, když zachráněná žena může spasit loď?'),
      check(L('What does Inigo call the survivor?','Jak Inigo přeživší oslovuje?'),L('Weather'),L('Glass'),L('Aura'))
    ),
    movement('pallas', 4, L('Dilation Sleep'),
      L('Katia wakes a shipboard specialist for an operation on a man with the Melding Plague. A figure keeps appearing at the edge of his vision. The operation and the haunting take on a different meaning when he discovers who the patient is.','Katia probudí lodního odborníka kvůli operaci muže s tavomorem. Na okraji zorného pole se mu opakovaně zjevuje postava. Operace i zjevení dostanou jiný smysl, jakmile zjistí, kdo je pacientem.'),
      L('Ask which senses the narrator can check independently.','Ptej se, které smyslové vjemy si vypravěč může nezávisle ověřit.'),
      L('What makes Katia’s voice so easy to trust?','Čím si Katiin hlas získává tak snadno důvěru?'),
      check(L('What brings the specialist out of sleep?','Proč odborníka probudí?'),L('A medical emergency','Kvůli naléhavé operaci'),L('An election','Kvůli volbám'),L('A landing','Kvůli přistání'))
    ),
    movement('chasm', 5, L('Grafenwalder’s Bestiary'),
      L('Two collectors in Chasm City compete to exhibit the rarest living creature. Grafenwalder’s desire for a Denizen draws him into a sale in which the customers, the specimens and the people arranging the display can change places.','Dva sběratelé v Kaldeře soutěží, kdo vystaví vzácnějšího živého tvora. Grafenwalder touží po obyvateli hlubin Europy. Při obchodu, do něhož se pustí, si mohou zákazníci, exponáty i pořadatelé výstavy vyměnit místa.'),
      L('Follow who looks at whom in each exhibition.','Sleduj, kdo se při jednotlivých výstavách na koho dívá.'),
      L('What does the collector assume when he calls someone a specimen?','Co sběratel předpokládá, když někoho označí za exemplář?'),
      check(L('Which earlier story introduces the Denizens?','V které předchozí povídce se objevují obyvatelé hlubin?'),L('A Spy in Europa'),L('Glacial'),L('Weather'))
    ),
    movement('nightingale', 5, L('Nightingale'),
      L('A party seeking a war criminal boards a former hospital ship from the Sky’s Edge conflict. Its medical intelligence has had years to reconsider what it means to heal soldiers who go back to war. The intruders are now its patients.','Skupina pátrající po válečném zločinci vstoupí na bývalou nemocniční loď. Její lékařská inteligence měla léta na úvahy o tom, co znamená léčit vojáky, kteří se pak vracejí do války. Vetřelci se teď stávají jejími pacienty.'),
      L('Listen for the meanings of the word “cure” aboard the ship.','Všímej si, co všechno na lodi znamená „vyléčit“.'),
      L('Can a hospital fulfil its purpose while ignoring its patients’ wishes?','Může nemocnice plnit své poslání, když ignoruje přání pacientů?'),
      check(L('What was Nightingale built to do?','K čemu byla Nightingale postavena?'),L('Treat the wounded','Ošetřovat raněné'),L('Run elections','Organizovat volby'),L('Transport settlers','Přepravovat kolonisty'))
    ),
    movement('north', 5, L('Galactic North','Galaktický sever'),
      L('Irravel’s duty to her sleeping passengers drives a pursuit across millennia. Every return to inhabited space finds a changed sky. By the time greenfly have remade whole systems, the original crew’s experience and the galaxy’s history barely share a clock.','Odpovědnost za spící cestující žene Irravel na výpravu trvající tisíciletí. Při každém návratu mezi obydlené světy je obloha jiná. Když zelené stroje přetvoří celé soustavy, osobní čas posádky už s dějinami Galaxie téměř nelze poměřovat.'),
      L('Count elapsed years twice, for the captain and for everyone left ashore.','Počítej uplynulé roky dvojím způsobem, pro kapitánku a pro ty, kdo zůstali mimo loď.'),
      L('Does a promise change when the civilisation in which it was made has vanished?','Změní se slib, když zanikne civilizace, ve které ho člověk dal?'),
      check(L('Who gives Irravel a duty that outlasts whole societies?','Vůči komu má Irravel závazek, který přečká celé společnosti?'),L('Her sleeping passengers','Vůči spícím cestujícím'),L('The prefects','Vůči prefektům'),L('A royal court','Vůči královskému dvoru'))
    )
  ]
};
