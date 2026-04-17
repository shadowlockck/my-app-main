const { chromium } = require('@playwright/test');

async function testSite() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  const errors = [];
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(`[${msg.location().url}] ${msg.text()}`);
    }
  });
  
  page.on('pageerror', err => {
    errors.push(`Page Error: ${err.message}`);
  });

  const pages = [
    { url: 'http://localhost:4173/', name: 'Home' },
    { url: 'http://localhost:4173/tournaments', name: 'Tournaments' },
    { url: 'http://localhost:4173/login', name: 'Login' },
    { url: 'http://localhost:4173/register', name: 'Register' },
    { url: 'http://localhost:4173/tournament/1', name: 'Tournament Detail' },
    { url: 'http://localhost:4173/users/1', name: 'Profile' },
    { url: 'http://localhost:4173/nonexistent', name: '404 Page' },
  ];

  console.log('🧪 Testing DevLogin Site\n');
  console.log('='.repeat(50));

  for (const p of pages) {
    console.log(`\n🔍 ${p.name} (${p.url})`);
    try {
      const response = await page.goto(p.url, { waitUntil: 'networkidle', timeout: 15000 });
      console.log(`   ✅ HTTP ${response.status()}`);
      await page.waitForTimeout(1000);
      
      const title = await page.title();
      console.log(`   📄 Title: ${title}`);
    } catch (err) {
      console.log(`   ❌ Failed: ${err.message}`);
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log('\n📋 Console Errors:');
  if (errors.length === 0) {
    console.log('   ✅ No console errors detected!');
  } else {
    errors.forEach((err, i) => console.log(`   ${i + 1}. ${err}`));
  }

  await browser.close();
  console.log('\n✅ Testing complete!');
}

testSite().catch(console.error);
