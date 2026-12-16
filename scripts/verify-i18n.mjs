import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'

const directory = new URL('../src/i18n/locales/',import.meta.url)
const files = (await readdir(directory)).filter(file=>file.endsWith('.json'))
const read = async (file,base=directory) => readFile(new URL(file,base),'utf8')
const english = JSON.parse(await read('en.json'))
const placeholders = text => [...text.matchAll(/\{(\w+)\}/g)].map(match=>match[1]).sort()

for (const file of files) {
  const catalog = JSON.parse(await read(file))
  for (const namespace of ['messages','places']) {
    assert.deepEqual(Object.keys(catalog[namespace]).sort(),Object.keys(english[namespace]).sort(),`${file}: ${namespace} keys`)
    for (const [key,text] of Object.entries(catalog[namespace])) {
      assert.ok(typeof text==='string' && text.trim(),`${file}: empty ${key}`)
      assert.deepEqual(placeholders(text),placeholders(english[namespace][key]),`${file}: placeholders in ${key}`)
      if (file!=='ko.json') assert.doesNotMatch(text,/[가-힣]/,`${file}: untranslated ${key}`)
    }
  }
}

for (const html of ['index.html','data-sources.html']) {
  const markup = await read(html,new URL('../',import.meta.url))
  for (const match of markup.matchAll(/data-i18n(?:-(?:aria|content|title))?="([^"]+)"/g)) {
    assert.ok(Object.hasOwn(english.messages,match[1]),`${html}: unknown message ${match[1]}`)
  }
}

console.log(`${files.length} locales verified, ${Object.keys(english.messages).length} messages and ${Object.keys(english.places).length} place labels each`)
