/**
 * Title: Tribute to Julian Stanczak: Untitled #15
 * After the 1969 acrylic on panel and the supplied reference image.
 */

const rails = [
  37.6, 87.4, 135.8, 180.3, 221.6, 261.2, 298.6, 334.3, 368.9, 401.7, 433.2, 462.4,
  491.1, 517.6, 542.5, 566.6, 590.2, 612.1, 634.6, 655.1, 674.7, 692.5, 710.4, 726.5,
  742.2, 757.1, 770.5, 783.4, 795.7, 807.7, 819.2, 830.1, 840.8, 851.9, 862.8, 873.6,
  884.3, 894.9, 905.6, 916.2, 927.1, 937.8, 948.5, 959.7, 970.3, 981.2, 991.8, 1002.5,
  1013.2, 1023.8, 1034.7, 1045.8, 1056.9, 1067.9, 1078.6, 1089.3, 1099.9, 1110.6, 1121.6, 1132.3,
  1142.9, 1153.7, 1164.3, 1175.2, 1185.7, 1196.4, 1207.2, 1217.9, 1228.7, 1239.9, 1251.8, 1264.4,
  1277.7, 1292.1, 1306.5, 1322.6, 1338.9, 1356.3, 1374.3, 1394.2, 1414.5, 1436.6, 1458.2, 1481.5,
  1505.7, 1531.6, 1558.1, 1587.3, 1616.5, 1647.8, 1681.2, 1716.2, 1751.6, 1789.3, 1829.4, 1870.4,
  1914.6, 1963.9, 2013.5,
];

// The two boundaries pinch at the sides and cross the vertical lines at
// different phases. Each row gives x, the upper edge, and the lower edge.
const wave = [
  [0, 196, 208], [37, 205.5, 216.8], [87, 218, 230.8], [135, 233.8, 246], [180, 238.2, 250.5],
  [221, 231.8, 244.2], [261, 217, 231.2], [298, 190.2, 207.2], [334, 158.5, 177],
  [368, 136.5, 150.5], [401, 124.2, 136.8], [433, 120.2, 132], [491, 127, 141.5],
  [542, 140.5, 168.8], [590, 150.8, 215.8], [634, 149.8, 240.2], [674, 137.2, 249.8],
  [710, 117.5, 249.8], [742, 92.2, 243.8], [770, 70.2, 232], [795, 54.5, 218],
  [830, 41.8, 192], [862, 38, 166.5], [894, 40, 148], [927, 49, 137.8], [959, 66.5, 134.5],
  [991, 93.5, 140.8], [1023, 121.2, 152], [1056, 139.5, 172.8], [1089, 151, 200.8],
  [1121, 154, 225.8], [1153, 149.8, 240.8], [1185, 140.2, 247.8], [1217, 123.2, 249],
  [1251, 97, 242.8], [1292, 64, 227.2], [1338, 42.5, 193], [1374, 36.5, 164], [1414, 40.2, 141.2],
  [1458, 57.8, 129.2], [1505, 95.5, 135.8], [1558, 143.8, 162.8], [1616, 197, 214],
  [1647, 220, 234.2], [1681, 233.8, 246], [1716, 239.5, 251.8], [1751, 239, 251.2],
  [1789, 229.1, 242.1], [1829, 217.4, 229.6], [1870, 208.2, 220], [1914, 204, 215.8],
  [1963, 202.5, 214], [2013, 203, 214.6], [2048, 205, 216],
];

function setup() {
  pixelDensity(1);
  createCanvas(2048, 2048);
  describe('Ninety-nine vertical stripes gather toward the centre of a magenta field. The stripes change from green to lavender at eleven repeating wave bands.');
  randomSeed(124);
  noiseSeed(124);
  noiseDetail(2, 0.5);
  noLoop();
}

function draw() {
  const ctx = drawingContext;
  const ground = ctx.createLinearGradient(0, 0, width, 0);
  ground.addColorStop(0, '#b1336b');
  ground.addColorStop(.23, '#be306f');
  ground.addColorStop(.49, '#a92d69');
  ground.addColorStop(.76, '#c12e6c');
  ground.addColorStop(.92, '#bb326b');
  ground.addColorStop(1, '#ac3567');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, width, height);

  const slats = new Path2D();
  rails.forEach((x, index) => {
    const distance = abs(x - width / 2) / (width / 2);
    const halfWidth = (4.85 + 1.1 * distance + .7 * (noise(index * .47, 28) - .45)) / 2;
    const tilt = lerp(.25, 1.55, x / width) + 1.25 * (noise(index * .37, 71) - .45);
    const upperX = x - tilt / 2;
    const lowerX = x + tilt / 2;
    slats.moveTo(upperX - halfWidth, 0);
    slats.lineTo(upperX + halfWidth, 0);
    slats.lineTo(lowerX + halfWidth, height);
    slats.lineTo(lowerX - halfWidth, height);
    slats.closePath();
  });
  const green = ctx.createLinearGradient(0, 0, width, height * .28);
  green.addColorStop(0, '#167748');
  green.addColorStop(.56, '#1b7c49');
  green.addColorStop(.88, '#187f4b');
  green.addColorStop(1, '#1a764a');
  ctx.fillStyle = green;
  ctx.fill(slats);

  const boundaries = sampleWave();
  ctx.save();
  ctx.clip(slats);
  ctx.fillStyle = '#a983c4';
  for (let row = 0; row < 11; row++) {
    const y = row * 172.25;
    ctx.beginPath();
    ctx.moveTo(0, boundaries[0][1] + y);
    for (const [x, top] of boundaries) ctx.lineTo(x, top + y);
    for (let i = boundaries.length - 1; i >= 0; i--) {
      const [x, , bottom] = boundaries[i];
      ctx.lineTo(x, bottom + y);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.save();
  ctx.filter = 'blur(0.7px)';
  ctx.drawImage(ctx.canvas, 0, 0);
  ctx.restore();
  brushGrain();
}

function sampleWave() {
  const profile = [];
  const last = wave.length - 1;
  for (let i = 0; i < last; i++) {
    const a = wave[i];
    const b = wave[i + 1];
    const previous = wave[Math.max(0, i - 1)];
    const next = wave[Math.min(last, i + 2)];
    const span = b[0] - a[0];
    const steps = Math.ceil(span / 4);
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      const point = [a[0] + span * t];
      for (let edge = 1; edge <= 2; edge++) {
        const slopeA = (b[edge] - previous[edge]) / (b[0] - previous[0]);
        const slopeB = (next[edge] - a[edge]) / (next[0] - a[0]);
        point.push((2 * t3 - 3 * t2 + 1) * a[edge] + (t3 - 2 * t2 + t) * span * slopeA
          + (-2 * t3 + 3 * t2) * b[edge] + (t3 - t2) * span * slopeB);
      }
      profile.push(point);
    }
  }
  profile.push(wave[last]);
  return profile;
}

function brushGrain() {
  loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = 4 * (x + y * width);
      const bristles = (noise(x * .55, y * .021) - .38) * 30;
      const paint = (noise(x * .042, y * .005, 33) - .38) * 18;
      const tooth = (random() - .5) * 10;
      const variation = bristles + paint + tooth;
      pixels[offset] += variation;
      pixels[offset + 1] += variation * .74;
      pixels[offset + 2] += variation * .62;
    }
  }
  updatePixels();
}
