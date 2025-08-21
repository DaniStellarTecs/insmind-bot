const loginEmail = "daniel.bronshtein@gmail.com"
const loginPassword = "Updated456"
const prompt = "add cute pink sunglasses"

import { chromium } from 'playwright'
// npm install
// npx playwright install
// sudo apt-get install libavif16

(async () => {
    // Launch browser
    const browser = await chromium.launch({ headless: false, slowMo: 150 })
    const context = await browser.newContext()
    const page = await context.newPage()

    async function click (selector) {
        const el = await page.waitForSelector(selector, { timeout: 10000 })
        await el.click()
    }
    
    async function fill (selector, text) {
        const el = await page.waitForSelector(selector, { timeout: 10000 })
        await el.fill(text)
    }

    async function upload (selector, filePath) {
        const el = await page.waitForSelector(selector, { timeout: 10000, state: 'attached' })
        await el.evaluate(el => {
            el.display = "block"  // originaly none
            el.style.position = "absolute"
        })
        await el.setInputFiles(filePath)
    }
    
    await page.goto('https://www.insmind.com/workspace/', { waitUntil: 'load' })

    await click ('button.user-login-in')
    await click ('button.gdwc-main-to-email')
    await fill ('input.gdwc-input-native[placeholder=Email]', loginEmail)
    await fill ('input.gdwc-input-native[placeholder=Password]', loginPassword)
    await click ('button.gdwc-button')


    await page.goto('https://www.insmind.com/virtual-try-on-glasses/', { waitUntil: 'load' })
    //await click ('button.upload-box-action-btn')
    await upload ('input[type=file][accept*=image]', "/home/daniel/Downloads/KeirStarmer.jpeg")
    await fill ('textarea.gda-input-lg', prompt)
    await click ('button.gda-btn-lg')

    // Keep browser open for a while
    await page.waitForTimeout(10000)

    // Close browser
    await browser.close()
})()

