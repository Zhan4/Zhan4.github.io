// Builds /cv.pdf (for universities) and /cv-internship.pdf (for companies) from _cv/cv.html.
// Run from anywhere: node _cv/build.js
// GitHub Pages does not publish folders that start with "_", so this source stays private to the repo.
const path = require('path');
const { chromium } = require('playwright');

const variants = [
  { v: 'admissions', out: 'cv.pdf', title: 'Zhanggir Yerzhanuly — CV' },
  { v: 'internship', out: 'cv-internship.pdf', title: 'Zhanggir Yerzhanuly — CV (internship)' },
];

(async () => {
  const src = path.join(__dirname, 'cv.html');
  const browser = await chromium.launch();
  for (const { v, out, title } of variants) {
    const page = await browser.newPage();
    await page.goto('file://' + src, { waitUntil: 'networkidle' });
    await page.evaluate(([v, title]) => { document.documentElement.dataset.v = v; document.title = title; }, [v, title]);
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(__dirname, '..', out);
    await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
    await page.close();
    console.log('Wrote ' + file);
  }
  await browser.close();
})();
