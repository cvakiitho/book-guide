# Book Guide

Interactive reading companions in English and Czech. Each guide has chapter notes, characters, and reading progress stored in the browser. The Tolkien and Malazan guides include journey maps. Revelation Space has a star atlas.

| Guide | Volumes | Source |
| --- | --- | --- |
| [The Hobbit](lotr/hobit.html) | All 19 chapters · Parent and Kids modes | [Tolkien guide](lotr/README.md) |
| [The Lord of the Rings](lotr/index.html) | All three Tolkien volumes | [Tolkien guide](lotr/README.md) |
| [Harry Potter](harry-potter/index.html) | All seven novels and the epilogue · Parent and Kids modes | [Harry Potter guide](harry-potter/README.md) |
| [Malazan Book of the Fallen](malazan/index.html) | All ten Steven Erikson volumes | [Malazan guide](malazan/README.md) |
| [Revelation Space](revelation-space/index.html) | The four Inhibitor novels, Chasm City, the Dreyfus trilogy and two collections | [Revelation Space guide](revelation-space/README.md) |

Open the [published site](https://cvakiitho.github.io/book-guide/) or open `index.html` from a local checkout. The generated volume pages work offline.

## Build and test

Use Node.js 18 or later. From the repository root, run:

```sh
node build.mjs
node --test malazan/tests/progress.test.mjs revelation-space/tests/guide.test.mjs
```

Each guide keeps its book data, images and generated pages in its own folder. Malazan and Revelation Space share a reader template. GitHub Pages serves the committed HTML from the root of `main`.

The Tolkien guide originated in [brychtaj/readLOTR](https://github.com/brychtaj/readLOTR). Its commit history is included in this repository.
