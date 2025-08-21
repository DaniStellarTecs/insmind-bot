import fs from 'fs/promises'
import puppeteerExtra from 'puppeteer-extra'
import PuppeteerExtraStealthPlugin from 'puppeteer-extra-plugin-stealth'
//const puppeteer = require('puppeteer-extra')

// add stealth plugin and use defaults (all evasion techniques)
//const StealthPlugin = require('puppeteer-extra-plugin-stealth')
puppeteerExtra.use(PuppeteerExtraStealthPlugin())

// puppeteer usage as normal
const browser = await puppeteerExtra.launch({ headless: false, userDataDir: './.profile' })
const page = await browser.newPage()
await page.goto('https://www.insmind.com/workspace/')

page.on('console', msg => console.log('[browser log] |', msg.text()));
const bypassDetection = await fs.readFile('./bypass-detection.js', 'utf-8').catch(() => null)
await page.evaluateOnNewDocument( bypassDetection )

await sleep (5000)
// await page.screenshot({ path: 'testresult.png', fullPage: true })
await browser.close()
console.log(`All done, check the screenshot. ✨`)


export function sleep (ms) {
    return new Promise ( resolve => {
        setTimeout(() => resolve(), ms)
    })
}