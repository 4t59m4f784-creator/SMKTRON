import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const root = new URL('../web/mpc/', import.meta.url)
const base = 'https://4t59m4f784-creator.github.io/SMKTRON/mpc/'
for (const [file, locale] of [['index.html','pt_BR'], ['en.html','en_US']]) {
  test('MPC sharing preview · ' + locale, () => {
    const head = readFileSync(new URL(file,root),'utf8').split('</head>')[0]
    const tags = Object.fromEntries([...head.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]+)"/g)].map(m=>m.slice(1)))
    assert.equal(tags['og:locale'],locale)
    assert.equal(tags['og:url'],base + (file==='index.html'?'':file))
    assert.ok(head.includes('<link rel="canonical" href="'+tags['og:url']+'">'))
    assert.equal(tags['twitter:card'],'summary_large_image')
    for(const k of ['title','description','image','image:alt']){
      assert.ok(tags['og:'+k], k)
      assert.equal(tags['twitter:'+k],tags['og:'+k])
    }
    assert.equal(tags['og:image:type'],'image/jpeg')
    assert.ok(tags['og:image'].startsWith(base))
    const jpeg = readFileSync(new URL(tags['og:image'].slice(base.length),root))
    assert.equal(jpeg.readUInt16BE(0),0xffd8)
    const sof = jpeg.indexOf(Buffer.from([255,192]))
    assert.ok(sof>0)
    assert.equal(jpeg.readUInt16BE(sof+7),Number(tags['og:image:width']))
    assert.equal(jpeg.readUInt16BE(sof+5),Number(tags['og:image:height']))
  })
}
