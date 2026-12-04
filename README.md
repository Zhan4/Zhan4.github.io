# Zhan4.github.io
Engineering portfolio of Zhanggir Yerzhanuly. Plain HTML and CSS, served by GitHub Pages.

## Pages
| Path | What it is |
| --- | --- |
| `index.html` | Home: intro, awards, project cards, community stats, contact |
| `crimson/` | Crimson (FTC Into the Deep, Bolt.m3) case study |
| `foxslide/` | Foxslide (FTC DECODE) case study |
| `rov/` | MATE ROV case study |
| `research/` | Wave reducer research |
| `community/` | Teaching, mentoring, student government, Shabyttan |
| `about/` | Education, skills, awards, references |
| `cv.pdf` | Your CV. Every "Download CV" button points here. **Add this file.** |

Shared files: `assets/css/site.css` (all styles), `assets/js/site.js` (tap-to-enlarge), `assets/img/` (images), `assets/img/og.jpg` (link preview).

## Before going live
Placeholders are marked with `class="todo"` and show as dashed red boxes. Find them all with:

```
grep -rn 'class="todo"' --include=*.html .
```

Award details still to confirm are marked `TODO(owner)` in HTML comments.

## Adding a photo
Put it in `assets/img/` with a descriptive name (e.g. `rov-pool-test.jpg`), at most about 1600 px on the long side, and give the `<img>` tag `alt`, `width` and `height`.
