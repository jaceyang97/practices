/**
 * Title: Tribute to Max Ernst: Comet
 * After La comète (1959), a wool tapestry. Composition follows the supplied photograph.
 */

const tapestryWidth = 1594;
const tapestryHeight = 1232;

// The two bundles meet near the middle and separate again toward the edges.
const fallingBand = [[16, 481], [114, 487], [260, 488], [449, 501], [650, 523],
  [807, 538], [984, 557], [1169, 576], [1385, 594], [1578, 608]];
const risingBand = [[16, 607], [208, 584], [430, 552], [651, 524],
  [872, 497], [1095, 464], [1329, 429], [1578, 389]];
const interlace = [[16, 604, 674], [236, 579, 683], [429, 552, 686], [650, 548, 685],
  [823, 569, 685], [995, 572, 681], [1161, 574, 674], [1363, 577, 664], [1578, 589, 648]];
const hem = [[16, 924], [189, 929], [404, 926], [668, 930], [885, 933],
  [1137, 938], [1357, 946], [1578, 947]];

// The flight curves are nested between these two spines. The wide end
// unravels into separated flecks, while the tips remain closely packed.
const outerFlight = [[204, 481], [248, 398], [314, 316], [393, 261], [482, 237],
  [571, 233], [657, 238], [723, 247], [768, 260]];
const innerFlight = [[532, 503], [561, 473], [587, 436], [625, 409], [676, 394],
  [729, 391], [779, 391], [825, 397], [867, 403]];

function setup() {
  pixelDensity(1);
  createCanvas(tapestryWidth, tapestryHeight);
  describe('A black tapestry with a red disk, fine arcing comet trails, two crossing bands of pale yarn, and a dense striped hem.');
  noLoop();
}

function draw() {
  randomSeed(128);
  noiseSeed(128);
  noiseDetail(2, 0.5);

  const ctx = drawingContext;
  const edge = clothOutline();
  const surround = ctx.createLinearGradient(0, 0, width, height);
  surround.addColorStop(0, '#e7e4ed');
  surround.addColorStop(1, '#eeecf2');
  ctx.fillStyle = surround;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.shadowColor = 'rgba(24,20,31,.28)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetX = -3;
  ctx.shadowOffsetY = 1;
  ctx.fillStyle = '#08080a';
  ctx.fill(edge);
  ctx.restore();

  ctx.save();
  ctx.clip(edge);
  const redDisk = tuftedDisk(1236, 190, 75, 73, 3.6);
  const cometHead = tuftedDisk(891, 423, 11.9, 11.2, 2);
  paintWool(ctx, redDisk, cometHead);
  drawCometTail(ctx);
  drawCrossingBands(ctx);
  drawHem(ctx);
  ctx.restore();
}

function clothOutline() {
  const outline = new Path2D();
  const edges = [
    [[29, 32], [156, 35], [432, 37], [804, 36], [1114, 39], [1374, 39], [1547, 44]],
    [[1547, 44], [1552, 141], [1557, 326], [1558, 560], [1559, 784], [1566, 1053],
      [1564, 1158], [1551, 1204]],
    [[1551, 1204], [1376, 1204], [1151, 1200], [905, 1201], [585, 1202], [246, 1200],
      [87, 1200], [37, 1191]],
    [[37, 1191], [25, 1128], [26, 987], [25, 782], [25, 547], [25, 331], [23, 120], [29, 32]],
  ];
  outline.moveTo(29, 32);
  for (const [side, anchors] of edges.entries()) {
    for (const [x, y] of sampleSpline(anchors, 3)) {
      const offset = (noise(x * .13, y * .13) - .5) * 2.8 + random(-.65, .65);
      if (side % 2 === 0) outline.lineTo(x, y + offset);
      else outline.lineTo(x + offset, y);
    }
  }
  outline.closePath();
  return outline;
}

function tuftedDisk(cx, cy, rx, ry, irregularity) {
  const path = new Path2D();
  const samples = Math.ceil(rx * 5);
  for (let step = 0; step <= samples; step++) {
    const angle = TWO_PI * step / samples;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const wobble = noise(80 + cosA * 2.8, 40 + sinA * 2.8) - .5;
    const edge = wobble * irregularity * 2 + random(-1.1, 1.1);
    const x = cx + (rx + edge) * cosA;
    const y = cy + (ry + edge) * sinA;
    if (step === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  path.closePath();
  return path;
}

function paintWool(ctx, redDisk, cometHead) {
  // Build the nap in three scales: uneven dye, short tufts and fine fibres.
  // A temporary canvas lets the procedural colour field follow the cloth mask.
  const wool = document.createElement('canvas');
  wool.width = width;
  wool.height = height;
  const woolCtx = wool.getContext('2d');
  const dye = woolCtx.createImageData(width, height);
  const pixels = dye.data;

  const cloudStep = 9;
  const columns = Math.ceil(width / cloudStep) + 1;
  const clouds = Array.from({ length: Math.ceil(height / cloudStep) + 1 }, (_, row) =>
    Array.from({ length: columns }, (_, col) =>
      .64 * noise(col * .18, row * .18) + .36 * noise(col * .054, row * .042, 12)));

  for (let y = 0; y < height; y++) {
    const row = Math.floor(y / cloudStep);
    const vertical = (y % cloudStep) / cloudStep;
    for (let x = 0; x < width; x++) {
      const col = Math.floor(x / cloudStep);
      const horizontal = (x % cloudStep) / cloudStep;
      const cloud = lerp(
        lerp(clouds[row][col], clouds[row][col + 1], horizontal),
        lerp(clouds[row + 1][col], clouds[row + 1][col + 1], horizontal),
        vertical,
      );
      const tufts = Math.sin(x * 1.52 + .8 * Math.sin(y * .65)) * Math.sin(y * 1.21) * .95;
      const shade = Math.max(1, 4.8 + (cloud - .5) * 16 + tufts + random(-2.6, 2.6));
      const index = (y * width + x) * 4;
      pixels[index] = shade;
      pixels[index + 1] = shade - .1;
      pixels[index + 2] = shade + 1.65;
      pixels[index + 3] = 255;
    }
  }
  woolCtx.putImageData(dye, 0, 0);
  ctx.drawImage(wool, 0, 0);

  ctx.save();
  ctx.clip(redDisk);
  for (let y = 111; y < 269; y += 2) {
    for (let x = 1155; x < 1318; x += 2) {
      const dyeShade = (noise(x * .046, y * .052, 21) - .53) * 29 + random(-5, 5);
      ctx.fillStyle = 'rgb(' + (116 + dyeShade) + ',' + (22 + dyeShade * .41) + ',' +
        (21 + dyeShade * .42) + ')';
      ctx.fillRect(x, y, 2, 2);
    }
  }
  ctx.restore();
  ctx.fillStyle = '#8c8279';
  ctx.fill(cometHead);
  ctx.save();
  ctx.clip(cometHead);
  for (let i = 0; i < 64; i++) {
    ctx.fillStyle = random() < .45 ? 'rgba(201,185,170,.22)' : 'rgba(33,29,28,.14)';
    ctx.fillRect(random(879, 903), random(411, 435), random(1, 3), 1);
  }
  ctx.restore();
}

function drawCometTail(ctx) {
  const rows = 22;
  for (let row = 0; row < rows; row++) {
    const depth = row / (rows - 1);
    const anchors = outerFlight.map(([x, y], i) => {
      const phase = i * .95 + row * .72;
      const gather = Math.sin(phase) * 3 + (noise(i, row * .19) - .5) * 16;
      return [lerp(x, innerFlight[i][0], depth) + gather, lerp(y, innerFlight[i][1], depth)];
    });
    const gradualJoin = 451 + 203 * depth + random(-19, 23);
    const points = sampleSpline(anchors, 3).map(([x, y]) => {
      const join = Math.exp(-(((x - 625) / 108) ** 2));
      const crimp = (Math.sin(x * .073 + row * .13) + Math.sin(x * .037 - row * .46)) * 2.2 * join;
      const step = Math.round((y + crimp) / 2.6) * 2.6;
      const breakup = constrain((gradualJoin - x) / 99, 0, 1);
      return [x, lerp(y + crimp, step, .7), breakup, 1 - breakup * .25];
    });
    drawYarn(ctx, points, {
      thickness: 2.9,
      tone: [108, 101, 94],
      seed: row + 60,
    });
  }
}

function interlaceOpacity(x, y) {
  const next = interlace.findIndex(([end]) => end >= x);
  const a = interlace[Math.max(0, next - 1)];
  const b = interlace[Math.max(1, next)];
  const across = (x - a[0]) / (b[0] - a[0]);
  const edge = (noise(x * .019, 83) - .5) * 12;
  const distance = Math.min(y - lerp(a[1], b[1], across), lerp(a[2], b[2], across) - y);
  return constrain((distance + edge + 5) / 10, 0, 1);
}

function drawCrossingBands(ctx) {
  for (const [bandIndex, anchors] of [fallingBand, risingBand].entries()) {
    for (let row = 0; row < 11; row++) {
      const offset = row * 21.7 + random(-1.45, 1.45);
      const points = sampleSpline(anchors, 4).map(([x, y]) => {
        const stagger = (noise(x * .016, row * .36, bandIndex * 8) - .5) * 9;
        const spacing = row * (noise(x * .004, bandIndex + 41) - .5) * .95;
        const course = y + offset + stagger + spacing;
        const exchange = constrain((x - 607) / 86, 0, 1);
        const onFallingSide = course < 625 ? 1 - exchange : exchange;
        const visibleBundle = bandIndex === 0 ? onFallingSide : 1 - onFallingSide;
        return [x, course, 0, visibleBundle * (1 - interlaceOpacity(x, course))];
      });
      if (bandIndex === 0 && row === 10) {
        while (points.at(-1)[0] > 1464) points.pop();
      }
      drawYarn(ctx, points, {
        thickness: 6.4 + random(-.65, .45),
        tone: [147, 137, 124],
        seed: bandIndex * 19 + row + 100,
      });
    }
  }

  // In the overlap, horizontal passes bind the sloping bundles together.
  // Small jumps in height mark where groups of warp threads change tension.
  for (let row = 0; row < 16; row++) {
    const baseline = 531 + row * 10.5;
    const points = sampleSpline([[16, baseline], [500, baseline - 2],
      [852, baseline - 2], [1234, baseline + 2], [1578, baseline + 6]], 4)
      .map(([x, y]) => {
        const column = Math.floor((x + 22 * noise(row * .31, 90) + 11 * noise(x * .009, 7)) / 44);
        const step = Math.round((noise(column * .72 + 73, row * .38) - .5) * 5) * 3;
        const waver = (noise(x * .021, row * .31, 105) - .5) * 2.7;
        const course = y + step + waver;
        return [x, course, 0, interlaceOpacity(x, course)];
      });
    drawYarn(ctx, points, {
      thickness: random(3.7, 5.9),
      tone: [123, 113, 102],
      seed: row + 128,
    });
  }
}

function drawHem(ctx) {
  for (let row = 0; row < 32; row++) {
    const points = sampleSpline(hem, 4).map(([x, y]) => {
      const bunching = (noise(x * .005, row * .085, 16) - .5) * 16;
      const drift = (noise(x * .022, row * .39, 11) - .5) * 3.3;
      return [x, y + row * 8.65 + bunching + drift, 0];
    });
    const shade = random(-13, 9);
    drawYarn(ctx, points, {
      thickness: random(3, 4.7),
      tone: [115 + shade, 110 + shade, 102 + shade],
      seed: row + 153,
    });
  }
}

function drawYarn(ctx, points, { thickness, tone, seed }) {
  const tufts = points.map(([x, y, breakup, alpha = 1], index) => {
    const shift = 3.5 * (noise(x * .045, seed) - .5) + random(-.8, .8);
    const diameter = thickness * random(.59, 1.27);
    const light = 78 * (noise(x * .038, seed + 40) - .5) + random(-24, 16);
    const period = 4 + Math.floor(noise(x * .018, seed + 14) * 4);
    const phase = (index + seed + Math.floor(noise(x * .028, seed) * 4)) % period;
    const visible = alpha > 0 && (breakup < .08 || phase < (1 - breakup) * period + .85);
    return { x, y: y + shift, diameter, light, visible, alpha };
  });

  ctx.lineCap = 'round';
  for (let i = 1; i < tufts.length; i++) {
    const before = tufts[i - 1];
    const tuft = tufts[i];
    if (!tuft.visible) continue;
    const startX = before.visible ? before.x : lerp(before.x, tuft.x, .74);
    const startY = before.visible ? before.y : lerp(before.y, tuft.y, .74);
    const [r, g, b] = tone.map(channel => Math.round(channel + tuft.light));
    ctx.globalAlpha = tuft.alpha;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(tuft.x, tuft.y);
    ctx.lineWidth = tuft.diameter + 2.4;
    ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',.27)';
    ctx.stroke();
    ctx.lineWidth = tuft.diameter * .74;
    ctx.strokeStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
    ctx.stroke();

    // Short glints follow the yarn, with a little fraying off either edge.
    if (random() < .68) {
      const offset = random(-.44, .39) * tuft.diameter;
      ctx.beginPath();
      ctx.moveTo(tuft.x - random(.4, 2.2), tuft.y + offset);
      ctx.lineTo(tuft.x + random(.8, 2.9), tuft.y + offset + random(-.7, .7));
      ctx.lineWidth = random(.4, 1);
      ctx.strokeStyle = 'rgba(214,198,182,.29)';
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

function sampleSpline(anchors, spacing) {
  const points = [];
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[Math.max(0, i - 1)];
    const b = anchors[i];
    const c = anchors[i + 1];
    const d = anchors[Math.min(i + 2, anchors.length - 1)];
    const steps = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / spacing);
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      points.push(b.map((start, axis) => {
        const end = c[axis];
        const inTangent = (end - a[axis]) * .5;
        const outTangent = (d[axis] - start) * .5;
        return lerp(start, end, t * t * (3 - 2 * t)) +
          t * (1 - t) * ((1 - t) * inTangent - t * outTangent);
      }));
    }
  }
  points.push(anchors.at(-1));
  return points;
}
