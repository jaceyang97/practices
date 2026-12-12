/**
 * Title: Tribute to Richard Nadler: How life looks now — Beijing
 * Winter in the lanes around the Drum Tower. A stepped book market,
 * seen through its winter gardens, with the modern skyline beyond.
 */
function setup() {
  noLoop();
  pixelDensity(1);
  createCanvas(2700, 3600);
  window.__ARTWORK_READY__ = false;
  const studio = document.createElement('script');
  studio.src = '/city-life.js';
  studio.onload = () => {
    beijing(streetLife(drawingContext, 41227, true));
    window.__ARTWORK_READY__ = true;
  };
  document.head.appendChild(studio);
}

function beijing({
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
}) {
  const snow = '#f1ebe0',
    blueSnow = '#c6d3d8',
    slate = '#3b4b60',
    red = '#af2c1f';
  const gilt = '#edb04b',
    pine = '#15534c',
    coal = '#242c39';
  const masonry = ['#817976', '#65626a', '#5d6571', '#70787b', '#898076', '#495667', '#585863', '#596371'];
  const interiors = ['#ffca53', '#acbabe', '#f5e4bc', '#fdebcd', '#f8cc78', '#74a39d', '#ffdb79', '#d58855'];
  const bulbs = ['#ffe599', '#ffcb63', '#f3d597', '#8cabbb', '#cc8c58', '#ee8652'];
  const sunset = '#e73e26';

  function ridge(base, height, color, phase) {
    const contour = [-4, 321];
    for (let x = -4; x < 910; x += r(3, 9)) {
      const waves =
        0.57 * Math.sin(x * 0.018 + phase) +
        0.19 * Math.sin(x * 0.051 + phase) +
        0.07 * Math.cos(0.17 * x) +
        r(-0.08, 0.08);
      contour.push(x, base + waves * height);
    }
    contour.push(910, 321);
    poly(contour, color, 0);
  }

  function sky() {
    rect(0, 0, 900, 1200, slate);
    rect(
      0,
      0,
      900,
      312,
      wash(0, 265, [
        [0, '#7c9db6'],
        [0.31, '#d2c1b0'],
        [0.6, '#ffc689'],
        [0.81, '#ff9959'],
        [1, '#d16d4d'],
      ]),
    );
    for (let j = 0; j < 104; j++) {
      const x = r(-160, 900),
        y = r(14, 194),
        w = r(19, 212);
      const color = pick(['#f8d9b648', '#ffce9a61', '#c3acac57', '#e88e5634']);
      poly([x, y, x + w * 0.26, y - r(0.12, 1.5), x + w, y - 0.52, x + w * 0.54, y + 0.96], color, 0);
    }
    oval(686, 117, 78, 78, sunset);
    for (let j = 0; j < 14; j++) {
      const x = r(512, 723),
        y = r(126, 192);
      line([x, y, x + r(82, 225), y - 0.86], pick(['#ffc68576', '#fff2b54f', '#c34e283c']), r(0.4, 2.3));
    }
    // Pigeons above the roofs.
    for (let j = 0; j < 28; j++) {
      const x = r(342, 616),
        y = 86 + Math.sin(x / 41) * 13 + r(-14, 20);
      const s = r(0.38, 1.18);
      at(x, y, s, () => {
        g.rotate(r(-0.41, 0.4));
        const v = r(-4.2, 1.22);
        poly(
          [-5, v, -2.5, v * 0.43 - 0.84, 0.44, -0.45, 2.5, -2.78, 5, -3, 2.8, -1.5, 0.46, 1.14, -1, 0.41],
          coal,
          0.31,
        );
      });
    }
    ridge(162, 32, '#bb8b7b', 0.9);
    ridge(190, 38, '#937979', 1.47);
    ridge(216, 22, '#726f7a', 3.6);
    ridge(236, 19, '#536475', 0.03);
  }

  function apartment(x, y, w, h, far) {
    const body = pick(['#696e7c', '#8a7d77', '#676b70', '#525b6b', '#7f6a69', '#746566']);
    const pitch = far ? 3.7 : 5.45;
    rect(x, y, w, h, body, 0.51);
    rect(x + w * 0.82, y, w * 0.18, h, '#3740547a');
    for (let u = x + 1.2; u < x + w - 1.6; u += pitch * 0.83) {
      for (let v = y + 2.3; v < y + h; v += pitch) {
        const color = r() < 0.22 ? pick(bulbs) : pick(['#334461', '#2c3c55', '#4d535b', '#35526a']);
        rect(u, v, pitch * 0.53, pitch * 0.43, color);
      }
    }
    rect(x - 1, y - 1, w + 2, 1.5, '#d1c6b6', 0.32);
    if (r() < 0.53) rect(x + 1, y - 3, w * 0.52, 2.4, body, 0.44);
    if (r() < 0.24) line([x + w * 0.69, y, x + w * 0.69, y - r(5, 16)], ink, 0.49);
  }

  function zun(x, bottom, height) {
    // Concave sides and a faceted crown echo the bronze vessel profile.
    const top = bottom - height;
    const half = (t) => 13.4 + Math.pow((t - 0.47) * 2, 2) * 11.8;
    const outer = [],
      back = [];
    for (let i = 0; i <= 74; i++) {
      const t = i / 74,
        w = half(t),
        y = top + height * t;
      outer.push(x - w, y);
      back.unshift(x + w, y);
    }
    poly(outer.concat(back), '#415064', 0.86);
    for (let i = 0; i < 74; i++) {
      const t = i / 74,
        w = half(t),
        y = top + height * t;
      rect(x - w + 0.4, y, w * 0.53, 2.9, '#627384');
      rect(x + w * 0.48, y, w * 0.49, 2.9, i < 5 ? '#ffc792' : '#b4806c');
      line([x - w + 0.48, y, x + w * 0.03, y - 1.1, x + w - 0.45, y], '#213e56', 0.42);
      for (let u = x - w + 1.2; u < x + w - 1; u += 2.6)
        if (r() < 0.3) rect(u, y + 0.32, 1.61, 0.84, pick(['#f1cf95', '#d8935b', '#aab6b9']));
    }
    for (const f of [-0.95, -0.74, -0.49, 0.02, 0.5, 0.73, 0.96]) {
      const rib = [];
      for (let i = 0; i <= 42; i++) {
        const t = i / 42;
        rib.push(x + f * half(t), top + t * height);
      }
      line(rib, f > 0.42 ? '#e6ad7b' : '#253d50', f === 0.02 ? 1.35 : 0.53);
    }
    const w = half(0);
    poly(
      [
        x - w,
        top + 2,
        x - w * 0.59,
        top - 1,
        x,
        top - 2.45,
        x + w * 0.53,
        top - 1,
        x + w,
        top + 2,
        x + w - 0.57,
        top + 8,
        x,
        top + 6.1,
        x - w + 0.65,
        top + 8,
      ],
      '#c88966',
      0.59,
    );
    line([x - w + 0.6, top + 1.8, x, top - 0.98, x + w - 0.6, top + 1.8], '#ffe9aa', 1.12);
    line([x - w + 0.7, top + 7.5, x, top + 6, x + w - 0.7, top + 7.5], gilt, 0.9);
  }

  function cctv(x, y, s) {
    // Interlocking sloped volumes. The opening is left transparent so the
    // distant apartments can be seen through the trussed overhang.
    at(x, y, s, () => {
      function truss(vertices, color) {
        poly(vertices, color, 0.87);
        g.save();
        g.clip();
        for (let v = -119; v <= 0; v += 2.1) line([-15, v, 136, v + 4.7], '#24364785', 0.44);
        for (let i = -122; i < 260; i += 9.2) {
          line([i, 1, i + 98, -128], '#182938', 0.51);
          line([i, 1, i - 91, -128], '#233046', 0.48);
        }
        for (let j = 0; j < 230; j++) rect(r(0, 126), r(-119, 0), r(0.9, 2.3), 0.61, pick(bulbs));
        g.restore();
      }
      truss([53, -82, 76, -70, 83, 0, 116, 0, 97, -86, 72, -100], '#314254');
      truss([6, 0, 23, -83, 53, -100, 85, -75, 55, -77, 42, -68, 37, 0], '#2a384e');
      truss([29, -86, 56, -101, 101, -81, 81, -67, 66, -76, 42, -70], '#252f3b');
      truss([0, 0, 20, -78, 58, -120, 54, -91, 31, -66, 24, 0], '#667a88');
      truss([58, -120, 104, -97, 120, 0, 94, 0, 86, -72, 54, -91], '#455668');
      truss([104, -97, 114, -85, 126, 0, 120, 0], '#b77f68');
      line([58, -120, 104, -97, 114, -85, 126, 0], '#ffbe80', 0.92);
    });
  }

  function skyline() {
    for (let x = -6; x < 907; ) {
      const w = r(7, 22),
        h = r(27, 69);
      apartment(x, 268 - h, w, h, true);
      x += w * r(0.74, 1.04);
    }
    for (const [x, h, w] of [
      [5, 122, 25],
      [78, 68, 32],
      [124, 139, 29],
      [184, 96, 35],
      [238, 80, 18],
      [367, 90, 25],
      [395, 113, 28],
      [463, 77, 24],
      [854, 103, 28],
    ])
      apartment(x, 264 - h, w, h, false);
    zun(158, 257, 206);
    cctv(8, 259, 0.97);
    for (let x = -10; x < 908; ) {
      const w = r(10, 27),
        h = r(24, 54);
      apartment(x, 286 - h, w, h, false);
      x += w * r(0.8, 1.05);
    }
    rect(
      0,
      148,
      900,
      146,
      wash(148, 290, [
        [0, '#d89a7800'],
        [0.9, '#d6997b54'],
        [1, '#d0ab8777'],
      ]),
    );
  }

  // Draw a snowy tiled roof with lifting eaves, then dot in the ridge beasts.
  function eaves(cx, y, width, h, upper = true) {
    const half = width / 2,
      peak = upper ? 0.66 : 0.84;
    const lift = h * (upper ? 0.145 : 0.31);
    const curve = (t) => y - lift * Math.pow(Math.abs(t), 5);
    const crest = (t) => y - h - Math.pow(Math.abs(t), 10) * h * 0.071;
    const roof = [],
      lip = [],
      ridge = [];
    for (let i = 0; i <= 50; i++) {
      const t = i / 25 - 1;
      ridge.push(cx + t * half * peak, crest(t));
      lip.push(cx + t * half, curve(t));
      roof.unshift(cx + t * half, curve(t));
    }
    poly(ridge.concat(roof), '#9eaab0', 0.8);
    for (let i = -half; i <= half; i += 1.94) {
      const t = i / half,
        u = cx + i;
      const a = cx + i * peak;
      line(
        [a, crest(t), a + (u - a) * 0.46, y - h * 0.36, u, curve(t)],
        pick(['#4a5967', '#657281', '#7f868d']),
        0.69,
      );
      line(
        [a + 0.56, crest(t) + 0.6, a + (u - a) * 0.46 + 0.63, y - h * 0.36, u + 0.64, curve(t) - 0.6],
        snow,
        0.62,
      );
    }
    line(ridge, coal, 2.78);
    line(
      ridge.map((v, i) => (i % 2 ? v - 0.81 : v)),
      snow,
      1.53,
    );
    line(
      lip.map((v, i) => (i % 2 ? v + 1.75 : v)),
      coal,
      3.29,
    );
    line(
      lip.map((v, i) => (i % 2 ? v + 0.8 : v)),
      '#3f7b72',
      1.18,
    );
    line(lip, snow, 1.36);
    if (upper)
      for (const side of [-1, 1]) {
        const u = cx + side * half * peak,
          v = crest(1);
        poly(
          [
            u - side * 2,
            v,
            u + side * 3.6,
            v - 5.15,
            u + side * 4.6,
            v - 4,
            u + side * 2.2,
            v + 0.9,
            u,
            v + 0.7,
          ],
          pine,
          0.53,
        );
        oval(u + side * 3.9, v - 5, 1.4, 1.4, '#c98e3e', 0.32);
        for (let j = 1; j < 5; j++) {
          const x = u + side * j * 2.7;
          oval(x, v + j * 2.9, 1.02, 1.86, pine, 0.43, -side * 0.38);
        }
      }
  }
  function arch(x, y, w, h, color) {
    oval(x, y - h + w / 2, w / 2, w / 2, color, 0.68);
    rect(x - w / 2, y - h + w / 2, w, h - w / 2, color);
    line([x - w / 2, y - h + w / 2, x - w / 2, y, x + w / 2, y, x + w / 2, y - h + w / 2]);
  }
  function bellTower(x, y, s) {
    at(x, y, s, () => {
      rect(-54, -90, 108, 92, '#807567', 0.9);
      for (let v = -86; v < 0; v += 4.6) {
        line([-54, v, 54, v], '#44393c88', 0.48);
        for (let u = -52 + r(9); u < 53; u += 10.4) line([u, v, u, v - 4.6], '#44393c66', 0.42);
      }
      for (let u = -51; u < 53; u += 24.4) rect(u, -87, 2.25, 90, '#b4a48c', 0.39);
      arch(0, 0, 32, 59, '#39333b');
      rect(-58, -96, 116, 9, '#bfc2ba', 0.65);
      rect(-45, -142, 90, 46, '#907e65', 0.8);
      for (let p = -1; p <= 1; p++) arch(p * 25, -97, 16, 30, '#201f2a');
      eaves(0, -140, 124, 22, false);
      rect(-40, -171, 80, 11, '#3c4b51', 0.6);
      eaves(0, -169, 113, 31, true);
      rail(-57, -95, 114, 6, 4.4);
      crowd(-44, -95, 83, 0.43, 8);
    });
  }
  function drumTower(x, y, s) {
    at(x, y, s, () => {
      rect(-116, -59, 232, 61, '#9a3827', 0.96);
      poly([116, -59, 130, -67, 130, -6, 116, 2], '#672b29', 0.66);
      for (let v = -52; v < -3; v += 4.6) {
        for (let u = -111; u < 110; u += r(7, 19)) line([u, v, u + r(3, 10), v], '#69332c78', 0.48);
      }
      for (const dx of [-65, 0, 65]) {
        arch(dx, 0, dx === 0 ? 31 : 24, dx === 0 ? 42 : 34, '#4e2725');
        arch(dx + 1, -1, dx === 0 ? 26 : 19, dx === 0 ? 39 : 31, '#211f28');
      }
      rect(-119, -70, 238, 14, pine, 0.8);
      for (let u = -116; u < 118; u += 6.8) {
        rect(u, -68, 4.4, 9, '#29485a', 0.6);
        rect(u + 1.04, -67, 2.7, 2.38, gilt);
      }
      eaves(0, -68, 277, 19, false);
      rect(-105, -131, 210, 47, '#7b2019', 0.74);
      for (let p = -4; p <= 4; p++) {
        const center = 22.2 * p;
        rect(center - 9, -126, 18, 32, p % 3 ? '#371c22' : '#4d2926', 0.6);
        for (let u = -8; u <= 8; u += 3.7)
          rect(center + u, -123, 1.84, 21, p % 3 ? '#a64629' : '#f1a445', 0.22);
        rect(center - 12, -132, 3.6, 42, '#db4026', 0.55);
        rect(center - 12, -119, 0.81, 25, '#ff9856');
        rect(center - 12.8, -127, 5, 2, gilt, 0.33);
      }
      rect(-110, -96, 220, 9, red, 0.77);
      rail(-109, -94, 218, 8, 4);
      for (let u = -106; u < 109; u += 5.5) rect(u, -94, 2.65, 3.35, gilt, 0.34);
      rect(-109, -142, 218, 14, pine, 0.66);
      for (let u = -105; u < 107; u += 6) {
        rect(u, -141, 4, 8.7, '#2f6482', 0.46);
        oval(u + 2, -137, 1.23, 1.25, gilt, 0.27);
      }
      eaves(0, -138, 248, 16, false);
      rect(-96, -168, 192, 16, '#1f4b4b', 0.74);
      for (let x = -93; x < 95; x += 9) rect(x, -164, 2.7, 9.35, red, 0.6);
      eaves(0, -163, 258, 40);
      for (let u = -99; u < 97; u += 21.74) {
        rect(u, -130, 5.56, 2.5, '#eead57', 0.4);
        line([u - 0.76, -132, u + 2.94, -128, u + 6, -132], pine, 1.6);
      }
      rect(-14, -132, 28, 11.8, '#152c35', 0.47);
      lettering('鼓楼', 0, -126, 7.6, '#ffcf6f');
    });
  }

  function bareTree(x, y, scale, fruit = false) {
    at(x, y, scale, () => {
      function branch(u, v, length, angle, depth) {
        const a = angle + r(-0.14, 0.14),
          w = 0.24 + depth * depth * 0.135;
        const midX = u + Math.sin(a) * length * 0.51 + r(-0.07, 0.07) * length;
        const midY = v - Math.cos(a) * length * 0.54;
        const endX = u + Math.sin(a) * length,
          endY = v - Math.cos(a) * length;
        line([u, v, midX, midY, endX, endY], '#24212d', w + 0.23);
        if (depth > 2) {
          line([u + 0.17, v, midX + 0.31, midY, endX, endY], '#725046', w * 0.49);
          if (Math.abs(a) > 0.38)
            line([u, v - w * 0.5, midX, midY - w * 0.49, endX, endY - w * 0.38], snow, w * 0.31);
        }
        if (!depth) {
          if (fruit && r() < 0.35) {
            const radius = r(0.87, 1.78);
            oval(endX, endY + 1.26, radius, radius * 1.12, pick(['#de4617', '#fa7323', '#d33211']), 0.31);
            oval(endX - 0.22, endY + 0.32, 0.46, 0.4, gilt);
          }
          return;
        }
        branch(endX, endY, length * r(0.48, 0.76), angle + r(-0.27, 0.36), depth - 1);
        branch(midX, midY, length * r(0.53, 0.82), angle + pick([-1, 1]) * r(0.39, 1.1), depth - 1);
        if (depth > 1 && r() < 0.4) branch(endX, endY, length * 0.54, angle - r(0.44, 1.21), depth - 1);
      }
      branch(0, 0, 25, r(-0.19, 0.19), 5);
      branch(0, -7, 20, r(0.19, 0.61), 4);
      branch(0, -13, 18, r(-0.9, -0.3), 4);
    });
  }

  function courtyard(x, y, w, s, slope) {
    at(
      x,
      y,
      s,
      () => {
        const roofH = r(10, 18),
          h = r(30, 41),
          wall = pick(masonry);
        poly([w, 0, w + 10, -7, w + 10, h - 5, w, h], coal, 0.6);
        rect(0, 0, w, h, wall, 0.67);
        for (let v = 2; v < h; v += 3.6) {
          line([0, v, w, v], '#24273460', 0.43);
          for (let u = r(2, 8); u < w; u += 8.4) line([u, v - 3.5, u, v], '#24223569', 0.34);
        }
        for (let u = 5; u < w - 9; u += r(13, 17)) {
          const width = r(7.5, 11.2);
          rect(u, 4, width, 12.5, '#562925', 0.63);
          rect(u + 1, 5, width - 2, 10, pick([...bulbs, slate, coal, '#334d61']), 0.47);
          for (let j = 1.9; j < width - 1; j += 2.25) line([u + j, 5, u + j, 15], '#522925', 0.67);
          line([u, 8, u + width, 8], '#522925', 0.63);
          rect(u - 0.62, 16, width + 1.4, 1.5, blueSnow, 0.42);
        }
        if (w > 45 && r() < 0.63) {
          const door = w * r(0.16, 0.58);
          rect(door, 4, 15, h - 4, coal, 0.65);
          rect(door + 1.31, 6, 12.37, h - 6, red, 0.45);
          line([door + 7.32, 5, door + 7.32, h]);
          oval(door + 6.1, 16, 0.67, 0.67, gilt);
          oval(door + 8.75, 16, 0.67, 0.67, gilt);
          if (r() < 0.59) lantern(door + 16, 10, 0.53);
        }
        // Pairs of grey barrel tiles break through the snow along each slope.
        const drift = r() < 0.63;
        poly(
          [-3, 0, 6, -roofH, w + 9, -roofH, w + 2, 0],
          drift ? pick(['#b7c4cb', '#eae2d7', '#bbc5c0']) : '#657582',
          0.7,
        );
        for (let u = -2; u < w + 1; u += 2.72) {
          line([u, 0.22, u + 8.25, -roofH], pick(['#4b5c69', '#657888', '#445161']), r(0.37, 0.96));
          const melt = drift ? r(0.5, 3.1) : r(0.14, 0.9) * roofH;
          line([u + 0.94 + (melt * 8) / roofH, -melt, u + 9, -roofH], snow, drift ? 1.15 : 0.89);
          oval(u, 0.44, 1.17, 0.73, '#425064', 0.31);
        }
        rect(-3, 1.06, w + 6, 1.57, '#253048', 0.51);
        line([-3, 0, w + 2, 0], snow, 1.37);
        rect(5, -roofH - 1.19, w + 5, 2.11, '#626874', 0.63);
        line([5, -roofH - 1.2, w + 10, -roofH - 1.2], snow, 1.62);
        if (r() < 0.39) {
          rect(w - 7, -roofH - 6, 4.53, 9.53, '#6c605e', 0.6);
          rect(w - 8, -roofH - 7.14, 6.6, 1.8, snow, 0.46);
        }
        if (r() < 0.21) {
          line([15, -roofH, 15, -roofH - 13, 21, -roofH - 14], ink, 0.51);
          line([10, -roofH - 11, 17, -roofH - 13], ink, 0.46);
        }
      },
      slope,
    );
  }
  function lanes() {
    rect(0, 276, 900, 924, '#667385');
    let y = 274;
    let towersVisible = false;
    while (y < 1044) {
      if (y > 314 && !towersVisible) {
        bellTower(810, 312, 0.62);
        drumTower(622, 326, 0.84);
        towersVisible = true;
      }
      const scale = 0.39 + (y - 275) * 0.0014;
      let u = -r(20, 85);
      while (u < 920) {
        const w = r(36, 87);
        if (u < 223 || u + w * scale > 391)
          courtyard(u, y + r(-5, 7) * scale, w, scale, pick([-0.13, -0.08, 0.05, 0.15]));
        u += w * scale * r(0.85, 1.04);
      }
      if (y < 379) {
        for (let j = 0; j < 15; j++) bareTree(r(0, 900), y + 7, r(0.26, 0.61), false);
      } else {
        for (let j = 0; j < 4; j++) bareTree(r(494, 933), y + 11, r(0.28, 0.95) * scale, r() < 0.13);
        if (r() < 0.6) bareTree(r(-14, 105), y + 9, 0.7 * scale);
      }
      y += r(18, 26) * scale;
    }
  }

  // A pale cap of snow on a beam of painted timber and brick.
  function lintel(x1, x2, base, h, color) {
    band(x1, x2, base, h, color, '#d5ac87');
    const a = base(x1),
      b = base(x2);
    line([x1 - 1, a - 0.67, x2 + 1, b - 0.67], coal, 2);
    line([x1 - 1, a - 1.39, x2 + 1, b - 1.39], snow, 1.7);
    for (let u = x1; u < x2 - 5; u += r(23, 54)) {
      const length = Math.min(r(3, 12), x2 - u);
      line([u, base(u) - 1.8, u + length, base(u + length) - 1.8], snow, r(1.15, 2.6));
    }
  }
  function lattice(x, y, w, h) {
    rect(x, y, w, h, '#6c2d22', 0.51);
    for (let u = x + 2; u < x + w - 1; u += 3.44) rect(u, y, 1.2, h, '#aa603c', 0.32);
    for (let v = y + 7; v < y + h; v += 7.4) line([x, v, x + w, v], '#391f26', 0.79);
  }

  function garden(x1, x2, base, scale) {
    const slope = (base(x2) - base(x1)) / (x2 - x1);
    at(
      x1,
      base(x1),
      1,
      () => {
        const w = x2 - x1;
        rect(0, -3.5, w, 4.5, '#a19488', 0.59);
        rect(0, -6, w, 3, blueSnow, 0.57);
        rect(0, -6.6, w, 1.7, snow, 0.26);
        for (let p = 3; p < w - 23; p += r(27, 53)) {
          if (r() < 0.52) {
            crowd(p, -2, 20, 0.8 * scale, 7);
          } else {
            const center = p + 10;
            bareTree(center, -5, r(0.4, 0.72) * scale, r() < 0.73);
            rect(p, -7, 20, 6, '#7e5241', 0.43);
            rect(p - 1, -8.1, 22, 1.82, snow, 0.36);
          }
        }
        rail(0, 0, w, 9.6, 5.4);
      },
      slope,
    );
  }

  function winterGarden(x, y, width, h, slope, reverse = false) {
    at(
      x,
      y,
      1,
      () => {
        if (reverse) {
          g.translate(width, 0);
          g.scale(-1, 1);
        }
        // A double-height gallery with an exposed staircase and red lanterns.
        rect(0, -h, width, h, '#1e323e', 0.74);
        for (let start = 4; start < width - 8; start += 12.6) {
          rect(start, -h + 2, 11.2, h - 3, pick(['#244653', '#31545c', '#78422f', '#402b2d']), 0.51);
          for (let v = 9; v < h - 4; v += 11) rect(start, -v, 11, 0.97, '#172e38');
        }
        const count = 26;
        const dx = (width - 19) / count,
          dy = (h - 11) / count;
        poly([5, -1, width - 14, -h + 6, width - 14, -h + 13, 15, -1], '#8a684f', 0.73);
        for (let j = 0; j < count; j++) {
          const u = 5 + j * dx,
            v = -3 - j * dy;
          rect(u, v, dx + 0.2, dy + 0.43, '#bf9470', 0.54);
          if (j % 5 === 1 && j < 19) person(u + 1.6, v, 0.7, 1);
          if (j % 2 === 0) line([u, v, u, v - 7], ink, 0.66);
        }
        line([5, -10, width - 14, -h + 1], ink, 1.03);
        for (let j = 0; j < 6; j++) {
          const u = 8 + j * 11,
            v = -h + 10 + (reverse ? j * 3.64 : (j % 3) * 12);
          line([u, -h, u, v], ink, 0.6);
          lantern(u, v, 0.79);
        }
        lattice(width - 11, -h, 11, h);
        pot(width - 29, -1, 19);
        crowd(width * 0.26, -1, width * 0.55, 0.84, 8);
        rail(0, 0, width, 10, 6.3);
      },
      slope,
    );
  }

  function market() {
    const corner = 245;
    const edge = (x, level) => 300 + level * 52.75 - Math.abs(x - corner) * (x < corner ? 0.147 : 0.096);
    // Each setback makes room for a planted terrace. The opposite sides
    // have distinct rhythms, joined at the central pier.
    const footprint = [
      [137, 464],
      [137, 464],
      [137, 492],
      [85, 546],
      [85, 546],
      [63, 601],
      [63, 601],
      [63, 601],
      [82, 674],
      [82, 674],
      [38, 674],
      [38, 696],
      [38, 696],
      [26, 739],
      [26, 739],
    ];
    const left = (x) => edge(x, 0) - 46;
    poly([137, left(137), 292, left(137) - 29, 464, left(464), 245, left(245)], '#d4d6d4', 0.91);
    garden(137, 245, left, 0.78);
    garden(245, 464, left, 0.88);
    at(307, 209, 0.86, () => {
      rect(-68, -7, 136, 25, '#824432', 0.77);
      strip(-66, 66, () => 16, 22, ['books', 'tea'], ['#f8c467', '#f4cd95'], { scale: 0.6, post: 8 });
      for (let u = -63; u < 70; u += 31.6) rect(u, -6.3, 2.3, 24, red, 0.72);
      for (const u of [-61, 61]) lantern(u, 1, 0.84);
      rect(-71, 16, 142, 3.8, coal, 0.67);
      eaves(0, -6, 170, 23);
    });
    crowd(207, 232, 133, 0.79, 10.1);
    crowd(372, 222, 52, 0.66, 8.5);
    for (let x = 251; x < 402; x += 30) {
      const y = left(x) - 19;
      rect(x, y - 4, 15, 4, coal, 0.45);
      rect(x - 1, y - 5.33, 17, 1.41, snow, 0.28);
    }
    for (let floor = 0; floor < footprint.length; floor++) {
      randomSeed(7122 + floor);
      const [x1, x2] = footprint[floor];
      const base = (x) => edge(x, floor);
      const top = (x) => base(x) - 42.6;
      const prev = floor > 0 ? footprint[floor - 1] : [x1, x2];
      if (x1 < prev[0]) garden(x1, prev[0], top, 1);
      if (x2 > prev[1]) garden(prev[1], x2, top, 0.93);
      const shops =
        floor < 4
          ? ['books', 'office', 'books', 'tea']
          : [5, 8, 9, 12].includes(floor)
            ? ['hotpot', 'hotpot', 'dumplings', 'tea']
            : ['office', 'tea', 'books'];
      const walls = [4, 7, 8, 10, 13].includes(floor)
        ? ['#ffc742', '#ffefbd', '#f8d475', '#f7bc58']
        : interiors;
      const marble = [2, 3, 6, 7, 9, 11, 13].includes(floor);
      const pier = marble ? '#a89382' : '#84382a';
      strip(x1, corner, base, 42.6, shops, interiors, {
        post: 9,
        shadow: '#17283f29',
        railHeight: 9,
        scale: 1.02,
      });
      strip(corner, x2, base, 42.6, shops, walls, {
        post: 14,
        railHeight: floor % 3 === 0 ? 0 : 9.2,
        scale: 1.04,
      });
      for (let u = x1 + 4; u < x2; u += r(75, 119)) {
        if (Math.abs(u - corner) < 12 || u > x2 - 10) continue;
        const w = r(2, 4.5);
        rect(u, top(u), w, 42.9, pier, 0.72);
        rect(u + 0.5, top(u) + 1, 0.83, 41.5, '#efbd7b');
      }
      for (const u of [x1, corner - 2.5, x2 - 4]) rect(u, top(u), 4.6, 43, pier, 0.83);
      if ([2, 5, 7, 8, 12].includes(floor)) {
        const start = pick([x1 + 18, corner + 23, x2 - 166]);
        for (let u = start; u < Math.min(x2 - 3, start + 166); u += 19.8) lantern(u, top(u) + 7.4, 0.84);
      }
      if (floor === 0) {
        lintel(x1 - 1, corner, top, 4, red);
        lintel(corner, x2 + 1, top, 4, red);
      }
      lintel(x1 - 1.3, corner, base, 10.5, marble ? '#827c78' : '#68362e');
      lintel(corner, x2 + 1.3, base, 10.5, marble ? '#b6afa0' : red);
      if (floor === 4) winterGarden(427, base(427), 115, 94.3, -0.096);
      if (floor === 8) winterGarden(82, base(82), 102, 94.3, 0.147, true);
      if (floor === 11) winterGarden(573, base(573), 111, 94.3, -0.096);
      if (floor === 3 || floor === 7 || floor === 10) {
        const start = floor === 3 ? 275 : floor === 7 ? 421 : 313;
        garden(start, start + 155, base, 0.86);
      }
    }
    const y = (x) => edge(x, 14);
    at(
      26,
      y(26) + 61,
      1,
      () => {
        street(
          0,
          0,
          219,
          0,
          1,
          [
            ['胡同食堂', 'dumplings', '#8e241d', 0.57],
            ['茶庄', 'tea', '#20443d', 0.43],
          ],
          '#6b342b',
        );
      },
      0.147,
    );
    street(
      245,
      y(245) + 61,
      494,
      -0.096,
      1,
      [
        ['京味涮肉', 'hotpot', '#8f261d', 0.25],
        ['百花书店', 'books', '#284c45', 0.26],
        ['手工水饺', 'dumplings', '#9b3b20', 0.24],
        ['糖炒栗子', 'tea', '#724a26', 0.25],
      ],
      '#602f22',
    );
  }

  function shopGate(x, y, scale, name) {
    at(x, y, scale, () => {
      rect(-60, -50, 120, 50, '#696569', 0.86);
      for (let v = -47; v < -3; v += 4.55) {
        line([-60, v, 60, v], '#443d488f', 0.45);
        for (let p = -59 + r(13); p < 58; p += 13) line([p, v, p, v + 4.3], '#433b4785', 0.37);
      }
      rect(-31, -50, 62, 50, '#693327', 0.88);
      rect(-24, -46, 48, 45, '#a22a1e', 0.81);
      line([0, -45, 0, -1], ink, 1.8);
      for (const dir of [-1, 1]) {
        rect(dir * 26 - 1.7, -41, 3.4, 34, '#f1351c', 0.45);
        oval(4.24 * dir, -21, 1.58, 2.47, gilt, 0.55);
        for (let i = 0; i < 5; i++)
          for (let j = 0; j < 4; j++) oval((4.2 + j * 5.1) * dir, -39 + i * 7.4, 0.62, 0.62, '#f7bd52', 0.28);
      }
      rect(-37, -54, 74, 9, coal, 0.7);
      rect(-33, -51, 66, 3, pine, 0.43);
      rect(-64, -54, 128, 4, slate, 0.7);
      line([-64, -54, 64, -54], snow, 2.3);
      eaves(0, -53, 96, 18);
      for (const dir of [-1, 1]) lantern(dir * 35, -39, 1.48);
      rect(-12, -52, 24, 8, '#174d50', 0.53);
      lettering(name, 0, -48, 6.14, ivory);
      for (let i = 0; i < 3; i++)
        rect(-31 - i * 2, -4 + i * 2.2, 62 + i * 4, 2.5, i === 0 ? snow : '#807f7e', 0.46);
    });
  }

  function alley() {
    // The perspective of the lane is carried by a pair of tiled courtyard
    // walls. Each bend thickens the strip of snow at the foot of the wall.
    randomSeed(4562);
    const atRoad = (t, side) => [809 - 4 * t + 5 * Math.sin(t * 7.4) + side * (12 + 61 * t), 581 + t * 404];
    const left = [],
      right = [];
    for (let j = 0; j <= 42; j++) {
      left.push(...atRoad(j / 42, -1));
      right.unshift(...atRoad(j / 42, 1));
    }
    poly(left.concat(right), blueSnow, 0.76);
    for (let j = 0; j < 380; j++) {
      const t = r(),
        [x, y] = atRoad(t, r(-0.9, 0.9));
      line(
        [x, y, x + r(-0.7, 1.25), y + r(0.47, 3.59)],
        pick(['#646c7b61', '#fff7eac7', '#99a3ad']),
        r(0.38, 1.16),
      );
    }
    for (const dx of [-0.3, -0.234, 0.32, 0.41]) {
      const track = [];
      for (let i = 0; i <= 36; i++) track.push(...atRoad(i / 36, dx + 0.029 * Math.sin(i * 0.5)));
      line(track, '#7f8c9979', 0.71);
    }
    for (const side of [-1, 1]) {
      for (let j = 0; j < 10; j++) {
        const t = j / 10,
          [x, y] = atRoad(t, side),
          [x2, y2] = atRoad(t + 0.1, side);
        const s = 0.42 + t * 0.82,
          h = 23 * s;
        // The facade returns along the alley. Bits of red gate and trim
        // show between the snow banks and overhanging grey tiles.
        const w = 12 * s,
          extension = side * w;
        poly([x, y, x + extension, y - 3, x2 + extension, y2 - 3, x2, y2], slate, 0.43);
        poly([x, y, x2, y2, x2, y2 - h, x, y - h], pick(masonry), 0.63);
        for (let offset = 4; offset < h; offset += 4) line([x, y - offset, x2, y2 - offset], '#2a39435c', 0.4);
        poly(
          [
            x - 1.26 * side,
            y - h,
            x + extension,
            y - h - 6 * s,
            x2 + extension,
            y2 - h - 6 * s,
            x2 - 1.26 * side,
            y2 - h,
          ],
          pick([blueSnow, '#7f8a98', '#9da7ae']),
          0.62,
        );
        for (let k = 0; k < 14; k++) {
          const u = x + ((x2 - x) * k) / 14,
            v = y + ((y2 - y) * k) / 14;
          line([u, v - h, u + extension, v - h - 6 * s], '#3e4c59', 0.55);
        }
        line([x, y - h - 1, x2, y2 - h - 1], snow, 1.54);
        line([x, y, x2, y2], snow, r(1.9, 3.3));
        if (j % 3 === 1 || (side > 0 && j === 5)) {
          courtyard(x2 + (side < 0 ? -36 : 3) * s, y2 - 16 * s, 35, s, side * 0.03);
          const u = x2 + side * 9 * s;
          rect(u - 4 * s, y2 - 14 * s, 8 * s, 17 * s, red, 0.53);
          line([u, y2 - 14 * s, u, y2 + 3 * s], coal, 0.64);
          lantern(x2 - side * 1.72, y2 - 12 * s, 0.65 * s);
        }
        if ((j + (side > 0 ? 1 : 0)) % 3 === 1) bareTree(x + side * 4, y - 4, r(0.53, 0.89) * s, j % 2 === 0);
      }
    }

    for (let j = 0; j < 62; j++) {
      const t = r(0.014, 0.85),
        [x, y] = atRoad(t, r(-0.79, 0.79));
      const scale = 0.38 + t * 0.69;
      oval(x + 3 * scale, y, 5 * scale, 1.1 * scale, '#66717a77', 0, 0.14);
      person(x, y, scale, pick([-1, 1]));
    }
    for (const t of [0.28, 0.53, 0.75]) {
      const [x, y] = atRoad(t, -0.48);
      bicycle(x, y, 0.38 + t * 0.46, 1);
    }
    for (const t of [0.14, 0.42, 0.72]) {
      const [x1, y] = atRoad(t, -1),
        x2 = atRoad(t, 1)[0],
        h = 20 + 25 * t;
      for (const u of [x1, x2]) rect(u - 1, y - h, 1.9, h, '#3f3938', 0.54);
      const curve = [];
      for (let j = 0; j <= 12; j++) {
        const x = x1 + ((x2 - x1) * j) / 12;
        const v = y - h + 3 + Math.sin((Math.PI * j) / 12) * h * 0.21;
        curve.push(x, v);
        if (j % 3 === 0) lantern(x, v + 6 * t + 0.6, 0.41 + t * 0.49);
      }
      line(curve, coal, 0.56);
    }
    shopGate(808, 583, 0.59, '茶舍');
    shopGate(801, 1012, 1.17, '小院');
    bareTree(869, 1007, 1.77, true);
    for (let i = 0; i < 4; i++) bicycle(858 + i * 11, 1028 + i * 1.83, 0.87, -1, false);
  }
  function candyCart(x, y) {
    at(x, y, 1.23, () => {
      for (const u of [-11, 12]) {
        oval(u, -5, 5.23, 5.23, ink);
        oval(u, -5, 4.27, 4.27, '#8895a2', 0.36);
        line([u, -9, u, -1], ink, 0.61);
        line([u - 4, -5, u + 4, -5], ink, 0.61);
      }
      rect(-15, -17, 30, 11, '#a01d18', 0.65);
      lettering('糖葫芦', 0, -11.4, 5.3, '#ffe4a2');
      rect(-16, -18.5, 32, 2, '#e1b879', 0.63);
      person(-21, -1, 1.1, 1, 'stand');
      for (let j = -4; j <= 4; j++) {
        const u = j * 2.8;
        line([j * 0.6, -18, u, -44], '#674327', 0.55);
        for (let i = 0; i < 5; i++) {
          const cx = u * (1 - i * 0.066),
            cy = -43 + i * 2.57 + Math.abs(j) * 0.77;
          oval(cx, cy, 1.35, 1.47, pick(['#ed351d', '#bd2018', '#cc1916']), 0.35);
          oval(cx - 0.4, cy - 0.5, 0.4, 0.44, '#fff2be');
        }
      }
      poly([-6, -18, -8, -28, 8, -28, 6, -18], '#d1964c', 0.65);
    });
  }

  function square() {
    poly([-10, 1024, 235, 1060, 918, 985, 920, 1200, -10, 1200], '#b9c6cd', 0.68);
    for (let j = 0; j < 1090; j++) {
      const x = r(900),
        y = r(1033, 1203);
      line(
        [x, y, x + r(2, 14), y - 0.52],
        pick(['#fff7eea4', '#f4f4ecbe', '#57637a72', '#40506163']),
        r(0.36, 1.16),
      );
    }
    for (let i = 0; i < 4; i++) {
      const tracks = [];
      for (let u = 0; u < 921; u += 24) tracks.push(u, 1153 + i * 4.4 - u * 0.07 + Math.sin(u * 0.008) * 8);
      line(tracks, '#5b687680', 0.95);
    }
    for (let k = 0; k < 155; k++) {
      const u = r(900),
        v = 1111 - Math.abs(241 - u) * 0.073 + r(-2, 51);
      oval(u, v, 2.24, 0.88, '#6e77836b', 0, r(-1, 1));
    }
  }
  function foreground() {
    randomSeed(17298);
    const pavement = (x) => 1110 - Math.abs(x - 245) * (x < 245 ? 0.14 : 0.096);
    for (let j = 0; j < 108; j++) {
      const u = r(0, 900),
        v = pavement(u) + r(-12, 18);
      oval(u + 4, v, 7.67, 1.35, '#293c4c64', 0, -0.13);
      person(u, v, r(0.8, 1.26), pick([-1, 1]));
    }
    for (let j = 0; j < 12; j++) {
      const u = 418 + j * 9.78;
      bicycle(u, pavement(u) + 6, 0.97, -1, false);
    }
    for (const u of [92, 143, 265, 332, 464, 537, 704, 778, 865])
      bicycle(u, 1151 - u * 0.066 + r(-9, 17), r(0.94, 1.32), pick([-1, 1]));
    bareTree(94, 1093, 1.68, true);
    bareTree(640, 1066, 1.78, true);
    bareTree(901, 1061, 1.1);
    candyCart(731, 1079);
    for (const x of [176, 563, 798]) {
      const y = pavement(x);
      rect(x - 1.78, y - 55, 3.56, 55, coal, 0.51);
      rect(x - 10, y - 53, 20, 1.5, '#642c26', 0.5);
      for (const dir of [-1, 1]) lantern(x + dir * 9, y - 44, 1.12);
    }
    // A blue enamel street plate among the parked bicycles.
    rect(572, 1037, 2.33, 44, ink);
    rect(549, 1035, 50, 13, '#124379', 0.62);
    line([550, 1036, 598, 1036, 598, 1047, 550, 1047, 550, 1036], ivory, 0.61);
    lettering('鼓楼东大街', 574, 1041.6, 6.9, ivory);

    courtyard(-60, 1155, 147, 1.43, 0.126);
    courtyard(95, 1179, 107, 1.72, -0.073);
    courtyard(210, 1208, 119, 1.81, 0.09);
    courtyard(586, 1189, 119, 1.8, -0.11);
    courtyard(755, 1151, 144, 1.56, 0.144);
    bareTree(25, 1185, 1.32);
    bareTree(872, 1170, 1.67, true);
    crowd(372, 1207, 171, 1.41, 9.3);
  }
  sky();
  skyline();
  lanes();
  square();
  alley();
  market();
  foreground();
  // Snow in two scales, leaving the glass and fine inkwork legible.
  for (let i = 0; i < 1900; i++) {
    const radius = r(0.24, 0.91);
    oval(r(900), r(1200), radius, radius * 1.26, '#fff4e5bb');
  }
}
