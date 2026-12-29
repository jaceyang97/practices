import test from 'node:test'
import assert from 'node:assert/strict'
import {Script} from 'node:vm'
import {standaloneSketch} from './standalone.mjs'

test('plain sketches stay readable and can be parsed as a browser script', () => {
  const {source, data} = standaloneSketch('p126')
  assert.ok(source.includes('function shanghaiSection('))
  assert.equal(data, '')
  new Script(source)
  assert.throws(() => standaloneSketch('../p0'))
})

test('the four paintings include their brush library', () => {
  for (const id of ['p129', 'p130', 'p131', 'p132']) {
    const {source} = standaloneSketch(id)
    assert.doesNotMatch(source, /tired-frog\.js|studio\./)
    assert.match(source, /function paintOnLinen\(/)
    new Script(source)
  }
})

test('image studies carry their assets, including p55 shape metadata', () => {
  for (const id of ['p27', 'p28', 'p29', 'p36', 'p37', 'p55']) {
    const {source, data} = standaloneSketch(id)
    assert.doesNotMatch(source, /\/images\/|\/anthropic_basic_shapes\//)
    assert.equal(data.match(/data:image\//g).length, id === 'p55' ? 23 : 1)
    if (id === 'p55') assert.match(source, /parseShapeName\(svgFiles\[i\]\)/)
    new Script(source + data)
  }
})

test('Three.js is fetched only when the host has not supplied it', () => {
  const {source, three} = standaloneSketch('p64')
  assert.ok(three)
  assert.match(source, /if \(!window\.THREE\) await loadScript\(/)
})
