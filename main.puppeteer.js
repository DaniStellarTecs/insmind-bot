import puppeteer from 'puppeteer'
import fs from 'fs/promises'

async function main () {
    
    // Or import puppeteer from 'puppeteer-core'
    const args = [
        "--no-sandbox",
        "-disable-setuid-sandbox",
        "-disable-infobars",
        "--disable-gpu",
        "--no-first-run",
        "--disable-dev-shm-usage", // https://github.com/puppeteer/puppeteer/blob/v1.0.0/docs/troubleshooting.md#tips
    ]
    // Launch the browser and open a new blank page
    console.log('Launching browser...')
    const browser = await puppeteer.launch({ headless: false, userDataDir: './.profile', args })
    const page = await browser.newPage()
    page.on('console', msg => console.log('[browser log] |', msg.text()));

    // Override window.close
    const bypassDetection = await fs.readFile('./bypass-detection.js', 'utf-8').catch(() => null)
    await page.evaluateOnNewDocument( bypassDetection )
    
    // Navigate the page to a URL.
    try {
        //const url = "https://www.npmjs.com/package/env-var"
        const url = "https://www.insmind.com/workspace/"
        await page.goto(url, { waitUntil: 'domcontentloaded' })
    } catch (err) {
        console.error('Error during navigation:', err)
    }

    //const loginButton = await page.$$("button.user-login-in")[0]
    //loginButton.click()

    
    // Set screen size.
    //await page.setViewport({width: 1080, height: 1024})
    
    // Type into search box using accessible input name.
    //await page.locator('aria/Search').fill('automate beyond recorder')
    
    // Wait and click on first result.
    //await page.locator('.devsite-result-item-link').click()
    
    // Locate the full title with a unique string.
    //const textSelector = await page
    //    .locator('text/Customize and automate')
    //    .waitHandle()
    //const fullTitle = await textSelector?.evaluate(el => el.textContent)
  
    // Print the full title.
    //console.log('The title of this blog post is "%s".', fullTitle)
    await sleep (1000)
    await new Promise(resolve => {
        browser.on('disconnected', () => {
            console.log('Browser window closed. Exiting...')
            resolve()
        });
    })

    await browser.close()
}
main()


export function sleep (ms) {
    return new Promise ( resolve => {
        setTimeout(() => resolve(), ms)
    })
}
