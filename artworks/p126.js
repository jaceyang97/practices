/**
 * Title: Tribute to Richard Nadler: How life looks now — Shanghai
 * A department store at blue hour, seen across the roofs of the lilong.
 * Its curve opens on the Huangpu, between the Bund and Lujiazui.
 */
function setup() {
  noLoop();
  pixelDensity(1);
  createCanvas(2700, 3600);
  window.__ARTWORK_READY__ = false;
  const studio = document.createElement('script');
  studio.src = '/city-life.js';
  studio.onload = () => {
    shanghai(streetLife(drawingContext, 61127));
    window.__ARTWORK_READY__ = true;
  };
  document.head.appendChild(studio);
}

function shanghai({
  g,
  ink,
  ivory,
  r,
  pick,
  rect,
  poly,
  line,
  oval,
  at,
  wash,
  halo,
  lettering,
  lantern,
  person,
  crowd,
  bicycle,
  rail,
  pot,
  strip,
  band,
  street,
  table,
}) {
  const river = '#162b50',
    blue = '#134366',
    pink = '#ff507c',
    gold = '#ffcf64';
  const glass = ['#1a3150', '#224265', '#28304c', '#213156', '#193854', '#40506e', '#354166'];
  const lights = ['#ffcd57', '#f49843', '#ffe298', '#85dce5', '#c4e9e9', '#ffda7e', '#e86a70'];
  const interiorLight = [
    '#f9cd55',
    '#ffda77',
    '#f9ecca',
    '#ffb937',
    '#81bebc',
    '#fff0bb',
    '#fac941',
    '#367994',
    '#ffc667',
    '#f1a47d',
    '#cbe6db',
    '#ffe493',
  ];
  const uses = ['office', 'tea', 'books', 'dumplings', 'tea', 'office'];
  const windows = ['#ebbb55', '#c4e6ec', '#9ed7e0', '#f99e4f', '#ffdb85'];
  const night = '#0b1e34';
  function nightSky() {
    rect(0, 0, 900, 1200, river);
    rect(
      0,
      0,
      900,
      361,
      wash(0, 351, [
        [0, '#09183c'],
        [0.34, '#15355d'],
        [0.66, '#465580'],
        [0.87, '#a85879'],
        [1, '#eb7564'],
      ]),
    );
    for (let j = 0; j < 470; j++) {
      const x = r(900),
        y = r(230);
      oval(x, y, r(0.16, 0.57), r(0.13, 0.55), pick(['#ffc6a362', '#ffffff82', '#eeeaab9d']));
    }
    for (let i = 0; i < 68; i++) {
      const x = r(-120, 900),
        y = r(45, 284);
      line(
        [x, y, x + r(32, 150), y - 0.7, x + r(154, 273), y],
        pick(['#bb739629', '#14225025', '#f8aba91c']),
        r(0.23, 1.78),
      );
    }
    halo(699, 91, 102, '#e69362');
    oval(699, 91, 51, 51, '#ffdf84');
    for (let j = 0; j < 9; j++) {
      const y = 111 + j * 3.7;
      line(
        [594 + r(68), y, 681 + r(37), y + 0.5, 733 + r(97), y],
        pick(['#dea79d2d', '#f9cb9251']),
        r(0.53, 1.41),
      );
    }
  }

  function officeBlock(x, base, w, h, far = false) {
    const y = base - h,
      side = w * r(0.12, 0.32);
    const accent = pick(['#4ad9f0', '#fd5575', '#eb9c48', '#8fdcce', '#9a8ce4']);
    const pitch = far ? r(2, 3.3) : r(2.8, 5);
    const curb = r(1.9, 4.2);
    const skin = pick(glass);
    const antenna = r() < 0.27;
    const lineWeight = far ? 0.4 : 0.68;
    rect(x, y, w, h, skin, lineWeight);
    poly([x + w, y, x + w + side, y + curb, x + w + side, base, x + w, base], night, lineWeight);
    const ribbon = r() < 0.38;
    for (let v = y + 2.5; v < base - 1; v += pitch) {
      if (ribbon || r() < 0.4) rect(x + 0.4, v, w - 0.8, pitch * 0.54, '#0e223f');
      const on = r() < 0.64;
      for (let u = x + 1; u < x + w - 1; u += pitch * 0.84) {
        if (r() < (on ? 0.61 : 0.17))
          rect(u, v, Math.min(pitch * 0.62, x + w - u - 0.5), pitch * r(0.26, 0.62), pick(windows));
      }
      if (r() < 0.56)
        line([x + w + 0.4, v, x + w + side - 0.4, v + curb], pick(['#263754', '#698ba2', '#cb9873']), 0.59);
    }
    for (let u = x + 4; u < x + w; u += pitch * 2.68) line([u, y, u, base], ink, 0.32);
    rect(x - 1, y - 0.7, w + 1.7, 1.56, skin, 0.5);
    if (antenna) {
      line([x + w * 0.48, y, x + w * 0.48, y - h * 0.095], ink, 0.82);
      oval(x + w * 0.48, y - h * 0.095, 0.68, 0.7, pink);
    }
    if (!far) {
      const lid = r(1, 4.8);
      rect(x + 2, y - lid, w * 0.56, lid, night, 0.67);
      line([x, y + 2, x + w, y + 2, x + w + side, y + 2 + curb], accent, 1.03);
      if (r() < 0.35) line([x + 1.5, y + 3, x + 1.5, base], accent, 0.75);
      if (r() < 0.38 && w > 15) {
        for (let p = 0; p < 4; p++) rect(x + 3 + p * 2.36, y + 4, 1.64, 2, accent);
      }
    }
  }

  // The twisting outer skin is drawn floor by floor. The seam turns from
  // one edge to the other while the glass cylinder narrows at the crown.
  function shanghaiTower(x, bottom, height) {
    const top = bottom - height;
    const skin = (t) => {
      const center = x + Math.sin(t * 3.98 - 0.71) * 5.2;
      const half = 12.3 + t * 12.2 + Math.sin(t * 5.46) * 2.1;
      return [center - half, center + half];
    };
    const profile = [];
    const back = [];
    for (let j = 0; j <= 94; j++) {
      const t = j / 94,
        y = top + t * height;
      const [l, b] = skin(t);
      profile.push(l, y);
      back.unshift(b, y);
    }
    poly(profile.concat(back), '#21314d', 1);
    for (let j = 0; j < 94; j++) {
      const t = j / 94,
        y = top + t * height,
        [l, b] = skin(t);
      const seam = l + (b - l) * (0.46 + 0.42 * Math.cos(4.7 * t + 0.49));
      const color = j < 9 ? '#ee3866' : pick(['#435b79', '#6b87a6', '#3a5374', '#395579']);
      rect(l + 0.45, y, b - l - 0.9, 2.16, color);
      rect(l + 0.48, y, seam - l - 0.48, 2.16, j < 9 ? '#ff6576' : '#5ecdc64c');
      for (let u = l + 1; u < b - 1; u += 2.55) if (r() < 0.41) rect(u, y, 1.24, 1.13, pick(lights));
      line(
        [l, y + 1.85, seam, y + 1.2, b, y + 1.33],
        j % 12 === 9 ? '#fee59d' : '#12294b',
        j % 12 === 9 ? 1.21 : 0.55,
      );
      line([seam, y, seam - 0.29, y + 3.1], j < 8 ? '#ffde9b' : '#8cd3e4', 0.87);
    }
    const [l, b] = skin(0);
    oval((l + b) / 2, top + 0.6, (b - l) / 2, 2.84, '#c72951', 0.67, -0.095);
    line([l + 1, top + 0.84, x, top - 1, b - 0.5, top - 0.4], '#ffcf9c', 0.87);
    halo(x, top + 7, 19, '#ff325e');
  }
  function financeCenter(x, base, h) {
    const y = base - h;
    poly([x - 22, base, x - 12.6, y, x + 14, y - 2, x + 20, base], '#123858', 0.93);
    poly([x - 22, base, x - 12.6, y, x - 7.7, y + 2, x - 12, base], '#27627a', 0.66);
    poly([x + 13.64, y - 2, x + 17.76, y + 2, x + 26, base, x + 18.7, base], '#132947', 0.62);
    for (let v = y + 23; v < base; v += 2.86) {
      const w = 11 + ((v - y) / h) * 7;
      line([x - w, v, x + w, v - 1.3], pick(['#329dba', '#234c6b', '#6eb8cf']), 0.65);
      for (let u = x - w + 1; u < x + w - 2; u += 2.42)
        if (r() < 0.32) rect(u, v - 1.13, 1.44, 0.81, pick(lights));
    }
    poly([x - 7.6, y + 4.8, x + 10.6, y + 3.53, x + 7, y + 18.7, x - 5.2, y + 19.9], '#2c4772', 0.8);
    line([x - 5.2, y + 19.9, x - 8.1, y + 4.6, x + 10.9, y + 3.2, x + 7.35, y + 18.7], '#8bdeff', 0.78);
    line([x - 22, base, x - 12.6, y, x + 14, y - 2, x + 20, base], '#58bfe5', 0.9);
  }
  function jinMao(x, base, h) {
    const y = base - h;
    line([x, y - 17, x, y + 31], ivory, 1.18);
    oval(x, y - 17, 0.7, 0.8, pink);
    for (let j = 0; j < 10; j++) {
      const w = 3.2 + j * 1.78,
        top = y + 4 + j * 8.54;
      poly([x - w, base, x - w, top + 3, x, top - 3, x + w, top + 3, x + w, base], '#4c5365', 0.65);
      for (let u = -w + 0.8; u < w; u += 2.72)
        line([x + u, top + 2, x + u, base], u > 0 ? '#927454' : '#eed296', 0.89);
      for (let v = top + 4; v < (j === 9 ? base : top + 11); v += 2.38) {
        line([x - w, v, x + w, v], ink, 0.72);
        line([x - w, v - 0.8, x + w, v - 0.8], '#ffdf87', 0.71);
      }
      line([x - w - 0.7, top + 1, x, top - 2.39, x + w + 0.7, top + 1], ivory, 0.77);
    }
  }
  function pearlSphere(x, y, radius) {
    oval(x, y, radius, radius, '#742243', 0.87);
    for (let j = -5; j <= 5; j++) {
      const offset = j / 6;
      const half = radius * Math.sqrt(1 - offset * offset);
      const v = y + radius * offset;
      const color = pick(['#e13a6a', '#f96986', '#d94168', '#ae1e4b']);
      line([x - half + 0.6, v, x, v + 1.24, x + half - 0.6, v], color, radius * 0.14);
      for (let px = -half + 1; px < half - 0.35; px += 2.46) {
        oval(x + px, v + Math.cos((px / half) * 1.58), 0.49, 0.65, pick(['#fff8d5', '#ffb089', '#fc7294']));
      }
    }
    oval(x, y + radius * 0.01, radius * 0.99, 1.6, '#ffce80', 0.59);
    oval(x, y + radius * 0.76, radius * 0.67, 1.8, '#d9bca0', 0.47);
    line([x - radius * 0.31, y - radius * 0.91, x + radius * 0.31, y - radius * 0.91], ivory, 0.81);
    halo(x, y, radius * 1.68, '#ff4863');
  }
  function pearl(x, y) {
    // Tripod, paired large spheres and the much smaller space capsule.
    for (const u of [-1, 0, 1]) {
      line([x + u * 33, y, x + u * 5.6, y - 55, x + u * 5.6, y - 178], ink, 6.7);
      line([x + u * 33, y, x + u * 5.6, y - 55, x + u * 5.6, y - 178], u === 1 ? '#967779' : '#e0bab3', 5.16);
      line([x + u * 33 - 1, y, x + u * 5.6 - 1, y - 55, x + u * 5.6 - 1, y - 178], '#fdf0c6', 1.1);
    }
    for (let j = 0; j < 6; j++) {
      const v = y - 80 - j * 14.45;
      rect(x - 7.5, v, 15, 4.16, '#d59494', 0.54);
      oval(x, v, 7.5, 1.8, '#ffe7bd', 0.4);
      rect(x - 3.5, v + 1.45, 7, 1.66, '#83506a');
    }
    poly([x - 5.77, y - 174, x - 2.66, y - 225, x + 2.66, y - 225, x + 5.77, y - 174], '#bcc1d2', 0.74);
    for (let v = y - 221; v < y - 185; v += 2.3) line([x - 3.5, v, x + 3.5, v], '#ab4268', 0.7);
    line([x, y - 218, x, y - 274], ink, 3.05);
    line([x, y - 218, x, y - 274], '#ffd496', 1.77);
    line([x, y - 273, x, y - 297], ivory, 0.93);
    oval(x, y - 297, 1.02, 1.13, pink);
    pearlSphere(x, y - 229, 6.1);
    pearlSphere(x, y - 180, 16.8);
    pearlSphere(x, y - 55, 19.6);
    for (const u of [-1, 1]) {
      line([x + u * 28, y - 7, x - u * 14, y - 38], '#fcbb8d', 1.29);
      oval(x + u * 30, y - 2, 6.2, 6.4, '#dc4967', 0.7);
    }
  }
  function pudong() {
    for (let x = -6; x < 910; ) {
      const w = r(6, 19);
      officeBlock(x, 329, w, r(62, 122), true);
      x += w * 0.83;
    }
    for (let x = -4; x < 910; ) {
      const w = r(16, 37);
      officeBlock(x, 331, w, r(64, 163));
      x += w * r(0.83, 1.14);
    }
    financeCenter(297, 322, 212);
    shanghaiTower(367, 326, 279);
    jinMao(257, 330, 178);
    for (let x = -6; x < 910; ) {
      const w = r(14, 31);
      officeBlock(x, 333, w, r(34, 105));
      x += w * r(0.89, 1.07);
    }
    pearl(114, 333);
    for (let x = -11; x < 910; ) {
      const w = r(12, 35);
      officeBlock(x, 342, w, r(9, 34), true);
      x += w * 0.91;
    }
    for (let u = 0; u < 900; u += 2.26) {
      oval(u, r(337, 341), r(2, 5), r(2, 4.8), '#16383e', 0.44);
      rect(u, 343, 1.67, 1.5, pick(lights));
    }
    line([0, 345, 900, 345], gold, 1.39);
  }

  function ferry(x, y, s) {
    at(x, y, s, () => {
      for (let i = 0; i < 18; i++) {
        const u = r(-81, 25),
          v = r(1, 9);
        line([u, v, u + r(4, 34), v - 0.63], '#6fb6cc', 0.56);
      }
      poly([-41, -8, 46, -8, 37, -1, 32, 1, -36, 1], night, 0.73);
      rect(-36, -4, 73, 1.36, '#f36f37');
      for (let j = 0; j < 2; j++) {
        const x0 = -33 + j * 6,
          w = 68 - j * 13,
          y0 = -14 - j * 6;
        rect(x0, y0, w, 5.9, ivory, 0.45);
        for (let k = x0 + 1; k < x0 + w - 3; k += 3.52)
          rect(k, y0 + 0.95, 2.76, 3.5, pick(['#ffae3b', '#ffdc6b', '#31445d']), 0.27);
        rect(x0 - 1.6, y0 - 1, w + 3.2, 1.25, j ? pink : '#f7a735', 0.38);
      }
      rect(5, -25, 12, 4.67, '#ebd0ad', 0.47);
      rect(7, -24, 8, 2.3, blue);
      line([-4, -21, -4, -33], ivory, 0.89);
      poly([-4, -32, -13, -31, -12, -27, -4, -28], '#ed292f', 0.24);
      rail(-35, -7.7, 72, 2.48, 3.1);
      for (let j = 0; j < 30; j++) {
        const u = r(-35, 35),
          v = r(2, 12);
        line([u, v, u + r(2, 8), v - 0.32], pick(['#ee714a', '#ffcb76', '#ff3764']), 0.6);
      }
    });
  }
  function huangpu() {
    rect(
      0,
      346,
      900,
      185,
      wash(346, 533, [
        [0, '#154769'],
        [0.5, '#123d63'],
        [1, '#0c243e'],
      ]),
    );
    // Broken vertical reflections. Long horizontal waves overprint the lights.
    for (let j = 0; j < 190; j++) {
      const x = r(900),
        color = pick(['#ffba50', '#f45079', '#83d2ef', '#4295da', '#ffd8a3']);
      for (let k = 0; k < 56; k++) {
        const d = r() ** 2 * 169;
        const u = x + r(-1, 1) * (4 + d * 0.082);
        const length = r(1.6, 7.3) + d * 0.033;
        line(
          [u, 346 + d, u + length, 346 + d + r(-0.68, 0.68)],
          color + pick(['9c', '91', '48', '75']),
          r(0.35, 1.1),
        );
      }
    }
    for (let j = 0; j < 2400; j++) {
      const x = r(900),
        y = r(346, 531);
      line(
        [x, y, x + r(3, 42), y + r(-1.38, 0.5)],
        pick(['#08203aad', '#265d7891', '#10264bb7', '#24678d85']),
        r(0.27, 1.51),
      );
    }
    // Long streaks of light under the pink spheres and the blue glass towers.
    for (const [x, color] of [
      [33, '#56d7ff'],
      [114, '#ff5285'],
      [135, '#ffbd69'],
      [223, '#91d9ff'],
    ]) {
      for (let j = 0; j < 114; j++) {
        const depth = j * 0.99;
        const offset = Math.sin(j * 7.34) * Math.cos(j * 0.38) * (6 + depth * 0.16);
        const size = 1.5 + Math.abs(Math.cos(j * 2.63)) * 8.7;
        const opacity = depth < 61 ? 'a6' : '60';
        line(
          [x + offset - size * 0.54, 347 + depth, x + offset + size * 0.54, 346.63 + depth],
          color + opacity,
          0.8,
        );
      }
    }
    ferry(47, 376, 0.63);
    ferry(182, 425, 1.08);
    ferry(878, 410, 0.69);
  }
  function embankment() {
    at(
      0,
      488,
      1,
      () => {
        rect(0, 0, 900, 630, '#152633');
        rect(0, 0, 900, 22, '#656779', 0.75);
        rect(0, -2, 900, 3, '#f8c77b', 0.69);
        rail(0, -1, 900, 3.5, 6);
        crowd(0, 12, 900, 0.53, 8.7);
        for (let x = 6; x < 900; x += 35) {
          line([x, 18, x, -5], ink, 1.1);
          oval(x, -5, 1.7, 2.1, '#ffdd7e', 0.49);
          halo(x, -5, 7, '#ffc947');
        }
        line([0, 21, 900, 21], gold, 0.98);
      },
      0.026,
    );
  }

  function bank(x, y, w, stories, side) {
    at(
      x,
      y,
      1,
      () => {
        const h = stories * 18 + 7;
        rect(0, 0, w, h, '#ad7754', 0.86);
        rect(-1, 0, w + 2, 4, '#f0ca85', 0.65);
        for (let level = 0; level < stories; level++) {
          const v = level * 18 + 5;
          rect(1, v, w - 2, 15, side ? '#6a5149' : '#936446');
          for (let u = 4; u < w - 8; u += 10) {
            oval(u + 2.6, v + 4, 3.7, 3.7, night, 0.52);
            rect(u - 1.1, v + 4, 7.4, 9, night, 0.5);
            rect(u, v + 3.6, 5.4, 8, pick(lights), 0.35);
            line([u + 2.68, v + 3.7, u + 2.68, v + 11.5], ink, 0.68);
            line([u, v + 7, u + 5.4, v + 7], ink, 0.54);
            rect(u + 7.13, v, 1.77, 14.6, side ? '#ce9864' : '#ffd887', 0.45);
          }
          rect(-1, v + 14, w + 2, 2.9, side ? '#bd8961' : '#eab879', 0.5);
          line([0, v + 15, w, v + 15], gold, 0.84);
        }
        for (let u = 1; u < w; u += 21) {
          rect(u, 3, 2.4, h - 4, '#deb579', 0.5);
          rect(u - 1.43, 4, 5.4, 2.2, ivory, 0.51);
        }
      },
      side ? -0.089 : 0.08,
    );
  }
  function customsHouse() {
    bank(-12, 518, 83, 7, false);
    bank(64, 536, 111, 7, false);
    bank(174, 545, 96, 7, true);
    // The Bund clock, tiered stone belfry and lit colonnade.
    at(107, 536, 1, () => {
      rect(-22, -38, 44, 79, '#c18754', 0.74);
      for (let u = -18; u <= 15; u += 6) {
        rect(u, -31, 4.2, 67, night, 0.56);
        for (let v = -27; v < 31; v += 11) rect(u + 0.74, v, 2.9, 7.17, '#f9b346', 0.37);
        rect(u - 1.6, -33, 1.4, 68, '#ffdc83');
      }
      for (let j = 0; j < 4; j++) rect(-25 + j, -36 - j * 1.83, 50 - 2 * j, 2.16, '#efbd79', 0.54);
      rect(-18, -76, 36, 34, '#b97b4b', 0.78);
      rect(-15.65, -74, 31.3, 30.45, '#ebaf66', 0.72);
      oval(0, -59, 13.34, 13.34, '#472526', 0.73);
      oval(0, -59, 11.65, 11.65, '#ffedba', 0.48);
      for (let j = 0; j < 12; j++) {
        const a = (Math.PI * j) / 6;
        line(
          [Math.sin(a) * 9.8, -59 + Math.cos(a) * 9.8, Math.sin(a) * 11.1, -59 + Math.cos(a) * 11.1],
          ink,
          0.67,
        );
      }
      line([-5.66, -56.31, 0, -59, 4.4, -66.12], ink, 1.11);
      oval(0, -59, 1, 1, ink);
      rect(-21, -78, 42, 3.16, '#ffe094', 0.68);
      rect(-15, -89, 30, 10.9, '#997457', 0.74);
      for (let i = -12.5; i < 14; i += 5.44) rect(i, -87, 3.7, 7.41, '#ffe0a0', 0.66);
      rect(-18, -91, 36, 2.4, '#f1c67e', 0.66);
      poly([-16, -91, -9, -95, 9, -95, 16, -91], '#546065', 0.47);
      line([0, -95, 0, -108], ink, 0.68);
      poly([0, -108, 8, -106.3, 7.6, -103.3, 0, -104], '#d73434', 0.39);
    });
    at(204, 532, 1, () => {
      oval(0, -8, 28, 33, '#37635b', 0.87);
      for (let i = -3; i <= 3; i++) {
        const ridge = [];
        for (let j = 0; j <= 12; j++) {
          const a = (j * Math.PI) / 24;
          ridge.push(Math.sin(a) * i * 8.3, -8 - Math.cos(a) * 33);
        }
        line(ridge, '#b1aa79', 0.79);
      }
      rect(-29, -12, 58, 16, '#d7a769', 0.8);
      for (let i = -26; i < 26; i += 7) rect(i, -10, 4.9, 11.6, night, 0.6);
      rect(-6, -44, 12, 5.2, '#dfa967', 0.7);
      rect(-2.5, -49, 5, 5, night, 0.64);
      bank(-43, 3, 89, 6, true);
    });
  }

  function planeTree(x, y, s) {
    const foliage = ['#0f352f', '#16433f', '#326353', '#30574a', '#5f784b'];
    at(x, y, s, () => {
      line([-1.2, 0, 1, -18, -0.5, -27, 1, -34], '#0b1b24', 4.2);
      line([-1, 0, 1.4, -18, 0, -27, 1.4, -34], '#674232', 2.1);
      for (let branch = 0; branch < 10; branch++) {
        const dx = r(-18, 18),
          dy = r(-44, -29) + Math.abs(dx) * 0.27;
        line([0, -17, dx * 0.5, -25, dx, dy], ink, 1.6);
        for (let j = 0; j < 17; j++) {
          const u = dx + r(-6, 6),
            v = dy + r(-5, 5);
          oval(u, v, r(2.1, 5.8), r(1.4, 4), pick(foliage), 0.3, r(-0.52, 0.52));
          for (let i = 0; i < 3; i++) oval(u + r(-3, 3), v - r(1, 3), 1.2, 0.73, pick(foliage), 0.2, r(-1, 1));
        }
      }
    });
  }
  function laneHouse(x, y, w, h, dir, scale) {
    at(
      x,
      y,
      scale,
      () => {
        const brick = pick(['#723d35', '#92503e', '#88483b', '#4b4042', '#644145']);
        const tile = pick(['#9d4631', '#914331', '#943828', '#523d41', '#a0482b']);
        const rise = r(6, 14);
        rect(0, 0, w, h, brick, 0.72);
        for (let v = 2; v < h; v += 3.6) {
          line([0, v, w, v], '#261f2b6b', 0.43);
          for (let u = r(0, 8); u < w; u += 8) line([u, v, u, v - 2.84], '#2b243755', 0.35);
        }
        for (let v = 4; v < h - 8; v += 16) {
          for (let u = 4; u < w - 7; u += 12) {
            rect(u - 0.84, v - 0.75, 8.8, 11.2, '#d59a62', 0.64);
            rect(u, v, 7, 9.4, pick(['#322e3d', '#5e8390', '#daa04b', '#ffdb7a', '#ed8e43']), 0.59);
            line([u + 3.5, v, u + 3.5, v + 9.4]);
            line([u, v + 4, u + 7, v + 4]);
            rect(u - 1.4, v + 9.4, 10, 1.69, '#d5a878', 0.42);
            if (r() < 0.28) {
              rect(u + 7.8, v + 3.22, 4, 3.49, '#a29a86', 0.47);
              oval(u + 10, v + 5, 1.33, 1.22, '#6d7173');
            }
          }
        }
        poly([-2, 0, 4, -rise, w + 3, -rise, w + 1, 0], tile, 0.86);
        for (let u = 0; u < w; u += 2.6) line([u, 0, u + 4, -rise], ink, 0.38);
        for (let v = -rise + 2; v < 0; v += 2.4) line([3 - v / rise, v, w + 1, v], '#462f39', 0.43);
        rect(2, -rise - 1.4, w + 2, 1.45, '#cd7953', 0.56);
        rect(-2, -0.3, w + 4, 1.75, '#392935', 0.51);
        rect(w - 10, -rise - 4.24, 5.7, 9.13, brick, 0.56);
        rect(w - 10.67, -rise - 5.9, 7.08, 2.19, '#664354', 0.49);
        if (r() < 0.48) {
          const mid = w * 0.58;
          line([mid, -rise - 4, mid, -rise - 15], ink, 0.63);
          line([mid - 5, -rise - 13, mid + 6, -rise - 15]);
          line([mid - 3, -rise - 11, mid + 4, -rise - 13]);
        }
        if (r() < 0.5) {
          line([1, 16, w * 0.54, 18, w - 2, 15]);
          for (let u = 4; u < w - 6; u += r(5, 10))
            poly(
              [u, 17, u + 5, 17, u + 5.7, 22, u + 0.25, 22.6],
              pick([ivory, '#a44b3a', '#145573', '#bba28e']),
              0.47,
            );
        }
        if (w > 40) {
          rect(w * 0.34, h - 18, 13, 18, night, 0.67);
          rect(w * 0.34 - 1.9, h - 19, 17, 2.3, '#c89b71', 0.64);
          poly([w * 0.34 - 2, h - 19, w * 0.34 + 6.6, h - 23, w * 0.34 + 15, h - 19], '#a87b54');
        }
      },
      dir * 0.14,
    );
  }
  function lilong() {
    for (let y = 596; y < 1090; y += 25) {
      const s = 0.68 + (y - 596) * 0.00086;
      for (let x = -35; x < 286; ) {
        const w = r(33, 72);
        laneHouse(x, y + r(-10, 9), w, 53, pick([-1, 1]), s);
        x += s * w * r(0.81, 0.98);
      }
      for (let x = 776; x < 903; x += 36) laneHouse(x, y + r(-10, 9), 52, 55, 1, s);
      if (r() < 0.66) planeTree(r(-2, 228), y + 17, r(0.44, 1.1));
    }
  }
  function roofGarden(rim) {
    const outline = [248, rim(248), 256, 269, 436, 220, 721, 237, 832, 257, 850, rim(850)];
    for (let x = 850; x >= 248; x -= 2) outline.push(x, rim(x));
    poly(outline, '#2b4055', 1);
    for (let j = 0; j < 7; j++) {
      const y = 234 + j * 8.6;
      line([430 - j * 10, y, 677 + j * 18, y + 12], '#182d45', 0.72);
    }
    // A small windowed lantern and stepped copper crown on the roof.
    at(607, 258, 1, () => {
      rect(-83, -43, 167, 43, '#12314b', 0.83);
      rect(-60, -53, 121, 13, '#1b4352', 0.76);
      rect(-43, -62, 86, 13, '#254656', 0.81);
      for (let i = 0; i < 4; i++) {
        const half = 43 - 6 * i;
        rect(-half, -65 - i * 6, 2 * half, 6.58, '#224055', 0.73);
        rect(-half, -63.76 - i * 6, 2 * half, 0.9, gold);
      }
      for (const x of [-13, -6.5, 0, 6.5, 13]) {
        const h = 104 - Math.abs(x) * 1.4;
        rect(x - 1.6, -h, 3.2, h - 79, '#886949', 0.58);
        rect(x - 0.47, -h, 1.07, h - 79, gold);
      }
      line([0, -104, 0, -123], ink, 1);
      oval(0, -123, 1.1, 1.24, pink);
      for (const [v, half] of [
        [-60, 43],
        [-51, 60],
        [-41, 83],
      ])
        rect(-half, v, half * 2, 1, gold);
      strip(-79, 80, () => -3, 32, ['tea', 'books'], ['#ffc651', '#70a69f', '#ffe296'], { scale: 0.82 });
      rect(-84, -38, 169, 2, gold, 0.8);
      for (let x = -81; x < 85; x += 39.8) {
        rect(x, -45, 3.2, 44, '#c79e5d', 0.76);
        rect(x + 0.89, -44, 0.65, 39, '#ffea9b');
      }
      rect(-89, -2, 178, 5.2, night, 0.76);
    });
    // The roof cafe occupies three depths, from the parapet to the open rail.
    for (let i = 0; i < 7; i++) {
      const x = 369 + i * 21;
      rect(x, 267 - i, 17, 5, '#1d3642', 0.61);
      pot(x + 6, 268 - i, r(15, 24));
    }
    for (let x = 340; x < 500; x += 23) table(x, 276 + r(-3, 3), 21, 'tea');
    for (let x = 441; x < 749; x += 24) table(x, 287 + r(-3, 3), 22, 'dumplings');
    crowd(389, 278, 134, 0.72, 8, 'stand');
    crowd(668, 274, 99, 0.62, 10, 'stand');
    for (const [x, y, shade] of [
      [381, 269, '#b03630'],
      [451, 272, '#c93c2a'],
      [747, 270, '#1c726b'],
    ]) {
      rect(x - 0.54, y - 18, 1.12, 19, '#f4c77b', 0.32);
      for (let k = 0; k < 6; k++) {
        const start = x - 20 + k * 6.7;
        poly([x, y - 25, start, y - 18, start + 6.8, y - 18], k % 2 ? shade : '#ecb769', 0.44);
      }
      rect(x - 20, y - 18, 40, 2.8, shade, 0.44);
      table(x - 9, y, 19, 'tea');
    }
    for (let u = 302; u < 802; u += r(27, 61)) {
      const y = rim(u) - r(12, 23);
      if (r() < 0.38) pot(u, y, r(14, 23));
      else table(u, y, r(19, 28), 'tea');
    }
    for (let u = 264; u < 834; u += 16) {
      const v = rim(u);
      if (r() < 0.17) pot(u, v - 1, r(11, 21));
      else crowd(u, v - 1, 16, 0.65, 8, 'stand');
    }
    for (let x = 249; x < 850; x += 4) {
      line([x, rim(x) - 9, x, rim(x)]);
      line([x, rim(x) - 9, x + 4, rim(x + 4) - 9], ink, 0.77);
    }
    for (const [left, right] of [
      [300, 476],
      [674, 821],
    ]) {
      const wire = [];
      for (let u = 0; u <= 22; u++) {
        const t = u / 22,
          x = left + (right - left) * t;
        const y = rim(x) - 39 + Math.sin(t * Math.PI * 2) ** 2 * 8.4;
        if (u % 11 === 0) line([x, y - 1, x, rim(x) - 1], ink, 1.36);
        wire.push(x, y);
        if (u % 2 === 0) {
          oval(x, y + 1.24, 1.31, 1.48, gold, 0.27);
          halo(x, y + 1.2, 4, '#ffb440');
        }
      }
      line(wire, ink, 0.68);
    }
  }

  function departmentStore() {
    const corner = 630;
    const edge = (x, i) => {
      const d = x - corner,
        k = i / 14;
      return 328 + i * 53.1 - (Math.hypot(d, 55) - 55) * (0.167 + 0.057 * k) - d * (0.04 + 0.016 * k);
    };
    const left = 248,
      right = 850;
    const roof = (x) => edge(x, 0) - 16;
    roofGarden(roof);
    band(left - 1, right + 1, roof, 17, '#123245', '#597583');
    for (let floor = 0; floor < 14; floor++) {
      randomSeed(34210 + floor);
      const base = (x) => edge(x, floor + 1) - 14;
      const expanded = floor >= 9;
      const start = expanded ? 209 : left;
      const end = expanded ? 865 : right;
      if (floor === 9) {
        const rim = (x) => edge(x, floor) - 4;
        band(start, left, rim, 5, '#194351', '#d3aa61');
        band(right, end, rim, 5, '#194351', '#d3aa61');
        crowd(start + 1, rim(start) - 1, 38, 0.8, 8, 'stand');
        pot(start + 3, rim(start) - 1, 23);
      }
      const palette = floor % 5 === 1 ? ['#ffda51', '#fff0c4', '#ffc22e', '#ffdc8c'] : interiorLight;
      const activity =
        floor === 2 || floor === 8
          ? ['books', 'books', 'tea']
          : floor === 5 || floor === 12
            ? ['dumplings', 'tea', 'hotpot']
            : uses;
      strip(start, end, base, 40.3, activity, palette, {
        post: floor % 3 === 0 ? 8.1 : 12.6,
        railHeight: floor % 3 === 1 ? 9 : 0,
      });
      const dark = pick(['#132836', '#183346', '#162f3c', '#132d3a']);
      band(start - 1.43, end + 1.46, base, 14.3, dark, '#5a7782');
      const litEdge = [];
      for (let u = start; u <= end; u += 3.71) litEdge.push(u, base(u) + 4.4);
      line(litEdge, [0, 5, 8, 12, 13].includes(floor) ? '#f1b752' : '#2a4d61', floor === 8 ? 1.92 : 0.96);
      if (floor === 3 || floor === 8 || floor === 12) {
        for (let u = start + 14; u < end; u += r(56, 94)) pot(u, base(u) - 0.3, r(10, 17));
      }
      if (floor === 5 || floor === 11) {
        for (let u = start + 9; u < end; u += 32) lantern(u, base(u) - 32, 0.89);
      }
    }
    // A double-sided enamel sign in relief against the corner bays.
    function blade(x, y, name, color) {
      const length = name.length * 22.4 + 15;
      for (const v of [10, length - 10]) rect(x - 4, y + v, 40, 3.42, ink, 0.6);
      poly([x - 6, y + 5, x, y, x, y + length, x - 6, y + length + 5], '#162431', 0.91);
      rect(x, y, 27, length, color, 1);
      rect(x + 2, y + 2, 23, length - 4, '#481d28', 0.7);
      rect(x + 2.97, y + 3, 21.24, length - 6, color, 0.5);
      for (const u of [1.75, 25.25])
        for (let v = 4; v < length; v += 4) oval(x + u, y + v, 0.72, 0.75, '#ffda85');
      lettering(name, x + 13.45, y + length * 0.5 + 1, 17.65, '#fce7b0', true);
    }
    blade(231, 625, '江畔百货', '#bf262d');
    blade(197, 918, '生煎馒头', '#045763');
    const base = (x) => edge(x, 14) + 59;
    strip(208, 865, base, 60, ['tea', 'dumplings', 'books'], ['#ffe28d', '#ffc046', '#b8d7c7'], {
      post: 11,
      scale: 1.32,
    });
    for (let u = 214; u < 865; u += 42) {
      rect(u, base(u) - 58, 4.2, 58, '#1d3743', 0.78);
      rect(u + 1, base(u) - 58, 0.88, 58, '#bd9961');
    }
    for (const [left, right, name, color] of [
      [214, 361, '上海西点', '#923134'],
      [384, 548, '浦江书店', '#125653'],
      [681, 852, '鲜肉小笼', '#aa2e24'],
    ]) {
      band(left, right, (x) => base(x) - 58, 14.83, color, gold);
      const chars = [...name];
      for (let i = 0; i < chars.length; i++) {
        const u = (left + right) / 2 + (i - (chars.length - 1) / 2) * 13.4;
        lettering(chars[i], u, base(u) - 50, 10.58, ivory);
      }
    }
    band(551, 677, (x) => base(x) - 41, 11.7, '#173341', '#e0b55e');
    for (let u = 214; u < 860; u += 18) crowd(u, base(u) + r(0, 10), 18, 1.13, 7.6);
  }

  function taxi(x, y, s, color) {
    at(
      x,
      y,
      s,
      () => {
        oval(0, 0, 29, 3, '#0b1827');
        poly([-29, -9, -17, -12, -10, -20, 9, -20, 18, -12, 29, -9, 30, -3, -28, -3], color, 0.92);
        poly([-14, -12, -9, -18.81, 7.2, -18.81, 15, -12], '#18394f', 0.64);
        line([0, -19, 0, -10], color, 1.7);
        rect(-4, -22, 8, 2.5, '#c7f1ce', 0.58);
        rect(-27, -11, 53, 2.2, '#e5e7cb', 0.37);
        for (const u of [-17, 18]) {
          oval(u, -3, 4.42, 4.36, ink, 0.36);
          oval(u, -3, 2.2, 2.2, '#6d8494', 0.44);
        }
        rect(25, -9, 4, 2.8, '#ffe679', 0.35);
        halo(31, -8, 6, '#ffe676');
        rect(-28.44, -8, 3, 2.6, '#f13637', 0.4);
      },
      0.064,
    );
  }
  function streetLights(x, y) {
    at(x, y, 1, () => {
      rect(-1.3, -41, 2.6, 41, '#1a3041', 0.68);
      rect(-2.35, -4, 4.7, 4.2, ink);
      for (const dir of [-1, 1]) {
        line([0, -34, dir * 3, -39, dir * 9, -39, dir * 9, -37], ink, 1.43);
        oval(dir * 9, -36.38, 2, 2.67, '#ffe0a0', 0.71);
        halo(dir * 9, -36.38, 8.2, '#ffbc59');
      }
    });
  }
  function avenue() {
    // The street wraps around the entrance below the last display window.
    rect(0, 1008, 900, 215, '#344254');
    for (let i = 0; i < 890; i++) {
      const x = r(900),
        y = r(1009, 1200);
      line([x, y, x + r(2, 21), y + 0.86], pick(['#121e344f', '#b7dddb35', '#ebb36143']), r(0.34, 1.08));
    }
    poly([-10, 1044, 330, 1094, 630, 1158, 895, 1096, 911, 1039, 894, 1009, -11, 974], '#63717b', 0.65);
    line([0, 1044, 330, 1094, 630, 1158, 900, 1096], '#d0b491', 1.61);
    for (let u = -8; u < 900; u += 28) {
      const v = u < 330 ? 1068 + u * 0.158 : u < 630 ? 1120 + (u - 330) * 0.209 : 1181 - (u - 630) * 0.234;
      line([u, v, u + 16, v + (u < 628 ? 2.9 : -3.71)], '#c9b896', 1.37);
    }
    for (let i = 0; i < 14; i++) {
      const u = 262 - i * 5,
        v = 1088 + 7.7 * i;
      poly([u, v, u + 56, v + 9, u + 53, v + 13, u - 3, v + 4], '#d6c9aa', 0.36);
    }
    taxi(91, 1086, 0.97, '#40a6aa');
    taxi(413, 1131, 1.08, '#ce5241');
    taxi(541, 1184, 0.97, '#679ebe');
    taxi(866, 1149, 1.2, '#d4942b');
    for (const [u, v] of [
      [135, 1094],
      [322, 1119],
      [365, 1109],
      [688, 1162],
      [729, 1158],
      [766, 1148],
    ])
      bicycle(u, v, r(0.91, 1.24), pick([-1, 1]));
    for (let j = 0; j < 15; j++) {
      const u = r(239, 307);
      person(u, r(1089, 1174), r(0.86, 1.2), pick([-1, 1]));
    }
  }

  function pavement() {
    for (let u = 18; u < 900; u += r(5.6, 14)) {
      const v = u < 330 ? 1040 + u * 0.157 : u < 630 ? 1092 + (u - 330) * 0.208 : 1154 - (u - 630) * 0.22;
      person(u, v - r(1, 9), r(0.82, 1.19), pick([-1, 1]));
    }
    for (const [u, v] of [
      [77, 1051],
      [198, 1066],
      [423, 1110],
      [803, 1112],
      [889, 1099],
    ])
      planeTree(u, v, r(1.08, 1.49));
    for (const [u, v] of [
      [32, 1049],
      [167, 1066],
      [366, 1101],
      [517, 1131],
      [745, 1133],
      [858, 1110],
    ])
      streetLights(u, v);
    for (let j = 0; j < 8; j++) bicycle(563 + j * 9, 1141 + j * 1.73, 0.84, 1, false);
    for (const [u, v] of [
      [0, 1135],
      [128, 1194],
      [825, 1215],
    ]) {
      laneHouse(u - 51, v, 134, 105, -1, 1.31);
      planeTree(u + 16, v + 25, 1.4);
    }
  }

  nightSky();
  pudong();
  huangpu();
  embankment();
  bank(774, 519, 153, 8, true);
  customsHouse();
  randomSeed(85515);
  lilong();
  avenue();
  street(
    -14,
    1023,
    241,
    0.139,
    1.12,
    [
      ['沪上面馆', 'dumplings', '#852a2b', 0.35],
      ['修表', 'office', '#165964', 0.26],
      ['弄堂小菜', 'tea', '#9f4327', 0.39],
    ],
    '#563a37',
  );
  randomSeed(26277);
  departmentStore();
  pavement();
}
