// Builds /cv.pdf from _cv/cv.html. Run from anywhere: node _cv/build.js
// GitHub Pages does not publish folders that start with "_", so this source stays private to the repo.
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const src = path.join(__dirname, 'cv.html');
  const out = path.join(__dirname, '..', 'cv.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + src, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('Wrote ' + out);
})();
