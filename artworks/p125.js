/**
 * Title: Tribute to Richard Nadler: How life looks now
 * A study of the supplied sunset tower and its inhabited ribbon windows.
 * Drawn from back to front. Each facade has its own local floor coordinates.
 */
const ink = '#121724';
const clothes = [
  '#17364a',
  '#e6a221',
  '#f4ebda',
  '#276395',
  '#de3233',
  '#44465c',
  '#152835',
  '#246953',
  '#b45255',
  '#c9d6cb',
  '#0b6990',
  '#172636',
  '#184370',
  '#1f4d67',
  '#d58b23',
  '#87a4ad',
  '#8e3845',
  '#183c57',
];
const walls = [
  '#ffde50',
  '#ffcb2e',
  '#ffe78a',
  '#f4d8a9',
  '#fff1cf',
  '#d4e0d4',
  '#7da9af',
  '#eeb462',
  '#eee1ca',
  '#fad137',
  '#d68366',
];
const paint = ['#d62f36', '#205977', '#f6b316', '#598077', '#ea6a33', '#f6e7ba'];
const panes = ['#355b77', '#7895a0', '#fae5a8', '#ffe37b', '#a5bfb8', '#39485a'];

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

// Articulate each sitter from the hip. Lean, head angle and the height of
// the hands distinguish reading, talking, eating and working at a keyboard.
function figure(x, y, scale, facing, seated = false) {
  pen.save();
  pen.translate(x, y);
  pen.scale(scale * facing, scale);
  const skin = choose(['#e5a476', '#ffc892', '#bb7554', '#98563c', '#f3b888', '#d89267']);
  const hair = choose(['#18212a', '#47312b', '#77442d', '#cb9b5b', '#242223', '#19202b']);
  const trousers = choose(['#253246', '#31567b', '#4b4550', '#404e45', '#a9875d']);
  const shirt = choose(clothes);
  const hip = seated ? -8.4 : -12.5;
  const lean = seated ? random(-1.5, 3.5) : random(-1.6, 1.6);
  const profile = random() < 0.69;
  if (seated) {
    inkLine([-4.4, 0, -3.4, -7.3, 2.3, -7.3, 3.8, 0], ink, 0.78);
    panel(-4, -8, 7.5, 1.3, '#9f693c', 0.4);
    path([-6, -15.8, -4, -15.6, -3, -7.5, -4.5, -7.4], choose(paint));
    path([-2.8, -9.1, 1.6, -9.4, 7.6, -8, 6.4, -0.8, 4.3, -0.8, 4.4, -5.8, -2.3, -6.2], trousers);
    path([-2.5, -8.6, 5, -7.2, 3, -0.6, 0.9, -0.6, 2, -5.7, -2.7, -6.3], trousers);
    oval(6.3, -0.55, 2.1, 0.69, ink, -0.12);
    oval(2.9, -0.56, 2, 0.7, ink);
  } else {
    const stride = random(-1.5, 2.6);
    path(
      [
        -2.7,
        hip,
        2.6,
        hip,
        2.2,
        -7,
        3.2 + stride,
        -0.7,
        1 + stride,
        -0.7,
        0.1,
        -6.6,
        -1.8,
        -0.8,
        -4,
        -0.8,
        -3.1,
        -7,
      ],
      trousers,
    );
    if (random() < 0.17) path([-2.6, hip, 2.7, hip, 4.3, -5.4, -4.1, -5], choose(clothes));
    oval(3 + stride, -0.55, 2.2, 0.7, ink);
    oval(-2.1, -0.55, 2.1, 0.65, ink);
  }
  pen.translate(0, hip);
  const reach = seated ? random(5.6, 9.4) : random(2.5, 6.1);
  const handY = random() < 0.15 ? -10.2 : seated ? random(-3.1, -1.3) : random(-5, 2.4);
  if (profile) {
    inkLine([lean + 1.9, -8.2, 3.5, -5.8, reach + 1.5, handY - 0.4], ink, 1.65);
    inkLine([lean + 1.9, -8.2, 3.5, -5.8, reach + 1.5, handY - 0.4], shirt, 0.9);
  }
  path(
    [
      -3.5,
      0.4,
      -3.6 + lean * 0.28,
      -5.8,
      -2.6 + lean,
      -9,
      lean,
      -10.1,
      2.4 + lean,
      -9.4,
      3.2 + lean,
      -6.3,
      2.6,
      0.4,
    ],
    shirt,
    0.55,
  );
  if (random() < 0.28) {
    path([lean - 0.7, -9.6, lean + 1, -9.6, lean + 1.6, -6.4], '#e2ddc9', 0.23);
    inkLine([lean + 1, -7.9, 1.5, -3.4], ink, 0.42);
  }
  pen.save();
  pen.translate(lean + (profile ? 1 : 0.25), -12.7);
  pen.rotate(lean * 0.12 + random(-0.12, 0.12));
  panel(-1.3, 1.4, 2, 2, skin, 0.3);
  path(
    [-1.8, -1.7, 0.1, -2.6, 1.8, -1.7, 1.9, -0.4, 2.6, 0.3, 2, 0.5, 1.5, 2.1, 0.1, 2.5, -1.8, 0.7],
    skin,
    0.45,
  );
  const cut = random();
  path(
    [
      -2.3, -0.1, -2.2, -1.9, -0.7, -3, 1, -2.8, 2.2, -1.6, 1.3, -1.3, -0.4, -1.1, -0.8, 0.2, -1.5, 0.5,
      -1.4, 1.7, -2.1, 1.1,
    ],
    hair,
    0.34,
  );
  if (cut < 0.22) oval(-1.9, 1.3, 1.4, 2.8, hair, 0.14);
  else if (cut < 0.35) oval(-2, -2.5, 1.4, 1.37, hair);
  else if (cut < 0.43)
    path([-2.3, -1.5, -1.8, -3, 1.3, -3.1, 2, -1.8, 3.6, -1.2, -2, -1], choose(paint), 0.36);
  if (profile) {
    oval(1.2, -0.4, 0.21, 0.25, ink);
    if (random() < 0.19) inkLine([-0.6, -0.65, 2.1, -0.6, 2, 0.1, 1.1, 0.15], ink, 0.27);
  } else {
    oval(-0.34, -0.6, 2.3, 2.7, hair);
  }
  pen.restore();
  const elbow = lean + random(-1.8, 2.6);
  const joint = seated ? -2.8 : -3.4;
  inkLine([lean - 0.95, -7.75, elbow, joint, reach, handY], ink, 2.25);
  inkLine([lean - 0.95, -7.75, elbow, joint], shirt, 1.47);
  inkLine([elbow, joint, reach, handY], random() < 0.5 ? skin : shirt, 1.42);
  oval(reach, handY, 1.1, 0.78, skin);
  if (handY < -9) panel(reach - 0.24, handY - 1.7, 1.6, 1.7, '#fff4d9', 0.31);
  else if (!seated && random() < 0.14) {
    inkLine([lean - 2.1, -8.2, 2.6, 0.4], '#f4d9a4', 0.64);
    panel(1, -1.6, 4.2, 4.4, '#8c4e34', 0.45);
  }
  pen.restore();
}

function picture(x, y, w, h) {
  panel(x, y, w, h, '#fff7de', 0.48);
  const poster = choose(paint);
  if (random() < 0.5) {
    panel(x + 1, y + 1, w - 2, h - 2, poster);
    oval(x + w * 0.63, y + h * 0.42, h * 0.18, h * 0.19, '#f9cf5c');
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
      choose(panes),
      0,
    );
  } else {
    panel(x + 0.8, y + 1, w * 0.39, h * 0.62, poster);
    for (let j = 0; j < 3; j++)
      panel(x + w * 0.54, y + h * (0.22 + j * 0.19), w * random(0.21, 0.39), 0.43, ink);
    panel(x + 0.88, y + h - 1.3, w - 2, 0.5, choose(paint));
  }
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

function tableScene(x, y, span, office) {
  pen.save();
  pen.translate(x, y);
  const w = span - 6;
  if (random() < 0.51) figure(span * random(0.29, 0.74), -2, random(0.55, 0.72), choose([-1, 1]), true);
  figure(2, 0, random(0.65, 0.8), 1, true);
  if (random() < 0.9) figure(span - 2, -0.5, random(0.64, 0.83), -1, true);
  inkLine([4, -7.5, 3.4, 0], ink, 0.78);
  inkLine([w + 2, -7.5, w + 2.8, 0], ink, 0.78);
  path(
    [3, -7.2, 4.5, -8.7, w + 4.4, -8.7, w + 3, -7.2, w + 3, -6.3, 3, -6.3],
    choose(['#c18550', '#e0c495', '#d7decc', '#bca093']),
    0.5,
  );
  if (office) {
    const u = span * 0.5;
    path([u - 3, -8.2, u - 3.5, -12.5, u + 2, -12.5, u + 2.5, -8.2], '#688b96');
    panel(u - 2.6, -8.1, 6, 0.66, '#ebe9df');
    panel(u - 1.1, -11, 0.88, 0.74, '#d9e5db');
    for (let i = 0; i < 3; i++) panel(4.1, -8.6 - i * 0.58, 3.5, 0.59, choose(paint), 0.17);
  } else {
    for (let u = 6; u < w; u += 4.7) {
      oval(u, -7.95, 2.5, 0.74, ink);
      oval(u, -8.1, 2.15, 0.54, '#fff5d3');
      oval(u, -8.38, 1.2, 0.47, choose(paint));
    }
    if (random() < 0.38) {
      const u = span * 0.5;
      panel(u, -12, 1.8, 3.8, '#245749', 0.34);
      panel(u + 0.46, -13.5, 0.83, 2, '#245749', 0.28);
      panel(u, -11.1, 1.8, 1.4, '#ede4bc');
    }
  }
  panel(span - 6.4, -10.35, 1.7, 2.3, choose(['#f9e7bf', '#f8bc42', '#c6d8d4']), 0.37);
  if (random() < 0.4) {
    // A chair back on the viewer's side of the table.
    const cx = span * 0.47;
    inkLine([cx - 2.7, 0, cx - 2, -4, cx + 2, -4, cx + 2.8, 0], ink, 0.74);
    path([cx - 3, -8, cx + 2.8, -8.3, cx + 2.4, -3.5, cx - 2.7, -3.2], choose(paint), 0.49);
  }
  pen.restore();
}

function gathering(x, y, w, size, step = 6.6) {
  for (let u = x + size * 3; u < x + w - size * 2; u += random(step * 0.72, step * 1.28) * size) {
    figure(u, y - random(0, 1.4) * size, random(0.78, 1.05) * size, choose([-1, 1]), random() < 0.31);
  }
}

function wallFittings(w, h, wall, type) {
  panel(0, -h, w, h, wall);
  panel(0, -h, w, 1.7, '#39293858');
  const bay = w * random(0.12, 0.27);
  panel(0, -h, bay, h, choose(panes), 0.46);
  panel(bay, -h, random(1.2, 3.2), h, choose(['#4f6778', '#e0a438', '#af6950', '#dec393']), 0.5);
  inkLine([0, -h * 0.74, bay, -h * 0.74], ink, 0.43);
  if (type === 0) {
    bookcase(w * 0.43, -4, w * 0.5, h * 0.78);
    picture(bay + 2, -h + 4, 6, 8);
    panel(1, -h * 0.57, bay * 0.92, 1.5, '#936e48', 0.41);
    for (let k = 1.5; k < bay - 1; k += 2) panel(k, -h * 0.57 - 4, 1.8, 3.8, choose(paint), 0.32);
  } else if (type === 1) {
    const windowTop = -h + random(2, 6);
    const paneW = w * 0.6;
    panel(w * 0.34, windowTop, paneW, h * 0.51, choose(panes), 0.5);
    for (let p = w * 0.34 + 1; p < w * 0.92; p += random(4, 8)) {
      panel(p, windowTop + 0.5, 3.5, h * 0.48, choose(panes));
      inkLine([p, windowTop, p, windowTop + h * 0.5], ink, 0.48);
    }
    panel(w * 0.34, windowTop + h * 0.16, paneW, 0.7, ink);
    panel(w * 0.31, windowTop + h * 0.51, paneW + 3, 0.9, '#eecea6', 0.4);
  } else if (type === 2) {
    const u = w * 0.62;
    panel(u, -h * 0.83, w * 0.28, h * 0.76, choose(['#467279', '#bc7857', '#c59b4e', '#7091a1']), 0.65);
    panel(u + 1, -h * 0.72, w * 0.22, h * 0.26, choose(panes), 0.47);
    panel(u + w * 0.22, -h * 0.38, 1.4, 0.95, ink);
    picture(bay + 2, -h * 0.76, random(6, 9), random(5, 9));
  } else if (type === 3) {
    panel(bay, -h * 0.88, w - bay - 2, h * 0.25, '#f1dfa5', 0.59);
    for (let p = bay + 1; p < w - 6; p += 7) {
      panel(p, -h * 0.84, 6, h * 0.15, choose(['#e2d5ad', '#fbf0d0', '#afc4c7']), 0.36);
      panel(p + 1, -h * 0.77, 3, 0.5, ink);
    }
    panel(0, -h * 0.44, w, h * 0.2, choose(paint), 0.54);
    panel(0, -h * 0.46, w, 1.35, '#ead9ae', 0.42);
    for (let p = 3; p < w - 4; p += random(3, 7)) {
      const bottleH = random(2, 5);
      panel(p, -h * 0.46 - bottleH, 1.77, bottleH, choose(paint), 0.29);
      panel(p + 0.4, -h * 0.46 - bottleH - 1, 0.9, 1, ink);
    }
  } else {
    // Proofs pinned above a plan chest in a small print studio.
    picture(bay + 2, -h + 3, random(8, 11), random(7, 10));
    for (let k = 0; k < 4; k++) {
      const px = w * 0.62 + (k % 2) * 5.6,
        py = -h + 4 + Math.floor(k / 2) * 6.3;
      panel(px, py, 4.8, 5.8, '#fff3d5', 0.33);
      inkLine([px + 1, py + 3, px + 2, py + 1.3, px + 3.7, py + 3.3], choose(paint), 0.82);
    }
    panel(w * 0.46, -13, w * 0.44, 10, '#a78a70', 0.5);
    for (let i = 0; i < 3; i++) panel(w * 0.48, -11.8 + i * 2, w * 0.36, 0.5, '#62584b');
  }
  if (w > 36 && random() < 0.49) {
    const left = random(1, 5),
      top = -h + random(2, 6);
    panel(left, top, 9, 4.5, '#fff2db', 0.31);
    panel(left + 0.91, top + 0.8, random(4, 7), 0.83, choose(['#bd212b', '#144378']));
    panel(left + 0.9, top + 2.5, 6.9, 0.61, '#3a4b54');
  }
  if (random() < 0.57) {
    const p = w * random(0.24, 0.81),
      drop = random(2, 6);
    inkLine([p, -h, p, -h + drop], ink, 0.44);
    path(
      [p - 3, -h + drop + 2, p - 1, -h + drop, p + 1, -h + drop, p + 3, -h + drop + 2],
      choose(paint),
    );
    oval(p, -h + drop + 2, 2, 0.45, '#fff7c2');
    const warmth = pen.createRadialGradient(p, -h + drop + 3, 0.2, p, -h + drop + 3, 11);
    warmth.addColorStop(0, '#ffeb8775');
    warmth.addColorStop(1, '#ffd86900');
    oval(p, -h + drop + 3, 11, 11, warmth);
  } else {
    panel(w * 0.32, -h + 1.6, w * 0.37, 1.5, '#fffbe1', 0.37);
  }
}

function room(x, y, w, h, wall, busy) {
  pen.save();
  pen.translate(x, y);
  pen.beginPath();
  pen.rect(0, -h, w, h);
  pen.clip();
  const type = Math.floor(random(5));
  wallFittings(w, h, wall, type);
  panel(0, -5, w, 5, '#988272');
  // Two rows of desks recede into the light behind the window seats.
  const depth = random(6, 10.6);
  if (busy || random() < 0.62) {
    gathering(0, -depth, w, random(0.42, 0.6), random(7, 11));
    panel(0, -depth - 4, w, 1.3, choose(['#ae7d4a', '#e9d0a2', '#49606b']), 0.48);
    for (let u = 2; u < w - 4; u += random(5, 12)) {
      panel(u, -depth - 7.2, 3.9, 2.9, choose(panes), 0.47);
      panel(u + 1.6, -depth - 4.4, 0.6, 1.1, ink);
    }
  }
  if (random() < 0.25) plant(w - 4, -1, random(9, 17));
  if (w > 36 && random() < 0.41) {
    const shelf = w * random(0.26, 0.6);
    panel(shelf, -h + 4, 10, h - 5, '#695945', 0.56);
    for (let py = -h + 5; py < -8; py += 5) {
      panel(shelf + 0.5, py, 9, 4.4, '#d4bd93', 0.28);
      for (let p = shelf + 1; p < shelf + 8; p += 2.1) panel(p, py + 1, 1.76, 3, choose(paint), 0.27);
    }
  }
  const stations = Math.max(1, Math.round(w / random(17, 23)));
  const span = w / stations;
  for (let i = 0; i < stations; i++) {
    const at = i * span,
      activity = random();
    if (activity < 0.77) tableScene(at + 1, -0.7, span - 2, type !== 3 && random() < 0.44);
    else if (activity < 0.95 || busy) gathering(at, -0.5, span, 0.83, 7.7);
    else {
      panel(at + 1, -8, span - 2, 7, choose(paint), 0.55);
      panel(at + 1, -8.7, span - 2, 1.3, '#e7d9b6', 0.38);
      panel(at + span * 0.3, -12, 5.2, 3.6, '#4d6871', 0.42);
    }
  }
  // A shallow reveal cools the edges of the room but leaves its centre bright.
  const shade = pen.createLinearGradient(0, 0, w, 0);
  shade.addColorStop(0, '#28203840');
  shade.addColorStop(0.15, '#3e271500');
  shade.addColorStop(0.88, '#281e3500');
  shade.addColorStop(1, '#2820382b');
  panel(0, -h, w, h, shade);
  panel(0, -h, 1.1, h, '#414558', 0.36);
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
  const colors = [
    '#1e3859',
    '#424c69',
    '#663e56',
    '#8c5b56',
    '#31516b',
    '#39405b',
    '#655875',
    '#3b6277',
    '#193248',
    '#a65c4c',
    '#304963',
    '#37506b',
    '#795a60',
  ];
  const roof = choose(['#52687e', '#526981', '#5c647b', '#7c7780']);
  const side = w * random(0.09, 0.32),
    lift = side * random(0.14, 0.4);
  const warm = random() < 0.45;
  const level = Math.max(2.6, depth * random(5, 8));
  const pitch = random(2.3, 5.3) * depth;
  const continuous = random() < 0.24;
  panel(x, y, w, h, choose(colors), 0.64);
  path([x + w, y, x + w + side, y - lift, x + w + side, y + h - lift, x + w, y + h], '#283751', 0.53);
  for (let wy = y + 1.6; wy + level * 0.48 < y + h; wy += level) {
    const lit = random() < (warm ? 0.87 : 0.58);
    const glass = level * random(0.36, 0.62);
    if (continuous) {
      panel(x, wy - 0.5, w, glass + 0.8, '#162439');
      panel(x + 1, wy, w - 2, glass, lit ? '#cf8942' : '#2b415c');
    }
    for (let u = 1; u < w - pitch * 0.7; u += pitch) {
      const light =
        lit && random() < 0.77
          ? choose(['#ffbd44', '#ffca4b', '#ffe690', '#ffefd3', '#bd7e3b', '#f1b356'])
          : choose(['#526e88', '#577389', '#172f46', '#314761', '#924331', '#223f58']);
      const inside = continuous || lit || u % 7 > 2;
      if (inside) panel(x + u, wy, pitch * random(0.47, 0.84), glass, light);
      if (pitch > 3.6) panel(x + u + pitch * 0.32, wy, 0.45, glass, '#32374b');
      if (depth > 1.6 && random() < 0.25) panel(x + u, wy + glass * 0.7, pitch * 0.65, 0.7, ink);
    }
    path(
      [
        x + w + 0.2,
        wy,
        x + w + side - 0.2,
        wy - lift,
        x + w + side - 0.2,
        wy - lift + glass,
        x + w + 0.2,
        wy + glass,
      ],
      lit ? '#897554' : '#435472',
      0,
    );
    if (level > 9) inkLine([x, wy + glass + 0.8, x + w, wy + glass + 0.8], '#24283d', 0.6);
  }
  path([x - 1, y, x + side - 1, y - lift, x + w + side + 1, y - lift, x + w + 1, y], roof, 0.49);
  panel(x - 1, y, w + 2, 1, '#202037');
  const vents = Math.floor(random(1, 4));
  for (let j = 0; j < vents; j++) {
    const u = x + random(0.09, 0.82) * w;
    roofEquipment(u, y - random(0.25, 0.8) * lift, w * random(0.05, 0.14), random(1.6, 4.5) * depth);
  }
  if (random() < 0.17) mast(x + w * 0.72, y - lift, random(4, 16) * depth);
  if (depth > 1.4 && random() < 0.35) {
    gathering(x + 1, y - 1, w - 2, depth * 0.088, 7.2);
    railing(x, y, w, depth * 1.1, depth * 1.4);
  }
}

function skyline() {
  const shade = pen.createLinearGradient(0, 0, 0, 105);
  shade.addColorStop(0, '#0c274a');
  shade.addColorStop(0.23, '#102d50');
  shade.addColorStop(0.5, '#66195e');
  shade.addColorStop(0.78, '#d40770');
  shade.addColorStop(1, '#e30771');
  panel(0, 0, 900, 1200, '#253450');
  panel(0, 0, 900, 313, '#e30771');
  pen.fillStyle = shade;
  pen.fillRect(0, 0, 900, 106);
  for (const [height, thickness, color] of [
    [3, 1, '#0516326b'],
    [18, 3, '#002041bf'],
    [29, 2, '#be3b8063'],
    [36, 4, '#09234d5e'],
    [43, 2, '#03183a61'],
    [53, 10, '#33104030'],
    [65, 6, '#ff438131'],
    [71, 2, '#86065444'],
  ])
    panel(0, height, 900, thickness, color);
  oval(174, 189, 56, 56, '#ffe519');
  for (const [x, y, spire] of [
    [4, 309, 17],
    [27, 311, 32],
    [67, 312, 19],
    [76, 308, 18],
    [91, 310, 30],
    [168, 311, 12],
    [757, 309, 20],
    [808, 310, 21],
    [854, 310, 18],
    [892, 314, 52],
  ]) {
    panel(x - 3, y - 5, 6, 12, '#414866', 0.56);
    path([x - 3, y - 5, x, y - spire, x + 3, y - 5], '#25233d');
    inkLine([x, y - spire, x, y - spire - 3], ink, 0.46);
    panel(x - 1.2, y - 10, 2.4, 2.3, '#f8c251');
    if (spire > 30) {
      panel(x - 1.65, y - 16, 3.3, 3.3, '#f4ac5a');
      panel(x - 0.93, y - 21, 1.86, 2.4, '#f2e187');
    }
  }
  for (const x of [111, 180, 728, 784, 836]) {
    panel(x - 5, 304, 10, 10, '#48404c', 0.63);
    oval(x, 304, 5, random(4, 7), '#252635');
    for (let j = 0; j < 3; j++) panel(x - 4, 303 + j * 1.65, 8, 0.82, '#efc374');
  }

  // Successively larger blocks overlap below their rooflines. Their feet
  // disappear behind the next street rather than ending on a horizontal row.
  let level = 310,
    depth = 0.4;
  while (level < 670) {
    let x = -random(15, 80) * depth;
    while (x < 900) {
      const w = random(15, 52) * depth;
      const y = level + random(-20, 12) * depth + Math.sin(x * 0.013) * 6;
      if (x < 203 || x + w * 1.4 > 680) cityBlock(x, y, w, random(58, 99) * depth, depth);
      x += w * random(0.85, 1.09);
    }
    level += random(18, 31) * depth;
    depth = Math.min(2, depth * 1.066);
  }
}

function railing(x, y, w, h, pitch) {
  inkLine([x, y - h, x + w, y - h], ink, 0.75);
  inkLine([x, y - h * 0.65, x + w, y - h * 0.65], '#49565a', 0.42);
  for (let i = 0; i <= w; i += pitch) inkLine([x + i, y - h, x + i, y], ink, 0.58);
}

// Finer, darker mullions on the receding side of the tower. They pass in
// front of the people and join the windows into one continuous curtain wall.
function glazing(w, h, side, night) {
  if (side || night) panel(0, -h, w, h, night ? '#1b274c4b' : '#21355720');
  const pitch = side ? 5.12 : random(9, 15);
  for (let x = random(0, 3); x < w; x += pitch) {
    const post = side ? 0.76 : random(0.29, 0.72);
    panel(x, -h, post, h, '#171c29');
    if (random() < 0.23) {
      panel(x + 0.65, -h, 1.1, h, '#e5edd935');
      if (x + pitch < w)
        path([x + 0.5, -h, x + pitch * 0.94, -h, x + pitch * 0.28, -1, x + 0.5, -1], '#a3d4d319', 0);
    }
  }
  inkLine([0, -h, w, -h], ink, 1.14);
  inkLine([0, -h + 1.5, w, -h + 1.5], '#242738', 0.44);
}

function facade(x, y, w, slope, h, side, level) {
  pen.save();
  pen.transform(1, slope, 0, 1, x, y);
  panel(0, -h, w, h, '#675468', 0.66);
  let u = 0;
  const gold = [7, 8, 13, 16, 17].includes(level);
  while (u < w - 0.1) {
    let span = random(32, 65) * (side ? 0.84 : 1);
    if (w - u - span < 25) span = w - u;
    const wall = gold && random() < 0.7 ? choose(['#ffcf03', '#ffe334', '#ffd51b']) : choose(walls);
    room(u, 0, span, h, wall, side || level === 1 || level === 8 || level === 12);
    u += span;
  }
  glazing(w, h, side, level === 0);
  if (level % 3 !== 2 || side) railing(0, 0, w, random(8, 11), side ? 5.2 : random(7, 12));
  pen.restore();
}

// The concrete strips have a cool face, a narrow lip catching the sunset,
// and several parallel seams. Their corners line up across both elevations.
function cornice(x, y, w, slope, h, side) {
  pen.save();
  pen.transform(1, slope, 0, 1, x, y);
  const base = side ? '#8a8088' : choose(['#aba0aa', '#afa5a8', '#9d939d', '#a79fa8']);
  panel(-1, 0, w + 2, h, base, 0.84);
  panel(-1, 0.7, w + 2, 0.76, side ? '#a59aa0' : '#d0bfb5');
  const lip = h * 0.61;
  // Fine discontinuous joints catch slightly different colours around the turn.
  const end = random(0.39, 0.87) * w;
  inkLine([0, h * 0.29, end * 0.74, h * 0.29 - 0.46, end, h * 0.29], '#43324656', 0.41);
  inkLine([w - 1, h * 0.81, w * 0.65, h * 0.82, w * 0.53, h * 0.88], '#4a3547', 0.5);
  inkLine([-1, lip, w * 0.59, lip + 0.2, w + 1, lip - 0.23], '#271e30', 0.55);
  panel(-1.6, lip + 1, w + 3.2, 2.4, side ? '#755b67' : '#926f77', 0.51);
  inkLine([-1, lip + 1.5, w + 1, lip + 1.5], '#d3a8a0', 0.47);
  inkLine([-1, h - 1.4, w + 1, h - 1.4], '#523e4a', 0.52);
  if (w > 175) {
    const joint = random(45, w - 24);
    inkLine([joint, 0.3, joint + 0.1, lip], '#514a55', 0.46);
    const strip = random(16, w * 0.53);
    inkLine([strip, h - 2.3, strip + random(20, 93), h - 2.7], '#312332', 0.55);
  }
  pen.restore();
}

function awning(x, y, w, h, slope, color) {
  pen.save();
  pen.transform(1, slope, 0, 1, x, y);
  path([0, 0, w, 0, w - 0.4, h, 1.1, h, 0, h - 0.8], color, 0.66);
  inkLine([0.75, h - 1, w - 0.8, h - 1], '#ffe5b032', 0.74);
  inkLine([0, h, 0, h + 2.5, w, h + 2.5], '#22132465', 0.66);
  pen.restore();
}

function roof(w) {
  path([0, 0, 8, -3, w + 8, -3, w, 0], '#7a7985', 0.8);
  for (let i = 0; i < 6; i++) {
    roofEquipment(random(0.05, 0.86) * w, -1.2, random(5, 15), random(2, 7));
  }
}

function penthouse() {
  // Aerials, pipework and a service room, silhouetted against the last band of blue.
  for (const x of [221, 682]) {
    panel(x - 1, 124, 2, 12, '#4d3f4b', 0.65);
    path([x - 3.3, 118, x, 115, x + 3.3, 118, x + 2, 130, x - 2, 130], '#635a63', 0.8);
    panel(x - 2.9, 120, 5.8, 3.3, '#927578', 0.7);
    inkLine([x, 115, x, 110], ink, 0.5);
  }
  panel(305, 126, 119, 12, '#4b545e', 0.7);
  inkLine([307, 135, 307, 83, 310, 83, 310, 100, 370, 100], ink, 3.8);
  inkLine([307, 134, 307, 83, 309, 83, 309, 99.7, 370, 99.7], '#5e4c59', 2.3);
  panel(303, 80, 10, 3, '#514957', 0.7);
  for (const x of [284, 300, 314, 327, 348, 366, 486, 544, 577]) {
    roofEquipment(x, 136, random(5, 14), random(3, 11));
  }
  panel(315, 119, 37, 14, '#294555', 0.67);
  for (let x = 319; x < 350; x += 4.7) panel(x, 120, 1, 12, '#162b3e');
  inkLine([296, 124, 296, 115, 320, 115, 320, 105, 326, 105, 326, 119], ink, 2.2);
  inkLine([296, 124, 296, 115, 320, 115, 320, 105, 326, 105, 326, 119], '#5f4654', 0.95);
  panel(289, 112, 15, 2.3, '#463646', 0.46);
  for (const x of [406, 438, 489, 560]) {
    const y = random(42, 86);
    inkLine([x, 95, x, y], ink, 0.78);
    inkLine([x - 4, y + 3, x + 4, y + 3], ink, 0.73);
    inkLine([x - 1.4, y, x + 1.5, y], ink, 0.83);
  }
  mast(419, 97, 57);
  mast(512, 96, 54);
  for (const x of [419, 512]) {
    panel(x - 2.5, 38, 5, 2.3, '#37334a', 0.65);
    inkLine([x - 1, 40, x - 1, 95], ink, 0.54);
    inkLine([x - 3, 69, x + 3, 69], ink, 0.8);
    inkLine([x - 3, 73, x + 3, 73], ink, 0.65);
  }
  inkLine([418, 48, 439, 79, 467, 65, 511, 86], '#291d3c', 0.49);
  inkLine([453, 95, 470, 57, 466, 95, 451, 85, 470, 57], ink, 1.1);
  inkLine([459, 68, 473, 72, 467, 78, 460, 83, 475, 91], ink, 0.68);
  panel(363, 96, 207, 40, '#968790', 0.82);
  panel(370, 109, 192, 28, '#2b3646', 0.8);
  for (let u = 371; u < 556; u += 9.6) {
    panel(u, 110, 9, 26, choose(['#627785', '#445a60', '#a29b87', '#ce965f']), 0.55);
    if (random() < 0.5) panel(u + 1, 116, 6, 1, choose(['#e6a24d', '#efdab2', '#5a4142']));
    panel(u, 113, 9, 0.73, '#243540');
  }
  panel(470, 122, 26, 14, '#4e8295', 0.55);
  panel(505, 114, 30, 19, '#ad735c', 0.62);
  panel(509, 116, 23, 8, '#dbb287', 0.42);
  for (let i = 0; i < 3; i++) panel(509 + i * 7, 126, 5, 5, '#3a4e61', 0.31);
  tableScene(535, 135, 24, true);
  panel(463, 101, 8, 35, '#a6989f', 0.86);
  panel(364, 101, 205, 5, '#afa19d', 0.57);
  panel(362, 94, 210, 4.9, '#b0a2a7', 0.87);
  inkLine([364, 97.5, 572, 97.5], '#554354', 0.56);
  railing(321, 136, 88, 16, 5);
  roofEquipment(525, 136, 12, 7);
  cornice(204, 135, 129, 0, 18, true);
  cornice(333, 135, 359, 0, 18, false);
}

// Surveyed at the street corner, from the roof down. The two outer edges
// rise by different amounts as the viewpoint recedes below the horizon.
// Each row gives the floor line, left rise, right rise and rightmost bay.
const elevation = [
  [183, 0, 0, 692],
  [243, 0, 0, 690],
  [298, 0, 0, 690],
  [353, 1, 1, 686],
  [407, 4, 5, 690],
  [463, 5, 7, 690],
  [518, 8, 9, 690],
  [573, 8, 10, 690],
  [629, 10, 12, 690],
  [686, 13, 14, 700],
  [743, 15, 16, 700],
  [797, 16, 18, 700],
  [850, 17, 20, 700],
  [907, 21, 25, 838],
  [960, 21, 28, 838],
  [1014, 22, 33, 838],
  [1067, 24, 34, 838],
  [1120, 24, 40, 838],
  [1170, 25, 43, 829],
  [1224, 26, 46, 829],
];

function tower() {
  const left = 201,
    corner = 334;
  randomSeed(1202);
  penthouse();
  let ceiling = 153;
  for (let floor = 0; floor < elevation.length; floor++) {
    randomSeed(8400 + floor);
    const [base, riseL, riseR, right] = elevation[floor];
    const w = right - corner,
      side = corner - left;
    const leftSlope = riseL / side,
      rightSlope = -riseR / w;
    const h = base - ceiling + 1;
    if (floor === 13) {
      const edge = elevation[floor - 1][3];
      pen.save();
      pen.transform(1, rightSlope, 0, 1, edge, base - h + (edge - corner) * rightSlope);
      roof(right - edge);
      gathering(1, -0.4, right - edge - 2, 0.58, 7);
      railing(0, 0, right - edge, 8, 6);
      pen.restore();
    }
    // The first terrace is open to the sky over the left edge of the sun.
    const inset = floor === 1 ? 16 : 0;
    facade(left + inset, base - riseL, side - inset, leftSlope, h, true, floor);
    facade(corner, base, w, rightSlope, h, false, floor);
    // Shutters and sun shades are local landmarks among the repeated storeys.
    if (floor === 1) {
      railing(left, base, inset, h - 18, 5);

      awning(202, base - h, 174, 18, 0, '#d5931f');
      awning(491, base - h, 198, 8, 0, '#47735a');
    }
    if (floor === 3) awning(392, base - h - 1, 136, 6, rightSlope, '#246786');
    if (floor === 5) {
      awning(left, base - riseL - h, 72, 4, leftSlope, '#56835a');
      awning(546, base - h + 212 * rightSlope, 142, 5, rightSlope, '#e6a222');
    }
    if (floor === 6 || floor === 7) {
      awning(309, base - h - 1, 82, 14, 0, '#a59aa2');
      if (floor === 6) awning(390, base - h - 1, 116, 19, rightSlope, '#387120');
    }
    if (floor === 9) {
      awning(corner, base - h, w, 5, rightSlope, '#446b40');
      awning(530, base - h + 196 * rightSlope, 76, 12, rightSlope, '#8c8170');
      awning(606, base - h + 272 * rightSlope, 72, 8, rightSlope, '#86484b');
    }
    if (floor === 11 || floor === 16) {
      awning(left, base - h - riseL, 92, 8, leftSlope, '#277540');
      if (floor === 11) awning(left, base - h - riseL, 110, 4, leftSlope, '#edb018');
      else awning(corner, base - h, 154, 6, rightSlope, '#195941');
    }
    if (floor === 13) awning(366, base - h + 32 * rightSlope, 43, 7, rightSlope, '#c92d36');
    if (floor === 15) awning(792, base - h + 458 * rightSlope, 46, 15, rightSlope, '#085447');
    const slabHeight = floor === 0 ? 20 : 17;
    cornice(left, base - riseL, side, leftSlope, slabHeight, true);
    cornice(corner, base, w, rightSlope, slabHeight, false);
    ceiling = base + slabHeight;
  }
}

// Several of the roofs are public spaces, connected by exterior stairs.
// The rear parapet, the people, and the rail have separate depth planes.
function roofTerrace(w, packed) {
  const parapet = choose(['#37415a', '#464961', '#70424e', '#6b5b61']);
  panel(0, -10, w, 10, parapet, 0.65);
  panel(0, -9, w, 1, '#9c8380', 0.4);
  if (packed) gathering(1, -6, w - 1, 0.43, 6.8);
  for (let p = random(4, 29); p < w - 11; p += random(30, 92)) {
    const span = Math.min(random(10, 27), w - p);
    roofEquipment(p, -3, span, random(6, 16));
    if (random() < 0.38) mast(p + span * 0.62, -16, random(8, 21));
  }
  if (packed) {
    gathering(0, -2, w, 0.66, 7.5);
    if (w > 42 && random() < 0.64) tableScene(w * 0.36, -0.4, 21, false);
  } else {
    for (let u = 2; u < w - 11; u += random(18, 36)) {
      panel(u, -6.8, 9, 6.4, choose(['#99334b', '#466275', '#895244', '#09586b']), 0.6);
      if (random() < 0.64) gathering(u, -0.5, 11, 0.51);
    }
  }
  railing(0, 0, w, 6.7, 5.8);
}

function shopfront(w, h, lit) {
  let x = 0;
  while (x < w - 1) {
    const span = Math.min(random(20, 57), w - x);
    if (lit && span > 15) {
      room(x, 0, span, h, choose(['#ffd53c', '#ffba46', '#ffe9af', '#ffe7ca', '#a3bec2']), false);
    } else {
      panel(
        x,
        -h,
        span,
        h,
        choose(['#525778', '#662542', '#386659', '#a7424a', '#596777', '#be683d']),
        0.65,
      );
      for (let u = x + 2; u < x + span - 5; u += random(7, 15)) {
        panel(
          u,
          -h + 4,
          5,
          h * 0.51,
          choose(['#1a2c40', '#ffde3c', '#89a3af', '#fff5bf', '#ee7648']),
          0.65,
        );
        inkLine([u + 2.3, -h + 4, u + 2.3, -h * 0.49 + 4], ink, 0.42);
      }
      if (random() < 0.44) gathering(x, -1, span, 0.6, 9);
    }
    x += span;
  }
  glazing(w, h, false, false);
  railing(0, 0, w, 7, 8);
}

// Each arcade is a sloping strip of shops, sometimes just one storey high.
// Scale the figures together with their rooms to keep the terraces in perspective.
function arcade(x, y, width, slope, scale, stories, fascia, packed = true) {
  pen.save();
  pen.translate(x, y);
  pen.transform(scale, scale * slope, 0, scale, 0, 0);
  const w = width / scale;
  roofTerrace(w, packed);
  for (let j = 0; j < stories; j++) {
    panel(0, 0, w, 8, fascia, 0.9);
    panel(0, 5.9, w, 1.1, '#211c3190');
    panel(0, 1, w, 0.6, '#dad1c967');
    pen.translate(0, 33);
    shopfront(w, 25, packed || random() < 0.3);
    panel(0, -0.65, w, 1.3, '#7c7780', 0.53);
  }
  panel(0, 1, w, 15, fascia, 0.69);
  pen.restore();
}

// In the narrow streets it is possible to see over one parapet and into the
// next building. Leave some solid masonry between the little groups of lights.
function house(x, y, w, h, color, scale) {
  pen.save();
  pen.translate(x, y);
  pen.scale(scale, scale);
  w /= scale;
  h /= scale;
  const turn = random(4, 12);
  path([w, 0, w + turn, -4, w + turn, h - 4, w, h], '#364356', 0.62);
  panel(0, 0, w, h, color, 0.8);
  path([0, 0, turn, -4, w + turn, -4, w, 0], '#71707a', 0.55);
  const column = random(5, 10);
  const row = random(9.5, 15);
  for (let v = 4; v < h - 6; v += row) {
    const glass = random(0.38, 0.69) * row;
    const inset = random(3, 10);
    const span = w - inset - random(1, 6);
    if (random() < 0.52) panel(inset, v, span, glass, '#293147', 0.55);
    for (let u = inset + 1; u < inset + span - column * 0.64; u += column) {
      if (random() < 0.19) continue;
      const pane = choose([
        '#607c9e',
        '#345166',
        '#ffdb58',
        '#ffb938',
        '#fff0c5',
        '#80a5b2',
        '#f6af4a',
      ]);
      const paneWidth = column * random(0.43, 0.87);
      panel(u, v, paneWidth, glass, pane, 0.46);
      if (random() < 0.62) inkLine([u, v + glass * 0.42, u + paneWidth, v + glass * 0.42], ink, 0.32);
      if (random() < 0.42) {
        panel(u + 0.6, v + glass * 0.65, paneWidth * 0.5, glass * 0.36, '#594750');
        oval(u + paneWidth * 0.4, v + glass * 0.54, 0.52, 0.7, ink);
      }
    }
  }
  const pipe = choose([2, w - 2]);
  inkLine([pipe - 1.8, -2.7, pipe, -2, pipe, h], ink, 1.2);
  inkLine([pipe - 1.8, -2.7, pipe, -2, pipe, h], '#a58b7e', 0.47);
  for (let i = 3; i < w - 8; i += random(8, 20)) roofEquipment(i, -2, random(3, 8), random(1.5, 4));
  if (random() < 0.75) gathering(2, -1, w - 4, 0.43, 7.3);
  panel(-0.7, -1.5, w + 1.4, 1.5, color, 0.52);
  pen.restore();
}

function hillside(edge, top, bottom) {
  const colors = [
    '#526074',
    '#5c6578',
    '#516781',
    '#875e62',
    '#963e55',
    '#925c60',
    '#843541',
    '#426778',
    '#76767e',
    '#3b4565',
    '#175355',
    '#b55b38',
    '#91455c',
    '#777283',
    '#364f67',
  ];
  for (let y = top; y < bottom; y += random(13, 22)) {
    const scale = 0.38 + (y - top) * 0.00124;
    let x = edge - random(0, 28);
    while (x < edge + 224) {
      const width = random(30, 99) * scale;
      const roofY = y + random(-12, 9);
      if (random() < 0.16) arcade(x, roofY, width, 0.018, scale * 0.67, 3, choose(colors));
      else house(x, roofY, width, random(41, 64), choose(colors), scale);
      x += width - random(0, 3.5);
    }
  }
}

function stairs(x, y, run, rise) {
  const count = Math.ceil(Math.abs(rise) / 2.1);
  pen.save();
  pen.translate(x, y);
  pen.scale(Math.sign(run), 1);
  const dx = Math.abs(run) / count,
    dy = rise / count;
  path([0, 0, dx * count, rise, dx * count, rise + 6, 0, 6], '#383c54', 0.77);
  for (let j = 0; j < count; j++) {
    panel(j * dx, j * dy, dx + 1, 2.6, '#717483', 0.42);
    if (j % 3 === 0) {
      figure(j * dx, j * dy, 0.38, choose([-1, 1]));
      inkLine([j * dx, j * dy, j * dx, j * dy - 4], ink, 0.43);
    }
  }
  inkLine([0, -4, dx * count, rise - 4], ink, 0.68);
  pen.restore();
}

function streets() {
  randomSeed(127);
  // Houses overlap the bases of the more distant towers.
  cityBlock(94, 342, 29, 74, 0.91);
  house(117, 363, 30, 56, '#2d4867', 0.65);
  house(72, 389, 38, 47, '#734258', 0.64);
  house(83, 408, 64, 60, '#505773', 0.56);
  house(31, 422, 60, 52, '#395369', 0.48);
  cityBlock(851, 376, 49, 96, 1.3);
  cityBlock(771, 417, 36, 74, 1.2);
  hillside(-4, 452, 715);
  hillside(686, 473, 900);

  // Amber lamps between the roof terraces.
  for (const [x, y] of [
    [41, 481],
    [83, 542],
    [30, 578],
    [63, 587],
    [127, 618],
    [704, 544],
    [748, 508],
    [848, 600],
    [878, 695],
  ]) {
    inkLine([x, y, x, y + 6], ink, 0.76);
    const pool = pen.createRadialGradient(x, y, 0, x, y, 7);
    pool.addColorStop(0, '#ffad32ca');
    pool.addColorStop(1, '#ff9f3100');
    oval(x, y, 7, 7, pool);
    oval(x, y, 0.82, 0.92, '#fff3be');
  }
  randomSeed(501);
  arcade(689, 576, 108, -0.03, 0.63, 2, '#3c694a', false);
  house(691, 612, 110, 65, '#155944', 0.91);
  house(761, 600, 39, 51, '#a57835', 0.92);
  arcade(683, 647, 117, -0.04, 0.72, 2, '#235b35');
  house(858, 622, 52, 48, '#9d4f57', 0.64);
  arcade(843, 656, 76, -0.069, 0.55, 2, '#4a5465');
  arcade(802, 701, 116, -0.06, 0.66, 3, '#703956');
  stairs(805, 698, 44, -51);
  house(685, 745, 87, 105, '#5e5463', 0.9);
  arcade(695, 765, 122, -0.068, 0.64, 2, '#8d3957');
  stairs(719, 745, 38, -53);
  arcade(779, 782, 91, 0.01, 0.78, 3, '#942c51');
  house(742, 831, 35, 53, '#4a657f', 0.81);
  house(862, 793, 56, 61, '#6b5362', 0.93);
  arcade(812, 882, 99, 0.092, 0.87, 3, '#7e6062');
  arcade(821, 963, 89, 0.13, 0.96, 3, '#9a3334', false);
  arcade(815, 1003, 102, 0.11, 0.95, 5, '#807985');

  randomSeed(477);
  arcade(58, 576, 160, -0.015, 0.67, 3, '#536172');
  house(84, 657, 133, 65, '#746d6e', 0.89);
  stairs(113, 659, 36, -40);
  arcade(-12, 698, 124, 0.113, 0.84, 5, '#454e68');
  arcade(111, 712, 108, -0.062, 0.84, 4, '#394153');
  arcade(118, 759, 100, 0.12, 0.88, 3, '#787078');
  hillside(-10, 815, 942);
  house(58, 847, 63, 66, '#a75d30', 0.94);
  randomSeed(1293);
  arcade(-10, 901, 150, 0.044, 0.94, 3, '#343046', false);
  arcade(135, 873, 84, 0.138, 0.97, 6, '#4e4a57', false);
  // A stair tower with landings, running behind the crowd.
  panel(177, 870, 19, 214, '#524f62', 0.85);
  panel(192, 870, 4, 214, '#323749', 0.56);
  roofEquipment(174, 871, 17, 5);
  for (let y = 879; y < 1070; y += 31) {
    panel(180, y, 5.8, 12, '#253e54', 0.65);
    panel(180.5, y + 3, 3, 7, choose(panes), 0.38);
    panel(178, y + 12, 11, 1.3, '#947e74', 0.44);
    railing(178, y + 12, 11, 5, 3.6);
  }
  house(-9, 977, 150, 112, '#68606b', 1.06);
  house(26, 1013, 85, 58, '#9c3654', 0.98);
  arcade(-10, 1044, 131, -0.043, 0.93, 4, '#b42a39', false);
  house(100, 1080, 105, 97, '#3d5562', 0.91);
  gathering(101, 1080, 93, 0.67, 6.1);
  railing(102, 1080, 96, 6, 5.3);
  stairs(131, 1117, 49, -49);
}

function foreground() {
  randomSeed(952);
  arcade(-14, 1109, 132, -0.066, 1, 3, '#8c3947');
  arcade(119, 1166, 114, -0.052, 0.85, 2, '#ac533d');
  stairs(106, 1105, 31, 58);
  arcade(-20, 1153, 146, -0.053, 1.07, 2, '#866475');
  arcade(743, 1141, 155, -0.045, 0.95, 4, '#4e4962');
  arcade(634, 1158, 139, -0.099, 1.02, 3, '#3d525f');
  arcade(512, 1155, 123, 0.12, 1.01, 2, '#746256');
  arcade(706, 1174, 199, -0.05, 0.98, 3, '#3a5268');
  stairs(635, 1172, 24, -29);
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
  streets();
  tower();
  foreground();
  pen.restore();
}
