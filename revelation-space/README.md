# Revelation Space · Odhalený vesmír

Open the [reading companion](index.html) in English or Czech. Each book works offline as a single HTML file. The globe switches from the book’s locations to the star atlas. Both maps are schematic. A line follows changes of scene, which may involve different characters, ships and centuries.

## Reading order

| Books | Route through the guide |
| --- | --- |
| The Inhibitor Sequence | [Revelation Space](revelation-space.html) → [Redemption Ark](redemption-ark.html) → [Absolution Gap](absolution-gap.html) → [Inhibitor Phase](inhibitor-phase.html) |
| Standalone | [Chasm City](chasm-city.html) can also be read between the first two Inhibitor novels. |
| The Prefect Dreyfus Emergencies | [Aurora Rising](aurora-rising.html), originally *The Prefect* → [Elysium Fire](elysium-fire.html) → [Machine Vendetta](machine-vendetta.html) |
| Short fiction | [Diamond Dogs, Turquoise Days](diamond-dogs-turquoise-days.html) covers both novellas. [Galactic North](galactic-north.html) follows the eight stories in collection order. Its title story travels furthest into the future. |

Each novel has six editorial movements. The paired novellas have three each. Mark a movement as read after reaching the scene named in its heading. Guide mode shows the full account and content notes. Reader mode opens the recap and quiz for each movement you mark, along with places, character diaries and relationships up to that point. Progress belongs to the individual book. Language, theme and mode travel between books.

## Using the 2025 collections

The World tab identifies the five additional stories. If you have the two-volume *Revelation Space Collection*, match the printed title to the following guide.

| Edition | Where to find the reading notes |
| --- | --- |
| Volume 1 | Use *Galactic North* for “Dilation Sleep”, “A Spy in Europa”, “Galactic North”, “Great Wall of Mars” and “Glacial”. “Diamond Dogs” is the first half of the paired-novella guide. |
| Volume 2 | “Turquoise Days” is the second half of the paired-novella guide. “Weather”, “Grafenwalder’s Bestiary” and “Nightingale” are in the *Galactic North* guide. |
| Five further stories in Volume 2 | “Monkey Suit” follows a hull worker, “The Last Log of the Lachrimosa” a salvage expedition, and “Night Passage” a transport crew. “Open and Shut” returns to Dreyfus after his first novel. “Plague Music” returns to Chasm City. [Read “Open and Shut” at Hachette](https://www.hachette.co.uk/news/2018/01/05/open-shut-short-story-alastair-reynolds/) |

Reynolds describes the relationship between the original collections and the new edition. [Author’s guide to the novels](https://www.alastairreynolds.com/novels/) · [Author’s note on the 2025 collections](https://approachingpavonis.blogspot.com/2025/08/some-new-books.html) · [Publisher’s contents for volume one](https://www.hachette.co.uk/titles/alastair-reynolds/the-revelation-space-collection-volume-1/9781399611947/) · [Publisher’s contents for volume two](https://www.hachette.co.uk/titles/alastair-reynolds/the-revelation-space-collection-volume-2/9781399611961/)

The reading notes, diagrams and illustrated character portraits were created for this unofficial companion. The main atlas groups use the relative layout of Richard Terrett’s chart. Other settings appear in a separate strip. Dates follow Reynolds’s timeline and the books’ datelines. Czech novel titles and terminology follow the Triton editions where available. Short fiction is listed under its original titles. [Terrett’s map](https://www.alastairreynolds.com/rs-universe/map-of-the-rs-universe/) · [Reynolds’s timeline](https://www.alastairreynolds.com/rs-universe/revelation-space-universe-timeline/) · [Odhalený vesmír](https://www.tridistri.cz/odhalenyvesmir) · [Archa](https://tridistri.cz/archa) · [Čas vlků](https://tridistri.cz/casvlku) · [Požár v Elysiu](https://tridistri.cz/pozarvelysiu) · [Mechanická vendeta](https://www.tridistri.cz/mechanickavendeta)

## Build

From the repository root, run the following with Node.js 18 or later.

```sh
node revelation-space/build.mjs
node --test revelation-space/tests/guide.test.mjs
```

Edit the bilingual movements in `books/`, cast in `cast.mjs`, character diaries in `diary.mjs` and map locations in `atlas.mjs`. The build embeds the current book’s data in the shared Malazan reader template, including both map languages and any portraits. The first volume is also written to `index.html`.
