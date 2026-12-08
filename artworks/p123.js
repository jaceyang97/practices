/**
 * Title: Tribute to Rachel Duckhouse: Engineered Water - Twyla
 * After the etching and the supplied reference image.
 */

// Corners run clockwise from the upper left. Each plate widens downward,
// while its lower edge lands farther down the paper than the previous plate.
const plates = [
  { corners: [[582, 244], [907, 242], [1284, 566], [227, 562]], wash: [.48, .39], edges: [.65, .67, .23, .37] },
  { corners: [[586, 273], [905, 273], [1271, 668], [232, 669]], wash: [.60, .58], edges: [.62, .57, .18, .42] },
  { corners: [[597, 299], [908, 299], [1254, 754], [265, 771]], wash: [.34, .31], edges: [.52, .57, .22, .43] },
  { corners: [[604, 324], [899, 326], [1221, 854], [297, 869]], wash: [.10, .34], edges: [.55, .66, .40, .44] },
  { corners: [[614, 352], [901, 353], [1175, 958], [332, 962]], wash: [.04, .40], edges: [.60, .62, .23, .44] },
  { corners: [[626, 379], [875, 378], [1119, 1054], [390, 1057]], wash: [.05, .18], edges: [.31, .52, .31, .29] },
  { corners: [[650, 408], [871, 407], [1051, 1164], [466, 1167]], wash: [.05, .27], edges: [.25, .43, .38, .31] },
  { corners: [[676, 432], [839, 432], [955, 1259], [560, 1260]], wash: [.09, .28], edges: [.57, .49, .49, .34] },
  { corners: [[725, 457], [806, 457], [856, 1336], [665, 1338]], wash: [.04, .145], edges: [.35, .37, .24, .31] },
];

function setup() {
  pixelDensity(1);
  createCanvas(1500, 1500);
  describe('Nine overlapping blue trapezoids on pale paper. They are widest across the top half and descend in narrower and lighter steps.');
  randomSeed(123);
  noiseSeed(123);
  noiseDetail(3, .48);
  noLoop();
}

function draw() {
  const wash = inkMask();
  const detail = inkMask();

  plates.forEach((plate, index) => {
    const edges = plate.corners.map((start, side) => {
      const end = plate.corners[(side + 1) % 4];
      return etchedEdge(start, end, index * 4 + side);
    });
    const outline = new Path2D();
    outline.moveTo(...edges[0][0]);
    for (const edge of edges) {
      for (const point of edge.slice(1)) outline.lineTo(...point);
    }
    outline.closePath();

    const top = plate.corners[0][1];
    const bottom = plate.corners[2][1];
    const tone = wash.createLinearGradient(0, top, 0, bottom);
    tone.addColorStop(0, `rgba(0, 0, 0, ${plate.wash[0]})`);
    tone.addColorStop(1, `rgba(0, 0, 0, ${plate.wash[1]})`);
    wash.fillStyle = tone;
    wash.fill(outline);

    // Ink gathers on the inside of the plate, most visibly at the left and base.
    wash.save();
    wash.clip(outline);
    edges.forEach((edge, side) => {
      const path = edgePath(edge);
      const rimDepth = [4, 7, 19, 16][side];
      const rimInk = [.06, .13, .27, .25][side];
      const [x, y] = edge[0];
      const [endX, endY] = edge[edge.length - 1];
      const dx = endX - x;
      const dy = endY - y;
      const inward = rimDepth / Math.hypot(dx, dy);
      const rim = wash.createLinearGradient(x, y, x - dy * inward, y + dx * inward);
      rim.addColorStop(0, `rgba(0, 0, 0, ${rimInk})`);
      rim.addColorStop(.36, `rgba(0, 0, 0, ${rimInk * .42})`);
      rim.addColorStop(1, 'transparent');
      wash.lineWidth = rimDepth * 2;
      wash.strokeStyle = rim;
      wash.stroke(path);
      drawImpression(detail, path, edge, plate.edges[side], side, index * 4 + side);
    });
    wash.restore();
  });

  // The impression has small areas of pooled ink and a few fine scratches.
  for (const [x, y, rx, ry, strength] of [
    [646, 399, 5, 27, .19], [650, 365, 8, 14, .10], [872, 421, 10, 19, .22],
    [1065, 825, 15, 12, .19], [815, 945, 4, 5, .13], [840, 1114, 3, 19, .15],
    [946, 1222, 3, 13, .12], [951, 1248, 2, 7, .12],
  ]) {
    for (let i = 0; i < 48; i++) {
      const angle = random(TWO_PI);
      const radius = sqrt(random());
      detail.beginPath();
      detail.ellipse(x + cos(angle) * radius * rx, y + sin(angle) * radius * ry,
        random(.4, 2.4), random(.8, 3.8), angle, 0, TWO_PI);
      detail.fillStyle = `rgba(0, 0, 0, ${strength * (1 - radius * .72)})`;
      detail.fill();
    }
  }
  detail.lineWidth = 1.1;
  detail.strokeStyle = 'rgba(0, 0, 0, .16)';
  for (const scratch of [
    [[884, 614], [911, 599], [942, 573]],
    [[960, 882], [973, 886], [986, 897]],
    [[1130, 842], [1135, 834], [1140, 824]],
  ]) {
    detail.beginPath();
    detail.moveTo(...scratch[0]);
    detail.lineTo(...scratch[1]);
    detail.lineTo(...scratch[2]);
    detail.stroke();
  }

  printSurface(wash, detail);
}

function inkMask() {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.lineCap = 'round';
  context.lineJoin = 'round';
  return context;
}

function etchedEdge([x1, y1], [x2, y2], seed) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  const steps = Math.ceil(length / 5);
  const points = [[x1, y1]];
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const drift = (noise(i * .22, seed * 1.67) - .5) * 1.4
      + (noise(i * .89, seed * 1.67 + 48) - .5) * .78;
    points.push([x1 + dx * t - dy / length * drift, y1 + dy * t + dx / length * drift]);
  }
  points.push([x2, y2]);
  return points;
}

function edgePath(points) {
  const path = new Path2D();
  path.moveTo(...points[0]);
  for (const point of points.slice(1)) path.lineTo(...point);
  return path;
}

function drawImpression(context, path, points, strength, side, seed) {
  context.lineWidth = [2.8, 2.7, 3.15, 2.4][side];
  context.strokeStyle = `rgba(0, 0, 0, ${strength * .40})`;
  context.stroke(path);

  context.lineCap = 'butt';
  for (let i = 1; i < points.length; i++) {
    const pressure = noise(i * .16, seed * 1.37 + 81);
    const tooth = noise(i * 1.17, seed * 2.03 + 19);
    context.beginPath();
    context.moveTo(...points[i - 1]);
    context.lineTo(...points[i]);
    context.lineWidth = .95 + pressure * 1.85 + tooth * .25;
    context.strokeStyle = `rgba(0, 0, 0, ${strength * (.19 + pressure * 1.23 + tooth * .33)})`;
    context.stroke();
  }
  context.lineCap = 'round';
}

function printSurface(wash, detail) {
  const tint = wash.getImageData(0, 0, width, height).data;
  const marks = detail.getImageData(0, 0, width, height).data;
  const paper = drawingContext.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    const verticalDistance = (y - 740) / 450;
    const verticalFade = .19 * Math.exp(-verticalDistance * verticalDistance);
    const lowerWash = constrain((y - 900) / 215, 0, 1);
    const lastPlate = constrain((y - 1260) / 80, 0, 1);
    const pigmentGrain = .17 + .13 * constrain((1050 - y) / 580, 0, 1);
    for (let x = 0; x < width; x++) {
      const offset = 4 * (x + y * width);
      const density = tint[offset + 3] / 255;
      const lineInk = marks[offset + 3] / 255;
      const grain = random() - .5;
      let blueWash = 0;
      if (density > 0) {
        const horizontalDistance = (x - 750) / 400;
        const fade = verticalFade * Math.exp(-horizontalDistance * horizontalDistance);
        const mottle = .31 * (noise(x / 38, y / 33) - .45)
          + .30 * (noise(x / 8, y / 7, 81) - .45);
        const tooth = (pigmentGrain * (noise(x / 2.4, y / 2.2, 37) - .45) + grain * .095)
          * (1 - .53 * lowerWash);
        blueWash = constrain(density * (1 - fade) + (mottle + tooth) * Math.min(1, density * 3.2), 0, 1);
      }

      const red = 227 - blueWash * 76;
      const green = 229 - blueWash * (43 + 8 * lowerWash + 23 * lastPlate);
      const blue = 224 - blueWash * (11 + 15 * lowerWash + 26 * lastPlate);
      paper.data[offset] = lerp(red, 25, lineInk);
      paper.data[offset + 1] = lerp(green, 77, lineInk);
      paper.data[offset + 2] = lerp(blue, 140, lineInk);
      paper.data[offset + 3] = 255;
    }
  }
  drawingContext.putImageData(paper, 0, 0);
}
