# Thrive

The website of Thrive Health Initiative. Plain HTML, CSS and JavaScript with no build step: merging to `main` publishes it through GitHub Pages.

- `*.html`: one file per page. The header and footer are repeated in each file, so change them in all eleven.
- `styles.css`: colours and fonts are at the top, under `:root`.
- `index.js`: menu, scroll reveals and animated scenes, on every page.
- `activities.js`: the interactive activities. Each one is a block named after its `data-act`.
- `assets/share.png`: the picture shown when someone shares a link to the site.
- `assets/team/`: square team photos.
- `awareness-study.html` and `empowering-youth.html`: the full text of our papers. `assets/empowering-youth-to-thrive.pdf` is its page printed from a browser, so print it again after an edit.

To preview, run `python3 -m http.server` here and open http://localhost:8000.

When you change a statistic, change it in every place it appears, including the source list in `research.html`.
