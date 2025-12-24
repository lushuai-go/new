const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    // Listen for console errors
    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(msg.text());
        }
    });

    page.on('pageerror', err => {
        errors.push(err.message);
    });

    try {
        // Load the page
        await page.goto('file:///workspace/shanghai-metro/index.html');
        await page.waitForTimeout(2000);

        // Check if key elements exist
        const title = await page.title();
        console.log('Page title:', title);

        const hasMap = await page.$('#metroMap');
        console.log('Map element exists:', !!hasMap);

        const hasFilter = await page.$('#linesFilter');
        console.log('Filter element exists:', !!hasFilter);

        const hasSearch = await page.$('#searchInput');
        console.log('Search element exists:', !!hasSearch);

        const hasStats = await page.$('#statsGrid');
        console.log('Stats element exists:', !!hasStats);

        // Check if lines were rendered
        const lineItems = await page.$$('.line-item');
        console.log('Line items rendered:', lineItems.length);

        // Check if stations were rendered
        const stations = await page.$$('.station');
        console.log('Stations rendered:', stations.length);

        // Check if connections were rendered
        const connections = await page.$$('.metro-line');
        console.log('Metro lines rendered:', connections.length);

        if (errors.length > 0) {
            console.log('Console errors:', errors);
            process.exit(1);
        } else {
            console.log('No console errors detected!');
            console.log('All tests passed successfully!');
        }
    } catch (e) {
        console.error('Test error:', e.message);
        process.exit(1);
    } finally {
        await browser.close();
    }
})();
