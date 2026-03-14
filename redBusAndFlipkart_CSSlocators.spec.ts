import { test, chromium, firefox } from '@playwright/test';

// The "Name" of your test goes here
test('Launch RedBus in Edge and Flipkart in Firefox', async () => {
    
  // 1. Edge Instance
  const edgeBrowser = await chromium.launch({ headless: false, channel: 'msedge' });
  const edgeContext = await edgeBrowser.newContext();
  const edgePage = await edgeContext.newPage();
  await edgePage.goto('https://www.redbus.in');
  console.log('Edge URL:', edgePage.url());

  // 2. Firefox Instance
  const ffBrowser = await firefox.launch({ headless: false });
  const ffContext = await ffBrowser.newContext();
  const ffPage = await ffContext.newPage();
  await ffPage.goto('https://www.flipkart.com');
  console.log('Firefox URL:', ffPage.url());

  // Close Browsers
  await edgeBrowser.close();
  await ffBrowser.close();
});
