/**
 * Title: Tribute to Richard Nadler: How life looks now
 * A study of the supplied sunset tower and its inhabited ribbon windows.
 * Drawn from back to front. Each facade has its own local floor coordinates.
 */
const ink = '#202735';
const clothes = [
  '#223b50',
  '#e1aa39',
  '#eff1d8',
  '#41849b',
  '#d34938',
  '#344856',
  '#1c3447',
  '#5c826a',
  '#bc7770',
  '#ece5ce',
  '#146b81',
];
const walls = [
  '#f9d86b',
  '#f7ce4c',
  '#ffeaa7',
  '#f1ddae',
  '#fbefd6',
  '#d0e1d8',
  '#90b6b2',
  '#f0b76c',
  '#f2e5cb',
  '#f7d24f',
  '#e98f73',
];
const paint = ['#d93a3c', '#276a83', '#ecaf24', '#72946c', '#e6793d', '#f4e9b8'];
let pen;
const choose = (values) => values[Math.floor(random(values.length))];

function panel(x, y, w, h, color, edge = 0) {
  pen.fillStyle = color;
  pen.fillRect(x, y, w, h);
  if (edge) {
    pen.lineWidth = edge;
    pen.strokeStyle = ink;
    pen.strokeRect(x, y, w, h);
  }
}

function path(points, color, weight = 0.45) {
  pen.beginPath();
  pen.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) pen.lineTo(points[i], points[i + 1]);
  if (color) {
    pen.closePath();
    pen.fillStyle = color;
    pen.fill();
  }
  if (weight) {
    pen.strokeStyle = ink;
    pen.lineWidth = weight;
    pen.stroke();
  }
}

function oval(x, y, rx, ry, color, rotation = 0) {
  pen.beginPath();
  pen.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  pen.fillStyle = color;
  pen.fill();
}

function inkLine(points, color, weight) {
  pen.strokeStyle = color;
  pen.lineWidth = weight;
  pen.beginPath();
  pen.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) pen.lineTo(points[i], points[i + 1]);
  pen.stroke();
}

function figure(x, y, scale, facing, seated = false) {
  pen.save();
  pen.translate(x, y);
  pen.scale(scale * facing, scale);
  const skin = choose(['#d5a072', '#f1bd8d', '#b97d59', '#a86b49', '#efc49b']);
  const hair = choose(['#222b2c', '#53392e', '#835438', '#c8ad87', '#292e31']);
  const pants = choose(['#283441', '#46647a', '#555154', '#455348', '#a78a64']);
  const shirt = choose(clothes);
  const lean = random(-1.4, 1.8);
  if (seated) {
    panel(-4, -8.5, 7.5, 1.4, '#9f693c', 0.35);
    path([-4, -8, -5, 0.2, -4, 0.2, -2.8, -8], ink);
    path([2, -8, 3.1, 0.1, 4, 0.1, 3.4, -8], ink);
    path([-5.5, -16, -3.8, -16, -3, -8, -4.5, -8], choose(paint));
  }
  const hip = seated ? -9 : -12.5;
  const stride = random(-1.8, 2.8);
  path(
    [
      -2.7,
      hip,
      2,
      hip - 0.2,
      seated ? 7 : 2.2,
      seated ? -7.5 : -7,
      3.8 + stride,
      -0.9,
      1.5 + stride,
      -0.9,
      seated ? 3 : 0,
      -6.2,
      -1.8,
      hip + 3,
    ],
    pants,
  );
  path(
    [
      -3,
      hip,
      0.4,
      hip,
      seated ? 4.8 : -1.2,
      seated ? -7.2 : -6,
      seated ? 5.6 : -2.8,
      -0.7,
      seated ? 3.5 : -4.6,
      -0.7,
      seated ? 2.5 : -3.7,
      -5.8,
      -3.1,
      hip + 2,
    ],
    pants,
  );
  oval(3.5 + stride, -0.55, 2, 0.7, ink);
  oval(seated ? 5.5 : -2.5, -0.45, 1.9, 0.65, ink);
  pen.translate(0, hip);
  path(
    [-3.2, 0.2, -3.6, -4.5, -2.4 + lean, -9, lean, -10.3, 2.8 + lean, -9.3, 3.4 + lean, -5.6, 2.7, 0.5],
    shirt,
  );
  const chin = lean + 1.1;
  path([lean - 0.6, -9.7, lean - 0.2, -12.7, chin + 1.2, -12.5, chin + 1, -10], skin, 0.22);
  oval(chin, -13.4, 2.05, 2.65, skin, -0.05);
  path([chin + 1.8, -13.9, chin + 2.65, -13, chin + 1.6, -12.6], skin, 0.14);
  oval(chin - 0.35, -14.8, 1.98, 1.65, hair, -0.25);
  oval(chin - 1.6, -13.6, 0.7, 1.6, hair);
  if (random() < 0.28) oval(chin - 2.2, -12.1, 1.3, 2.2, hair, -0.25);
  const elbow = random(2.8, 5.5);
  const hand = random() < 0.24 ? -10.6 : random(-5, -2);
  inkLine([lean + 0.5, -8, elbow, -4.1, elbow + 3, hand], ink, 1.75);
  inkLine([lean + 0.5, -8, elbow, -4.1], shirt, 1.4);
  inkLine([elbow, -4.1, elbow + 3, hand], skin, 1.12);
  oval(elbow + 3, hand, 0.85, 0.7, skin);
  pen.restore();
}

function picture(x, y, w, h) {
  panel(x, y, w, h, '#faf0d4', 0.45);
  panel(x + 1, y + 1, w - 2, h - 2, choose(['#a6c3c9', '#e7d09d', '#e8a781']));
  oval(x + w * 0.67, y + h * 0.31, h * 0.12, h * 0.12, choose(paint));
  path(
    [
      x + 1,
      y + h * 0.72,
      x + w * 0.33,
      y + h * 0.38,
      x + w * 0.59,
      y + h * 0.7,
      x + w * 0.73,
      y + h * 0.57,
      x + w - 1,
      y + h * 0.73,
      x + w - 1,
      y + h - 1,
      x + 1,
      y + h - 1,
    ],
    choose(paint),
    0,
  );
}

function bookcase(x, y, w, h) {
  panel(x, y - h, w, h, '#846e58', 0.65);
  for (let shelf = 0; shelf < 3; shelf++) {
    const bottom = y - (shelf * h) / 3 - 0.8;
    for (let p = x + 1; p < x + w - 2; ) {
      const bw = random(1, 2.6);
      const bh = random(h * 0.11, h * 0.28);
      panel(p, bottom - bh, bw, bh, choose([...paint, '#e4dcc1', '#425266']), 0.15);
      if (random() < 0.32) panel(p, bottom - bh + 1, bw, 0.45, '#eadec9');
      p += bw + 0.25;
    }
    panel(x, bottom + 0.3, w, 0.8, '#564f48');
  }
}

function plant(x, y, size) {
  for (let i = 0; i < 11; i++) {
    const dx = random(-0.36, 0.36) * size,
      dy = -random(0.45, 1) * size;
    inkLine([x, y - size * 0.22, x + dx, y + dy], '#38513e', 0.45);
    oval(
      x + dx,
      y + dy,
      size * 0.075,
      size * 0.18,
      choose(['#46624a', '#547d53', '#789361']),
      (dx * 2) / size,
    );
  }
  path(
    [
      x - size * 0.16,
      y - size * 0.28,
      x + size * 0.17,
      y - size * 0.28,
      x + size * 0.12,
      y,
      x - size * 0.1,
      y,
    ],
    '#c8774a',
  );
}

// People and objects share a baseline, so a pair can sit on opposite sides
// of the same table even as its room is sheared around a building corner.
function tableScene(x, y, w, office) {
  figure(x + 1, y, random(0.72, 0.94), 1, true);
  if (random() < 0.87) figure(x + w - 1, y - 0.5, random(0.74, 0.95), -1, true);
  const left = x + 4,
    top = y - 9,
    tw = w - 8;
  inkLine([left + 1, top, left + 0.5, y], ink, 0.85);
  inkLine([left + tw - 1, top, left + tw, y], ink, 0.85);
  path(
    [left, top, left + 2, top - 1.3, left + tw + 1, top - 1.3, left + tw, top + 0.8, left, top + 0.8],
    '#c39163',
  );
  if (office) {
    path(
      [x + w * 0.4, top - 1, x + w * 0.38, top - 5.9, x + w * 0.62, top - 5.9, x + w * 0.65, top - 1],
      '#647c86',
    );
    panel(x + w * 0.42, top - 0.8, w * 0.29, 0.55, '#e1ded1');
  } else {
    oval(x + w * 0.47, top - 0.9, 2.3, 0.7, '#f5ebcb');
    panel(x + w * 0.65, top - 3.2, 1.8, 2.2, '#f9e7bf', 0.24);
  }
}

function room(x, y, w, h) {
  pen.save();
  pen.translate(x, y);
  pen.beginPath();
  pen.rect(0, -h, w, h);
  pen.clip();
  const wall = choose(walls),
    type = Math.floor(random(5));
  panel(0, -h, w, h, wall);
  panel(0, -h, w, 2.2, '#665e5180');
  path([0, -h, 4, -h + 3, 4, -3, 0, 0], '#766e6340', 0);
  panel(0, -3, w, 3, '#afa58f');
  if (type === 0) bookcase(w * 0.43, -3, w * 0.45, h * 0.77);
  if (type === 1) {
    panel(4, -h * 0.83, w * 0.42, h * 0.37, '#b5cdd1', 0.55);
    panel(5, -h * 0.63, w * 0.39, 0.55, '#557485');
    panel(w * 0.25, -h * 0.83, 0.7, h * 0.37, ink);
  }
  if (type === 2) {
    panel(w * 0.55, -h * 0.78, w * 0.29, h * 0.75, choose(['#467279', '#b97b59', '#b7ae89']), 0.6);
    panel(w * 0.78, -h * 0.37, 1.2, 0.7, ink);
  }
  if (type === 3) {
    panel(1, -h * 0.76, w * 0.44, h * 0.19, '#f2edcf', 0.6);
    for (let u = 6; u < w * 0.44; u += 7) panel(u, -h * 0.76, 0.45, h * 0.19, ink);
    panel(0, -11, w * 0.54, 9, choose(paint), 0.45);
    panel(0, -12, w * 0.55, 1.5, '#e8e7cd', 0.5);
  }
  if (type === 4 || random() < 0.64)
    picture(random(3, w * 0.32), -h + random(4, 8), random(6, 12), random(5, 8));
  if (type === 4) {
    // The print studio pins proofs to the wall above a low plan chest.
    for (let k = 0; k < 4; k++) {
      const px = w * 0.5 + (k % 2) * 5.6,
        py = -h * 0.78 + Math.floor(k / 2) * 6.3;
      panel(px, py, 4.8, 5.8, '#fcf1d8', 0.25);
      inkLine([px + 1, py + 3, px + 2, py + 1.3, px + 3.7, py + 3.3], choose(paint), 0.75);
    }
    panel(w * 0.46, -10, w * 0.41, 9, '#a78a70', 0.5);
    for (let i = 0; i < 3; i++) panel(w * 0.48, -8.5 + i * 2, w * 0.36, 0.5, '#675e55');
  }
  if (random() < 0.52) {
    const u = w * random(0.35, 0.82),
      drop = random(3, 8);
    inkLine([u, -h, u, -h + drop], ink, 0.35);
    path(
      [u - 3, -h + drop + 2, u - 1, -h + drop, u + 1, -h + drop, u + 3, -h + drop + 2],
      choose(paint),
    );
  }
  if (random() < 0.24) plant(w - 4, -1, random(9, 16));
  const stations = Math.max(1, Math.floor(w / 24));
  for (let i = 0; i < stations; i++) {
    const span = w / stations,
      at = i * span,
      activity = random();
    if (activity < 0.65) tableScene(at + 3, -1, span - 6, type !== 3 && random() < 0.6);
    else if (activity < 0.92) {
      figure(at + span * 0.37, -1, random(0.73, 0.96), 1);
      if (random() < 0.8) figure(at + span * 0.69, -1.6, random(0.71, 0.92), -1);
    } else {
      panel(at + 2, -8, span - 5, 6, choose(paint), 0.6);
      panel(at + 2, -5, span - 5, 1, '#5a594d');
    }
  }
  panel(0, -h, 1.05, h, '#454c4f');
  if (w > 38) panel(w * 0.51, -h, 0.62, h, '#535956');
  pen.restore();
}

function roofEquipment(x, y, w, h) {
  path([x, y - h, x + w, y - h, x + w, y, x, y], '#92919a', 0.65);
  path([x + w, y - h, x + w + 3, y - h - 1.2, x + w + 3, y - 1.2, x + w, y], '#666875', 0.5);
  panel(x - 1, y - h - 1.8, w + 2, 1.8, '#c4b4a9', 0.55);
  panel(x + w * 0.13, y - h * 0.74, w * 0.55, h * 0.54, '#505e6a', 0.4);
  for (let v = 2; v < h * 0.45; v += 2)
    panel(x + w * 0.13, y - h * 0.74 + v, w * 0.55, 0.55, '#9c9ca0');
}

function mast(x, y, h) {
  inkLine([x - h * 0.07, y, x, y - h, x + h * 0.07, y], ink, 0.85);
  for (let k = 1; k < 5; k++) {
    const a = k / 5,
      b = (k - 1) / 5;
    inkLine(
      [
        x - h * 0.07 * (1 - b),
        y - h * b,
        x + h * 0.07 * (1 - a),
        y - h * a,
        x - h * 0.07 * (1 - a),
        y - h * a,
      ],
      ink,
      0.48,
    );
  }
  inkLine([x, y - h, x, y - h - 3], ink, 0.65);
}

function cityBlock(x, y, w, h, depth) {
  const colors = ['#414e67', '#465369', '#666077', '#6a626e', '#4e6671', '#394a60', '#77737e'];
  const roof = choose(['#67778a', '#75818e', '#677387', '#7e808b']);
  const side = w * 0.17,
    lift = side * 0.32;
  panel(x, y, w, h, choose(colors), 0.55);
  path([x + w, y, x + w + side, y - lift, x + w + side, y + h - lift, x + w, y + h], '#354251');
  const level = Math.max(2.8, depth * 6.5),
    pitch = random(3.0, 6.7) * depth;
  const rows = Math.ceil(h / level);
  for (let r = 0; r < rows; r++) {
    const wy = y + r * level + 1.4;
    if (wy + level * 0.49 > y + h) break;
    panel(x, wy - 1, w, 0.6, '#293a50');
    for (let u = 1.5; u < w - pitch * 0.7; u += pitch) {
      const light = choose([
        '#edbf6b',
        '#edca75',
        '#f1db97',
        '#cd9860',
        '#304257',
        '#79899a',
        '#2d4055',
      ]);
      panel(x + u, wy, pitch * 0.68, level * 0.49, light);
      if (pitch > 6) panel(x + u + pitch * 0.32, wy, 0.6, level * 0.49, '#484a54');
    }
    inkLine([x + w + 1, wy, x + w + side - 1, wy - lift + 1], '#857e77', level * 0.2);
  }
  path([x - 1, y, x + side - 1, y - lift, x + w + side + 1, y - lift, x + w + 1, y], roof);
  panel(x - 1, y, w + 2, 1, '#2b3548');
  const vents = Math.floor(random(1, 4));
  for (let j = 0; j < vents; j++) {
    const u = x + random(0.09, 0.82) * w;
    roofEquipment(u, y - random(0.25, 0.8) * lift, w * random(0.05, 0.14), random(2, 5) * depth);
  }
  if (random() < 0.16) mast(x + w * 0.72, y - lift, random(5, 19) * depth);
}

function skyline() {
  const shade = pen.createLinearGradient(0, 0, 0, 140);
  shade.addColorStop(0, '#112946');
  shade.addColorStop(0.29, '#3a2457');
  shade.addColorStop(0.63, '#aa146f');
  shade.addColorStop(1, '#e6007b');
  panel(0, 0, 900, 1200, '#e6007b');
  pen.fillStyle = shade;
  pen.fillRect(0, 0, 900, 142);
  for (let j = 0; j < 30; j++) panel(0, random(1, 92), 900, random(0.4, 3.5), '#15244025');
  oval(164, 188, 61, 61, '#ffe522');
  for (let x = 2; x < 910; x += random(18, 59)) {
    const y = 309 + Math.sin(x * 0.03) * 4,
      w = random(5, 13),
      spire = random(6, 23);
    panel(x, y - 6, w, 14, '#455066', 0.55);
    path([x - 1, y - 6, x + w * 0.43, y - 8 - spire, x + w + 1, y - 6], '#383e55');
    inkLine([x + w * 0.43, y - 8 - spire, x + w * 0.43, y - 11 - spire], ink, 0.44);
    panel(x + w * 0.36, y - 5, 1.6, 2.5, '#efce79');
  }
  // Successively larger blocks overlap below their rooflines. Their feet
  // disappear behind the next street rather than ending on a horizontal row.
  let level = 310,
    depth = 0.4;
  while (level < 1450) {
    let x = -random(15, 80) * depth;
    while (x < 900) {
      const w = random(15, 52) * depth;
      const y = level + random(-20, 12) * depth + Math.sin(x * 0.013) * 6;
      cityBlock(x, y, w, random(60, 94) * depth, depth);
      x += w * random(0.85, 1.09);
    }
    level += random(18, 31) * depth;
    depth = Math.min(3.4, depth * 1.074);
  }
}

function railing(x, y, w, h, pitch) {
  inkLine([x, y - h, x + w, y - h], ink, 0.75);
  inkLine([x, y - h * 0.65, x + w, y - h * 0.65], '#49565a', 0.42);
  for (let i = 0; i <= w; i += pitch) inkLine([x + i, y - h, x + i, y], ink, 0.58);
}

function facade(x, y, w, slope, h, left, floor, terrace) {
  pen.save();
  pen.transform(1, slope, 0, 1, x, y);
  const sill = h * 0.23;
  const glass = h - sill;
  panel(0, -h, w, h, '#b5aaa5', 0.65);
  let u = 0;
  while (u < w - 0.1) {
    let span = random(36, 79) * (left ? 0.84 : 1);
    if (w - u - span < 24) span = w - u;
    room(u, -sill, span, glass);
    u += span;
  }
  if (left) panel(0, -h, w, glass, '#384c702b');
  if (terrace) railing(0, -sill, w, glass * 0.29, 8);
  panel(-1, -sill, w + 2, 1.65, '#d7c4ad', 0.55);
  panel(-1, -sill + 1.7, w + 2, sill - 2, left ? '#8c8791' : '#bbb0ad', 0.6);
  panel(-1, -sill + 2, w + 2, 1.2, left ? '#a49ba0' : '#dec9b6');
  inkLine([-1, -2, w + 1, -2], '#5e5961', 0.8);
  panel(-1, -1.3, w + 2, 1.3, '#393c49');
  if (floor % 6 === 2 && !left) {
    const width = w * random(0.18, 0.48),
      start = random(0, w - width);
    const awning = choose(['#518270', '#d49b35', '#8a4657']);
    path([start, -h, start + width, -h, start + width + 1, -h + 4.7, start - 1, -h + 4.7], awning, 0.6);
  }
  pen.restore();
}

function roof(x, y, w, slope, d) {
  path(
    [x, y, x + d, y - d * 0.32, x + w + d, y + w * slope - d * 0.32, x + w, y + w * slope],
    '#7a7985',
    0.8,
  );
  for (let i = 0; i < 8; i++) {
    const pos = random(0.02, 0.87) * w;
    roofEquipment(x + pos + d * 0.45, y + pos * slope - d * 0.14, random(5, 19), random(2, 7));
  }
}

function penthouse() {
  // Set back behind the parapet, leaving the filigree of aerials silhouetted.
  const x = 359,
    y = 132,
    w = 201,
    h = 29;
  panel(x, y - h, w, h, '#928a90', 0.85);
  panel(x + 6, y - h + 5, w - 12, h - 7, '#34495a', 0.7);
  for (let u = 8; u < w - 14; u += 12) {
    panel(x + u, y - h + 6, 10, h - 9, choose(['#617e8b', '#8a9c9d', '#a29b87', '#e0b47d']), 0.55);
    panel(x + u, y - h + 9, 10, 0.7, '#42505b');
  }
  panel(x - 2, y - h - 2, w + 4, 3.2, '#c7b7ad', 0.7);
  for (let i = 0; i < 6; i++)
    roofEquipment(x + random(2, w - 20), y - h - 2, random(4, 15), random(2, 8));
  mast(x + 49, y - h - 3, 44);
  mast(x + 135, y - h - 3, 29);
  inkLine([x + 48, y - h - 46, x + 77, y - h - 12, x + 134, y - h - 31], '#433349', 0.48);
  inkLine([x + 94, y - h - 2, x + 96, y - h - 26], ink, 0.8);
  inkLine([x + 88, y - h - 21, x + 103, y - h - 24], ink, 0.65);
}

function tower() {
  // The street corner is almost level at the roof, then opens up below
  // the horizon. A lower wing steps out into the block on the right.
  const top = 139,
    floorH = 54,
    corner = 332,
    left = 195;
  roof(left, top, 501, 0.001, 19);
  penthouse();
  for (let f = 0; f < 21; f++) {
    const y = top + (f + 1) * floorH;
    const lSlope = (y - 155) * 0.000104;
    const rSlope = -(y - 155) * 0.000048;
    const extension = f >= 13 ? 115 : f >= 10 ? 57 : 0;
    const w = 365 + extension;
    if (f === 10 || f === 13) {
      const old = w - (f === 10 ? 57 : 58);
      const edgeY = y - floorH + old * rSlope;
      roof(corner + old, edgeY, w - old, rSlope, 14);
      for (let i = 6; i < w - old - 4; i += 9)
        figure(corner + old + i, edgeY - 1, 0.43, choose([-1, 1]));
      railing(corner + old, edgeY, w - old, 5, 5);
    }
    // Each top meets the previous sill. The difference in slope from one
    // floor to the next is less than a window-frame width at the corner.
    facade(left, y - (corner - left) * lSlope, corner - left, lSlope, floorH, true, f, f % 4 !== 0);
    facade(corner, y, w, rSlope, floorH, false, f, f % 3 !== 0);
  }
  panel(left - 2, top - 3, corner - left + 3, 4, '#bcaca7', 0.65);
  panel(corner, top - 3, 367, 4, '#cbb9ad', 0.65);
}

function adjacentBlock(x, y, w, stories, scale, accent) {
  pen.save();
  pen.translate(x, y);
  pen.scale(scale, scale);
  roof(0, 0, w, -0.043, 18);
  for (let i = 2; i < w - 5; i += random(5, 13))
    figure(i, -i * 0.043 - 1, random(0.45, 0.66), choose([-1, 1]), random() < 0.35);
  pen.transform(1, -0.043, 0, 1, 0, 0);
  railing(0, 0, w, 6.4, 5.5);
  panel(0, 0, w, 4.6, accent, 0.65);
  for (let j = 0; j < stories; j++) facade(0, 34 + j * 30, w, 0, 30, false, j, true);
  pen.restore();
}

function setup() {
  pixelDensity(1);
  createCanvas(2700, 3600);
  noLoop();
  randomSeed(188125);
  pen = drawingContext;
  pen.save();
  pen.scale(3, 3);
  pen.lineJoin = 'round';
  pen.lineCap = 'round';
  skyline();
  adjacentBlock(-35, 815, 191, 15, 0.98, '#bda94c');
  adjacentBlock(737, 692, 184, 21, 0.87, '#41746c');
  adjacentBlock(797, 946, 163, 12, 1.2, '#9d4f5f');
  tower();
  pen.restore();
}
