// Paint and linen shared by the four studies after NeatCoolFun.
// All dimensions, including the thread spacing, are in the sketch's own units.
function paintOnLinen(ctx, size, seed, cloth, scene) {
  const sheet = document.createElement('canvas');
  sheet.width = sheet.height = size;
  const g = sheet.getContext('2d', { willReadFrequently: true });
  g.lineCap = g.lineJoin = 'round';

  function rand(a = 0, b = 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return a + (b - a) * seed / 4294967296;
  }

  function grad(x, y, u, v, ...colors) {
    const ramp = g.createLinearGradient(x, y, u, v);
    colors.forEach((c, i) => ramp.addColorStop(i / (colors.length - 1), c));
    return ramp;
  }

  function path(d) {
    return typeof d === 'string' ? new Path2D(d) : d;
  }

  function paint(d, color, blur = 0, alpha = 1, weight = 0) {
    if (blur) g.filter = 'blur(' + blur + 'px)';
    g.globalAlpha = alpha;
    if (weight) {
      g.strokeStyle = color;
      g.lineWidth = weight;
      g.stroke(path(d));
    } else {
      g.fillStyle = color;
      g.fill(path(d));
    }
    g.globalAlpha = 1;
    if (blur) g.filter = 'none';
  }

  function line(d, color, weight, blur, alpha) {
    paint(d, color, blur, alpha, weight);
  }

  function clip(d, draw) {
    g.save();
    g.clip(path(d));
    draw();
    g.restore();
  }

  function oval(x, y, rx, ry, color, angle = 0, blur = 0, alpha = 1) {
    const shape = new Path2D();
    shape.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI);
    paint(shape, color, blur, alpha);
  }

  // Scumble inside an elliptical footprint. The flat core keeps light from
  // falling off too fast across a broad fold or the lit face of a wall.
  function wash(x, y, rx, ry, color, alpha = 1, angle = 0, core = 0) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.scale(rx, ry);
    const ramp = g.createRadialGradient(0, 0, core, 0, 0, 1);
    ramp.addColorStop(0, color);
    ramp.addColorStop(1, color + '00');
    g.globalAlpha = alpha;
    g.fillStyle = ramp;
    g.fillRect(-1, -1, 2, 2);
    g.restore();
  }

  function ground(color) {
    g.fillStyle = color;
    g.fillRect(0, 0, size, size);
  }

  scene({ g, rand, grad, paint, line, clip, oval, wash, ground });
  const pigment = g.getImageData(0, 0, size, size).data;
  const linen = ctx.createImageData(size, size);
  const out = linen.data;

  // A field of dye variations also breaks the painted edges into small tufts.
  const field = Float32Array.from({ length: 512 * 512 }, () => rand(-1, 1));
  function fleck(x, y) {
    const i = Math.floor(x), j = Math.floor(y);
    const a = x - i, b = y - j;
    const row = (j & 511) << 9, next = ((j + 1) & 511) << 9;
    const l = i & 511, r = (i + 1) & 511;
    return (1 - b) * ((1 - a) * field[row + l] + a * field[row + r]) +
      b * ((1 - a) * field[next + l] + a * field[next + r]);
  }

  const { warp, weft, tooth, drag, grain, scatter, reliefScale = .85 } = cloth;
  for (let y = 0, p = 0; y < size; y++) {
    for (let x = 0; x < size; x++, p += 4) {
      const dab = fleck(x / 5, y / 4);
      const bristle = fleck(x / 2, y / 1.65);
      const pool = fleck(x / 19, y / 22);
      const dry = fleck(x / 29, y / 2.3);
      const u = Math.PI * (x / warp + .22 * pool + .08 * dab);
      const v = Math.PI * (y / weft + .17 * fleck(x / 22, y / 33) + .07 * dab);
      const cross = Math.sin(u) * Math.sin(v);
      const across = 2 * u + .58 * cross, down = 2 * v - .65 * cross;
      const thread = tooth * (Math.sin(across) + .28 * Math.cos(2 * across)) +
        drag * (Math.sin(down) + .36 * Math.cos(2 * down)) + (tooth + drag) * reliefScale * cross;

      // Drag the boundary over the knots. Interpolate between four points
      // on the paint layer to retain the thinnest lines of the eyes.
      const sx = Math.min(size - 1.001, Math.max(0, x + scatter *
        (bristle + .86 * dab + rand(-.66, .66) + .6 * dry)));
      const sy = Math.min(size - 1.001, Math.max(0, y + scatter *
        (fleck(x / 2.4 + 31, y / 2.2) + .7 * fleck(x / 7, y / 7 + 43) + rand(-.65, .65))));
      const k = (Math.floor(sy) * size + Math.floor(sx)) * 4;
      const tx = sx % 1, ty = sy % 1;
      const value = (pigment[k] + pigment[k + 1] * 2 + pigment[k + 2]) / 4;
      const relief = thread * (.85 + .32 * dab + .38 * pool + .25 * dry + rand(-.35, .35));
      const salt = grain * (rand(-1.2, 1.2) + bristle + dab * .6 + dry * .75);
      const light = Math.min(1.38, .23 + value / 118);
      const tone = (relief + salt) * light + 3 * pool;
      const tint = 3 * fleck(x / 7 + 52, y / 8) + rand(-1.6, 1.6);
      for (let c = 0; c < 3; c++) {
        const a = k + c, b = a + size * 4;
        const base = (1 - ty) * ((1 - tx) * pigment[a] + tx * pigment[a + 4]) +
          ty * ((1 - tx) * pigment[b] + tx * pigment[b + 4]);
        out[p + c] = base + tone + (c - 1) * tint;
      }
      out[p + 3] = 255;
    }
  }
  ctx.putImageData(linen, 0, 0);
  window.__ARTWORK_READY__ = true;
}
