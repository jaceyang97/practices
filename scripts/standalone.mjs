import {readFileSync} from 'node:fs'

const read = name => readFileSync(new URL('../' + name, import.meta.url))
const text = name => read(name).toString('utf8').replaceAll('\r\n', '\n').trimEnd()

function dataUrl(asset) {
  const mime = {jpg: 'jpeg', png: 'png', svg: 'svg+xml'}[asset.split('.').pop()]
  if (!mime || !/^\/(?:images|anthropic_basic_shapes)\/[\w.-]+$/.test(asset)) {
    throw new Error('Unknown sketch asset ' + asset)
  }
  return `data:image/${mime};base64,${read('public' + asset).toString('base64')}`
}

// Split off the data section so a code reader can defer large images.
// source + data is one global-mode p5.js script, with no site-relative imports.
export function standaloneSketch(id) {
  if (!/^p\d+$/.test(id)) throw new Error('Expected a numbered sketch')
  let source = text(`artworks/${id}.js`)
  let data = ''
  const assets = [...source.matchAll(/'(\/(?:images|anthropic_basic_shapes)\/[^']+)'/g)].map(m => m[1])

  if (source.includes('/tired-frog.js')) {
    source = source.replace(/  const studio = [\s\S]*?studio\.onload = \(\) => /, '  ')
      .replace('\n  document.head.appendChild(studio);', '')
    source += '\n\n' + text('public/tired-frog.js')
  }
  if (id === 'p55') {
    // The composition uses the original filenames to classify the SVGs.
    source = source.replaceAll("'/anthropic_basic_shapes/", "'")
      .replace('loadImage(svgFiles[i])', 'loadImage(embeddedShapes[i])')
    data = 'const embeddedShapes = [\n' + assets.map(p => '  "' + dataUrl(p) + '"').join(',\n') + '\n];\n'
  } else if (assets.length === 1) {
    source = source.replace("'" + assets[0] + "'", 'embeddedImage')
    data = 'const embeddedImage = "' + dataUrl(assets[0]) + '";\n'
  } else if (assets.length) {
    throw new Error('Unhandled image set for ' + id)
  }
  if (data) source += '\n\n// Embedded artwork assets: ' + assets.length + ' ' +
    (id === 'p55' ? 'SVGs' : assets[0].split('/').pop())

  // The downloadable HTML supplies Three.js up front. A pasted sketch can
  // still use the original CDN loader.
  const three = id === 'p64'
  if (three) source = source.replace('await loadScript(', 'if (!window.THREE) await loadScript(')
  return {source: source + '\n', data, three}
}
