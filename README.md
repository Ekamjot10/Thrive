# Thrive

The website of Thrive Health Initiative. Plain HTML, CSS and JavaScript with no build step: merging to `main` publishes it through GitHub Pages.

- `*.html`: one file per page. The header and footer are repeated in each file, so change them in every page. `missions.html` only sends old links to the Experiment Zone.
- `styles.css`: colours and fonts are at the top, under `:root`.
- `modern.css`: the look on top of `styles.css` since January 2027: flat colour, very large type, straight section edges. Change sizes and spacing here. Put `<em class="hi">` around words in a heading to colour them.
- `ribbon.js`: the ribbon that runs down each page and ends as a heart in the footer. It draws one canvas per section and takes its colours from the section's `--bg`, so new sections need nothing extra. The ribbon is one curve for the whole page, so its stripes always meet where sections touch. In sections taller than about 3,600 pixels, such as the papers, it thins out near the top and grows back near the end. A new page needs the `modern.css` link (before `white.css`), the `ribbon.js` script (after `flow.js`) and the `wrap end` block at the top of its footer.
- `index.js`: menu, scroll reveals and animated scenes, on every page.
- `flow.js`: the section guide and Next button, the Focus menu (Focus mode and Still backgrounds), key point highlights, and how things answer the pointer and scroll, on every page. Wrap the words that matter most in `<mark class="point">` to have them highlighted.
- `white.css`: white mode, which visitors turn on with the sun button in the header. The top part is written by hand. The bottom part (section and background colours) is made by `tools/white-mode.py`, so run `python3 tools/white-mode.py` after you add a section or change a section's `--bg`. Check new pieces in both modes. A new page needs the `white.css` link and the small script after it in its `<head>`.
- `activities.js`: the interactive activities. Each one is a block named after its `data-act`. All the games live in `experiment-zone.html`, one section per lab.
- `explore.js`, `explore-art.js`, `explore.css`: the body explorer on `disease-info.html`. `explore.js` is the camera that flies from the body to an organ and then deep inside it, `explore-art.js` holds every drawing, and the words are in `disease-info.html`. Visitors start from an everyday habit (a `.w-habit` block, with its organs in `data-stops`) and follow it from organ to organ. `disease-info.html#habit-sleep` opens a habit. Links such as `disease-info.html#heart` and `#heart-inside` fly straight there.
- `labs.js`: the Experiment Zone's categories, four-part labs and case room. Each lab in `LABS` is a list of four parts, and each part has a type: `order`, `sort`, `match`, `find`, `choose` or `sim`. Addresses look like `experiment-zone.html#wing-heart`, `#pump/2` and `#case-maya`.
- `cases.js`: the 40 quick case quizzes. The top of the file explains how to add or edit one.
- `clinic.js` and `clinic-cases.js`: the walk-in clinic. `clinic-cases.js` holds the 12 patients, and the top of the file explains each part. `clinic.js` turns a patient into a ten-step visit. Addresses look like `experiment-zone.html#visit-george/3`. What students write is saved only in their browser. A new patient also needs a portrait, `<template data-art="visit-ID">`, in `experiment-zone.html`.
- `foods.js`: the foods, drawings and cultures for the plate. The top of the file explains how to add a food or a culture.
- `quit-files.html` and `quit-files.js`: the Peel Quit Files form. It sends answers to the Google Form of the same name, which fills a private Google Sheet. The `entry.…` names and the choices must match the Google Form exactly, so change both together.
- Numbers with `data-count` count up when they scroll into view.
- `assets/share.png`: the picture shown when someone shares a link to the site.
- `assets/team/`: square team photos.
- `awareness-study.html` and `empowering-youth.html`: the full text of our papers. `assets/empowering-youth-to-thrive.pdf` is its page printed from a browser, so print it again after an edit.

To preview, run `python3 -m http.server` here and open http://localhost:8000.

When you change a statistic, change it in every place it appears, including the source list in `research.html`.
