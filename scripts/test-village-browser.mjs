import { chromium } from 'playwright';
const errors = [];
const failed = [];
const browser = await chromium.launch({headless:true});
const page = await browser.newPage({viewport:{width:1440,height:960},deviceScaleFactor:1});
page.on('pageerror', e => errors.push(String(e.stack || e)));
page.on('console', m => { if (m.type()==='error') errors.push('console: '+m.text()); });
page.on('requestfailed', r => failed.push(r.url()+' :: '+r.failure()?.errorText));
let report = {};
try {
  const response = await page.goto(process.env.TARGET_URL, {waitUntil:'domcontentloaded',timeout:60000});
  await page.waitForTimeout(12000);
  await page.screenshot({path:'village-test.png',fullPage:true});
  report = await page.evaluate(() => {
    const c=document.querySelector('#view');
    let gl=null, glError=null;
    try { gl=c?.getContext('webgl2') || c?.getContext('webgl'); } catch(e) { glError=String(e); }
    return {
      title:document.title,
      bodyText:document.body.innerText,
      canvasExists:!!c,
      canvasWidth:c?.width,
      canvasHeight:c?.height,
      webglAvailable:!!gl,
      webglError:glError,
      moduleScripts:[...document.querySelectorAll('script[type="module"]')].length,
      hud:!!document.querySelector('#population'),
      readyState:document.readyState
    };
  });
  report.httpStatus=response?.status();
  report.pageErrors=errors;
  report.failedRequests=failed;
  await import('node:fs/promises').then(fs=>fs.writeFile('village-test-report.json',JSON.stringify(report,null,2)));
  console.log('VILLAGE_BROWSER_REPORT '+JSON.stringify(report));
  if (!response?.ok() || errors.length || !report.canvasExists || !report.webglAvailable || report.canvasWidth<100 || report.canvasHeight<100) process.exitCode=1;
} catch(e) {
  report.fatal=String(e.stack||e); report.pageErrors=errors; report.failedRequests=failed;
  await import('node:fs/promises').then(fs=>fs.writeFile('village-test-report.json',JSON.stringify(report,null,2)));
  console.error('VILLAGE_BROWSER_FATAL '+JSON.stringify(report)); process.exitCode=1;
} finally { await browser.close(); }
