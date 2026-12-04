# Zhan4.github.io
Engineering portfolio of Zhanggir Yerzhanuly. Plain HTML and CSS, served by GitHub Pages.

## Pages
| Path | What it is |
| --- | --- |
| `index.html` | Home: intro, awards, project cards, community stats, contact |
| `crimson/` | Crimson (FTC Into the Deep, Bolt.m3) case study |
| `foxslide/` | Foxslide (FTC DECODE) case study |
| `rov/` | MATE ROV case study |
| `community/` | Teaching, mentoring, student government, Shabyttan |
| `about/` | Education, skills, awards, references |
| `cv.pdf` | Your CV. Every "Download CV" button points here. Built from `_cv/cv.html`: edit that file, then run `node _cv/build.js`. GitHub Pages does not publish `_cv/`. |

`_notes/admissions-review.md` is a review of the site and CV from an admissions officer's point of view, with the changes still to make. Like `_cv/`, it is not published.

Shared files: `assets/css/site.css` (all styles), `assets/js/site.js` (tap-to-enlarge), `assets/img/` (images), `assets/img/og.jpg` (link preview).

## Placeholders
None are left. If you add one, mark it with `class="todo"` (it shows as a dashed red box) and remove it before pushing to `main`. Find them with:

```
grep -rn 'class="todo"' --include=*.html .
```

Awards link to the official FTC results at ftc-events.firstinspires.org, so reviewers can check them.

## Adding a photo
Put it in `assets/img/` with a descriptive name (e.g. `rov-pool-test.jpg`), at most about 1600 px on the long side, and give the `<img>` tag `alt`, `width` and `height`.
