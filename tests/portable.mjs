import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL,timeout:25000})
try{
const p=await b.newPage({viewport:{width:1440,height:900}})
p.setDefaultTimeout(10000)
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
await p.route('https://api.github.com/**',r=>r.abort())
await p.goto(pathToFileURL('Vivek-Portfolio.html').href)
await p.locator('h1').waitFor()
await p.waitForTimeout(1600)
await p.screenshot({path:'.buildcheck/desktop.png'})
await p.locator('.chapter a.primary').first().click()
await p.locator('.study').waitFor()
await p.getByLabel('Workflow').selectOption('2')
await p.locator('.logo').click()
await p.locator('.hero').waitFor()
await p.keyboard.press('Control+k')
await p.locator('dialog input').fill('Rice Variety Classification')
await p.keyboard.press('Enter')
await p.locator('.bench').waitFor()
await p.getByRole('button',{name:'Accuracy (%)'}).click()
const download=p.waitForEvent('download')
await p.locator('header .resume').click()
assert((await download).suggestedFilename().endsWith('.pdf'))
assert.deepEqual(errors,[])
console.log('Standalone navigation, command search, workflow selection, chart and PDF passed')
}finally{await b.close()}
