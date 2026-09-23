const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PAGES = [
  { name: 'home', url: 'http://localhost:3000/' },
  { name: 'about', url: 'http://localhost:3000/about' },
  { name: 'contact', url: 'http://localhost:3000/contact' },
  { name: 'services', url: 'http://localhost:3000/services' },
  { name: 'privacy', url: 'http://localhost:3000/privacy-policy' }
];

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 375, height: 667, isMobile: true }
];

async function main() {
  console.log("Launching browser...");
  const browser = await chromium.launch({ headless: true });
  const outputDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  for (const pageInfo of PAGES) {
    for (const vp of VIEWPORTS) {
      console.log(`Capturing ${pageInfo.name} at ${vp.name}...`);
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        userAgent: vp.isMobile ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1' : undefined,
        deviceScaleFactor: vp.isMobile ? 2 : 1,
        isMobile: vp.isMobile || false,
        hasTouch: vp.isMobile || false
      });
      const page = await context.newPage();
      try {
        await page.goto(pageInfo.url, { waitUntil: 'networkidle' });
        // Wait extra 2 seconds for Framer Motion / animations to complete
        await page.waitForTimeout(2000);
        
        const screenshotPath = path.join(outputDir, `${pageInfo.name}_${vp.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved ${screenshotPath}`);
      } catch (err) {
        console.error(`Error capturing ${pageInfo.name} ${vp.name}:`, err.message);
      } finally {
        await context.close();
      }
    }
  }

  await browser.close();
  console.log("Done capturing all pages.");
}

main().catch(err => {
  console.error("Main error:", err);
  process.exit(1);
});
