# Thrive

The website of Thrive Health Initiative. Plain HTML, CSS and JavaScript with no build step: merging to `main` publishes it through GitHub Pages.

- `*.html`: one file per page. The header and footer are repeated in each file, so change them in all ten.
- `styles.css`: colours and fonts are at the top, under `:root`.
- `index.js`: menu, scroll reveals and animated scenes, on every page.
- `activities.js`: the interactive activities. Each one is a block named after its `data-act`.
- `assets/team/`: square team photos.
- `empowering-youth.html`: the full text of our paper. The PDF in `assets/` is this page printed from a browser, so print it again after an edit.

To preview, run `python3 -m http.server` here and open http://localhost:8000.

When you change a statistic, change it in every place it appears, including the source list in `research.html`.
