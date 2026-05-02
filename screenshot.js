const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  const file = 'file:///' + path.resolve(__dirname, 'index.html').replace(/\\/g, '/');

  // Full-page screenshot
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(file, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: 'screenshot-full.png', fullPage: true });
  console.log('Saved: screenshot-full.png');

  // Above-the-fold screenshot
  await page.screenshot({ path: 'screenshot-hero.png', fullPage: false });
  console.log('Saved: screenshot-hero.png');

  await browser.close();
})();
