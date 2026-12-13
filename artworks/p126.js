/**
 * Title: Tribute to Richard Nadler: Collective Pulse
 * Shanghai, Xujiahui. Saturday, 18:47.
 * Third edition. A study of the connections between the street, the atrium and the shops.
 * An imagined cutaway inspired by Richard Nadler’s Collective Pulse. Building
 * references include KPF's Grand Gateway 66 and the Xujiahui skywalk.
 * The store marks, interiors, passers-by and concert are invented.
 * The illustration, including lettering, people and surface, is drawn here.
 * Coordinates on paper are 1200 × 1600. Heights in the building are in metres.
 */
/* global noLoop, pixelDensity, createCanvas, width, height, drawingContext */
function setup() {
  noLoop();
  pixelDensity(1);
  createCanvas(2700, 3600);
  window.__ARTWORK_READY__ = false;
  // Use the same raster surface as the viewer's worker, including for
  // small type and fractional strokes at the edges of the glazing.
  let sheet = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(width, height) : null;
  let context = sheet?.getContext('2d', { willReadFrequently: true });
  if (!context) {
    sheet = document.createElement('canvas');
    sheet.width = width;
    sheet.height = height;
    context = sheet.getContext('2d', { willReadFrequently: true });
  }
  shanghaiSection(context, width, height);
  drawingContext.drawImage(sheet, 0, 0);
  sheet.width = sheet.height = 1;
  window.__ARTWORK_READY__ = true;
}

// The workshop and local viewer share this drawing. Render a region by
// passing its output scale and pixel origin in the full-size sheet.
function shanghaiSection(g, W, H, stage = 'finished', tile = null) {
  const { sin, cos, sqrt, abs, max, min, floor, ceil, round, PI, atan2, hypot } = Math;
  const TAU = 2 * PI,
    ink = '#121826',
    light = '#fff1ce',
    cream = '#f7e6cc';
  const audit = {
    suites: [],
    vehicles: [],
    displays: [],
    seating: [],
    districts: [],
    roadItems: [],
    signs: [],
    figures: [],
    people: [],
    seats: [],
    groups: [],
    steps: [],
    shops: [],
    areas: {},
    props: [],
    errors: [],
    skipped: 0,
  };
  const scale = tile?.scale ?? W / 1200,
    ox = tile?.x ?? 0,
    oy = tile?.y ?? 0;
  const mass = stage === 'mass',
    section = stage === 'section',
    empty = stage === 'rooms',
    fine = !mass && !section;
  let state = 81957;
  const setSeed = (n) => {
    state = n >>> 0;
  };
  const roll = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const rand = (a = 1, b) => (b === undefined ? roll() * a : a + roll() * (b - a));
  const int = (a, b) => floor(rand(a, b));
  const pick = (list) => list[floor(rand(list.length))];
  const odds = (p) => roll() < p;
  const seeded = (key, draw) => {
    const saved = state;
    setSeed(Math.imul(15485863, key) + 277157);
    roll();
    roll();
    const result = draw();
    state = saved;
    return result;
  };
  const mix = (a, b, t) => a + (b - a) * t;
  const bound = (x, l = 0, h = 1) => max(l, min(h, x));
  const sum = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const mul = (p, a) => [p[0] * a, p[1] * a];
  const move = (p, x, y) => [p[0] + x, p[1] + y];
  const lerpPt = (a, b, q) => [mix(a[0], b[0], q), mix(a[1], b[1], q)];
  const distance = (p, q) => hypot(q[0] - p[0], q[1] - p[1]);
  const angle = (p, q) => atan2(q[1] - p[1], q[0] - p[0]);
  const points = (a, b, fn, step = 5) => {
    const n = max(1, ceil(abs(b - a) / step)),
      out = [];
    for (let i = 0; i <= n; i++) out.push(fn(mix(a, b, i / n), i));
    return out;
  };
  function shade(c, t) {
    if (typeof c !== 'string' || c[0] !== '#' || c.length !== 7) return c;
    const n = parseInt(c.slice(1), 16),
      f = (v) => round(mix(v, t > 0 ? 255 : 0, min(1, abs(t))));
    return (
      '#' +
      ((1 << 24) + (f(n >> 16) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1)
    );
  }
  function local(x, y, s, draw, ys = s, rot = 0) {
    g.save();
    g.translate(x, y);
    if (rot) g.rotate(rot);
    g.scale(s, ys);
    draw();
    g.restore();
  }
  function alpha(a, draw) {
    g.save();
    g.globalAlpha *= a;
    draw();
    g.restore();
  }
  function paint(p, c, w = 0, k = ink) {
    if (c) {
      g.fillStyle = c;
      g.fill(p);
    }
    if (w > 0) {
      g.strokeStyle = k;
      g.lineWidth = w;
      g.stroke(p);
    }
  }
  function path(a, close = true) {
    if (typeof a === 'string') return new Path2D(a);
    const p = new Path2D();
    p.moveTo(...a[0]);
    for (let i = 1; i < a.length; i++) p.lineTo(...a[i]);
    if (close) p.closePath();
    return p;
  }
  const line = (a, c = ink, w = 0.78) => paint(path(a, false), null, w, c);
  const poly = (a, c, w = 0, k = ink) => paint(path(a), c, w, k);
  function rect(x, y, w, h, c, lw = 0, k = ink) {
    if (c) {
      g.fillStyle = c;
      g.fillRect(x, y, w, h);
    }
    if (lw > 0) {
      g.strokeStyle = k;
      g.lineWidth = lw;
      g.strokeRect(x, y, w, h);
    }
  }
  function box(x, y, w, h, r, c, lw = 0, k = ink) {
    const p = new Path2D();
    p.roundRect(x, y, w, h, r);
    paint(p, c, lw, k);
  }
  function oval(x, y, w, h, c, lw = 0, k = ink, a = 0) {
    const p = new Path2D();
    p.ellipse(x, y, w, h, a, 0, TAU);
    paint(p, c, lw, k);
  }
  function clip(shape, draw) {
    g.save();
    g.clip(shape instanceof Path2D ? shape : path(shape));
    draw();
    g.restore();
  }
  function wash(x1, y1, x2, y2, ...stops) {
    const c = g.createLinearGradient(x1, y1, x2, y2);
    stops.forEach((s, i) => c.addColorStop(i / (stops.length - 1), s));
    return c;
  }
  function glow(x, y, r, c, a = 0.53) {
    const h = g.createRadialGradient(x, y, 0, x, y, r);
    h.addColorStop(0, c);
    h.addColorStop(1, c + '00');
    alpha(a, () => rect(x - r, y - r, 2 * r, 2 * r, h));
  }
  function label(
    text,
    x,
    y,
    h,
    c,
    font = 'Arial',
    weight = 'normal',
    align = 'center',
    maxWidth = 1200
  ) {
    g.save();
    g.font = weight + ' ' + h + 'px "' + font + '","Microsoft YaHei",sans-serif';
    g.fillStyle = c;
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.fillText(text, x, y, maxWidth);
    g.restore();
  }
  function rod(a, b, c, w, lw = 0.6) {
    line([a, b], ink, w + lw * 2);
    line([a, b], c, w);
  }
  function ribbon(p, q, c, lw = 0, k = ink) {
    poly([...p, ...q.slice().reverse()], c, lw, k);
  }
  function trace(start, segments, close = false) {
    const p = new Path2D();
    p.moveTo(...start);
    for (const s of segments)
      if (s.length === 2) p.lineTo(...s);
      else if (s.length === 4) p.quadraticCurveTo(...s);
      else p.bezierCurveTo(...s);
    if (close) p.closePath();
    return p;
  }

  function normal(p, q) {
    const a = angle(p, q);
    return [-sin(a), cos(a)];
  }
  function joint(p, q, r, a, b, c, color, w = 1.19) {
    const m = normal(p, q),
      n = normal(q, r);
    const s = mul(sum(m, n), 0.5);
    const k = bound(1 / (s[0] * s[0] + s[1] * s[1] + 0.02), 1, 1.85);
    function side(v) {
      return [
        sum(p, mul(m, a * v)),
        sum(q, mul(m, b * v)),
        sum(q, mul(s, k * b * v)),
        sum(q, mul(n, b * v)),
        sum(r, mul(n, c * v)),
      ];
    }
    const [a0, b0, c0, d0, e0] = side(1),
      [a1, b1, c1, d1, e1] = side(-1);
    const l = lerpPt(a0, b0, 0.77),
      j = lerpPt(e0, d0, 0.75);
    const l1 = lerpPt(a1, b1, 0.77),
      j1 = lerpPt(e1, d1, 0.75);
    const P = new Path2D();
    P.moveTo(...a0);
    P.lineTo(...l);
    P.quadraticCurveTo(...c0, ...j);
    P.lineTo(...e0);
    P.lineTo(...e1);
    P.lineTo(...j1);
    P.quadraticCurveTo(...c1, ...l1);
    P.lineTo(...a1);
    P.quadraticCurveTo(...move(p, (m[0] + m[1]) * -a * 0.21, -a * 1.66), ...a0);
    P.closePath();
    paint(P, color, w);
    return P;
  }
  function footwear(ankle, theta, c, across, sneaker) {
    const shoe = across ? -0.2 : 0;
    local(
      ...ankle,
      across ? 0.78 : 1,
      () => {
        const ground = theta === 0 ? 3.91 : 3.6;
        const shape = trace(
          [-3.07, -1.7],
          [
            [0.82, -1.4],
            [2.21, -2.69],
            [3.61, 0.2, 6.61, 0.94],
            [8.48, 1.08, 8.61, ground - 0.34],
            [7.2, ground],
            [-2.94, ground],
            [-3.32, 0.23, -3.07, -1.7],
          ],
          true
        );
        paint(shape, c, 1.05);
        if (sneaker) {
          line(
            [
              [-2.78, ground - 0.91],
              [4.78, ground - 0.79],
              [7.82, ground - 1.14],
            ],
            '#fff1d8',
            1.16
          );
          line(
            [
              [1.8, 0.63],
              [3.21, -0.5],
              [3.13, 0.34],
              [4.12, -0.2],
            ],
            ink,
            0.53
          );
        } else
          line(
            [
              [-2.33, ground - 0.69],
              [-0.65, ground - 0.65],
              [0.03, ground - 1.21],
              [4.22, ground - 0.6],
            ],
            '#110e19',
            0.77
          );
      },
      1,
      theta + (theta ? shoe * 0.27 : 0)
    );
  }
  function humanLeg(ctx, far) {
    const { pelvis, pose, style: S, depth, sit } = ctx;
    const L = pose[far ? 4 : 5],
      knee = [L[0], L[1]],
      ankle = [L[2], L[3]];
    const hip = move(pelvis, (far ? 1 : -1) * (5.3 - depth * 3.17) * S.broad, far ? -0.47 : 0);
    if (S.perch) {
      // Only the upper legs go behind the adult's shoulders.
      rod(hip, knee, '#d93429', 8.76, 1.01);
      return;
    }
    const bare = S.skirt || S.shorts;
    const cloth = far ? shade(S.pants, -0.215) : S.pants,
      skin = far ? shade(S.skin, -0.18) : S.skin;
    const slim = S.slender && !S.wide;
    const r1 = (slim ? 4.46 : 5.59) * S.broad;
    const r2 = (bare ? 2.56 : slim ? 3.31 : S.wide ? 5.57 : 4.26) * S.fullness;
    const r3 = bare ? 1.64 : S.wide ? 5.63 : slim ? 2.52 : 3.29;
    const hem = lerpPt(knee, ankle, bare ? 1 : S.wide ? 0.993 : S.slender ? 0.875 : 0.956);
    if (S.back && depth < 0.36 && ctx.face && !S.higherFoot && !S.crossing) {
      local(
        ...ankle,
        1,
        () => {
          box(-3.31, -2.33, 6.67, 6.04, 1.61, far ? shade(S.shoes, -0.11) : S.shoes, 1.02);
          line(
            [
              [-2.96, 2.54],
              [2.93, 2.54],
            ],
            '#fff6e5',
            1.06
          );
          line(
            [
              [0, -1],
              [0, 1.02],
            ],
            '#00002270',
            0.52
          );
        },
        1,
        L[4] * 0.38
      );
    } else footwear(ankle, L[4], far ? shade(S.shoes, -0.11) : S.shoes, depth < 0.5, true);
    if (!bare) line([lerpPt(knee, ankle, 0.81), ankle], slim ? S.skin : '#363643', 3.46);
    const cut = joint(hip, knee, hem, r1 + 0.4, r2, r3, bare ? skin : cloth, 1.22);
    clip(cut, () => {
      const edge = normal(knee, hem);
      const edgeAt = (p, r) => sum(p, mul(edge, r));
      line(
        [edgeAt(hip, r1 * 0.65), edgeAt(knee, r2 * 0.77), edgeAt(hem, r3 * 0.69)],
        '#19162935',
        bare ? 0.72 : 1.41
      );
      if (!bare) {
        const q = lerpPt(knee, hem, 0.92);
        line([edgeAt(q, -r3), edgeAt(q, r3)], '#1d192778', 0.72);
        if (!S.wide)
          line([edgeAt(knee, r2), edgeAt(move(knee, 0, -1.02), -r2 * 0.16)], '#14162870', 0.84);
        if (sit) line([move(hip, 1, -2), move(knee, 1, -1.6)], '#ffffff34', 0.83);
      }
    });
    if (S.dancing) rainBoot(knee, ankle, L[4], S.shoes, far);
    if (S.shorts) {
      const end = lerpPt(hip, knee, 0.79);
      joint(hip, lerpPt(hip, end, 0.45), end, r1 + 1.19, 5.41, 5.91, cloth);
    }
  }
  function openFingers(p, c, rot, k = 1) {
    local(
      ...p,
      k,
      () => {
        poly(
          'M-1.3 .4 L-2 -2.6 L-2.19 -4.7 Q-2.1 -5.9 -1.46 -5.22 L-1.03 -3.7 L-1.2 -6.1 Q-.8 -6.79 -.41 -6.1 L-.17 -3.71 L-.06 -6.3 Q.34 -7.07 .75 -6.19 L.78 -3.64 L1.21 -5.55 Q1.83 -6.15 2 -5.49 L1.71 -2.15 L2.63 -3.28 Q3.39 -3.47 3.38 -2.73 L1.33 .36 Z',
          c,
          0.58
        );
        paint(trace([1.61, -2.15], [[0.59, -1.85, 0.44, -1.02]]), null, 0.29, '#95553c');
      },
      k,
      rot
    );
  }
  function palm(p, q, c, mode) {
    const theta = angle(p, q);
    local(
      ...q,
      1,
      () => {
        if (mode === 'point' || mode === 'reach')
          poly(
            'M-.83 -1.26 Q.8 -1.86 2.8 -1.26 L6 -1.03 Q6.8 -.22 5.7 .13 L3.82 .45 Q3.61 2.34 1.48 1.73 L-.85 1.28 Z',
            c,
            0.92
          );
        else if (mode === 'grip') {
          poly(
            'M-1 -1.13 Q.87 -2 2.43 -1.79 Q4.16 -1.51 3.61 .82 Q3.03 2.22 .79 1.87 L-.99 1.36Z',
            c,
            0.81
          );
          paint(trace([0.56, -1.31], [[2.82, -0.96, 2.42, 0.31]]), null, 0.49, '#64322c');
        } else {
          poly(
            'M-.88 -1.18 Q.7 -1.43 1.42 -1.33 Q3.29 -2.04 3.12 -.71 Q5.38 -.48 4.66 .79 Q4.24 1.69 2.12 1.58 L-.66 1.24Z',
            c,
            0.83
          );
          line(
            [
              [2.07, -0.25],
              [2.97, -0.64],
            ],
            '#754534',
            0.37
          );
        }
      },
      1,
      theta
    );
  }
  function shoppingBag(q, style, second = false) {
    const x = q[0],
      y = q[1] + 1.28;
    const w = second ? 15.62 : style.tallBag ? 17.32 : 20.38,
      h = second ? 15.46 : style.tallBag ? 23.8 : 17.25;
    const c = second ? '#e5d4b2' : style.bag;
    local(
      x,
      y,
      1,
      () => {
        const a = w / 2;
        paint(
          trace(
            [-4.6, 9.5],
            [
              [-4.41, 2.16, -2.38, 0.16, 0, 0.41],
              [3.31, 0.61, 4.21, 2.32, 4.03, 9.43],
            ]
          ),
          null,
          1.04
        );
        poly(
          [
            [-a, 8.41],
            [a - 2, 9.6],
            [a, h + 9.7],
            [-a - 1.32, h + 8.25],
          ],
          c,
          1.12
        );
        poly(
          [
            [a - 2, 9.6],
            [a + 1.42, 7.51],
            [a + 3.21, h + 7.3],
            [a, h + 9.7],
          ],
          shade(c, -0.23),
          0.95
        );
        line(
          [
            [-a + 0.12, 8.92],
            [a - 2.23, 10.03],
          ],
          '#fff4d699',
          0.74
        );
        paint(trace([-4, 10.11], [[-3.1, -1, 3.56, -1.62, 4.12, 10.11]]), null, 0.81);
        if (!second) {
          const q = style.mark ?? 'A V E N';
          local(
            -0.76,
            9.45 + h * 0.52,
            style.direction,
            () =>
              label(
                q,
                0,
                0,
                3.74,
                parseInt(c.slice(1, 3), 16) > 137 ? '#272735' : cream,
                'Georgia',
                'normal',
                'center',
                w * 0.74
              ),
            1
          );
        }
      },
      1,
      second ? 0.16 : style.sway * 0.094
    );
  }
  function hands(item, ctx, q) {
    const { style: S, mode } = ctx;
    const [x, y] = q;
    if (item === 'bag' || item === 'bags') {
      if (item === 'bags') shoppingBag(move(q, 6.3, -0.7), S, true);
      shoppingBag(q, S);
    } else if (item === 'phone') {
      if (S.landscape) {
        local(
          x + 2.7,
          y,
          1,
          () => {
            box(-4.69, -2.89, 9.28, 5.16, 0.84, ink, 0.68);
            box(-3.91, -2.31, 7.22, 4.04, 0.26, '#70989d');
            oval(3.91, -0.37, 0.36, 0.36, cream);
            line(
              [
                [-3.51, 0.43],
                [-1.48, -0.88],
                [0.73, 0.34],
                [2.22, -0.7],
              ],
              '#f6d398',
              0.57
            );
          },
          1,
          -0.047
        );
        return;
      }
      local(
        x,
        y,
        1,
        () => {
          box(-1.33, -5.77, 3.83, 7.62, 0.66, ink, 0.65);
          box(-0.8, -5.23, 2.83, 5.97, 0.29, '#a9d1d3');
          oval(0.67, 1.15, 0.47, 0.32, light);
        },
        1,
        mode === 'call' ? 0.14 : mode === 'photo' ? 0.09 : 0.41
      );
    } else if (item === 'latte') {
      local(
        x,
        y,
        1,
        () => {
          poly('M-2.3 5.5 L-3.45 -4.13 L3 -4.13 L2.15 5.61Z', cream, 0.98);
          rect(-3.88, -5.36, 7.43, 1.55, ink);
          rect(-2.28, -1.62, 4.5, 3.03, '#a36c46');
        },
        1,
        mode === 'drink' || mode === 'sip' ? -0.65 : -0.08
      );
    } else if (item === 'tray') {
      line(
        [
          [x - 7, y - 0.91],
          [x + 17, y - 0.91],
        ],
        ink,
        2.16
      );
      rect(x - 6.42, y - 2.4, 23.19, 1.18, '#c59a55');
      for (let a of [x - 0.76, x + 9]) {
        box(a - 2.67, y - 7.37, 5.44, 5.16, 1.08, light, 1);
        oval(a, y - 7.28, 2.72, 0.92, '#68412b', 0.67);
      }
    } else if (item === 'book') {
      poly(
        [
          [x - 2, y],
          [x - 6, y - 8],
          [x + 5, y - 6.43],
          [x + 14, y - 11.4],
          [x + 15, y - 2],
          [x + 6, y + 3.19],
        ],
        light,
        1.04
      );
      line(
        [
          [x + 5, y - 6.43],
          [x + 6, y + 3.19],
        ],
        ink,
        0.71
      );
    } else if (item === 'case') {
      box(x - 8, y + 5.31, 16, 12.37, 2.46, S.bag, 1.17);
      line(
        [
          [x - 3.1, y + 5.22],
          [x - 2.43, y + 1],
          [x + 2.63, y + 0.4],
          [x + 3.07, y + 5.1],
        ],
        ink,
        1.01
      );
      line(
        [
          [x - 7.16, y + 9.77],
          [x + 7.11, y + 9.77],
        ],
        ink,
        0.69
      );
      rect(x - 0.85, y + 8.88, 1.78, 2.38, '#cc9e44', 0.41);
    } else if (item === 'gift') {
      local(x, y, 1, () => {
        poly('M-8 -12 L8 -15 L17 -12 L1 -8Z', '#fff3bc', 1);
        poly('M-8 -12 L1 -8 L17 -12 L17 1 L1 4 L-8 1Z', S.bag, 1.37);
        line(
          [
            [1, -8],
            [1, 4],
          ],
          ink,
          0.86
        );
        line(
          [
            [-4, 2],
            [-4, -10],
            [12, -14],
          ],
          '#fff0b6',
          1.9
        );
        line(
          [
            [10, 2],
            [10, -10],
            [0, -13],
          ],
          '#fff0b6',
          1.88
        );
        for (const t of [-1, 1]) oval(5 + t * 2.64, -14, 3.03, 1.48, null, 0.96, '#b93124', -0.56 * t);
      });
    } else if (item === 'roller') {
      for (let m of [-1, 1]) {
        line(
          [
            [x + 3 * m, y],
            [x - 2.3 + m * 3, y + 16],
          ],
          ink,
          1.22
        );
        oval(x - 3 + m * 7, -2.14, 2.06, 2.16, ink);
      }
      line(
        [
          [x - 4, y],
          [x + 4, y],
        ],
        ink,
        1.67
      );
      local(
        x - 3,
        -4.2,
        1,
        () => {
          box(-10, -28, 20, 28, 3.2, S.bag, 1.15);
          for (let t of [-6.5, -3, 1, 5.34])
            line(
              [
                [t, -25],
                [t, -2.21],
              ],
              shade(S.bag, -0.35),
              1.27
            );
          rect(1.22, -24, 5.6, 4.16, light, 0.74);
        },
        1,
        0.036
      );
    } else if (item === 'flowers') {
      local(
        x,
        y,
        1,
        () => {
          const colours = ['#f44630', '#f9c048', '#fffad9', '#ca2e46', '#fe8767'];
          for (let j = 0; j < 10; j++) {
            const a = j * 2.399,
              r = 3.83 * sqrt(j);
            const X = r * cos(a) + 7.8,
              Y = -23 + r * sin(a);
            line(
              [
                [0, 0],
                [X, Y],
              ],
              '#254d3f',
              1.43
            );
            oval(X - 1, Y + 1, 3.09, 5.6, '#39604c', 0.85, ink, a);
            for (let i = 0; i < 5; i++)
              oval(
                X + cos(i * 1.257) * 1.98,
                Y + sin(i * 1.257) * 1.88,
                1.93,
                2.55,
                colours[j % 5],
                0.43,
                ink,
                i * 1.257
              );
            oval(X, Y, 1.22, 1.01, '#f2ad1f', 0.43);
          }
          poly('M-8 -19 L5 -14 L19 -17 L2 2 L1 8 L-6 7 L-4 2 Z', '#edc889', 1.1);
          poly('M-4 2 L9 -18 L19 -17 L2 2Z', '#fff1c5', 0.71);
          line(
            [
              [-4, -1],
              [4, 0.5],
              [7, 5],
            ],
            '#ce3246',
            1.64
          );
        },
        1,
        -0.22
      );
    } else if (item === 'ticket') {
      poly(
        [
          [x - 4, y - 5],
          [x + 6, y - 8],
          [x + 7, y - 2],
          [x - 3, y + 0.96],
        ],
        cream,
        0.87
      );
      line(
        [
          [x + 3, y - 5.83],
          [x + 4, y - 1.13],
        ],
        '#bd432a',
        1
      );
    } else if (item === 'cone') {
      poly(
        [
          [x - 3, y - 6],
          [x + 3, y - 6],
          [x + 0.35, y + 3],
        ],
        '#d68846',
        0.96
      );
      oval(x, y - 7.8, 3.87, 3.18, '#ffe3ca', 0.89);
      oval(x + 0.1, y - 10.4, 3.21, 2.65, '#ea96a3', 0.82);
    } else if (item === 'foldedUmbrella') {
      line(
        [
          [x + 0.21, y],
          [x - 4, y + 38],
        ],
        ink,
        1.21
      );
      poly(
        [
          [x - 1.88, y + 4.2],
          [x + 4.93, y + 6.3],
          [x + 1.4, y + 16],
          [x - 2.96, y + 34],
          [x - 5.12, y + 32],
          [x - 4.71, y + 21],
          [x - 5.45, y + 7],
        ],
        S.bag,
        0.9
      );
      line(
        [
          [x - 5, y + 12],
          [x + 3, y + 13],
        ],
        ink,
        1.24
      );
      line(
        [
          [x - 1, y + 14],
          [x - 3.8, y + 30],
        ],
        shade(S.bag, 0.38),
        0.92
      );
    } else if (item === 'umbrella') {
      line(
        [
          [x, y + 4],
          [x - 0.72, -117.5],
        ],
        ink,
        1.27
      );
      paint(
        trace([x, y + 3], [[x - 1.12, y + 8, x - 4.88, y + 6.21, x - 5.11, y + 4]]),
        null,
        1.39,
        ink
      );
    } else if (item === 'cane') {
      line(
        [
          [x + 1, y + 1.1],
          [x + 2, -1],
        ],
        ink,
        1.61
      );
      line(
        [
          [x - 2, y + 1.43],
          [x + 2, y + 1.13],
        ],
        '#83654d',
        2.18
      );
    }
  }

  function shoulderJoint(pose, style, far) {
    const [pelvis, throat, , depth] = pose;
    const w = (far ? 1 : -1) * (9.37 - depth * 6.31) * style.broad;
    const loaded = far ? style.farItem : style.item;
    const rotation = atan2(throat[0] - pelvis[0], pelvis[1] - throat[1]);
    const drop = 4.41 + (far ? -1.11 : 1.07) * style.sway + (loaded ? 0.92 : 0);
    return move(
      throat,
      w * cos(rotation) - drop * sin(rotation),
      w * sin(rotation) + drop * cos(rotation)
    );
  }
  // Bent sleeves are two overlapping tapered sections. A single miter
  // at an acute elbow forms a spike or an empty triangular hole.
  function armCloth(a, b, c, r, s, t, color, w) {
    const n = normal(a, b),
      m = normal(b, c);
    const stroke = (r, s, t, fill) => {
      const path = new Path2D();
      const disc = (p, r) => {
        path.moveTo(p[0] + r, p[1]);
        path.arc(...p, r, 0, TAU);
      };
      function piece(p, q, k, u, v) {
        path.moveTo(...sum(p, mul(k, -u)));
        path.lineTo(...sum(q, mul(k, -v)));
        path.lineTo(...sum(q, mul(k, v)));
        path.lineTo(...sum(p, mul(k, u)));
        path.closePath();
      }
      disc(a, r);
      disc(b, s);
      piece(a, b, n, r, s);
      piece(b, c, m, s, t);
      g.fillStyle = fill;
      g.fill(path);
      return path;
    };
    stroke(r + w * 0.5, s + w * 0.5, t + w * 0.5, ink);
    const arm = stroke(r - w * 0.5, s - w * 0.5, t - w * 0.5, color);
    line([sum(c, mul(m, -t)), sum(c, mul(m, t))], ink, w);
    const bend = n[0] * m[0] + n[1] * m[1];
    if (bend < 0.22) {
      const sign = Math.sign(n[0] * m[1] - n[1] * m[0]) || 1;
      line(
        [sum(lerpPt(b, c, 0.08), mul(m, s * sign * 0.63)), sum(lerpPt(b, c, 0.58), mul(m, t * sign))],
        ink,
        0.75
      );
    }
    return arm;
  }
  function sleeve(ctx, far) {
    const { pose, style: S, mode } = ctx;
    const [u, v, b, d] = pose[far ? 6 : 7];
    const shoulder = shoulderJoint(pose, S, far);
    const elbow = [u, v],
      wrist = [b, d];
    const fabric = far ? shade(S.shirt, -0.19) : S.shirt;
    const skin = far ? shade(S.skin, -0.11) : S.skin;
    const short = ['tee', 'blouse'].includes(S.style);
    const wide = ['jacket', 'hood', 'coat'].includes(S.style) ? 1.21 : 1;
    const item = far ? S.farItem : S.item;
    const layer = ctx.face ? armCloth : joint;
    const held = ['phone', 'latte', 'cone', 'ticket', 'book', 'tray', 'gift', 'flowers'].includes(item);
    if (item && !held) hands(item, ctx, wrist);
    if (short) {
      layer(lerpPt(shoulder, elbow, 0.43), elbow, wrist, 2.49, 2.2, 1.43, skin, 1);
      const end = lerpPt(shoulder, elbow, 0.71);
      layer(shoulder, lerpPt(shoulder, end, 0.51), end, 3.52, 3.56, 3.91, fabric, 1);
    } else {
      const cuff = lerpPt(elbow, wrist, 0.95);
      const arm = layer(shoulder, elbow, cuff, 3.51 * wide, 3.11 * wide, 2.47 * wide, fabric, 1.11);
      const n = normal(elbow, wrist);
      clip(arm, () => {
        line([move(shoulder, -1, 1), move(elbow, -2, 0), sum(cuff, mul(n, 2.03))], '#0c132635', 1.63);
        const q = lerpPt(elbow, wrist, 0.81);
        line([sum(q, mul(n, -3)), sum(q, mul(n, 3))], '#141c3270', 0.79);
        if (S.pattern === 'stripes' && S.style !== 'coat')
          for (let i = 1; i < 4; i++) {
            const at = lerpPt(shoulder, elbow, i * 0.227);
            line([move(at, -5.83, -0.18), move(at, 5.83, 0.25)], '#fff5d292', 1.1);
          }
      });
    }
    const resting =
      (mode === 'crane' || mode === 'against' || mode === 'ride' || mode === 'rest') &&
      S.hand &&
      (S.hand.side === 'far') === far;
    if (!ctx.face) {
      local(
        ...wrist,
        1,
        () =>
          poly(
            'M-.88 -1.24 Q.85 -1.63 1.97 -1.53 C4.17 -1.62 5.13 .19 3.74 1.35 Q3.12 1.78 1.24 1.57 L-.56 1.26Z',
            skin,
            0.91
          ),
        1,
        angle(elbow, wrist)
      );
      return;
    }
    if (S.carryChild) return;
    if (S.perch) {
      openFingers(wrist, skin, far ? 0.91 : -0.39, 1.14);
      return;
    }
    if (item === 'foldedUmbrella') {
      const [a, b] = wrist;
      paint(
        trace(
          [a - 0.88, b + 6.71],
          [
            [a + 0.91, b + 2.94, a + 2.66, b - 1.44],
            [a + 3.67, b - 3.98, a + 5.42, b - 3.11],
            [a + 6.39, b - 2.11, a + 5.53, b - 0.86],
          ]
        ),
        null,
        1.38
      );
      curledHand([a + 0.08, b + 0.94], skin, 0.48, 1.02);
      return;
    }
    if (S.onLeash && far) {
      curledHand(wrist, skin, 0.33, 1.1);
      return;
    }
    if (S.busGrip && far) {
      curledHand(wrist, skin, -0.26, 1.07);
      return;
    }
    if (S.byWindow && !far) {
      openFingers(wrist, skin, 0.18, 1.3);
      return;
    }
    if (S.music) {
      const n = normal(elbow, wrist);
      const q = lerpPt(elbow, wrist, 0.87);
      line([sum(q, mul(n, -2.26)), sum(q, mul(n, 2.26))], mode === 'violin' ? '#243750' : cream, 1.34);
      return;
    }
    if (resting) {
      oval(...wrist, 2.68, 1.71, skin, 0.84, ink, 0.08);
    } else if (held) {
      const centre = lerpPt(wrist, elbow, -0.093);
      if (mode === 'call') {
        centre[0] = ctx.face.x - 5.33;
        centre[1] = ctx.face.y + 2.39;
      }
      oval(...wrist, 2.36, 1.91, skin, 0.8, ink, angle(elbow, wrist));
      hands(item, ctx, centre);
      const small = item === 'phone' || item === 'latte' || item === 'cone';
      oval(
        centre[0] - (small ? 1.14 : 0.45),
        centre[1] + (small ? 0.21 : 0.33),
        small ? 1.38 : 2.32,
        small ? 1.01 : 1.25,
        skin,
        0.64,
        ink,
        -0.5
      );
    } else if (mode === 'lift') {
      const end = [far ? 12.73 : -12.73, -71.14];
      rod(wrist, end, skin, 2.43, 0.73);
      oval(...end, 1.99, 2.27, skin, 0.81);
    } else
      palm(
        elbow,
        wrist,
        skin,
        item || mode === 'lapel' || mode === 'hip' || mode === 'folded' ? 'grip' : far ? mode : 'relax'
      );
  }
  function skirt(ctx) {
    const { pelvis, pose, style: S, sit, mode } = ctx;
    const hemColor = S.style === 'dress' ? S.shirt : S.pants;
    const [x, y] = pelvis;
    if (sit) {
      const [k, v] = pose[5],
        b = pose[4];
      const end = lerpPt([k, v], [pose[5][2], pose[5][3]], 0.48);
      const c = max(k + 3, b[0] + 4);
      paint(
        trace(
          [x - 7, y - 3],
          [
            [x + 6, y - 8, c, y - 2],
            [c + 2.03, y + 8],
            [end[0] - 6.33, end[1] + 0.36],
            [k - 6, y + 6.8],
            [x - 9, y + 6.7],
            [x - 8, y - 2],
          ],
          true
        ),
        hemColor,
        1.15
      );
      return;
    }
    const trail = ['stride', 'swing', 'hurry', 'skip', 'roll', 'brisk'].includes(mode);
    const length = bound(S.hem, 0.42, 0.98);
    const bottom = y + length * 41.23;
    const right = max(pose[4][0], pose[5][0]) * 0.66 + 7.61;
    const left = min(pose[4][2], pose[5][2]) * 0.61 - 7 - (trail ? 3 : 0);
    const p = trace(
      [x - 7.16, y - 7.6],
      [
        [x + 6.92, y - 7.38],
        [x + 8.16, y - 4, right - 1.4, bottom - 9, right + 1.43, bottom],
        [right * 0.45, bottom + 0.3, 1, bottom + 3.12, -3, bottom + 0.12],
        [left + 4, bottom + 2.12, left, bottom - 1.91],
        [x - 8.1, y + 21, x - 10.26, y + 5.73, x - 7.16, y - 7.6],
      ],
      true
    );
    paint(p, hemColor, 1.27);
    clip(p, () => {
      for (const s of [left + 3.6, left + 8.51, -2.73, 3.13, right - 1.92]) {
        paint(
          trace(
            [x + s * 0.32, y + 1.41],
            [
              [s * 0.53, bottom - 6, s, bottom + 1.36],
              [s + 2.66, bottom + 2],
              [x + s * 0.4, y + 2],
            ],
            true
          ),
          '#10172b39'
        );
      }
      if (S.pattern === 'dots')
        for (let j = 0; j < 24; j++)
          oval(rand(left, right), rand(y - 1, bottom), 0.68, 0.78, '#ffedcb');
    });
  }
  function silhouette(ctx) {
    const { style: S, pelvis: B, throat: N, depth, sit, mode } = ctx;
    const shoulder = (10.4 - 3.63 * depth) * S.broad;
    const hip = (8.84 - depth * 1.59) * S.broad;
    const x = 0,
      y = 0,
      u = 0,
      v = -distance(B, N);
    g.save();
    g.translate(...B);
    g.rotate(atan2(N[0] - B[0], B[1] - N[1]));
    const loose = ['hood', 'coat', 'jacket', 'tee', 'cardigan'].includes(S.style);
    const open = ['coat', 'cardigan', 'jacket'].includes(S.style);
    const L = sit
      ? -0.53
      : mode === 'kneel'
        ? 1.68
        : S.style === 'coat'
          ? 18.1
          : S.style === 'cardigan'
            ? 8.2
            : S.style === 'jacket'
              ? 5.16
              : loose
                ? 3.63
                : -1.56;
    const wind = ['hurry', 'stride', 'swing', 'brisk', 'skip'].includes(mode) ? -L * 0.52 : S.fringe;
    const waist = hip * (loose ? 1.21 : 0.87) * S.fullness;
    const BB = hip + (loose ? 2.61 : 1.12) + L * 0.158 + S.fringe;
    const a = u - shoulder,
      b = u + shoulder;
    const hemL = x - BB + wind,
      hemR = x + BB + wind * 0.21;
    const top = [u - 2.61, v + 0.52];
    const jacket = trace(
      top,
      [
        [a - 0.72, v + 3.12, a + 0.16, v + 6.12],
        [a - 0.57, v + 11, x - waist, y - 9],
        [x - waist - 1.03, y - 5.34, hemL, y + L],
        [x + wind * 0.47, y + L + 1.52, hemR, y + L - 0.51],
        [x + waist, y - 6.41],
        [x + waist, y - 11.41, b + 1.57, v + 11, b, v + 6.03],
        [b - 0.27, v + 1.61, u + 2.8, v + 0.74],
        [u + 0.6, v + 2.1, u - 2.61, v + 0.52],
      ],
      true
    );
    paint(jacket, S.shirt, 1.42);
    clip(jacket, () => {
      const lightSide = [0, v * 0.5];
      paint(
        trace(
          [a, v + 4],
          [
            [a + 3.83, v + 15, x - waist + 1.79, y - 9],
            [hemL + 5, y + L],
            [hemL - 3, y + L + 2],
            [a - 7, v + 12],
          ],
          true
        ),
        '#14162830'
      );
      const seam = x + hip * depth * 0.72;
      if (S.style === 'coat' || S.style === 'hood' || S.style === 'jacket') {
        paint(
          trace(
            [b - 2, v + 3],
            [
              [b - 1, v + 11, x + waist - 2, y - 7],
              [hemR - 1, y + L - 2.3],
            ]
          ),
          null,
          0.89,
          '#fff5da67'
        );
        line(
          [
            [hemL + 3, y + L * 0.29],
            [hemL + 6.71, y - 2],
          ],
          '#0d142985',
          1.04
        );
      }
      if (S.pattern === 'stripes' || S.pattern === 'check') {
        const col = ['#14162848', '#fff1d25c'][S.pattern === 'stripes' ? 1 : 0];
        for (let i = 0; i < 10; i++) {
          const dy = v + 5 + i * 4.63;
          line(
            [
              [a - 16, dy - 1.42],
              [lightSide[0], dy],
              [b + 15, dy + 0.43],
            ],
            col,
            S.pattern === 'check' ? 1.31 : 1.84
          );
        }
        if (S.pattern === 'check')
          for (let i = -3; i <= 3; i++)
            line(
              [
                [u + i * 4.8, v - 1],
                [x + i * 5.11, y + L + 4],
              ],
              col,
              1.28
            );
      } else if (S.pattern === 'dots') {
        for (let j = 0; j < 8; j++)
          for (let i = -2; i <= 2; i++)
            oval(x + i * 5 + (j % 2) * 2.2, v + 4.42 + j * 4.7, 0.72, 0.72, '#fff9dd91');
      }
      if (!S.back && open) {
        poly(
          [
            [u + depth - 2.47, v - 0.49],
            [u + 4.65, v + 1.73],
            [seam + 2.61, y + L + 0.61],
            [seam - 3.01 + wind * 0.39, y + L + 1.44],
            [u + depth * 4.16 - 1.89, v + 13.21],
          ],
          S.under,
          0.76
        );
        if (S.style !== 'cardigan') {
          poly(
            [
              [u - 1.7, v],
              [u - 4.94, v + 6.33],
              [u - 1.81, v + 6.76],
              [u - 3.97, v + 10.04],
              [seam - 1, y - 8.17],
            ],
            shade(S.shirt, 0.14),
            0.77
          );
        }
      }
      if (!S.back && S.style === 'shirt') {
        line(
          [
            [u + depth * 4, v + 3],
            [seam, y - 1],
          ],
          '#12192772',
          0.62
        );
        for (let i = 0; i < 4; i++)
          oval(...lerpPt([u + depth * 4, v + 3], [seam, y - 1], 0.24 + i * 0.19), 0.61, 0.58, ink);
      }
      if (S.style === 'hood') {
        if (!S.back)
          for (let t of [-1, 1])
            line(
              [
                [u + 3 * t, v + 1.16],
                [u + 2.68 * t + depth * 1.69, v + 10],
              ],
              cream,
              0.85
            );
        else
          paint(trace([a + 2, v + 4], [[u, v + 26, b - 2, v + 4]], true), shade(S.shirt, 0.09), 0.86);
      }
      if (S.style === 'dress' || S.belt)
        line(
          [
            [x - 13, y - 6.14],
            [x + 12, y - 6.62],
          ],
          S.belt || shade(S.shirt, -0.34),
          1.89
        );
      if (!sit)
        line(
          [
            [hemL, y + L - 1.52],
            [x + wind * 0.48, y + L - 1.31],
            [hemR, y + L - 2.02],
          ],
          '#251b2e7a',
          0.59
        );
      if (S.back) {
        paint(trace([a + 1, v + 5.3], [[0.76, v + 8.21, b - 0.66, v + 4.98]]), null, 0.71, '#10121d8a');
        line(
          [
            [0, v + 6.96],
            [0, v + 11.38],
          ],
          '#10121d66',
          0.67
        );
      }
      if (S.back && S.style === 'coat')
        line(
          [
            [u, v + 5],
            [x, y + L],
          ],
          '#15192772',
          0.52
        );
    });
    if (S.apron) {
      poly(
        [
          [u - 2.33, v + 5.03],
          [u + 4.21, v + 5.13],
          [x + hip, y - 5],
          [x + hip + 2, y + 11.15],
          [x - 5, y + 10],
          [x - 6, y - 6.32],
        ],
        S.apron,
        1
      );
      line(
        [
          [x - 2, y - 3],
          [x + 5.1, y - 3],
          [x + 4.35, y + 4.38],
          [x - 1.64, y + 4.29],
          [x - 2, y - 3],
        ],
        ink,
        0.71
      );
    }
    g.restore();
    if (S.scarf) {
      const [u, v] = N;
      poly(
        [
          [u - 5, v - 2.26],
          [u + 3, v - 3.09],
          [u + 6, v + 3.62],
          [u + 3.34, v + 5.18],
          [u + 6.56, v + 18],
          [u + 0.17, v + 18.48],
          [u - 1, v + 3.29],
          [u - 6, v + 2.4],
        ],
        S.bag,
        0.97
      );
    }
  }

  // The skull, hair, neck, gaze and the visible side of the jacket use
  // the same view. A profile never receives a full occipital hair shape.
  function identity(S, pose, mode, id) {
    return seeded(personSeed(id, 193), () => {
      const side = pose[3],
        moving = travelling.has(mode);
      const attentive = [
        'phone',
        'text',
        'reading',
        'sitRead',
        'railPhone',
        'write',
        'kneel',
        'kneelTie',
        'shoe',
        'drink',
        'sip',
        'call',
        'carry',
        'photo',
        'selfie',
        'prop',
      ].includes(mode);
      const rear =
        S.back &&
        !S.lookOver &&
        (S.audienceView ||
          S.windowView ||
          (side < 0.49 && !attentive && !['approach', 'downhill'].includes(mode)));
      const over = S.lookOver && !attentive;
      const yaw = bound((S.yaw ?? side) + rand(-0.21, 0.2), 0, 1);
      const view = S.stooping
        ? 'profile'
        : rear
          ? 'rear'
          : S.back || (attentive && side > 0.54) || yaw > 0.7
            ? 'profile'
            : yaw < 0.29
              ? 'front'
              : 'three';
      const flip = over && !S.back && side < 0.66;
      if (S.headphones && view === 'three') S.headphones = false;
      const tilt = bound(pose[2] + S.tilt + rand(-0.05, 0.05), -0.35, 0.56);
      const x = pose[1][0] + (flip ? -0.68 : 0.66) + tilt * 3.4;
      const y = pose[1][1] - (S.child ? 8.94 : 7.62) + abs(tilt) * 1.39;
      const shape = pick(['round', 'oval', 'angular', 'square', 'taper', 'long']);
      const brow = pick(['arch', 'bold', 'level', 'rise', 'thin']);
      const eyes = pick(
        attentive || moving || ['crane', 'look', 'lapel', 'against'].includes(mode)
          ? ['almond', 'round', 'dot', 'almond', 'dot']
          : ['almond', 'round', 'dot', 'line', 'dot', 'soft']
      );
      const mouth = attentive
        ? pick(['calm', 'pressed', 'tiny', 'calm', 'half'])
        : ['gesture', 'sitTalk', 'laugh', 'wave', 'signal'].includes(mode)
          ? pick(['chat', 'laugh', 'smile'])
          : pick(['smile', 'calm', 'pressed', 'tiny', 'half', 'smile', 'calm', 'part']);
      const nose = pick([0.65, 0.99, 1.21, 1.46]);
      const beard = !S.child && !S.slender && odds(0.17) ? pick(['shadow', 'goatee', 'mustache']) : '';
      const detail = S.age ? 'lines' : odds(0.12) ? 'freckles' : odds(0.31) ? 'blush' : '';
      const size = S.child ? 1.36 : (S.age ? 1.12 : 1.085) * rand(0.962, 1.059);
      return {
        view,
        flip,
        tilt,
        x,
        y,
        shape,
        brow,
        eyes,
        mouth: S.smile ?? mouth,
        nose,
        beard,
        detail,
        size,
        width: (shape === 'long' ? 0.92 : shape === 'round' ? 1.074 : 1) * S.jaw,
        eyeGap: rand(1.52, 2.16),
        lip: rand(0.82, 1.37),
        gaze: attentive ? 0.21 : rand(-0.28, 0.32),
        part: pick([0, 1, 2]),
        sweep: rand(-1, 1),
        moving,
      };
    });
  }

  function headStudy(ctx) {
    const { style: S, throat: n, face: F } = ctx;
    const { x, y, size: K, tilt, view, flip, shape } = F;
    const hair = S.hair,
      skin = S.skin,
      trim = shade(hair, 0.23),
      shadow = shade(skin, -0.15);
    const profile = view === 'profile',
      rear = view === 'rear',
      front = view === 'front';
    const cut = S.cut === 'cropped' ? 'crop' : S.cut;
    const loose = ['lob', 'long', 'bob'].includes(cut);
    const length = cut === 'long' ? 15.6 : cut === 'lob' ? 10.23 : 6.28;
    const neck = move(n, 0, 2.11);
    const turn = rear || S.back;
    paint(
      trace(
        move(neck, -2.67, -0.12),
        [
          [x - 2.61, y + 1.14],
          [x + 2.34, y + 1.82],
          move(neck, 2.74, -0.29),
          [neck[0] + 0.8, neck[1] + (turn ? 1.15 : 3.64), neck[0] - 2.67, neck[1] - 0.12],
        ],
        true
      ),
      shadow,
      0.87
    );
    if (!turn && (S.style === 'shirt' || S.style === 'jacket')) {
      const [a, b] = neck;
      poly(
        [
          [a - 3.18, b - 2.34],
          [a + 0.39, b + 1.5],
          [a - 1.93, b + 4.28],
          [a - 5.31, b + 0.92],
        ],
        S.style === 'jacket' ? S.under : shade(S.shirt, 0.21),
        0.71
      );
    }
    local(
      x,
      y,
      (flip ? -K : K) * F.width,
      () => {
        // The rear lock lies behind the cheek and ear. A second, short
        // contour marks the temple rather than filling the visible face.
        const drift = F.moving ? -2.38 : F.sweep * 1.05;
        if (loose) {
          const R = rear ? 6.1 : profile ? -2.32 : -3.07;
          paint(
            trace(
              [-5.84, -2.84],
              [
                [-7.19, 1.37, -5.06, length * 0.61, -7.39 + drift, length - 0.52],
                [-5.01 + drift, length + 0.36, -4.21, length - 0.4],
                [R - 0.26, length + 0.52, R + drift * 0.61, length - 1.05],
                [R - 1.19, 4.3, R + 1.54, 0.81, R - 1.21, -4.12],
                [-0.56, -8.63, -5.84, -2.84],
              ],
              true
            ),
            shade(hair, -0.09),
            0.89
          );
          paint(
            trace([-5.52, 1.13], [[-4.67, length * 0.7, -5.16 + drift, length - 1.02]]),
            null,
            0.48,
            trim
          );
        }
        if (cut === 'pony') {
          const band = front || rear ? -4.02 : -5.17;
          local(
            band,
            -2.13,
            0.95,
            () => {
              const flow = F.moving ? -2 : 0;
              paint(
                trace(
                  [0.41, -0.85],
                  [
                    [-3.32, -4.35, -5.65, -0.3, -5.44, 3.7],
                    [-5.61, 6.04, -6.46 + flow, 9.16, -8.74 + flow, 9.34],
                    [-5.46, 10.19, -2.26, 8.84, -1.71, 5.26],
                    [-1.49, 2.96, -1.94, 0.73, 1, 0.41],
                  ],
                  true
                ),
                hair,
                0.86
              );
              paint(
                trace([-1.92, -1.23], [[-5.38, -0.34, -2.25, 5.34, -5.68 + flow, 7.85]]),
                null,
                0.5,
                trim
              );
              line(
                [
                  [-1.21, -1.81],
                  [-1.98, 1.03],
                ],
                '#eeb143',
                0.96
              );
            },
            0.94,
            F.moving ? 0.39 + F.sweep * 0.19 : 0.12 + F.sweep * 0.21
          );
        }
        if (cut === 'bun') {
          oval(-3.82, -6.01, 3.34, 3.24, hair, 0.93);
          paint(trace([-6.1, -6.5], [[-5.57, -8.49, -3.32, -8.18]]), null, 0.6, trim);
        }
        if (rear) {
          // For a view down the spine show ears, a taper at the nape,
          // crown part and collar. The far cheek follows a slight head turn.
          oval(3.29, 1.43, 2.19, 3.59, skin, 0.78);
          if (!loose) oval(-4.93, 1.34, 1.09, 1.64, skin, 0.65);
          const H = loose ? length : cut === 'fade' ? 3.08 : 4.57;
          const back = trace(
            [-5.81, 0.22],
            [
              [-6.64, -4.01, -4.17, -7.28, -0.66, -7.46],
              [3.86, -7.77, 6.16, -4.48, 5.36, -0.75],
              [4.57, -1.34, 3.93, 0.78],
              [loose ? 4.63 : 3.06, H - 0.55],
              [1.24, H + 0.8, -3.51, H - 0.31],
              [-5.34, 2.16, -5.81, 0.22],
            ],
            true
          );
          paint(back, hair, 0.88);
          if (!loose) oval(4.06, 1.33, 1.04, 1.52, skin, 0.52);
          if (cut === 'fade' || cut === 'crop')
            paint(trace([-4.31, 1.21], [[-1.4, 3.03, 2.73, 1.9]]), null, 0.82, trim);
          if (cut === 'wave')
            for (const [a, b] of [
              [-3, -5.14],
              [0.06, -6.33],
              [3.2, -4.83],
            ])
              oval(a, b, 2.34, 2.25, hair, 0.47);
          if (loose)
            for (const a of [-3, 0.1, 2.37])
              paint(trace([a, -1.12], [[a - 0.41, 3.68, a + drift * 0.3, H - 1.17]]), null, 0.43, trim);
          paint(trace([-4.66, -2.43], [[-4.19, -5.4, -1.25, -5.96]]), null, 0.61, trim);
        } else {
          const [chin, jaw, cy] = {
            round: [2.63, 4.94, 5.86],
            oval: [1.77, 4.39, 6.48],
            square: [2.97, 4.69, 6.24],
            angular: [2.26, 4.23, 6.43],
            long: [1.94, 4.39, 7.13],
            taper: [1.19, 3.96, 6.62],
          }[shape];
          const center = front ? 0 : 1.36;
          const outline = profile
            ? trace(
                [-4.68, -0.7],
                [
                  [-4.77, -7.93, 3.83, -9.05, 5.04, -3.58],
                  [5.18, -0.95],
                  [5.17, -0.16, 5.06 + F.nose, 1.11],
                  [5.04, 1.68],
                  [4.74, 3.14],
                  [4.82, cy - 0.16, 3.21, cy - 0.22],
                  [3.23 - chin, cy - 0.42],
                  [-4.94, 3.13, -4.68, -0.7],
                ],
                true
              )
            : trace(
                [-5.11, -1.97],
                [
                  [-4.86, -8.42, 4.92, -9.2, 5.22, -2.03],
                  [5.47, 0.04, jaw + 0.21, 3.09],
                  [center + chin * 0.92, cy - 0.9, center + 1.24, cy, center, cy],
                  [center - 1.23, cy, center - chin - 0.71, cy - 1.21, -jaw + 0.08, 3.05],
                  [-5.46, 0.23, -5.11, -1.97],
                ],
                true
              );
          paint(outline, skin, 0.89);
          clip(outline, () => {
            paint(
              trace(
                [-6, -2],
                [
                  [-4.3, 4.59, 3, cy - 0.03],
                  [1, 8.45],
                  [-6.4, 7.21],
                ],
                true
              ),
              '#77281d24'
            );
            if (F.beard === 'shadow') poly('M-4 1 Q.4 5.1 5 3.49 L5 8 H-4Z', hair + '93');
            if (F.beard === 'goatee') oval(profile ? 3.25 : center, cy - 0.26, 1.59, 1.45, hair);
          });
          const t = profile ? -1.26 : front ? -4.61 : -3.42;
          const end = loose ? min(length, 6.4) : cut === 'fade' ? 2.38 : 3.36;
          const bob = cut === 'bob',
            fringe = bob || cut === 'crop';
          const edge = front ? 4.89 : 5.22;
          const crown = trace(
            [t - 0.61, end],
            [
              [-6.2, end - 0.54, -6.87, -1.43, -5.61, -4.13],
              [-3.92, -8.27, 0.04, -8.68, 3.57, -6.6],
              [5.22, -5.66, edge + 0.36, -3.02],
              ...(fringe
                ? [
                    [edge, -2.03],
                    [2.26, -2.48],
                    [1.05, -1.91],
                    [0.54, -2.96],
                    [t + 0.76, -2.07],
                  ]
                : cut === 'fade'
                  ? [
                      [edge - 0.32, -4.1],
                      [t + 1.43, -3.76],
                      [t + 0.22, -0.66],
                    ]
                  : F.part === 0
                    ? [
                        [2.57, -3.1, 1.21, -5.17],
                        [0.53, -3.28, t + 0.61, -1.47],
                      ]
                    : F.part === 1
                      ? [
                          [2.42, -4.41, -0.7, -4.91],
                          [t + 0.98, -3.84, t + 0.47, -1.86],
                        ]
                      : [
                          [1.79, -1.94, t + 0.94, -2.87],
                          [t + 0.51, -1.02],
                        ]),
              [t, -0.31, t - 0.61, end],
            ],
            true
          );
          paint(crown, hair, 0.87);
          if (cut === 'sweep')
            paint(
              trace(
                [t, -2.42],
                [
                  [0.08, -5.6, 3.74, -2.86, 6.23, -5.76],
                  [4.58, -8.23, -0.31, -9.52, -3.98, -5.85],
                ]
              ),
              hair,
              0.71
            );
          if (cut === 'wave') {
            paint(
              trace(
                [-5.27, -0.27],
                [
                  [-8.61, -1.58, -6.14, -4.07],
                  [-7.53, -6.62, -4.54, -6.23],
                  [-3.11, -9.88, -0.55, -7.76],
                  [2.36, -9.74, 3.34, -6.86],
                  [7.04, -7.54, 5.56, -4.79],
                  [7.13, -2.21, 4.29, -2.03],
                  [2.72, -3.43, 1.27, -2.31],
                  [0.01, -3.67, t + 0.24, -1.54],
                ]
              ),
              hair,
              0.83
            );
          }
          if (!loose || (cut !== 'bob' && F.part === 0)) {
            oval(t - 0.1, 1.17, 1.13, 1.49, skin, 0.58);
            paint(trace([t - 0.61, 1.16], [[t - 0.25, 0.31, t + 0.25, 1.18]]), null, 0.33, shadow);
            if (S.slender && !S.child && F.part !== 1)
              oval(t - 0.16, 2.71, 0.62, 0.72, '#ffe798', 0.41);
          }
          if (loose && !front && !profile && F.part === 2)
            paint(
              trace(
                [4.93, -3.3],
                [
                  [6.42, 0.01, 4.69, 3.38, 6.42, length - 1],
                  [4.04, length - 2],
                  [4.66, 2.71, 4.93, -3.3],
                ],
                true
              ),
              hair,
              0.63
            );
          if (loose && front)
            paint(
              trace(
                [4.59, -4.18],
                [
                  [6.51, -1.13, 5.05, 4.02, 6.56, length - 1.06],
                  [4.41, length - 0.13],
                  [4.81, 0.4, 4.59, -4.18],
                ],
                true
              ),
              hair,
              0.69
            );
          if (cut === 'fade')
            paint(trace([-5.14, -1.94], [[-3.73, -1.47, t - 0.52, -2.43]]), null, 1.19, trim);
          paint(trace([-4.94, -3.43], [[-3.93, -5.44, -1.31, -6.12]]), null, 0.54, trim);
          if (cut === 'bun' || cut === 'pony')
            paint(trace([-4.62, -1.31], [[-3.76, -3.49, -0.83, -4.81]]), null, 0.43, trim);
          features(S, F, center, t, cy);
        }
        if (S.headphones && !rear) {
          paint(trace([-4.92, 1.26], [[-5.73, -6.52, -1.81, -9.32, 2.18, -7.17]]), null, 1.4, ink);
          oval(-3.62, 1.16, 2.23, 3.07, '#c9d8da', 0.85);
          oval(-3.62, 1.16, 1.32, 2.01, '#788495', 0.47);
        }
        if (S.hat === 'cap') {
          poly(
            'M-6.21 -1.62 Q-5.62 -8.13 -1.21 -7.93 Q5.13 -8.2 5.74 -3.17 L9 -2.42 L8.61 -1.66 L2.33 -2.43 L-5.96 -1.18Z',
            S.bag,
            0.86
          );
          paint(trace([-1.37, -7.58], [[-3.72, -6.37, -3.76, -2.14]]), null, 0.53, ink);
        }
        if (S.hat === 'beret') oval(-0.33, -5.83, 6.57, 2.73, S.bag, 0.97, ink, -0.18);
      },
      K,
      tilt
    );
  }
  function features(S, F, center, ear, cy) {
    const side = F.view === 'profile',
      skin = S.skin;
    const xs = side ? [3.33] : [center - F.eyeGap, center + F.eyeGap * 0.9];
    const y = 0.27 + S.eye * 0.62;
    const lip = S.slender ? '#922f31' : '#74332b';
    for (const x of xs) {
      if (F.detail === 'blush') oval(x - 0.28, 1.98, 0.99, 0.52, '#cf452858');
      if (F.detail === 'freckles')
        for (const [u, v] of [
          [-0.62, 0.24],
          [0.12, -0.11],
          [0.56, 0.32],
        ])
          oval(x + u, 1.61 + v, 0.16, 0.16, '#a65739');
      if (F.detail === 'lines')
        paint(
          trace([x - 0.87, y + 1.05], [[x + 0.04, y + 1.44, x + 0.62, y + 0.93]]),
          null,
          0.29,
          '#984b3a'
        );
      if (S.shades) {
        box(x - 1.55, y - 1.09, 3.13, 2.37, 0.86, ink);
        continue;
      }
      const q = F.brow === 'rise' ? (x > center ? -0.36 : 0.36) : 0;
      paint(
        trace(
          [x - 0.89, y - 1.19 - q],
          [[x - 0.24, y - (F.brow === 'arch' ? 1.91 : 1.48), x + 0.82, y - 1.19 + q]]
        ),
        null,
        F.brow === 'bold' ? 0.66 : F.brow === 'thin' ? 0.34 : 0.46,
        S.hair
      );
      const X = x + F.gaze;
      if (F.eyes === 'soft' || F.mouth === 'laugh')
        paint(trace([x - 0.69, y + 0.18], [[x, y - 0.61, x + 0.63, y + 0.16]]), null, 0.47, ink);
      else if (F.eyes === 'line')
        line(
          [
            [x - 0.61, y + 0.21],
            [x + 0.47, y - 0.02],
          ],
          ink,
          0.49
        );
      else {
        oval(X, y, F.eyes === 'round' ? 0.55 : 0.4, F.eyes === 'almond' ? 0.44 : 0.59, ink);
        if (F.eyes === 'almond')
          paint(
            trace([x - 0.74, y + 0.07], [[x - 0.09, y - 0.73, x + 0.74, y - 0.06]]),
            null,
            0.42,
            ink
          );
      }
      if (S.glasses) {
        if (F.part === 1) box(x - 1.43, y - 1.01, 2.91, 2.23, 0.52, null, 0.41);
        else oval(x, y, 1.49, 1.3, null, 0.43);
      }
    }
    if (S.glasses || S.shades) {
      line(
        [
          [ear + 0.68, 0.32],
          [xs[0] - 1.36, y - 0.26],
        ],
        ink,
        0.46
      );
      if (!side)
        line(
          [
            [xs[0] + 1.34, y - 0.17],
            [xs[1] - 1.36, y - 0.17],
          ],
          ink,
          0.51
        );
    }
    if (!side)
      paint(
        trace(
          [center + 0.02, y + 0.17],
          [
            [center + F.nose * 0.46, 1.64],
            [center - 0.1, 1.91],
          ]
        ),
        null,
        0.38,
        '#a55a40'
      );
    const m = side ? 3.53 : center + 0.21,
      l = F.lip * (side ? 0.73 : 1);
    const v = cy * 0.53;
    if (F.beard === 'mustache')
      paint(
        trace([m - l * 1.4, v - 0.29], [[m - 0.2, v - 1.36, m + l * 1.23, v - 0.29]]),
        null,
        0.73,
        S.hair
      );
    if (['chat', 'laugh', 'part'].includes(F.mouth)) {
      const d = F.mouth === 'laugh' ? 2.45 : F.mouth === 'chat' ? 1.93 : 0.94;
      paint(
        trace(
          [m - l, v - 0.26],
          [
            [m, v + 0.05, m + l, v - 0.24],
            [m, v + d, m - l, v - 0.26],
          ],
          true
        ),
        lip,
        0.32,
        lip
      );
      if (d > 2)
        line(
          [
            [m - l * 0.66, v + 0.05],
            [m + l * 0.58, v + 0.05],
          ],
          '#fff2d7',
          0.44
        );
    } else if (F.mouth === 'tiny') oval(m, v, 0.49, 0.39, lip);
    else {
      const smile =
        F.mouth === 'smile' ? 1.2 : F.mouth === 'half' ? 0.56 : F.mouth === 'pressed' ? -0.19 : 0.16;
      paint(
        trace([m - l, v], [[m, v + smile, m + l, v - (F.mouth === 'half' ? 0.37 : 0.01)]]),
        null,
        F.mouth === 'pressed' ? 0.45 : 0.58,
        lip
      );
    }
  }

  // FIGURE STUDIES. Each gesture has a weight-bearing foot, a free foot,
  // a pelvis and throat, then far and near elbow/wrist pairs. The same
  // joints carry the garment pattern and the objects that touch the hands.
  // y=0 is always the support plane. A seated hip rests at chair height.
  const gestures = {
    stride: [
      [0, -47],
      [1, -81],
      -0.04,
      0.76,
      [11, -27, 17, -4, 0],
      [-5, -24, -18, -8, 0.53],
      [-1, -61, -12, -50],
      [1, -61, 10, -47],
    ],
    hurry: [
      [0, -46],
      [5, -79],
      0.08,
      0.92,
      [11, -27, 21, -4, 0],
      [-2, -22, -23, -13, 0.81],
      [-6, -62, -17, -54],
      [5, -59, 21, -60],
    ],
    stroll: [
      [0, -49],
      [0.4, -82],
      0.06,
      0.4,
      [7, -27, 7, -4, 0],
      [-4, -26, -8, -7, 0.48],
      [12, -62, 12, -46],
      [-9, -62, -7, -45],
    ],
    swing: [
      [0, -47],
      [2, -80],
      -0.01,
      0.83,
      [2, -24, -14, -8, 0.54],
      [8, -27, 14, -4, 0],
      [11, -63, 21, -53],
      [-9, -61, -16, -49],
    ],
    approach: [
      [0, -48],
      [1.8, -80],
      0.02,
      0.16,
      [7, -28, 6, -4, 0],
      [-5, -28, -8, -8.2, 0.2],
      [11, -62, 14, -47],
      [-9, -63, -12, -49],
    ],
    // Weight shifts and two-point contact poses for this particular evening.
    upstairs: [
      [2, -54],
      [7, -86],
      0.18,
      0.24,
      [11, -39, 10, -23, 0],
      [-4, -28, -3, -4, 0],
      [14, -66, 15, -48],
      [-12, -69, -17, -53],
    ],
    downstairs: [
      [1, -52],
      [1, -83],
      0.24,
      0.19,
      [-7, -33, -10, -22, 0],
      [7, -29, 3, -4, 0],
      [8, -68, 19, -58],
      [-12, -66, -15, -53],
    ],
    stepOut: [
      [1, -46],
      [4, -80],
      0.1,
      0.32,
      [6, -23, 9, -4, 0],
      [-4, -25, -7, -12, 0.37],
      [16, -63, 17, -50],
      [-8, -61, -14, -48],
    ],
    downhill: [
      [-1, -47],
      [-3, -80],
      0.18,
      0.19,
      [7, -25, 11, -4, 0],
      [-9, -25, -6, -9, 0.25],
      [11, -64, 17, -53],
      [-14, -60, -12, -47],
    ],
    brisk: [
      [-1, -46],
      [7, -79],
      0.06,
      0.82,
      [-4, -23, -23, -12, 0.85],
      [11, -24, 19, -4, 0],
      [20, -65, 29, -56],
      [-11, -61, -21, -49],
    ],
    pause: [
      [-4, -49],
      [-1, -81],
      0.12,
      0.44,
      [6, -27, 15, -5, 0.07],
      [-7, -26, -6, -4, 0],
      [14, -60, 10, -46],
      [-9, -60, -13, -44],
    ],
    wait: [
      [-3, -49],
      [1, -82],
      -0.16,
      0.32,
      [6, -27, 15, -4, 0],
      [-6, -26, -8, -4, 0],
      [17, -61, 7, -53],
      [-13, -65, 3, -64],
    ],
    folded: [
      [-3, -48],
      [-1, -81],
      0.09,
      0.28,
      [4, -27, 12, -5, 0.12],
      [-7, -27, -8, -4, 0],
      [11, -60, -7, -67],
      [-10, -64, 8, -63],
    ],
    crane: [
      [2, -47],
      [9, -77],
      0.42,
      0.58,
      [9, -26, 10, -4, 0],
      [-6, -26, -15, -7, 0.42],
      [21, -64, 24, -59],
      [5, -59, 21, -58],
    ],
    tiptoe: [
      [1, -51],
      [7, -83],
      -0.29,
      0.5,
      [7, -28, 7, -7.8, 0.7],
      [-4, -27, -8, -4, 0],
      [19, -92, 20, -107],
      [-4, -62, 7, -58],
    ],
    carry: [
      [0, -47],
      [2, -80],
      0.29,
      0.78,
      [12, -25, 13, -4, 0],
      [-2, -24, -16, -9, 0.62],
      [16, -61, 24, -59],
      [-2, -59, 13, -59],
    ],
    wave: [
      [-1, -48],
      [1, -82],
      -0.09,
      0.43,
      [10, -28, 20, -5, 0.04],
      [-5, -26, -7, -4, 0],
      [22, -86, 27, -102],
      [-11, -60, -14, -47],
    ],
    signal: [
      [0, -48],
      [2, -81],
      -0.16,
      0.26,
      [5, -26, 11, -4, 0],
      [-7, -27, -7, -4, 0],
      [21, -77, 34, -86],
      [-6, -62, 8, -59],
    ],
    shelter: [
      [0, -46],
      [3, -79],
      0.12,
      0.62,
      [-2, -24, -16, -8, 0.42],
      [10, -26, 14, -4, 0],
      [14, -64, 12, -74],
      [-8, -63, -12, -47],
    ],
    glance: [
      [0, -49],
      [4, -82],
      0.14,
      0.74,
      [11, -25, 13, -4, 0],
      [-6, -26, -10, -6, 0.18],
      [17, -65, 21, -50],
      [-5, -63, 6, -70],
    ],
    roll: [
      [1, -47],
      [6, -80],
      0.14,
      0.8,
      [9, -25, 18, -4, 0],
      [-7, -26, -16, -10, 0.76],
      [17, -65, 11, -50],
      [-10, -61, -19, -47],
    ],
    shuffle: [
      [-1, -46],
      [6, -76],
      0.25,
      0.72,
      [7, -26, 8, -4, 0],
      [-3, -25, -8, -6, 0.28],
      [14, -57, 23, -51],
      [-4, -60, 4, -48],
    ],
    offer: [
      [1, -48],
      [7, -79],
      0.23,
      0.64,
      [9, -27, 14, -4, 0],
      [-4, -27, -9, -4, 0],
      [18, -63, 30, -62],
      [5, -61, 22, -60],
    ],
    pour: [
      [0, -48],
      [4, -81],
      0.34,
      0.69,
      [7, -26, 12, -4, 0],
      [-6, -28, -11, -4, 0],
      [22, -72, 31, -65],
      [-1, -61, 13, -55],
    ],
    kneelTie: [
      [1, -22],
      [23.26, -40.28],
      0.57,
      0.86,
      [21, -26, 21, -4, 0],
      [9, -6, -11, -9, 0.83],
      [32, -23, 35, -7],
      [17, -22, 30, -6],
    ],
    skip: [
      [0, -41],
      [6, -74],
      -0.11,
      0.71,
      [14, -24, 17, -4, 0],
      [-7, -21, -25, -23, 1.06],
      [21, -59, 33, -66],
      [-14, -58, -24, -78],
    ],
    perched: [
      [0, -26],
      [0, -56],
      -0.19,
      0.08,
      [19, -28, 20, -7, 0.22],
      [-18, -28, -21, -7, 0.22],
      [19, -60, 32, -74],
      [-21, -64, -23, -81],
    ],
    lift: [
      [-1, -49],
      [0, -81],
      -0.14,
      0.16,
      [9, -26, 10, -4, 0],
      [-7, -27, -10, -4, 0],
      [19, -65, 12, -72],
      [-19, -65, -11, -73],
    ],
    applaud: [
      [0, -28],
      [3, -60],
      0.01,
      0.32,
      [13, -24, 18, -4, 0],
      [1, -25, 3, -4, 0],
      [20, -48, 12, -61],
      [-6, -47, 8, -57],
    ],
    listen: [
      [0, -28],
      [10, -58],
      0.29,
      0.76,
      [23, -25, 25, -4, 0],
      [14, -26, 12, -4, 0],
      [28, -38, 24, -49],
      [9, -41, 24, -41],
    ],
    crossed: [
      [-2, -29],
      [-6, -61],
      -0.16,
      0.35,
      [10, -25, 18, -4, 0],
      [17, -27, 31, -12, 0.15],
      [11, -45, 5, -39],
      [-10, -42, 3, -36],
    ],
    selfie: [
      [-1, -48],
      [-1, -82],
      -0.23,
      0.31,
      [8, -26, 13, -4, 0],
      [-5, -27, -9, -6, 0.24],
      [22, -85, 36, -97],
      [-11, -65, -17, -48],
    ],
    balance: [
      [-1, -49],
      [1, -81],
      0.16,
      0.23,
      [5, -25, 10, -4, 0],
      [-6, -27, -10, -4, 0],
      [14, -62, 7, -53],
      [-15, -61, -4, -52],
    ],
    frolic: [
      [1, -43],
      [5, -75],
      -0.18,
      0.76,
      [12, -24, 19, -5, 0.09],
      [-3, -21, -20, -16, 0.58],
      [23, -69, 34, -84],
      [-12, -56, -26, -59],
    ],
    prop: [
      [1, -48],
      [4, -80],
      0.13,
      0.6,
      [9, -25, 14, -4, 0],
      [-5, -27, -8, -4, 0],
      [12, -63, 18, -73],
      [1, -62, 13, -68],
    ],
    write: [
      [0, -28],
      [12, -56],
      0.46,
      0.75,
      [21, -26, 23, -4, 0],
      [15, -27, 12, -4, 0],
      [25, -42, 34, -44],
      [12, -39, 25, -43],
    ],
    cradle: [
      [-1, -47],
      [-4, -79],
      0.29,
      0.77,
      [5, -26, 14, -4, 0],
      [-3, -28, -12, -7, 0.08],
      [11, -64, 15, -73],
      [-2, -62, 13, -57],
    ],
    turn: [
      [0, -49],
      [2, -82],
      -0.11,
      0.13,
      [5, -27, 9, -6, 0.18],
      [-6, -28, -7, -4, 0],
      [12, -61, 11, -48],
      [-11, -62, -10, -45],
    ],
    idle: [
      [-2, -49],
      [0.3, -82],
      -0.12,
      0.22,
      [6, -27, 12, -4, 0],
      [-7, -27, -8, -4, 0],
      [10, -62, 4, -51],
      [-11, -63, -1, -54],
    ],
    pocket: [
      [-3, -49],
      [-1, -82],
      -0.02,
      0.52,
      [4, -28, 9, -4, 0],
      [-5, -27, -6, -4, 0],
      [11, -61, 6, -51],
      [-13, -62, -4, -54],
    ],
    look: [
      [0, -49],
      [-1.8, -82],
      -0.33,
      0.64,
      [5, -27, 9, -4, 0],
      [-3, -26, -5, -4, 0],
      [9, -64, 4, -52],
      [-9, -61, 1, -54],
    ],
    browse: [
      [0, -49],
      [3, -82],
      0.28,
      0.69,
      [8, -26, 12, -4, 0],
      [-4, -27, -9, -4, 0],
      [15, -63, 23, -73],
      [-5, -60, 2, -46],
    ],
    reach: [
      [0, -48],
      [6, -81],
      -0.19,
      0.82,
      [10, -27, 19, -4, 0],
      [-4, -27, -9, -5, 0.12],
      [20, -84, 30, -96],
      [0, -60, 11, -53],
    ],
    point: [
      [0, -47],
      [1, -81],
      -0.25,
      0.44,
      [9, -28, 16, -4, 0],
      [-6, -27, -7, -4, 0],
      [25, -82, 38, -90],
      [-11, -63, -14, -48],
    ],
    phone: [
      [0, -49],
      [1, -82],
      0.39,
      0.62,
      [7, -27, 9, -4, 0],
      [-7, -27, -7, -4, 0],
      [14, -63, 19, -70],
      [-4, -62, 11, -68],
    ],
    text: [
      [0, -48],
      [4, -81],
      0.34,
      0.65,
      [9, -27, 14, -4, 0],
      [-3, -26, -11, -6, 0.25],
      [14, -65, 19, -70],
      [-6, -62, -7, -46],
    ],
    photo: [
      [0, -48],
      [-3, -81],
      -0.08,
      0.8,
      [7, -27, 13, -4, 0],
      [-6, -27, -11, -4, 0],
      [16, -75, 14.5, -85],
      [5, -69, 11, -84],
    ],
    call: [
      [-1, -49],
      [0, -82],
      0.11,
      0.43,
      [8, -26, 14, -4, 0],
      [-5, -27, -6, -4, 0],
      [13, -61, 14, -46],
      [-10, -72, -3, -86],
    ],
    drink: [
      [0, -49],
      [0, -82],
      -0.1,
      0.73,
      [8, -27, 11, -4, 0],
      [-5, -27, -8, -4, 0],
      [11, -61, 14, -46],
      [8, -68, 11, -82],
    ],
    deliver: [
      [0, -48],
      [2, -80],
      0.16,
      0.65,
      [8, -27, 16, -4, 0],
      [-6, -26, -15, -6, 0.34],
      [13, -62, 27, -64],
      [-2, -62, 14, -63],
    ],
    gesture: [
      [-1, -49],
      [0, -82],
      0.05,
      0.53,
      [7, -27, 12, -4, 0],
      [-6, -27, -9, -4, 0],
      [13, -63, 21, -51],
      [-5, -62, 10, -69],
    ],
    lean: [
      [-2, -48],
      [11, -78],
      0.29,
      0.75,
      [5, -27, 5, -4, 0],
      [-8, -26, -14, -4, 0],
      [21, -60, 36, -60],
      [8, -62, 22, -61],
    ],
    against: [
      [-3, -48],
      [3, -81],
      0.18,
      0.15,
      [6, -26, 11, -4, 0],
      [-5, -26, -10, -4, 0],
      [18, -64, 27, -61],
      [-11, -62, -22, -61],
    ],
    rest: [
      [0, -49],
      [-0.48, -82],
      0.04,
      0.46,
      [4, -27, 3, -4, 0],
      [-3, -27, -4, -4, 0],
      [11, -65, 17, -57],
      [-11, -62, -10, -46],
    ],
    railPhone: [
      [0, -49],
      [2, -82],
      0.33,
      0.6,
      [3, -27, 3, -4, 0],
      [-2, -27, -4, -4, 0],
      [10, -64, 18, -69],
      [-7, -64, 10, -68],
    ],
    bass: [
      [-2, -48],
      [2, -81],
      0.17,
      0.7,
      [6, -26, 11, -4, 0],
      [-4, -26, -10, -4, 0],
      [17, -83, 21, -95],
      [3, -62, 19, -57],
    ],
    violin: [
      [0, -48],
      [-2, -81],
      0.21,
      0.69,
      [8, -25, 12, -4, 0],
      [-5, -27, -7, -4, 0],
      [16, -72, 28, -82],
      [-2, -66, 12, -73],
    ],
    cello: [
      [0, -28],
      [5, -60],
      0.18,
      0.55,
      [18, -27, 20, -4, 0],
      [3, -27, -1, -4, 0],
      [19, -57, 18, -69],
      [1, -42, 15, -38],
    ],
    ride: [
      [0, -49],
      [1, -82],
      -0.08,
      0.86,
      [2, -27, 3, -4, 0],
      [-3, -27, -4, -4, 0],
      [12, -64, 23, -57],
      [-7, -62, -5, -46],
    ],
    together: [
      [0, -49],
      [0.8, -82],
      -0.11,
      0.28,
      [6, -26, 9, -4, 0],
      [-7, -27, -10, -6, 0.15],
      [16, -65, 26, -53],
      [-10, -64, -12, -48],
    ],
    push: [
      [-1, -47],
      [3, -80],
      0.15,
      0.88,
      [8, -26, 15, -4, 0],
      [-5, -25, -16, -7, 0.42],
      [18, -65, 31, -57],
      [6, -63, 22, -57],
    ],
    reading: [
      [0, -49],
      [4, -81],
      0.4,
      0.57,
      [6, -27, 11, -4, 0],
      [-4, -26, -2, -4, 0],
      [17, -64, 23, -70],
      [-5, -63, 9, -65],
    ],
    hold: [
      [0, -48],
      [-2, -81],
      -0.09,
      0.47,
      [8, -27, 12, -4, 0],
      [-5, -27, -8, -4, 0],
      [13, -64, 11, -76],
      [-8, -65, 6, -61],
    ],
    sit: [
      [0, -28],
      [4, -60],
      0.12,
      0.78,
      [23, -26, 26, -4, 0],
      [18, -26, 12, -4, 0],
      [14, -42, 28, -43],
      [1, -42, 16, -44],
    ],
    sip: [
      [0, -28],
      [0.6, -61],
      -0.05,
      0.87,
      [23, -25, 25, -4, 0],
      [18, -25, 12, -4, 0],
      [13, -43, 28, -42],
      [8, -47, 10, -61],
    ],
    sitTalk: [
      [0, -28],
      [2, -60],
      -0.09,
      0.66,
      [22, -25, 29, -4, 0],
      [16, -25, 10, -4, 0],
      [15, -45, 29, -42],
      [0, -42, 12, -52],
    ],
    sitRead: [
      [0, -28],
      [8, -58],
      0.41,
      0.73,
      [23, -24, 31, -4, 0],
      [18, -26, 15, -4, 0],
      [21, -43, 30, -49],
      [4, -41, 17, -45],
    ],
    seated: [
      [0, -28],
      [-5, -60],
      0.07,
      0.48,
      [22, -25, 30, -4, 0],
      [9, -27, 7, -4, 0],
      [8, -39, 20, -33],
      [-8, -39, 7, -32],
    ],
    cross: [
      [0, -28],
      [-4, -60],
      0.32,
      0.5,
      [20, -30, 32, -11, -0.02],
      [12, -26, 11, -4, 0],
      [9, -42, 18, -44],
      [-10, -42, 5, -39],
    ],
    shoe: [
      [1, -29],
      [22, -47.71],
      0.56,
      0.89,
      [24, -24, 33, -4, 0],
      [19, -24, 12, -4, 0],
      [33, -28, 35, -9.3],
      [19, -27, 28.36, -10.3],
    ],
    kneel: [
      [0, -24],
      [21, -47],
      0.43,
      0.86,
      [22, -25, 24, -4, 0],
      [7, -5, -14, -10, 0.84],
      [32, -28, 35, -13],
      [19, -27, 24, -12],
    ],
    attentive: [
      [0, -27],
      [2, -58],
      -0.12,
      0.1,
      [8, -23, 11, -6, 0.08],
      [-6, -25, -8, -5, 0.09],
      [10, -40, 6, -32],
      [-9, -40, -6, -32],
    ],
    spectator: [
      [-1, -26],
      [7, -57],
      -0.19,
      0.49,
      [15, -24, 21, -4, 0],
      [6, -23, 5, -5, 0.03],
      [19, -41, 13, -32],
      [7, -42, 12, -33],
    ],
    bench: [
      [0, -28],
      [2, -61],
      0.19,
      0.1,
      [8, -25, 11, -4, 0],
      [-7, -25, -10, -4, 0],
      [11, -41, 8, -31],
      [-9, -41, -5, -31],
    ],
    keys: [
      [0, -28],
      [4, -60],
      0.18,
      0.91,
      [21, -24, 32, -4, 0],
      [20, -25, 13, -4, 0],
      [13, -42, 29, -45],
      [2, -44, 18, -44],
    ],
    stool: [
      [0, -39],
      [3, -70],
      0.16,
      0.81,
      [20, -32, 15, -16, 0],
      [15, -32, 7, -16, 0],
      [17, -53, 29, -52],
      [1, -51, 16, -54],
    ],
  };
  const seatedPose = (mode) => gestures[mode][0][1] > -41 && !['kneel', 'kneelTie'].includes(mode);
  const hairInk = [
    '#141827',
    '#151829',
    '#242028',
    '#211e26',
    '#2e2126',
    '#442b29',
    '#3f2824',
    '#121721',
    '#27232b',
    '#62352b',
  ];
  const faces = [
    '#fed1a2',
    '#f1b382',
    '#f7c69a',
    '#f6c89b',
    '#f2ad80',
    '#bc7959',
    '#ffe0ba',
    '#e5a17b',
  ];
  const tops = [
    '#f23c29',
    '#183858',
    '#0c72b4',
    '#f5efd8',
    '#efbe88',
    '#476578',
    '#1e283b',
    '#27383e',
    '#126d74',
    '#9eb7b7',
    '#ffbd14',
    '#db272c',
    '#684047',
    '#f5f0de',
    '#366598',
    '#b1bfbb',
    '#2f364e',
    '#517065',
    '#ecc270',
    '#e9d7cf',
    '#2a2f37',
    '#ca482c',
    '#128493',
    '#207185',
    '#db4534',
    '#376aa7',
    '#ebdbc9',
    '#37609e',
    '#ffcf4d',
  ];
  const bottoms = [
    '#344257',
    '#263046',
    '#151e2d',
    '#423844',
    '#e1cead',
    '#685449',
    '#1e2a39',
    '#335c7a',
    '#597b87',
    '#957967',
    '#4b575d',
    '#263548',
  ];
  function lookbook(key, options = {}) {
    return seeded(key, () => {
      const slender = odds(0.52);
      const age = odds(0.091);
      const shoes = pick([
        '#eee6d3',
        '#f5f0e6',
        '#23222c',
        '#582b24',
        '#19202b',
        '#b74130',
        '#151927',
        '#e4d6be',
      ]);
      const shirt = pick(tops);
      const style = pick(
        slender
          ? [
              'coat',
              'coat',
              'jacket',
              'jacket',
              'blouse',
              'dress',
              'tee',
              'cardigan',
              'shirt',
              'hood',
              'jumper',
            ]
          : ['coat', 'jacket', 'shirt', 'shirt', 'hood', 'tee', 'jacket', 'jumper', 'tee', 'cardigan']
      );
      const textile = pick([
        'plain',
        'plain',
        'plain',
        'plain',
        'plain',
        'check',
        'stripes',
        'dots',
        'plain',
      ]);
      return {
        slender,
        style,
        pattern: textile,
        shirt,
        pants: pick(bottoms),
        under: pick(['#fff6e2', '#1b2c45', '#d8e1db', '#e6b472', '#f4eade', '#445565']),
        hair: age ? pick(['#8f8b7e', '#c1b9a7', '#6f6965']) : pick(hairInk),
        cut: pick(
          slender
            ? ['lob', 'sweep', 'pony', 'bob', 'long', 'bun', 'bob', 'long', 'cropped', 'sweep', 'bun']
            : ['wave', 'crop', 'crop', 'fade', 'sweep', 'wave', 'crop', 'fade', 'sweep']
        ),
        skin: pick(faces),
        shoes,
        skirt: style === 'dress' || (slender && odds(0.26)),
        wide: odds(0.43),
        hem: rand(0.66, 0.97),
        bag: pick([
          '#d7b67c',
          '#f37f30',
          '#f9f3db',
          '#a7302b',
          '#167573',
          '#406080',
          '#ece3cd',
          '#c39369',
          '#4f3332',
        ]),
        hat: odds(0.085) ? 'cap' : odds(0.047) ? 'beret' : '',
        glasses: age ? odds(0.54) : odds(0.12),
        shades: odds(0.044),
        shoulderBag: odds(0.16),
        scarf: odds(0.095),
        height: rand(0.914, 1.093),
        broad: rand(0.96, 1.34) * (slender ? 0.92 : 1.055),
        tilt: rand(-0.092, 0.101),
        sway: rand(-1, 1),
        eye: rand(-0.29, 0.29),
        age,
        child: false,
        fullness: rand(0.87, 1.14),
        fringe: rand(-1.1, 1.25),
        jaw: rand(0.938, 1.102),
        ...options,
      };
    });
  } // Small changes in centre of gravity are tied to a free foot. Do not
  // jitter joints independently, or move a contact relative to its prop.
  const travelling = new Set([
    'stride',
    'hurry',
    'swing',
    'stroll',
    'brisk',
    'stepOut',
    'approach',
    'downhill',
    'shuffle',
    'upstairs',
    'downstairs',
    'roll',
    'frolic',
    'skip',
    'text',
    'carry',
    'shelter',
  ]);
  function personSeed(id, salt = 0) {
    let x = id ^ Math.imul(0x9e3779b9, (tile?.peopleSeed || 0) + salt);
    x = Math.imul(x ^ (x >>> 16), 0x7feb352d);
    x = Math.imul(x ^ (x >>> 15), 0x846ca68b);
    return (x ^ (x >>> 16)) >>> 0;
  }
  const extras = {
    coffee: [
      [-2, -48],
      [1, -81],
      0.09,
      0.56,
      [7, -26, 10, -4, 0],
      [-5, -26, -7, -4, 0],
      [12, -61, 14, -46],
      [-5, -62, 9, -67],
    ],
    lapel: [
      [2, -48],
      [0.4, -81],
      -0.03,
      0.31,
      [7, -27, 8, -4, 0],
      [-4, -28, -11, -5, 0.13],
      [13, -62, 12, -46],
      [-13, -62, -2, -75],
    ],
    observe: [
      [-3, -49],
      [-0.5, -82],
      0.15,
      0.28,
      [4, -27, 7, -4, 0],
      [-7, -27, -9, -4, 0],
      [13, -63, 18, -51],
      [-11, -63, -14, -46],
    ],
    hip: [
      [2, -49],
      [1, -82],
      -0.07,
      0.33,
      [7, -27, 8, -4, 0],
      [-5, -27, -13, -4, 0],
      [12, -63, 14, -47],
      [-18, -66, -9, -56],
    ],
    briefing: [
      [-2, -48],
      [1, -82],
      0.03,
      0.53,
      [8, -27, 11, -4, 0],
      [-5, -26, -7, -4, 0],
      [15, -64, 17, -47],
      [-5, -62, 10, -59],
    ],
    checking: [
      [1, -48],
      [4, -81],
      0.32,
      0.66,
      [6, -27, 8, -4, 0],
      [-3, -27, -7, -4, 0],
      [13, -64, 19, -71],
      [-7, -63, -9, -46],
    ],
  };
  Object.assign(gestures, extras);
  function stance(p, S, mode, id) {
    const [hip, neck] = p;
    const fixed = S.hand || S.higherFoot || S.secondHand;
    const motion = travelling.has(mode);
    const handsFull = S.item || S.farItem;
    const stand = [
      'pause',
      'idle',
      'turn',
      'wait',
      'pocket',
      'hip',
      'gesture',
      'look',
      'glance',
      'call',
      'phone',
      'coffee',
      'briefing',
      'lapel',
      'observe',
      'checking',
      'folded',
      'against',
      'crane',
      'browse',
      'photo',
    ].includes(mode);
    return seeded(personSeed(id, 217), () => {
      const v = int(0, 5);
      if (
        (stand || motion || seatedPose(mode)) &&
        !fixed &&
        !['roll', 'shuffle', 'perched', 'cello', 'keys', 'shelter', 'shoe'].includes(mode)
      ) {
        const shift = rand(-1.9, 1.9),
          bend = rand(-2.1, 1.98);
        neck[0] += shift;
        neck[1] += rand(-0.67, 0.79);
        p[3] = bound(p[3] + rand(-0.073, 0.073), 0.07, 0.97);
        if (stand) {
          hip[0] += bend;
          const leg = p[hip[0] > 0 ? 5 : 4],
            d = hip[0] > 0 ? -1 : 1;
          leg[0] += d * (v - 2) * 0.94;
          leg[2] += d * (v - 2) * 1.73;
          if (v === 1 && !handsFull) {
            leg[0] -= d * 2.7;
            leg[2] -= d * 4.12;
          }
        } else if (motion) {
          const stretch = rand(0.86, 1.08);
          for (const t of [p[4], p[5]]) {
            t[0] *= stretch;
            t[2] *= stretch;
          }
          if (['stride', 'swing', 'brisk', 'hurry'].includes(mode)) {
            const amp = rand(0.72, 1.07);
            for (const arm of [p[6], p[7]]) {
              arm[0] *= amp;
              arm[2] *= amp;
            }
          }
        } else if (!['bench', 'attentive', 'applaud', 'stool'].includes(mode)) {
          p[5][2] += rand(-3.2, 3.8);
          p[4][2] += rand(-1.93, 2.77);
        }
      }
      if (!fixed && !handsFull) {
        const spare = pick([
          [12, -63, 13, -46],
          [13, -62, 6, -52],
          [12, -64, 9, -48],
          [14, -65, 9, -55],
        ]);
        if (
          [
            'turn',
            'pause',
            'stroll',
            'stepOut',
            'approach',
            'gesture',
            'idle',
            'against',
            'observe',
            'coffee',
            'lapel',
            'hip',
          ].includes(mode) &&
          v !== 2
        )
          p[6] = [...spare];
        if (
          [
            'idle',
            'pause',
            'turn',
            'stroll',
            'stepOut',
            'approach',
            'look',
            'glance',
            'observe',
            'rest',
            'ride',
          ].includes(mode)
        ) {
          p[7] = [
            [-11, -64, -12, -47],
            [-13, -63, -7, -51],
            [-11, -65, -13, -49],
            [-15, -62, -7, -54],
            [-8, -62, 2, -51],
          ][v];
        }
        if (
          ['sit', 'seated', 'stool', 'sitTalk', 'listen', 'spectator', 'bench', 'attentive'].includes(
            mode
          )
        ) {
          if (p[3] > 0.44)
            p[7] = [
              [-6, -43, 8, -37],
              [1, -43, 15, -39],
              [-3, -42, 11, -48],
              [-6, -43, 7, -33],
              [4, -43, 14, -54],
            ][v];
          else if (v % 2 === 0) p[7] = [-11, -41, -5, -29];
        }
      }
      if (['bag', 'bags', 'case', 'foldedUmbrella'].includes(S.item) && !S.hand) {
        const advance = ['stride', 'hurry', 'brisk', 'swing'].includes(mode)
          ? bound(p[7][2] * 0.78, -16, 14)
          : min(-10, p[7][2]);
        p[7] = [
          mix(neck[0] - (9 - 6 * p[3]) * S.broad, advance, 0.5) - 1.8,
          neck[1] + 20.7,
          advance,
          neck[1] + 35.1,
        ];
      }
      if (S.farItem && ['case', 'bag', 'bags'].includes(S.farItem)) p[6] = [12, -62, 15, -47];
      if (mode === 'folded') {
        p[6] = [12, -60, -5, -65];
        p[7] = [-11, -63, 6, -65];
      }
      if (mode === 'text' || mode === 'checking') p[6] = [13, -62, 19, -74];
      if (mode === 'call') p[7] = [-18, -70, neck[0] - 6.37, neck[1] - 4.01];
      if (mode === 'drink' || mode === 'sip')
        p[7] = [neck[0] + 8, neck[1] + 14, neck[0] + 9, neck[1] - 0.46];
      if (mode === 'photo') {
        p[6] = [16, -69, 15, -84];
        p[7] = [2, -66, 12, -84];
      }
      if (mode === 'phone' || mode === 'railPhone') {
        p[6] = [16, -62, 17, -70];
        p[7] = [-4, -62, 13, -70];
      }
      if (mode === 'applaud') {
        p[6] = [23, -45, 19, -58];
        p[7] = [-1, -44, 15, -55];
      }
      if (S.busGrip) {
        p[6] = [22, -86, ...S.hand.target];
        p[7] = [-9, -62, 1, -56];
      }
      if (S.byWindow) {
        neck[0] = 1;
        neck[1] = -55;
        p[3] = 0.24;
        p[6] = [14, -43, 14, -35];
        p[7] = [-18, -46, -17, -62];
      }
      if (S.music) {
        if (mode === 'cello') {
          p[4] = [24, -27, 30, -4, 0];
          p[5] = [1, -25, -6, -4, 0];
          p[6] = [24, -47, 15, -59];
          p[7] = [-9, -42, 1, -38];
        } else if (mode === 'bass') {
          p[6] = [21, -76, 19, -87];
          p[7] = [-8, -62, 6, -50];
        } else {
          p[6] = [17, -69, 28, -81];
          p[7] = [-9, -61, 12, -67];
        }
      }
      if (mode === 'lapel') p[7] = [-14, -63, 0, -70];
      if (mode === 'hold') p[6] = [16, -63, 17, -72];
      if (mode === 'prop') {
        p[6] = [19, -62, 23, -73];
        p[7] = [0, -62, 13, -68];
      }
      if (mode === 'shelter') {
        p[7] = [-3, -62, 12, -69];
        p[6] = [13, -60, 17, -46];
      }
      if (mode === 'photo') {
        const u = [-1.01, -2.6, 1.17, 0, 1.71][v],
          dy = [1.3, -0.74, 2.92, 0.84, -1.78][v];
        for (const a of [p[6], p[7]]) {
          a[0] += u * 0.65;
          a[1] += dy * 0.66;
          a[2] += u;
          a[3] += dy;
        }
      }
      if (mode === 'crane' && S.hand) p[7] = [-2, -62, 3, -50];
      if (mode === 'against' && S.hand) p[7] = [-11, -63, -13, -47];
      if (mode === 'ride' && S.hand) {
        neck[0] += 2.6;
        neck[1] += 1.73;
      }
      if (mode === 'ride' && !S.hand && !S.farItem) {
        p[6] = [
          [13, -65, 18, -53],
          [16, -63, 10, -53],
          [14, -63, 20, -71],
          [14, -63, 19, -52],
          [11, -63, 14, -46],
        ][v];
        if (v === 2) S.farItem = 'phone';
      }
      if (mode === 'kneelTie') {
        neck[0] += 1.76;
        neck[1] += 3.84;
      }
      if (
        S.back &&
        p[3] < 0.49 &&
        !fixed &&
        ['turn', 'stroll', 'stepOut', 'approach', 'downhill', 'idle', 'pause', 'wait', 'look'].includes(
          mode
        )
      ) {
        const span = 10.71 * S.broad;
        p[6] = [span + 1, -62, span + v, -49];
        p[7] = [-span - 1, -64, -span - 2, -47];
      }
      if (mode === 'crane' && !S.hand) {
        p[6] = [22, -63, 30, -58];
        p[7] = [1, -61, 4, -49];
      }
      if (mode === 'against' && !S.hand) {
        p[6] = [14, -63, 23, -57];
        p[7] = [-13, -63, -18, -53];
      }
      if (mode === 'lift') {
        p[6] = [23, -67, 14, -68];
        p[7] = [-23, -67, -14, -68];
      }
      outdoorStep(p, S, mode, v);
      return v;
    });
  }

  // A projected elbow has two possible bends and variable foreshortening.
  // Choose the bend nearest a pose-specific guide, with a penalty for an
  // elbow crossing the sternum. A fixed target never gets pulled inward.
  function resolveArm(p, S, mode, far) {
    const i = far ? 6 : 7,
      side = far ? 1 : -1;
    const a = shoulderJoint(p, S, far),
      arm = p[i];
    const contact = [S.hand, S.secondHand].find((h) => h && (h.side === 'far') === far);
    let target = contact ? [...contact.target] : arm.slice(2);
    const guide = arm.slice(0, 2);
    if (contact) {
      const rail = mode === 'crane' || mode === 'against' || mode === 'ride' || mode === 'rest';
      if (rail) {
        guide[0] = a[0] + (mode === 'against' ? side * 3 : mode === 'crane' ? 0 : side * 1.51);
        guide[1] = a[1] + 15;
      } else if (mode === 'together' || mode === 'stroll' || mode === 'pause') {
        guide[0] = a[0] + side * 3;
        guide[1] = a[1] + 16;
      } else if (S.child) {
        guide[0] = -17;
        guide[1] = -58;
      }
    }
    const d = distance(a, target);
    if (d < 8.1 && !contact) target = move(a, side * 8.1, 2.63);
    if (d > 35.8 && !contact) target = lerpPt(a, target, 35.8 / d);
    const D = distance(a, target),
      n = normal(a, target);
    const t = bound(
      ((guide[0] - a[0]) * (target[0] - a[0]) + (guide[1] - a[1]) * (target[1] - a[1])) / (D * D || 1),
      0.24,
      0.81
    );
    const limit = max(18.8, D * 0.517);
    let score = Infinity,
      elbow;
    for (const f of [t, 0.525, 0.62, 0.44, 0.72, 0.34]) {
      const q = lerpPt(a, target, f);
      const maxBend = D * 1.59;
      const high = sqrt(
        max(
          0.01,
          min(maxBend ** 2, limit ** 2 - (D * f) ** 2, (limit - 0.62) ** 2 - (D * (1 - f)) ** 2)
        )
      );
      const low = sqrt(max(0, 11.8 ** 2 - (D * f) ** 2, 9.65 ** 2 - (D * (1 - f)) ** 2));
      if (high < low) continue;
      const wanted = (guide[0] - q[0]) * n[0] + (guide[1] - q[1]) * n[1];
      for (const sign of [1, -1]) {
        const e = sum(q, mul(n, sign * bound(wanted * sign, low, high)));
        const m = distance(a, e),
          l = distance(e, target);
        if (m > limit + 0.01 || l > limit + 0.01) continue;
        const cross = max(0, -side * (e[0] - p[1][0]) - (p[3] > 0.63 ? 10 : 1));
        const sharp = max(0, (m * m + l * l - D * D) / (2 * m * l) - 0.858);
        const cost =
          sharp ** 2 * 50000 +
          distance(e, guide) ** 2 +
          0.61 * (m - 16.6) ** 2 +
          0.53 * (l - 14.5) ** 2 +
          cross * cross * 3.6;
        if (cost < score) {
          score = cost;
          elbow = e;
        }
      }
    }
    if (!elbow) elbow = lerpPt(a, target, 0.51);
    p[i] = [...elbow, ...target];
  }

  // A walk over the striped crossing has a strong component towards or
  // away from us. Shorten the stride in projection, keep the loaded arm
  // by the hip and let the opposite arm counter the advancing leg.
  function outdoorStep(p, S, mode, v) {
    if (!S.item && mode === 'text') p[7] = [-10.5, -62, -11.3, -46];
    if (S.crossing && travelling.has(mode) && !S.hand && mode !== 'shelter') {
      const [pelvis, neck] = p;
      const advancing = v === 0 || v === 2 || v === 3;
      const dx = advancing ? 1 : -1;
      const spread = 5.71 + v * 0.82;
      neck[0] = 1.6 + v * 0.74;
      neck[1] = -80 + (v % 2) * 1.2;
      pelvis[0] = dx * 1.26;
      pelvis[1] = -47;
      p[3] = 0.31 + v * 0.061;
      p[4] = advancing ? [5.93, -26, spread * 0.56, -10.6, 0.49] : [9.44, -24, spread + 4.14, -4, 0];
      p[5] = advancing
        ? [-2.56, -25, -spread + 0.07, -4, 0]
        : [-3.71, -26, -spread - 2.7, -10.15, 0.52];
      p[6] = advancing ? [17, -63, 20, -55] : [11.3, -62, 13.89, -48];
      if (!S.item) p[7] = advancing ? [-11, -61, -14, -49] : [-8, -62, 1.33, -53];
      else p[7] = [-10.56, -62, -10.86, -46];
      if (S.back && S.item && S.pack && !advancing) {
        S.farItem = S.item;
        S.item = null;
        p[6] = [14.22, -62, 16.66, -46];
        p[7] = [-9.71, -62, -13.5, -48];
      }
    }
    if (S.grade) {
      for (const k of [4, 5]) {
        const leg = p[k],
          delta = (leg[2] + 2.8) * S.grade;
        leg[1] += delta * 0.48;
        leg[3] += delta;
        leg[4] += Math.atan(S.grade) * 0.8;
      }
    }
    if (S.zone === 'Bus' && S.role === 'seated' && !S.byWindow && !S.item && !S.farItem) {
      // Hands lie on the lap or the near edge of the seat. No table
      // belongs to a transit pose, even when it reuses a seated pelvis.
      p[6] = [12, -43, 20, -32];
      p[7] = [-3, -41, 10, -32];
    }
    if (S.seat && S.role === 'driver') {
      p[1] = [4, -61];
      p[6] = [16, -49, ...S.secondHand.target];
      p[7] = [7, -44, ...S.hand.target];
    }
    if (S.higherFoot) {
      // A climbing foot is already positioned by the projected stair.
      // Shift the hips towards the supporting foot, making room for the
      // raised knee. Let the free arm counterbalance the climb.
      const up = mode === 'upstairs',
        s = up ? 1 : -1;
      p[0][0] += s * (v * 0.41 - 0.79);
      p[1][0] += s * (v - 1.71) * 1.08;
      p[5][0] += (v - 2) * 0.89;
      p[6] = up
        ? [
            [16, -68, 23, -56],
            [12, -70, 9, -54],
            [19, -70, 26, -62],
            [14, -64, 23, -52],
            [15, -66, 16, -51],
          ][v]
        : [
            [11, -65, 19, -54],
            [15, -66, 21, -62],
            [9, -65, 8, -49],
            [14, -66, 18, -52],
            [15, -67, 20, -54],
          ][v];
      if (!S.item) p[7] = up ? [-8 - v, -67, -18 - v, -55] : [-11, -67, -16, -52 + v];
    }
    if (mode === 'photo' && v < 2 && !S.hand) {
      p[6] = [17, -68, 18, -80.33];
      p[7] = [-2, -64, 11, -80.47];
      S.landscape = true;
    }
    if (S.dancing) {
      // One boot meets the water, the other is still lifted.
      p[0] = [0, -41];
      p[1] = [5, -74];
      p[2] = 0.21;
      p[3] = 0.71;
      p[4] = [13, -23, 24, -4, 0];
      p[5] = [3, -21, -14, -28, 1.04];
      p[6] = [21, -67, 33, -77];
      p[7] = [-17, -60, -29, -77];
    }
    if (S.underShared) {
      p[6] = [10, -61, 20, -50];
      p[7] = [-3, -62, 15, -71];
    }
    if (S.togetherRain) {
      p[0] = [-1, -47];
      p[1] = [-3, -80];
      p[3] = 0.63;
      p[4] = [10, -27, 15, -4, 0];
      p[5] = [-2, -25, -12, -7.4, 0.37];
      p[6] = [1, -60, -16.3, -53];
      p[7] = [6, -61, 13, -46];
    }
    if (S.carryChild) {
      p[6] = [21.8, -65, 11.38, -65.94];
      p[7] = [-21.8, -65, -12.42, -65.94];
    }
    if (mode === 'shuffle') {
      p[7] = [1, -58, 15.3, -50.3];
      p[6] = [14, -59, 13, -45];
    }
    if (S.giveBag) p[6] = [16, -60, 10, -46];
    if (S.onLeash) {
      p[6] = [13, -61, 17, -49];
      p[7] = [-9, -63, -11, -46];
      p[2] = 0.44;
    }
    if (S.stooping) {
      p[0] = [1, -47];
      p[1] = [10.25, -76.56];
      p[2] = 0.47;
      p[3] = 0.77;
      p[4] = [12, -27, 12, -4, 0];
      p[5] = [-1, -26, -10, -4, 0];
      p[7] = [1.4, -55, 13.25, -61];
      p[6] = [20, -55, 20.81, -61];
      S.item = 'phone';
      S.landscape = true;
    }
    if (S.greetsDog) {
      p[1] = [8.2, -77];
      p[2] = 0.46;
      p[7] = [-8, -60, -3, -48];
      p[6] = [17, -61, 22, -45];
    }
  }

  function rucksack(ctx) {
    const S = ctx.style;
    const [x, y] = ctx.throat;
    const bag = S.packColour || S.bag;
    const size = ctx.depth > 0.42 ? 0.87 : 1;
    local(
      x - 2.61 * ctx.depth,
      y,
      size,
      () => {
        for (const side of [-1, 1]) rod([side * 6.81, 2.37], [side * 5, 11], bag, 1.73, 0.56);
        paint(trace([-2.54, 6.82], [[-0.96, 1.08, 2.67, 6.41]]), null, 1.08);
        if (S.packShape === 1) {
          box(-8.2, 6.11, 16.61, 21.36, 2.19, bag, 1.07);
          box(-8.71, 5.82, 17.39, 7.88, 2.47, shade(bag, 0.16), 0.94);
          for (const j of [-4.52, 4.52]) {
            box(j - 1.09, 9.8, 2.06, 6.01, 0.38, '#352735', 0.53);
            rect(j - 0.77, 12.36, 1.42, 1.56, '#f6bf59');
          }
          paint(trace([-5.81, 20.82], [[0.72, 21.78, 6.77, 19.69]]), null, 0.67, shade(bag, -0.31));
        } else {
          const c = S.packShape === 2 ? shade(bag, -0.33) : shade(bag, -0.15);
          box(-8, 5.81, 15.7, 21.38, 4.38, bag, 1.16);
          box(-6.23, 16, 12.66, 8.5, 1.96, c, 0.91);
          line(
            [
              [-5, 18],
              [4, 18],
            ],
            ink,
            0.73
          );
          line(
            [
              [2.85, 18],
              [2.38, 19.43],
            ],
            '#ffdf96',
            0.64
          );
          paint(
            trace([-6.3, 14], [[-6.63, 7.6, -4.93, 7.28, 0.41, 7.39]]),
            null,
            0.71,
            shade(bag, 0.31)
          );
          if (S.packShape === 2) {
            poly(
              [
                [-2, 12],
                [0, 9.69],
                [2, 12],
                [0, 14.31],
              ],
              '#ba7042',
              0.57
            );
            for (const i of [-0.52, 0.52])
              line(
                [
                  [i, 11.31],
                  [i, 12.84],
                ],
                ink,
                0.42
              );
          }
        }
      },
      1,
      -ctx.style.sway * 0.067
    );
  }

  // Broken reflections are strokes in the ground plane, never a solid
  // duplicate of the body. The nearest shoe is the darkest part.
  function wetFootprint(ctx, id) {
    const { pose: p, style: S, mode } = ctx;
    const traffic = S.zone === 'Traffic',
      onBridge = S.zone === 'Skywalk';
    if (!traffic && !onBridge && S.zone !== 'Pavement' && S.zone !== 'Entrance apron') return;
    if (S.higherFoot || ctx.sit || mode === 'perched') return;
    seeded(personSeed(id, 58), () => {
      const x = (p[4][2] + p[5][2]) * 0.5;
      const gain = traffic ? 0.86 : onBridge ? 0.32 : 0.52;
      for (const a of [p[4], p[5]]) {
        const foot = a[2],
          r = a[3] > -6;
        if (r) oval(foot + 1.91, -0.06, 7.42, 1.9, '#120f236e');
        for (let j = 0; j < 11; j++) {
          const u = rand(0.76, 23),
            a0 = foot + rand(-2.67, 2.9);
          const w = rand(1.41, 5.68);
          alpha(gain * (1 - u / 32) * rand(0.16, 0.44), () =>
            line(
              [
                [a0 - w, u],
                [a0 + w * 0.69, u + 0.51],
              ],
              '#101e36',
              rand(0.51, 1.87)
            )
          );
        }
      }
      if (!onBridge) {
        const hue = S.umbrella && S.umbrella !== 'clear' ? S.umbrella : S.shirt;
        const c = shade(hue, 0.13);
        for (let j = 0; j < (traffic ? 31 : 15); j++) {
          const u = rand(6, traffic ? 47 : 29),
            b = x + rand(-11.84, 11.1),
            h = rand(1.17, 7.7);
          const col = odds(0.26) ? '#ffda97' : c;
          alpha(gain * rand(0.08, 0.54) * (1 - u / 62), () =>
            line(
              [
                [b - h, u],
                [b + h, u + rand(-0.58, 0.69)],
              ],
              col,
              rand(0.32, 1.72)
            )
          );
        }
      }
    });
  }

  function rainBoot(knee, ankle, turn, colour, far) {
    const c = far ? shade(colour, -0.25) : colour;
    const t = lerpPt(ankle, knee, 0.5),
      n = normal(ankle, t);
    const left = sum(t, mul(n, -4.4)),
      right = sum(t, mul(n, 4.4));
    poly([left, right, sum(ankle, mul(n, 3.43)), sum(ankle, mul(n, -3.43))], c, 1.1);
    line([left, right], '#ffe4a1', 1.29);
    local(
      ...ankle,
      1,
      () => {
        poly(
          'M-3.31 -2.13 Q1.89 -4.81 4.39 -.51 L8.43 .31 Q10.34 1.13 9.31 3.46 L-3.16 3.59Z',
          c,
          1.08
        );
        line(
          [
            [-2.84, 2.66],
            [8.53, 2.44],
          ],
          '#452b36',
          1.44
        );
        line(
          [
            [3.62, 0.41],
            [6.37, 0.73],
          ],
          '#ffdbb9',
          0.82
        );
      },
      1,
      turn
    );
  }
  function puddle() {
    local(32.5, 0.29, 1, () => {
      poly(
        'M-25 1 Q-27 -3 -10 -4.8 Q-1 -8 14 -4 Q35 -3 26 -.2 Q37 5 13 4 Q2 7 -7 4 Q-24 5 -25 1Z',
        '#344561a9'
      );
      for (let j = 0; j < 3; j++) {
        const r = 10 + j * 6.52;
        paint(
          trace([-r, 0.3], [[-r * 0.6, 3 + j * 2, r * 0.73, 2.3 + j * 1.93, r, 0.12]]),
          null,
          0.72,
          j === 1 ? '#f1c074' : '#c4dbe0'
        );
        line(
          [
            [-r + 1.93, -2 - j],
            [2.61 - r * 0.27, -2 - j],
          ],
          '#c4daff',
          0.51
        );
      }
      poly(
        'M-9 -.22 Q-6 -2.11 -11 -7.42 Q-4 -3.3 -3 -1 Q3 -.3 7 -8 Q8 -3 6 -1 Q11 -6 17 -4.61 Q11 -.33 10 .21Z',
        '#d9f4ff',
        0.55,
        '#315871'
      );
      for (const [x, y, r] of [
        [-12, -9.3, 1.43],
        [-6, -6, 0.83],
        [10, -10, 1.02],
        [15, -7.3, 1.34],
        [21, -5, 0.78],
        [-16, -6, 0.57],
        [16, -12.1, 0.81],
      ])
        oval(x, y, r * 0.56, r, '#e7fcff', 0.34, '#20416a', x * 0.041);
    });
  }
  function littleDog(x, y) {
    // Paw and leash anchors belong to the same local floor as the walkers.
    const fur = '#c67539',
      ivory = '#ffe6ba',
      dark = '#924225';
    const leash = trace([x, y], [[x - 2.87, y + 20, -5.71, -22, 7.66, -10.93]]);
    paint(leash, null, 1.53, ink);
    paint(leash, null, 0.64, '#db4323');
    local(1.72, 4.05, 1, () => {
      oval(0, 0.6, 19.11, 2.82, '#17142666');
      poly(
        'M-10 -12 Q-15 -10 -18 -15 Q-21 -20 -16 -21 Q-11 -23 -11 -19 Q-9 -15 -14 -15 Q-17 -15 -16 -18 Q-18 -13 -10 -14Z',
        ivory,
        0.91
      );
      for (const p of [-6.74, 5.63]) {
        local(p, 0, 1, () => poly('M-2 -10L2 -10L2 -3 Q6 .6 1 -.11 L-.78 -.28Z', dark, 0.91));
      }
      poly(
        'M-11 -13 Q-6 -17 .7 -15 L5 -18 L11 -12 Q12 -7.3 5 -6.16 L-9 -6.21 Q-14 -6 -11 -13Z',
        fur,
        1
      );
      poly('M-9 -10 Q1 -7.56 5 -13 L10 -14 Q12 -10 8 -6 L-7 -6 Q-12 -7 -9 -10Z', ivory);
      poly('M-10 -11 Q-14 -9 -12 -5 L-12 .1 Q-10 1.55 -7 .69 Q-6 0 -9 -1.79 L-6 -7', fur, 0.91);
      poly('M3 -9 L3 -1.14 Q2 .91 7 .54 Q8 -.21 6 -1.4 L7 -7', ivory, 0.89);
      poly(
        'M4 -19 L4 -26 Q5 -27 10 -23 L15 -24 L18 -20 L20 -18 Q20 -14 16 -13 Q13 -10 8 -12 Q3 -14 4 -19Z',
        fur,
        1
      );
      poly('M5.76 -23.81 L8.69 -21 L5.56 -19.89Z', '#783922');
      poly('M7 -15 Q11 -20 14 -18 L19 -19 Q21 -16 18 -14 Q12 -10.5 7 -15Z', ivory);
      oval(13.42, -20.42, 1.09, 1.01, ink);
      oval(19.46, -18.29, 1.45, 1.17, ink);
      paint(trace([14, -15.4], [[15.27, -14.33, 17.57, -15.42]]), null, 0.73);
      line(
        [
          [3.34, -16.58],
          [9.51, -11.39],
        ],
        ink,
        2.77
      );
      line(
        [
          [3.34, -16.58],
          [9.51, -11.39],
        ],
        '#ce3022',
        1.52
      );
      oval(9.48, -10.69, 1.35, 1.36, '#ffcb51', 0.48);
    });
  }

  function carryOnShoulders(ctx) {
    // Convert the two child's knees into adult space once. The shins
    // come in front of the jacket and behind the gripping fingers.
    for (const side of [-1, 1]) {
      const x = side * 11.77 - 0.55;
      const arm = ctx.pose[side === 1 ? 6 : 7],
        p = arm.slice(2);
      const k = [x, -84.22],
        ankle = [x + side * 1.03, -64.21];
      const outside = side === 1 ? '#ce3622' : '#ed4324';
      const cuff = move(ankle, 0, -2);
      rod(k, cuff, outside, 5.37, 0.92);
      const n = normal(k, cuff);
      line([sum(k, mul(n, 1.72)), sum(cuff, mul(n, 1.72))], '#ffce8388', 0.54);
      local(
        ...ankle,
        0.64,
        () => {
          poly(
            'M-4 -3 L3 -3 L4.79 -.26 L8.74 .33 Q10.39 1.48 10.21 3.51 Q7.36 4.66 -4 3.63 Z',
            '#fff2c2',
            1.32
          );
          line(
            [
              [-3.44, 2.48],
              [9.26, 2.12],
            ],
            '#b73727',
            1.01
          );
        },
        0.64,
        0.18
      );
      const grip = move(p, -side * 0.31, -2.7);
      armCloth(
        arm.slice(0, 2),
        lerpPt(arm, grip, 0.38),
        grip,
        3.61,
        3.26,
        2.53,
        side === 1 ? shade(ctx.style.shirt, -0.17) : ctx.style.shirt,
        1.02
      );
      curledHand(grip, ctx.style.skin, side * 0.62, 1.05);
    }
  }

  // A purchase is an event. Being in a shopping centre, texting or
  // opening an umbrella does not imply that either hand carries a bag.
  const purchaseMarks = {
    'Galleria 1': ['LE MONT', 'SÈVE', 'ALBA', 'ORBE'],
    'Galleria 2': ['FOLD', 'AVEN', 'ALTO', 'ÉLAN'],
    'Galleria 3': ['LUNE', 'OTTO', 'LAVEN', 'OPALE'],
    'Galleria 4': ['ATLAS', 'DASH', 'RELAY'],
    'Galleria 5': ['FOLIO', '页间', 'POM'],
    'Galleria 6': ['焙房', 'LILT'],
  };
  const isShoppingBag = (item) => item === 'bag' || item === 'bags';
  function chooseBelongings(S, id, mode, foot, H) {
    const z = S.zone || 'Interior',
      pass = personSeed(id, 823) / 4294967296;
    const shop = /^L[1-6] · /.test(z),
      gallery = z.startsWith('Galleria');
    const onStreet = ['Traffic', 'Pavement', 'Skywalk', 'Entrance apron'].includes(z);
    const door = z.startsWith('Doors');
    // Values are composition choices for those already carrying something.
    const limit = door
      ? 0.48
      : z === 'Entrance apron'
        ? 0.42
        : z === 'Pavement'
          ? 0.345
          : z === 'Traffic'
            ? 0.15
            : z === 'Skywalk'
              ? 0.25
              : z === 'Atrium'
                ? 0.22
                : z === 'Escalator'
                  ? 0.29
                  : z === 'Inner foyer'
                    ? 0.33
                    : z === 'Terrace passage'
                      ? 0.29
                      : gallery
                        ? z === 'Galleria 6'
                          ? 0.17
                          : 0.48
                        : shop
                          ? 0.36
                          : 0;
    const stationary =
      S.role === 'staff' ||
      S.apron ||
      S.child ||
      S.rail ||
      seatedPose(mode) ||
      S.music ||
      [
        'deliver',
        'offer',
        'reading',
        'carry',
        'selfie',
        'shelter',
        'pour',
        'photo',
        'sitRead',
        'call',
        'phone',
        'push',
      ].includes(mode);
    if (onStreet && S.shades) S.shades = false;
    if (S.role === 'staff' || S.apron || S.seat || S.music) {
      S.scarf = false;
      S.shoulderBag = false;
      S.pack = false;
    }
    if (onStreet && !S.age && S.shoulderBag && personSeed(id, 824) % 3 === 0) S.shoulderBag = false;
    if (S.crossing || S.higherFoot || mode === 'shelter' || S.pack) S.shoulderBag = false;
    const candidate = isShoppingBag(S.item) || isShoppingBag(S.farItem);
    // A sightline limit keeps the bag silhouettes from merging. People
    // already in a rehearsed pair retain their portrait when opened alone.
    const busy = () =>
      !S.group &&
      audit.figures.some(
        (f) =>
          f.shopBag &&
          abs(foot[0] - f.foot[0]) < (f.height + H) * 0.48 &&
          abs(foot[1] - f.foot[1]) < H * 0.67
      );
    if (candidate) {
      const retain = !stationary && z !== 'L1 · passage' && pass < limit && !busy();
      if (retain) {
        S.shopBag = true;
        S.shoulderBag = false;
        S.pack = false;
        const palette =
          purchaseMarks[z] ||
          (/Doors -1/.test(z)
            ? ['ORIEL']
            : door
              ? ['VÉRAN']
              : ['FOLD', 'AVEN', 'FOLIO', 'ORIEL', 'ALTO', 'LUNE', 'RELAY']);
        S.mark = palette[personSeed(id, 927) % palette.length];
        S.tallBag = ['ORIEL', 'ALTO', 'LUNE'].includes(S.mark) && personSeed(id, 338) % 2 === 0;
        const mult = (gallery || door) && personSeed(id, 613) % 13 === 1;
        if (isShoppingBag(S.item)) S.item = mult ? 'bags' : 'bag';
        if (isShoppingBag(S.farItem)) S.farItem = S.item ? null : 'bag';
      } else {
        if (isShoppingBag(S.item)) S.item = null;
        if (isShoppingBag(S.farItem)) S.farItem = null;
        if (
          onStreet &&
          !stationary &&
          !S.item &&
          !S.farItem &&
          !S.hand &&
          !S.higherFoot &&
          !S.pack &&
          pass > 0.88 &&
          mode !== 'wave'
        ) {
          S.item = 'foldedUmbrella';
          S.bag = ['#2e4255', '#614b57', '#d15640', '#96acb0'][id % 4];
        }
      }
    }
    if (S.item === 'case' && (S.child || S.pack || pass > 0.29)) S.item = null;
    if (S.farItem === 'case' && (S.pack || pass > 0.37)) S.farItem = null;
    if (S.item || S.farItem) S.shoulderBag = false;
  }

  const articles = {
    checking: [null, 'phone'],
    coffee: ['latte'],
    briefing: ['ticket'],
    selfie: [null, 'phone'],
    railPhone: ['phone'],
    phone: ['phone'],
    photo: ['phone'],
    call: ['phone'],
    drink: ['latte'],
    sip: ['latte'],
    deliver: ['tray'],
    text: [null, 'phone'],
    reading: ['book'],
    sitRead: ['book'],
    carry: ['gift'],
    roll: ['roller'],
    shuffle: ['cane'],
    wave: [null],
    shelter: ['umbrella'],
  };
  // Preserve all authored interactions. Resolve neighbours within the
  // same kind of free activity, not across seats, stairs or prop contacts.
  const alternatives = [
    ['approach', 'stroll', 'stepOut', 'stride', 'swing', 'brisk', 'hurry'],
    [
      'turn',
      'look',
      'wait',
      'pause',
      'folded',
      'pocket',
      'idle',
      'hip',
      'glance',
      'lapel',
      'gesture',
      'photo',
      'call',
      'observe',
    ],
    ['bench', 'attentive', 'applaud', 'spectator'],
    ['cross', 'crossed', 'listen', 'seated'],
  ];
  function chooseActivity(mode, dir, options, point, h, key) {
    const pool = alternatives.find((p) => p.includes(mode));
    if (!pool || options.hand || options.rail || options.farItem) return mode;
    const used = new Set();
    for (const f of audit.figures) {
      if (
        Math.sign(f.direction) === Math.sign(dir) &&
        abs(f.foot[0] - point[0]) < max(h, f.height) * 0.88 &&
        abs(f.foot[1] - point[1]) < max(h, f.height) * 0.39
      )
        used.add(f.pose);
    }
    if (!used.has(mode)) return mode;
    const free = pool.filter(
      (m) =>
        !used.has(m) && (!options.item || pool === alternatives[0] || m === 'pause' || m === 'turn')
    );
    return free.length ? free[personSeed(key, 776) % free.length] : mode;
  }
  function figure(x, y, h, key, mode, dir = 1, options = {}) {
    if (!fine) return;
    const tf = g.getTransform();
    const observer = (a, b) => [
      (tf.a * a + tf.c * b + tf.e + ox) / scale,
      (tf.b * a + tf.d * b + tf.f + oy) / scale,
    ];
    const height = (Math.hypot(tf.c, tf.d) * h) / scale;
    const requested = mode;
    const street = options.zone === 'Entrance apron';
    // Arrange the walkers in the narrow gaps around the family's
    // sightline. Keep the positions and original blocking marks intact.
    if (street && key === 196886) {
      options = { ...options, originalDir: dir };
      dir = -1;
    }
    if (street && key === 197316) mode = 'stepOut';
    if (street && key === 197322 && observer(x, y)[0] > 580) {
      options = {
        ...options,
        scarf: false,
        hat: '',
        cut: 'fade',
        back: false,
        slender: false,
        skirt: false,
      };
      mode = 'text';
    }
    if (street && key === 201195) {
      options = {
        ...options,
        originalDir: dir,
        stooping: true,
        glasses: false,
        shades: false,
        pattern: 'plain',
        smile: 'half',
        slender: true,
        skirt: false,
        hat: '',
        yaw: 0.85,
        cut: 'sweep',
        style: 'jacket',
        shirt: '#456c76',
        back: false,
        scarf: false,
        shoulderBag: false,
      };
      dir = -1;
      mode = 'lean';
    }
    if (options.crowd) mode = chooseActivity(mode, dir * tf.a, options, observer(x, y), height, key);
    // Reused layout IDs occur on different floors and street rows. Give
    // them separate faces while keeping the original location keys.
    const repeat = options.crowd && audit.figures.some((f) => f.key === key);
    const seedKey = repeat ? personSeed(key, 701 + audit.figures.length) : key;
    const id = tile?.peopleSeed ? personSeed(seedKey, 11) : seedKey;
    if (repeat && !options.hand && !options.item && !options.rail && travelling.has(mode))
      mode = 'stroll';
    const style = lookbook(id, options);
    if (style.audienceView && style.back && mode === 'photo') {
      style.yaw = 0.1;
      style.pack = false;
    }
    if (style.crossing && !style.hand && mode !== 'shelter') {
      style.yaw = 0.33;
      style.lookOver = false;
    }
    style.direction = options.direction ?? dir;
    if (options.slender === false && options.skirt === undefined) style.skirt = false;
    if (style.style === 'dress') style.skirt = true;
    if (['kneel', 'kneelTie', 'shoe', 'skip', 'frolic', 'perched'].includes(mode)) {
      style.skirt = false;
      style.shorts = false;
      if (style.style === 'dress' || style.style === 'coat') style.style = 'shirt';
    }
    if (seatedPose(mode) || mode === 'roll') style.shoulderBag = false;
    if (mode === 'photo') {
      style.item = 'phone';
      style.hat = '';
    }
    if (style.apron) {
      style.skirt = false;
      style.scarf = false;
      style.hat = '';
      style.shoulderBag = false;
    }
    if (style.child) {
      style.glasses = false;
      style.shades = false;
      style.hair = '#2a2024';
      style.shoulderBag = false;
      style.scarf = false;
    }
    if (mode === 'deliver' || mode === 'drink' || mode === 'photo' || mode === 'phone')
      style.shoulderBag = false;
    const pose = gestures[mode]?.map((v) => (Array.isArray(v) ? [...v] : v));
    if (!pose) throw new Error('Undefined gesture ' + mode);
    if (articles[mode]) {
      style.item = articles[mode][0];
      if (articles[mode][1]) style.farItem = articles[mode][1];
    }
    if (mode === 'selfie' || mode === 'text' || mode === 'wave') style.item = options.item ?? null;
    if (style.child) style.age = false;
    if (style.age && style.child === false && options.hair === undefined && options.cut === 'bun')
      style.hair = '#79695e';
    if (
      style.shades &&
      (style.age ||
        style.glasses ||
        ['photo', 'railPhone', 'phone', 'reading', 'sitRead', 'keys', 'checking'].includes(mode))
    )
      style.shades = false;
    if (style.back) {
      style.scarf = false;
      if (style.shoulderBag && !style.pack && !style.item && pose[3] < 0.48 && !seatedPose(mode))
        style.pack = true;
    }
    if (style.back || style.pack || style.item || style.scarf || style.rail) style.shoulderBag = false;
    if (
      style.back &&
      !(options.audienceView && mode === 'photo') &&
      ['phone', 'call', 'text', 'photo', 'sip', 'drink', 'carry', 'checking', 'railPhone'].includes(
        mode
      )
    )
      style.back = false;
    if (style.pack && !style.back) style.pack = false;
    if (style.hat && style.cut === 'bun') style.cut = 'bob';
    if (style.style === 'dress' && !style.skirt) style.style = 'blouse';
    if (['stepOut', 'downhill', 'shelter', 'approach', 'turn'].includes(mode))
      style.yaw = options.yaw ?? (style.crossing ? 0.33 : 0.18);
    if (['skip', 'stepOut', 'downhill'].includes(mode)) style.skirt = false;
    if (
      !style.child &&
      !style.apron &&
      style.role !== 'staff' &&
      !style.hat &&
      !style.age &&
      ['text', 'stroll', 'brisk', 'ride'].includes(mode) &&
      key % 7 === 2
    )
      style.headphones = true;
    if (mode === 'shelter') {
      style.item = 'umbrella';
      style.farItem = null;
    }
    chooseBelongings(style, seedKey, mode, observer(x, y), height);
    if (style.higherFoot) {
      const [x, y] = style.higherFoot;
      const climbing = mode === 'upstairs';
      const kneeX = climbing ? x * 0.65 + 7.8 : x * 0.52 + 3.9;
      const kneeY = climbing ? y - 15.2 : y - 11.3;
      pose[4] = [kneeX, kneeY, x, y - 4, climbing ? 0.038 : 0.065];
      style.skirt = false;
      if (style.style === 'dress' || style.style === 'coat') style.style = 'jacket';
    }
    const variant = stance(pose, style, mode, seedKey);
    // A replacement for a leaning guest can put an upright face over
    // somebody behind. Keep both feet fixed and shift weight into free space.
    if (style.rail && !style.hand) {
      const at = (dx) =>
        observer(x + dir * (pose[1][0] + 0.76 + dx) * h * 0.01, y + (pose[1][1] - 7.62) * h * 0.01);
      const close = audit.figures.filter((f) => distance(f.head, at(0)) < height * 0.35);
      const gap = (dx) => min(...close.map((f) => distance(f.head, at(dx)) / (f.height + height)));
      if (gap(0) < 0.094) {
        const best =
          [0, 4, -4, 7, -7]
            .filter((k) => abs(pose[1][0] + k - pose[0][0]) < 10.9)
            .sort((a, b) => gap(b) - gap(a))[0] || 0;
        pose[0][0] += best * 0.31;
        pose[1][0] += best;
        for (const i of [6, 7]) {
          pose[i][0] += best * 0.61;
          pose[i][2] += best * (pose[i][3] < -64 ? 1 : 0.49);
        }
      }
    }
    resolveArm(pose, style, mode, true);
    resolveArm(pose, style, mode, false);
    if (style.audienceView && style.back && mode === 'photo') {
      pose[3] = 0.28;
      pose[6] = [20, -70, 15, -93];
      pose[7] = [-12, -71, 7, -93];
    }
    const face = identity(style, pose, mode, seedKey);
    if (style.back && style.pack && pose[3] < 0.61) {
      style.packShape = personSeed(key, 376) % 3;
      if (pose[3] > 0.35 && face.view === 'profile') style.pack = false;
      let bag = style.bag;
      const close = audit.figures.filter(
        (f) => f.pack && distance(f.foot, observer(x, y)) < height * 1.42
      );
      const used = (t) => close.some((f) => f.pack === t);
      if (used(bag) || [style.item, style.farItem].some((t) => ['bag', 'case', 'bags'].includes(t))) {
        const palette = ['#9d462c', '#527579', '#b78353', '#364562', '#e5c694', '#773341', '#24514a'];
        const start = personSeed(key, 117) % palette.length;
        for (let i = 0; i < palette.length; i++) {
          const c = palette[(start + i) % palette.length];
          if (c !== style.bag && !used(c)) {
            bag = c;
            break;
          }
        }
      }
      if (style.pack) style.packColour = bag;
    }
    const ctx = {
      style,
      pose,
      mode,
      face,
      variant,
      pelvis: pose[0],
      throat: pose[1],
      depth: pose[3],
      sit: seatedPose(mode),
    };
    const r = h * 0.01;
    const head = observer(x + face.x * r * dir, y + face.y * r);
    // Escalator clearances use the original blocking marks, before the live
    // hairstyle. A changed crowd cannot move glazing or hanging artwork.
    const mark = gestures[options.reservedPose || requested],
      prior = lookbook(options.reservationId ?? key, options);
    const originalTilt = style.rail
      ? 0.19
      : style.music || style.byWindow || style.puddleParent
        ? lookbook(key).tilt
        : prior.tilt;
    const t = mark[2] + originalTilt;
    const reserved = observer(
      x + (mark[1][0] + (options.lookOver ? -1 : 0.8) + t * 3.2) * r * (options.originalDir ?? dir),
      y + (mark[1][1] - 8.36 + abs(t) * 1.9) * r
    );
    // Don't put the same coat twice in the same little knot of people.
    // Keep assigned uniforms and the colours of the paired studies.
    if ((!options.shirt || style.rail) && options.direction === undefined) {
      const nearby = audit.figures.filter(
        (f) =>
          (style.party && style.party === f.party) ||
          (abs(f.head[0] - head[0]) < 46 && abs(f.head[1] - head[1]) < 41)
      );
      const similar = (a, b) =>
        [1, 3, 5].reduce(
          (r, j) => r + (parseInt(a.slice(j, j + 2), 16) - parseInt(b.slice(j, j + 2), 16)) ** 2,
          0
        ) <
        101 ** 2;
      const repeated = (tone) =>
        nearby.some((f) => f.top === tone || (style.rail && f.rail && similar(tone, f.top)));
      if (repeated(style.shirt)) {
        const start = personSeed(key, 317) % tops.length;
        let best = -1;
        for (let i = 0; i < tops.length; i++) {
          const next = tops[(start + i) % tops.length];
          if (!repeated(next)) {
            style.shirt = next;
            break;
          }
          if (!style.rail) continue;
          let score = Infinity;
          for (const f of nearby) {
            if (f.party === style.party && f.top === next) {
              score = -1;
              break;
            }
            const diff = hypot(
              ...[1, 3, 5].map(
                (k) => parseInt(f.top.slice(k, k + 2), 16) - parseInt(next.slice(k, k + 2), 16)
              )
            );
            score = min(score, diff + distance(head, f.head) * (f.rail ? 1.1 : 2.5));
          }
          if (score > best) {
            style.shirt = next;
            best = score;
          }
        }
      }
    }
    audit.figures.push({
      key,
      shopMark: style.shopBag ? style.mark : undefined,
      viewing: !!style.audienceView,
      windowView: !!style.windowView,
      contacts: [style.hand, style.secondHand]
        .filter(Boolean)
        .map((t) => ({
          side: t.side,
          target: t.target,
          reach: distance(shoulderJoint(pose, style, t.side === 'far'), t.target),
          err: distance(t.target, pose[t.side === 'far' ? 6 : 7].slice(2)),
        })),
      zone: style.zone || 'Interior',
      farItem: style.farItem,
      activity: style.activity,
      shopBag: !!style.shopBag,
      role: style.role,
      group: style.group,
      seat: style.seat,
      reserved,
      pack: style.packColour,
      pose: mode,
      view: face.view,
      variant,
      party: style.party,
      rail: !!style.rail,
      office: !!style.office,
      head,
      foot: observer(x, y),
      height,
      direction: (dir * tf.a) / scale,
      style: style.style,
      top: style.shirt,
      skirt: style.skirt,
      back: !!style.back,
      item: style.item,
    });
    if (empty) return;
    seeded(key + 356, () =>
      local(
        x,
        y,
        r * dir,
        () => {
          wetFootprint(ctx, key);
          humanLeg(ctx, true);
          humanLeg(ctx, false);
          if (style.skirt) skirt(ctx);
          // A bent forearm crosses the chest when facing the observer.
          // Seen from behind, that same arm disappears behind the jacket.
          const facingFront =
            (!style.back && ctx.depth < 0.61) ||
            ['text', 'checking', 'prop', 'call'].includes(mode) ||
            (ctx.face.view === 'rear' &&
              [
                'turn',
                'stroll',
                'stepOut',
                'approach',
                'downhill',
                'pause',
                'idle',
                'wait',
                'look',
              ].includes(mode));
          const bothBehind =
            style.back &&
            ctx.depth < 0.44 &&
            !style.higherFoot &&
            ![
              'turn',
              'stroll',
              'stepOut',
              'approach',
              'downhill',
              'pause',
              'idle',
              'wait',
              'look',
            ].includes(mode) &&
            mode !== 'lift' &&
            mode !== 'perched';
          if (!facingFront) sleeve(ctx, true);
          if (bothBehind) sleeve(ctx, false);
          silhouette(ctx);
          if (facingFront) sleeve(ctx, true);
          headStudy(ctx);
          if (style.music) playStrings(ctx);
          if (style.shoulderBag) {
            const [x, y] = pose[0],
              a = move(pose[1], -4.91, 1.87);
            const bx = x - 8.61,
              by = y - 1.44;
            rod(a, [bx, by - 3], style.bag, 1.43, 0.51);
            box(bx - 5, by - 6, 12.7, 10.16, 2.33, style.bag, 1.19);
            line(
              [
                [bx - 5, by - 2.61],
                [bx + 7.71, by - 2.33],
              ],
              ink,
              0.68
            );
          }
          if (!bothBehind) sleeve(ctx, false);
          if (style.carryChild) carryOnShoulders(ctx);
          if (style.music) playBow(ctx);
          if (style.back && ctx.depth < 0.61 && style.pack) rucksack(ctx);
          if (mode === 'shelter' && !style.underShared) {
            rainCanopy(
              11.27,
              -105.08,
              35.6,
              style.umbrella || '#286d88',
              style.sway * 0.127,
              style.clearRain
            );
          }
        },
        r
      )
    );
    return ctx;
  }
  // Small groups are blocked in the same 100-unit figure space. Contact
  // points are shared: seat surfaces, chair legs, hands and the push bar.
  const crew = {
    role: 'staff',
    shirt: '#182438',
    style: 'jacket',
    slender: false,
    cut: 'fade',
    under: '#fff7e3',
    pattern: 'plain',
    pants: '#1e2938',
    hat: '',
    shades: false,
    skirt: false,
    shoes: '#1c2029',
    shoulderBag: false,
    scarf: false,
  };
  const server = {
    ...crew,
    shirt: '#fff2da',
    style: 'shirt',
    apron: '#334251',
    slender: true,
    cut: 'bun',
  };
  const cylinderHat = (x, y, w, h, c) => {
    rect(x - w, y - h, 2 * w, h, c, 1);
    oval(x, y - h, w, w * 0.31, shade(c, 0.16), 0.96);
  };
  function stoolAt(x, y, s, dir = 1, c = '#c8824a', tall = false, back = true) {
    local(
      x,
      y,
      s * dir,
      () => {
        const high = tall ? 34.6 : 23.34;
        for (let k of [-1, 1]) {
          line(
            [
              [k * 9, -high],
              [k * 11.6, 0],
            ],
            ink,
            1.66
          );
          line(
            [
              [k * 10 + 1.23, -high],
              [k * 12 + 1.34, -0.87],
            ],
            '#aa7050',
            0.59
          );
        }
        if (tall)
          line(
            [
              [-10, -12],
              [21, -12],
            ],
            ink,
            1.35
          );
        if (back) {
          paint(
            trace(
              [-10.6, -high + 0.2],
              [
                [-12, -high - 12],
                [-14.86, -high - 24.43, -5.23, -high - 22.54],
                [-3.41, -high - 8],
                [-3.71, -high + 1.21],
              ],
              true
            ),
            shade(c, -0.16),
            1.37
          );
        }
        box(-11.24, -high - 1.67, 22.7, 3.92, 1.4, c, 1.34);
      },
      s
    );
  }
  function coffeeTable(x, y, r, wide, top = 43, kind = 'tea', order = 0) {
    const color = kind === 'tea' ? '#eac597' : kind === 'desk' ? '#b99167' : '#efddd1';
    const w = wide * 0.5;
    oval(x, y, w * r * 0.71, r * 2.53, '#130f203d');
    local(x, y, r, () => {
      if (kind === 'desk') {
        for (let t of [-1, 1]) rod([t * (w - 2), -top + 2], [t * (w - 2), -0.52], '#775949', 1.4, 0.44);
        box(-w, -top, 2 * w, 3, 0.71, color, 1.23);
      } else {
        oval(0, -1.39, 8.82, 1.96, '#946843', 1.07);
        rod([0, -top], [0, -2.14], '#ae8043', 2.48, 0.76);
        oval(0, -top + 2.02, w, 3.62, '#916443', 1.06);
        oval(0, -top, w, 3.87, color, 1.06);
      }
      if (kind === 'tea' || kind === 'bistro') {
        if (order === 1 || order === 3) {
          for (const s of [-1, 1]) {
            const X = s * w * 0.58;
            oval(X, -top, 5.22, 1.31, cream, 0.81);
            if (order === 1) {
              paint(
                trace(
                  [X - 4, -top - 3.61],
                  [[X - 3, -top + 1.31, X + 3, -top + 1.31, X + 4, -top - 3.61]],
                  true
                ),
                '#26636b',
                0.89
              );
              oval(X, -top - 3.67, 4, 1.06, '#dc8126', 0.64);
              for (let j = -1; j < 2; j++)
                oval(X + 1.81 * j, -top - 4.61, 0.98, 0.77, j ? '#5b763d' : light, 0.32);
            } else {
              poly(
                [
                  [X - 3, -top - 1],
                  [X + 3, -top - 1],
                  [X + 1, -top - 5],
                  [X - 3, -top - 4],
                ],
                '#d7924a',
                0.67
              );
              oval(X, -top - 5, 1.37, 1.07, '#b5332f', 0.54);
            }
          }
          const neck = order === 1 ? '#275044' : '#a05337';
          box(-2.13, -top - 8, 4.26, 8, 0.93, neck, 0.69);
          rect(-1.11, -top - 11.25, 2.22, 3.61, neck, 0.56);
          rect(-1.74, -top - 5, 3.44, 3.57, light);
          return;
        }
        for (let i of [-1, 1]) {
          const x = i * (w * 0.64);
          oval(x, -top, 4.71, 1.03, '#fff9e9', 0.76);
          oval(x + 3, -top - 2.66, 1.49, 1.36, null, 0.73);
          poly(
            [
              [x - 2.9, -top - 4.7],
              [x + 2.91, -top - 4.72],
              [x + 2.08, -top],
              [x - 2.13, -top],
            ],
            '#faf4e5',
            0.89
          );
          oval(x, -top - 4.66, 2.87, 0.93, '#6f4230', 0.71);
        }
        if (kind === 'bistro') {
          oval(-1, -top - 0.68, 6, 1.44, light, 0.92);
          for (const [x, v] of [
            [-4, 1.4],
            [-1, 3.71],
            [1.68, 2.16],
          ])
            oval(x, -top - v, 1.73, 1.44, pick(['#c95527', '#758936', '#e6a644']), 0.48);
          poly(
            [
              [2, -top - 1],
              [3, -top - 12],
              [1, -top - 12],
              [0, -top],
            ],
            '#2a604a',
            0.91
          );
        } else {
          box(-3.22, -top - 5.46, 5.4, 5.83, 1.71, '#579695', 1);
          for (let i = 0; i < 3; i++) {
            const X = -4 + 3 * i,
              Y = -top - 12 - 3 * (i % 2);
            line(
              [
                [-0.73, -top - 4.18],
                [X, Y],
              ],
              '#294832',
              0.91
            );
            oval(X, Y, 1.51, 1.71, i === 1 ? '#dd4437' : '#f1a527', 0.65);
          }
        }
      }
    });
  }
  function scenePair(name, key, dir = 1, theme = '#a66146', wordmark = 'ORIEL', zone = '') {
    // Canonical floor y=0, all distances from this group's midpoint.
    const actor = (x, pose, d, add = {}, s = 1, y = 0) => {
      const id = key + round((x + 121) * 37 + y * 23);
      const body = figure(x, y, 100 * s, id, pose, d, {
        ...add,
        zone,
        group: key,
        activity: name,
        direction: d * dir,
      });
      // After a prop is drawn a short foreground detail can use the
      // exact same joints, including the group and individual mirrors.
      return (paint) => {
        if (body) local(x, y, s * d, () => paint(body), s);
      };
    };
    if (encounters[name]) {
      encounters[name](actor, { key, color: theme, dir, wordmark });
      return;
    }
    if (name === 'companions') {
      const level = rand(-55, -50),
        short = rand(0.91, 0.998),
        tall = rand(1.014, 1.085);
      actor(
        -18,
        'together',
        1,
        {
          slender: true,
          mark: pick(shoppingMarks),
          item: pick(['bags', 'bag', null]),
          yaw: 0.75,
          hand: { side: 'far', target: [17.45 / short, level / short] },
        },
        short
      );
      actor(
        18,
        'together',
        -1,
        {
          mark: pick(shoppingMarks),
          slender: false,
          hand: { side: 'far', target: [17.83 / tall, level / tall] },
          yaw: 0.67,
          skirt: false,
          item: odds(0.51) ? 'case' : null,
        },
        tall
      );
    }
    if (name === 'family' && key === 571) {
      // The arms use a common point. The parent's other hand carries the
      // umbrella. Preserve the original pair's position and projected scale.
      const kid = rand(0.59, 0.72),
        level = -48.6;
      rand(-51, -47);
      const rushing = odds(0.43);
      if (!empty) puddle();
      actor(-17.9, 'stroll', 1, {
        puddleParent: true,
        reservedPose: 'stroll',
        mark: pick(shoppingMarks),
        item: 'foldedUmbrella',
        style: 'coat',
        shirt: '#166572',
        pattern: 'plain',
        bag: '#d63323',
        hand: { side: 'far', target: [17.38, level] },
        yaw: 0.83,
        hat: '',
        slender: true,
        cut: 'bun',
        tilt: 0.28,
        smile: 'smile',
        skirt: false,
        scarf: false,
        shades: false,
      });
      actor(
        19.4,
        rushing ? 'frolic' : 'swing',
        1,
        {
          child: true,
          dancing: true,
          hat: '',
          slender: true,
          cut: 'crop',
          style: 'hood',
          shirt: '#ffc416',
          pants: '#294866',
          shoes: '#d82825',
          bag: '#f7aa25',
          broad: 1.14,
          pattern: 'plain',
          smile: 'laugh',
          hand: { side: 'near', target: [-19.92 / kid, level / kid] },
          skirt: false,
        },
        kid
      );
      return;
    }
    if (name === 'family') {
      const kid = rand(0.59, 0.72);
      const common = rand(-51, -47);
      const rushing = odds(0.43);
      actor(-17.9, 'stroll', 1, {
        mark: pick(shoppingMarks),
        item: pick(['bag', 'bag', null]),
        hand: { side: 'far', target: [17.38, common] },
        yaw: 0.73,
        hat: '',
      });
      actor(
        19.4,
        rushing ? 'frolic' : 'swing',
        1,
        {
          child: true,
          cut: pick(['bob', 'pony', 'wave', 'crop']),
          style: pick(['tee', 'hood', 'jacket']),
          shirt: pick(['#ef9825', '#147abe', '#f73d25', '#199888', '#fbca2f']),
          hat: odds(0.38) ? 'cap' : '',
          hand: { side: 'near', target: [-19.2 / kid, common / kid] },
          skirt: false,
        },
        kid
      );
    }
    if (name === 'pram') {
      actor(-28.5, 'push', 1, {
        style: pick(['jacket', 'shirt', 'jumper']),
        slender: false,
        skirt: false,
        hand: { side: 'near', target: [26.71, -56.4] },
        secondHand: { side: 'far', target: [34.99, -56.8] },
      });
      if (empty) return;
      for (let x of [0, 35]) {
        oval(x, -5, 5.13, 5.03, ink);
        oval(x, -5, 2.48, 2.41, '#baaba0', 0.6);
      }
      rod([0, -6], [32, -34], cream, 1.56, 0.93);
      rod([-1.5, -56.83], [34.56, -5], cream, 1.53, 0.81);
      line(
        [
          [-2.22, -56.91],
          [7, -56.91],
          [15, -39.63],
        ],
        ink,
        2.02
      );
      poly('M6 -33.5 L32 -35 Q38 -27 42 -21 L24 -18 L14 -23Z', '#433544', 1.37);
      oval(23, -36.5, 4.9, 5.34, '#f8bf91', 0.93);
      poly('M18 -35 Q16 -41 21 -42.44 Q25 -44 27.27 -39.52 Q23 -40 21 -38 L20 -35Z', '#633330', 0.61);
      oval(25.63, -36.57, 0.51, 0.73, ink);
      paint(trace([24.78, -34.25], [[25.69, -33.6, 26.72, -34.29]]), null, 0.53, '#9e4624');
      poly('M8 -28 Q8 -35 11 -42 Q15 -54 33 -47 L31 -43 Q20 -43 19 -28Z', '#345577', 1.68);
      poly('M36 -25 Q33 -30 28 -31 L18 -26 L23 -22Z', '#efa02d', 0.96);
    }
    if (name === 'fitting') {
      stoolAt(-46, 0, 1, 1, theme, false, false);
      actor(-46, 'shoe', 1, {
        cut: 'bob',
        slender: true,
        shirt: '#ece2c4',
        pants: '#16476c',
        style: 'blouse',
        shoes: '#bd3622',
        pattern: 'plain',
      });
      const fitting = actor(37, 'kneel', -1, {
        ...crew,
        shirt: '#314554',
        cut: 'bun',
        slender: true,
        hand: { side: 'far', target: [32, -12] },
        secondHand: { side: 'near', target: [25, -12.4] },
      });
      box(-3, -6.41, 18, 6.38, 1.02, '#dc7544', 1.02);
      box(-4, -8, 20, 2.8, 0.69, '#f29b42', 1);
      footwear([4, -11], 0, '#d8412f', false, true);
      fitting((ctx) => {
        const [u, v] = ctx.pose[7].slice(2);
        line(
          [
            [u - 1, v - 1],
            [u + 1.6, v + 0.29],
            [u + 3.5, v + 0.23],
          ],
          '#fff0d7',
          0.66
        );
        curledHand([u, v], ctx.style.skin, -0.43, 0.91);
        curledHand(ctx.pose[6].slice(2), shade(ctx.style.skin, -0.12), -0.83, 0.79);
      });
    }
    if (name === 'tea' || name === 'meal' || name === 'laptop' || name === 'bar') {
      const bar = name === 'bar';
      const left = bar ? -34 : -36.81,
        right = bar ? 37 : 38.16;
      stoolAt(left, 0, 1, 1, theme, bar, !bar);
      stoolAt(right, 0, 1, -1, theme, bar, !bar);
      actor(left, bar ? 'stool' : name === 'laptop' ? 'keys' : odds(0.48) ? 'sitTalk' : 'sip', 1, {
        shoulderBag: false,
      });
      actor(right, bar ? 'stool' : name === 'laptop' ? 'sitRead' : odds(0.38) ? 'sitTalk' : 'sit', -1, {
        shoulderBag: false,
      });
      coffeeTable(
        0,
        0,
        1,
        39.45,
        bar ? 51.1 : 42.08,
        name === 'meal' ? 'bistro' : name === 'laptop' ? 'desk' : 'tea',
        name === 'meal' ? key % 2 : name === 'tea' && key % 3 === 2 ? 3 : 0
      );
      if (name === 'laptop') {
        poly(
          [
            [-10, -42],
            [-12, -53.2],
            [1.11, -54.47],
            [4, -42],
          ],
          '#9cabb3',
          1.04
        );
        oval(-4.37, -48.27, 1, 1.24, cream);
        line(
          [
            [-18, -42.43],
            [4, -42],
          ],
          ink,
          1.5
        );
      }
    }
    if (name === 'pair' && key === 2356) {
      // A short stop at the door. Both people are following the dog.
      const poseL = pick(['gesture', 'wait', 'folded', 'pause']);
      const bag = odds(0.66),
        s = rand(0.923, 1.036);
      const poseR = pick(['pocket', 'pause', 'glance']);
      odds(0.4); // Same height stream as the two people in the earlier edition.
      const t = rand(0.91, 1.087);
      actor(
        -23,
        'pause',
        1,
        {
          reservedPose: poseL,
          onLeash: true,
          hand: { side: 'far', target: [15.41, -48] },
          hat: '',
          glasses: false,
          slender: true,
          style: 'jumper',
          shirt: '#2c588b',
          pattern: 'stripes',
          skirt: false,
          cut: 'bob',
          yaw: 0.73,
          smile: 'smile',
          shoulderBag: bag,
        },
        s
      );
      actor(
        21,
        'pause',
        -1,
        {
          reservedPose: poseR,
          greetsDog: true,
          shoulderBag: false,
          style: 'jacket',
          shirt: '#b84132',
          pants: '#364955',
          cut: 'wave',
          slender: false,
          hat: '',
          skirt: false,
          glasses: true,
          pattern: 'plain',
          yaw: 0.74,
          smile: 'smile',
        },
        t
      );
      if (!empty) littleDog(-23 + s * 15.41, -48 * s);
      return;
    }
    if (name === 'pair') {
      actor(
        -23,
        pick(['gesture', 'wait', 'folded', 'pause']),
        1,
        { item: null, shoulderBag: odds(0.66) },
        rand(0.923, 1.036)
      );
      actor(
        21,
        pick(['pocket', 'pause', 'glance']),
        -1,
        { item: odds(0.4) ? 'case' : null },
        rand(0.91, 1.087)
      );
    }
    if (name === 'reading') {
      stoolAt(-24, 0, 1, 1, theme, false, true);
      actor(-24, 'sitRead', 1, { shoulderBag: false });
      actor(35, 'reading', -1, { cut: 'bun', skirt: true, shirt: '#498389' });
    }
    if (name === 'photo') {
      actor(-44, 'photo', 1, {
        hat: '',
        glasses: false,
        slender: false,
        cut: 'sweep',
        style: 'jacket',
        skirt: false,
      });
      actor(42, 'turn', -1, {
        item: 'bag',
        cut: 'long',
        style: 'dress',
        shirt: '#b42e20',
        slender: true,
      });
    }
    if (name === 'consult') {
      actor(-28, 'lean', 1, {
        shoulderBag: false,
        hand: { side: 'far', target: [32, -55.8] },
        slender: true,
        style: 'coat',
      });
      actor(30, 'lean', -1, { ...crew, hand: { target: [26, -56.41] } });
      box(-15, -55, 32, 54, 1.53, '#c4a680', 1.39);
      box(-15, -54.3, 32, 11.35, 0.6, '#7d9d9c', 1.13);
      rect(-16, -55.3, 34, 1.71, light, 0.91);
      oval(4, -57, 4.3, 1.63, '#b6573a', 0.61);
    }
  }
  const pairWidth = {
    companions: 1.45,
    family: 1.23,
    pram: 1.51,
    fitting: 2.02,
    tea: 1.91,
    meal: 1.94,
    bar: 1.88,
    laptop: 1.97,
    pair: 1.49,
    reading: 1.61,
    photo: 2.22,
    consult: 1.84,
  };
  const duets = Object.keys(pairWidth);
  function groupAt(name, x, y, height, id, dir = 1, color, wordmark, zone) {
    seeded(id, () =>
      local(
        x,
        y,
        height * 0.01 * dir,
        () => scenePair(name, id, dir, color, wordmark, zone),
        height * 0.01
      )
    );
  }
  function meetings() {
    rect(0, 0, 1200, 1600, '#eee8db');
    duets.forEach((n, i) => {
      const col = i % 3,
        row = floor(i / 3);
      const x = 196 + col * 403,
        y = 262 + row * 392;
      line(
        [
          [x - 172, y],
          [x + 172, y],
        ],
        '#9e9a95',
        1.11
      );
      groupAt(n, x, y, 219, 5618 + i * 112);
      label(n, x, y + 45, 22, '#5f5952', 'Georgia');
    });
  }

  // The small encounters use a shared floor line. Items that pass
  // between people are drawn once, in the space between their hands.
  const encounters = {
    shared: umbrellaScene,
    shoulders(actor) {
      actor(
        0,
        'perched',
        1,
        {
          back: false,
          yaw: 0.87,
          child: true,
          perch: true,
          skirt: false,
          cut: 'bob',
          shirt: '#fec124',
          smile: 'laugh',
          pattern: 'plain',
          broad: 1.05,
          pants: '#d93429',
          style: 'hood',
          hat: 'cap',
          bag: '#ee4528',
        },
        0.614,
        -67.5
      );
      actor(0.55, 'lift', 1, {
        carryChild: true,
        broad: 1.08,
        sway: 0,
        shirt: '#135d95',
        cut: 'crop',
        style: 'jacket',
        slender: false,
        skirt: false,
        back: false,
        yaw: 0.88,
        hat: '',
        scarf: false,
      });
    },
    shoelace(actor, { key }) {
      actor(-21.9, 'kneelTie', 1, {
        slender: key === 52399,
        shirt: key === 52399 ? '#ae4329' : '#324158',
        cut: key === 52399 ? 'bun' : 'sweep',
        style: key === 52399 ? 'jumper' : 'coat',
        hand: { side: 'near', target: [30.3, -5.5] },
      });
      actor(
        20,
        'look',
        -1,
        {
          child: true,
          style: 'tee',
          cut: key === 52399 ? 'crop' : 'pony',
          skirt: false,
          shirt: key === 52399 ? '#338383' : '#ffb02b',
          pants: key === 52399 ? '#253653' : '#e1482a',
          shoes: '#f5f1e6',
          hat: '',
          tilt: 0.79,
        },
        0.637
      );
      if (!empty)
        paint(
          trace(
            [10, -3],
            [
              [7, -9, 3, -5, 9, -3],
              [16, -6, 14, -9, 10, -3],
            ]
          ),
          null,
          1.06,
          '#be2a33'
        );
    },
    reunion(actor) {
      actor(-35, 'offer', 1, {
        hat: '',
        item: 'flowers',
        style: 'jacket',
        shirt: '#225474',
        cut: 'sweep',
        slender: false,
        skirt: false,
        hand: { side: 'near', target: [26, -57] },
      });
      actor(
        22,
        'offer',
        -1,
        {
          cut: 'long',
          style: 'coat',
          shirt: '#e5af76',
          skirt: false,
          pants: '#f8e5be',
          slender: true,
          hand: { side: 'far', target: [31.4, -59.5] },
        },
        0.956
      );
    },
    directions(actor, { key }) {
      actor(
        -25,
        'signal',
        1,
        {
          style: 'coat',
          shirt: ['#c4342b', '#ec9933', '#264081'][key % 3],
          item: 'ticket',
          slender: true,
          cut: 'bob',
        },
        0.948
      );
      actor(
        20,
        'roll',
        1,
        {
          shirt: '#e3e4d1',
          slender: false,
          skirt: false,
          cut: 'wave',
          lookOver: true,
          hat: '',
          bag: '#2c867d',
        },
        1.032
      );
    },
    selfie(actor, { key }) {
      const poses = key % 3;
      actor(
        -20,
        'turn',
        1,
        {
          slender: true,
          cut: ['bun', 'long', 'lob'][poses],
          style: poses ? 'cardigan' : 'dress',
          shirt: ['#186a76', '#2f5697', '#e8aa2d'][poses],
          item: 'bag',
          tilt: -0.16,
          mark: 'FOLD',
        },
        0.946
      );
      actor(7, 'selfie', 1, {
        slender: poses !== 1,
        hat: '',
        style: poses === 2 ? 'coat' : 'jacket',
        shirt: ['#eb3921', '#ba804c', '#235466'][poses],
        pants: '#293549',
        cut: poses === 1 ? 'wave' : 'bob',
        farItem: 'phone',
        yaw: 0.68,
        item: poses === 2 ? null : 'bags',
      });
    },
    icecream(actor, { key }) {
      actor(
        -28,
        'prop',
        1,
        {
          item: 'cone',
          style: 'hood',
          shirt: key === 31612 ? '#f4ae24' : '#179289',
          hat: key === 31612 ? 'cap' : '',
          bag: '#c72521',
          slender: true,
          skirt: false,
        },
        0.716
      );
      actor(
        18,
        'balance',
        -1,
        {
          style: 'cardigan',
          cut: key === 31612 ? 'long' : 'bob',
          slender: true,
          shirt: key === 31612 ? '#27558c' : '#a3342c',
          skirt: true,
          tilt: 0.4,
          item: 'bag',
        },
        0.964
      );
    },
    oldFriends(actor, { key }) {
      actor(
        -17,
        'shuffle',
        1,
        {
          cut: 'sweep',
          hair: '#f1e4bd',
          glasses: true,
          slender: false,
          skirt: false,
          style: 'cardigan',
          shirt: ['#ad7546', '#315f72', '#7a474d'][(key >> 2) % 3],
        },
        0.944
      );
      actor(
        19,
        'stepOut',
        1,
        {
          hair: '#aeadad',
          cut: 'bun',
          slender: true,
          shirt: '#d2492b',
          style: 'jacket',
          lookOver: true,
          item: 'bag',
          shoulderBag: false,
        },
        0.873
      );
    },
    choosing(actor, { key }) {
      actor(18, 'turn', -1, {
        cut: 'wave',
        slender: false,
        style: 'shirt',
        shirt: key % 2 ? '#e9e0cc' : '#336f9a',
        skirt: false,
        pants: '#1d2a37',
        hand: { side: 'near', target: [9.6, -71] },
      });
      actor(
        -20,
        'browse',
        1,
        {
          cut: 'pony',
          slender: true,
          shirt: '#a02531',
          style: 'dress',
          hand: { side: 'far', target: [28, -75.1] },
        },
        0.95
      );
      if (empty) return;
      line(
        [
          [9, -74],
          [10, -70],
        ],
        ink,
        1.5
      );
      apparel(9.2, -21, 50, ['#187379', '#dc961e', '#1e4562'][key % 3], 1);
      line(
        [
          [4, -54],
          [14, -54],
        ],
        '#e8ba6c',
        1.7
      );
    },
    bookSigning(actor, { color: c }) {
      stoolAt(-32, 0, 1, 1, '#755244');
      const writer = actor(-32, 'write', 1, {
        slender: false,
        skirt: false,
        style: 'jumper',
        cut: 'sweep',
        hair: '#b4a789',
        glasses: true,
        shirt: '#244d64',
        scarf: false,
        hand: { side: 'near', target: [23.91, -45.23] },
        secondHand: { side: 'far', target: [34.7, -46.38] },
      });
      coffeeTable(1, 0, 1, 38, 42, 'desk');
      for (let j = 0; j < 3; j++) rect(6 + j, -45 - j * 2.61, 9, 2.63, [c, cream, '#398784'][j], 0.75);
      poly(
        [
          [-12, -43],
          [-10, -47],
          [3, -47],
          [5, -43],
        ],
        cream,
        0.76
      );
      if (empty)
        line(
          [
            [-5, -43.4],
            [-10, -50],
          ],
          ink,
          1.34
        );
      writer((ctx) => {
        const palm = ctx.pose[7].slice(2);
        line(
          [
            [26, -42.93],
            [28, -43.69],
            [29.46, -43.07],
            [31.37, -43.54],
          ],
          '#21558d',
          0.39
        );
        curledHand(ctx.pose[6].slice(2), shade(ctx.style.skin, -0.09), 0.51, 0.88);
        sleeve(ctx, false);
        rod([26.92, -43.21], [20.32, -51.19], '#293953', 0.64, 0.37);
        line(
          [
            [20.67, -50.59],
            [21.97, -49.18],
          ],
          '#ffdf90',
          0.53
        );
        curledHand(palm, ctx.style.skin, 0.38, 1.02);
      });
      actor(
        36,
        'lean',
        -1,
        {
          style: 'jacket',
          cut: 'lob',
          shirt: '#b03529',
          shoulderBag: true,
          hand: { side: 'far', target: [27, -53] },
        },
        0.94
      );
    },
    handover(actor, { dir, wordmark }) {
      const seller = actor(-28, 'offer', 1, {
        ...crew,
        cut: 'bun',
        slender: true,
        shirt: '#222e43',
        smile: 'half',
        giveBag: true,
        hand: { side: 'near', target: [24.27, -57.2] },
      });
      const guest = actor(
        28,
        'gesture',
        -1,
        {
          cut: 'bob',
          style: 'blouse',
          slender: true,
          shirt: '#ffe6bf',
          hand: { side: 'far', target: [28.41, -59.1] },
        },
        0.97
      );
      if (!empty)
        shoppingBag([-2, -59], {
          bag: wordmark === 'AVEN' ? '#27566b' : '#cb422a',
          sway: 0.12,
          mark: wordmark,
          direction: dir,
        });
      seller((ctx) => curledHand(ctx.pose[7].slice(2), ctx.style.skin, 0.21, 0.98));
      guest((ctx) => curledHand(ctx.pose[6].slice(2), ctx.style.skin, -0.16, 0.89));
    },
    trace(actor) {
      actor(-27, 'point', 1, {
        slender: true,
        shirt: '#e24228',
        style: 'coat',
        back: true,
        item: 'case',
      });
      actor(15, 'look', 1, { cut: 'crop', style: 'hood', skirt: false, back: true, pack: true }, 0.85);
    },
    balloon(actor) {
      actor(-17, 'pause', 1, {
        cut: 'long',
        shirt: '#117375',
        item: 'bag',
        slender: true,
        hand: { side: 'far', target: [15.7, -51] },
      });
      actor(
        16,
        'skip',
        1,
        {
          child: true,
          cut: 'crop',
          hat: '',
          shirt: '#e9592d',
          skirt: false,
          hand: { side: 'near', target: [-28, -78] },
        },
        0.646
      );
      if (empty) return;
      paint(trace([37, -43], [[39, -67, 28, -74, 41, -103]]), null, 0.87, ink);
      oval(42, -117, 11.45, 14.78, '#e62e24', 1.21, ink, 0.08);
      oval(38.14, -124, 2.51, 4.6, '#fff4bfd9', 0, ink, 0.63);
      poly(
        [
          [41, -104],
          [38, -100],
          [43, -100],
        ],
        '#e62e24',
        0.84
      );
    },
  };
  Object.assign(pairWidth, {
    shared: 1.69,
    shoulders: 1.14,
    shoelace: 1.38,
    reunion: 1.54,
    directions: 1.54,
    selfie: 1.42,
    icecream: 1.35,
    oldFriends: 1.4,
    choosing: 1.29,
    bookSigning: 1.96,
    handover: 1.47,
    trace: 1.51,
    balloon: 1.49,
  });
  const samplesCast = [
    [
      'stride',
      216,
      { style: 'coat', shirt: '#d8b18c', slender: true, cut: 'lob', item: 'bags', pants: '#1a3448' },
    ],
    [
      'stroll',
      555,
      { slender: false, cut: 'sweep', skirt: false, item: 'case', glasses: true, shirt: '#b6452d' },
    ],
    ['text', 122, { style: 'jacket', shirt: '#325071', cut: 'bun', slender: true, skirt: true }],
    [
      'turn',
      926,
      { cut: 'long', style: 'dress', shirt: '#b92a28', pattern: 'dots', item: 'bag', slender: true },
    ],
    ['swing', 242, { shirt: '#cab796', cut: 'wave', style: 'hood', item: 'bag', back: true }],
    [
      'hurry',
      116,
      {
        style: 'jacket',
        shirt: '#305e61',
        cut: 'pony',
        slender: true,
        wide: true,
        bag: '#e46327',
        item: 'bags',
      },
    ],
    ['phone', 347, { style: 'shirt', shirt: '#fbebc2', hair: '#9b9b94', glasses: true }],
    ['photo', 753, { style: 'cardigan', shirt: '#ba4633', cut: 'bun', skirt: true, slender: true }],
    ['browse', 360, { cut: 'bob', slender: true, style: 'coat', shirt: '#9bb4a8', item: 'bag' }],
    ['reach', 156, { style: 'jumper', cut: 'crop', slender: false }],
    ['look', 91, { back: true, pack: true }],
    ['call', 456, {}],
    ['carry', 12, { slender: false, cut: 'fade', shirt: '#266483' }],
    ['deliver', 487, { apron: '#163c44', shirt: '#fff8e2', cut: 'bun' }],
    ['lean', 823, {}],
    ['ride', 827, { style: 'coat', shirt: '#d2a369', item: 'bag' }],
    ['sit', 152, {}],
    ['sitRead', 150, {}],
    ['sitTalk', 251, {}],
    ['cross', 767, {}],
    ['shoe', 615, { pants: '#2b5672' }],
    [
      'kneel',
      699,
      {
        style: 'jacket',
        shirt: '#233047',
        pants: '#273140',
        cut: 'bun',
        pattern: 'plain',
        under: '#fff4de',
      },
    ],
    ['idle', 859, { slender: true, style: 'dress', cut: 'bob', shirt: '#227169' }],
    ['gesture', 628, { slender: false, style: 'shirt', shirt: '#f5eee2' }],
  ];
  function portraitSheet() {
    rect(0, 0, 1200, 1600, '#eae5d9');
    samplesCast.forEach(([pose, key, opt], i) => {
      const x = 150 + (i % 4) * 300,
        y = 202 + floor(i / 4) * 262;
      line(
        [
          [x - 124, y],
          [x + 124, y],
        ],
        '#bbc1b9',
        1
      );
      if (seatedPose(pose)) {
        rect(x - 23, y - 43, 49, 6, '#977254', 1.8);
        for (let s of [-19, 21])
          line(
            [
              [x + s, y - 39],
              [x + s * 1.21, y],
            ],
            ink,
            2.96
          );
      }
      const dir = i % 3 === 1 ? -1 : 1;
      if (pose === 'ride' || pose === 'lean')
        line(
          [
            [x - 82, y - 95],
            [x + 82, y - 95],
          ],
          ink,
          3.61
        );
      figure(x, y, 160, key, pose, dir, opt);
      label(String(i + 1).padStart(2, '0') + '   ' + pose, x, y + 26, 15.5, '#555553', 'Georgia');
    });
  }
  // BUILDING. The horizontal camera keeps columns upright. X is across
  // the junction, Z approaches the observer, Y is height above the piazza.
  const camera = { x: 620, y: 1094, focus: 16.3, distance: 160, eye: 77.3, shift: 0.105 };
  const K = (z) => camera.focus / (1 - z / camera.distance);
  const angleView = 0.186;
  const axial = (x, z) => [
    x * cos(angleView) - z * sin(angleView),
    z * cos(angleView) + x * sin(angleView),
  ];
  const project = (x, z, h) => [
    camera.x + (x - camera.shift * z) * K(z),
    camera.y + ((camera.eye * z) / camera.distance - h) * K(z),
  ];
  const P = (x, z, h = 0) => project(...axial(x, z), h);
  const V = (p, h = 0) => P(p[0], p[1], h);
  const between = (a, b) => (u) => lerpPt(a, b, u);
  const floorY = [0, 6.65, 12.6, 18.6, 24.45, 30.33, 36.6];
  const wallZ = (x) => -15.41 + 0.0204 * x * x + 0.029 * x;
  const hall = (x, d = 0) => [x, wallZ(x) + d];
  const gallery = (d) => (x) => hall(x, d);
  const circle =
    (cx, cz, r, rz = r) =>
    (a) => [cx + r * sin(a), cz + rz * cos(a)];
  const arc = (curve, u, v, h, n = 1) => points(u, v, (t) => V(curve(t), h), n);
  function span(curve, u, v, Y, Z, c, w = 0.83, k = ink, n = 0.56) {
    ribbon(arc(curve, u, v, Y, n), arc(curve, u, v, Z, n), c, w, k);
  }
  const rule = (curve, u, v, h, c = ink, w = 0.79, n = 0.56) => line(arc(curve, u, v, h, n), c, w);
  function panel(a, b, y, h, c, lw = 0.77, k = ink) {
    poly([V(a, y), V(a, y + h), V(b, y + h), V(b, y)], c, lw, k);
  }
  function cap(corners, h, color, w = 0.81, k = ink) {
    poly(
      corners.map((q) => V(q, h)),
      color,
      w,
      k
    );
  }
  function upright(p, a, b, c = ink, w = 0.86) {
    line([V(p, a), V(p, b)], c, w);
  }
  function deck(curve1, curve2, a, b, h, c, w = 0.72, n = 0.66) {
    ribbon(arc(curve1, a, b, h, n), arc(curve2, a, b, h, n), c, w);
  }
  function ellipse(x, z, h, rx, rz, c, lw = 0.6, k = ink) {
    poly(arc(circle(x, z, rx, rz), 0, TAU, h, 0.094), c, lw, k);
  }
  const towerLots = [
    [
      [-78, -26],
      [-48, -4],
      [-28, -6],
      [-16.8, -19],
      [-16.8, -45],
    ],
    [
      [17, -48],
      [17, -19],
      [28, -5],
      [48, -3],
      [74, -22],
    ],
  ];
  const outer = (side) => (t) => [
    side * (10.5 + 24.42 * t),
    26.83 - 7.23 * t - 13.82 * t * t + side * 0.65,
  ];
  const outerAt = (side, d) => (u) => move(outer(side)(u), 0, d);
  const cylinder = (r, z = 0) => circle(0, z, r, r * 0.89);
  const radiatorR = [32.01, 32.01, 32.01, 32.01, 32.01, 32.01, 30.8];
  function returnAngle(i, side) {
    return {
      from:
        side *
        (side === -1
          ? [0.605, 0.655, 0.704, 0.73, 0.748, 0.752][i]
          : [0.9, 0.961, 1.02, 1.059, 1.11, 1.128][i]),
      to: side === -1 ? -1.16 : 1.607,
      r: radiatorR[i],
    };
  }
  const metres = (p) => K(axial(...p)[1]);
  const heightHuman = (p, h = 1.714) => metres(p) * h;

  function contactShadow(p, base, h, mode, dir, style = {}) {
    const [x, y] = V(p, base);
    const feet = gestures[mode];
    const span = h * 0.01;
    if (style.higherFoot) {
      const [u, v] = style.higherFoot;
      for (const [a, b] of [
        [u + 2.65, v],
        [feet[5][2] + 2.65, 0],
      ]) {
        oval(x + dir * a * span, y + b * span, 0.102 * h, 0.025 * h, '#15162b98', 0, ink, -0.05);
      }
      return;
    }
    const left = dir * feet[4][2] * span,
      right = dir * feet[5][2] * span;
    const w = abs(right - left) * 0.5 + 0.127 * h;
    const cx = x + (left + right) * 0.5;
    const dark = p[1] > 24 ? '#0e173681' : '#41212f56';
    oval(cx, y, w, 0.059 * h, dark);
    const lean = p[0] < 2 ? 1 : -1;
    poly(
      [
        [cx - w, y - 0.2],
        [cx + w * 0.76, y],
        [cx + w * 0.62 + lean * 0.11 * h, y + h * 0.088],
        [cx - w * 0.56 + lean * 0.14 * h, y + h * 0.11],
      ],
      '#24203a23'
    );
  }
  function rainCanopy(x, y, span, c, tilt, clear = false) {
    local(
      x,
      y,
      span / 35,
      () => {
        const tip = [0, -13.9];
        const edge = (t) => [35.42 * cos(t), 14.37 * sin(t)];
        const n = 8,
          offset = 0.21;
        const material = clear ? '#aedbe8' : c;
        const seam = clear ? '#3c5a68' : '#142030';
        const panel = (i) => {
          const a = (i * TAU) / n + offset,
            b = a + TAU / n;
          const l = edge(a),
            r = edge(b),
            middle = edge((a + b) / 2);
          const flank = (p) => move(lerpPt(tip, p, 0.58), p[0] * 0.22, -4.9);
          const h = move(lerpPt(l, r, 0.5), -0.53, -2.38);
          const fill = shade(material, cos((a + b) * 0.5 - 2.4) * 0.25 + 0.04);
          const path = trace(
            tip,
            [
              [...flank(l), ...l],
              [...h, ...r],
              [...flank(r), ...tip],
            ],
            true
          );
          alpha(clear ? 0.48 : 1, () => paint(path, fill, 0.95, seam));
          const st = lerpPt(tip, middle, 0.23);
          paint(
            trace(st, [[...move(lerpPt(tip, l, 0.57), l[0] * 0.11, -2.13), ...lerpPt(l, r, 0.11)]]),
            null,
            0.65,
            clear ? '#ffffedb8' : '#ffe2ad70'
          );
          oval(...l, 0.81, 0.73, seam);
        };
        for (let i = 4; i < 8; i++) panel(i);
        for (let i of [3, 0, 2, 1]) panel(i);
        // Residual drops at the rib tips catch the light after the rain.
        for (const i of [0, 1, 3]) {
          const [u, v] = edge((i * TAU) / n + offset);
          oval(u - 0.12, v + 0.84, 0.42, 0.84, '#d2eef8', 0.32, '#20344a');
          if (!clear)
            line(
              [
                [u - 0.51, v - 1.61],
                [u - 1.07, v - 2.78],
              ],
              '#fff5d6ae',
              0.51
            );
        }
        line(
          [
            [0, -13.34],
            [-0.19, -15.84],
          ],
          ink,
          1.29
        );
        oval(0, -13.42, 1.6, 1.23, shade(material, -0.37), 0.87);
      },
      span / 35,
      tilt
    );
  }
  function umbrellaScene(actor, { key }) {
    const color = key === 59145 ? '#ce3631' : key === 455309 ? '#396864' : '#365e8a';
    actor(-21, 'shelter', 1, {
      skirt: false,
      slender: false,
      back: true,
      cut: 'crop',
      style: 'coat',
      shirt: key === 455309 ? '#a7682c' : '#244558',
      hat: '',
      underShared: true,
      item: null,
      mark: 'FOLD',
      pack: false,
      hand: { side: 'far', target: [19.85, -50.6] },
      glasses: key === 59145,
    });
    actor(
      12.91,
      'stepOut',
      1,
      {
        cut: 'lob',
        slender: true,
        shirt: key === 59145 ? '#eddbc4' : '#ffbb24',
        style: 'jacket',
        item: 'bag',
        back: true,
        lookOver: false,
        togetherRain: true,
        pack: false,
        skirt: key !== 59145,
        hand: { side: 'far', target: [-15.12, -54.41] },
        secondHand: { side: 'near', target: [8, -49] },
        hat: '',
        yaw: 0.78,
      },
      0.93
    );
    if (!empty) rainCanopy(-6.84, -111.9, 48.9, color, 0.041);
  }
  function sheltered(layer, p, id, dir, color, style = {}, base = layer.y) {
    return layer.visitor(
      p,
      'shelter',
      id,
      dir,
      { umbrella: color, clearRain: color === 'clear', hat: '', back: dir > 0, ...style },
      { w: 1.31, d: 1.15, base }
    );
  }
  function shine(x, y, w, h, tone, opacity = 0.5) {
    const width = w * 0.5;
    alpha(opacity, () => {
      for (let j = 0; j < h * 1.93; j++) {
        const t = rand(),
          v = y + t * h;
        const X = x + (rand() + rand() - 1) * width * (0.67 + t);
        const dx = rand(0.8, 5.3) + w * rand(0.07, 0.39);
        alpha((1 - t * 0.84) * rand(0.14, 1), () =>
          line(
            [
              [X - dx * 0.43, v],
              [X + dx * 0.56, v + rand(-0.4, 0.31)],
            ],
            tone,
            rand(0.28, 1.05)
          )
        );
      }
    });
  }
  // Break a reflection into flecks running across the plane of the wet
  // street. Its centre is the light source mirrored in the road surface.
  function rainLight(p, head, level, w, h, c, power) {
    const [x, y] = V(p, 2 * level - head);
    const core = wash(x, y - h, x, y + h, c + '00', c + '3c', c + '00');
    alpha(power, () => {
      poly(
        [
          [x - w * 0.31, y - h],
          [x + w * 0.31, y - h],
          [x + w * 0.56, y + h],
          [x - w * 0.56, y + h],
        ],
        core
      );
      shine(x, y - h * 0.75, w, h * 1.6, c, 0.87);
    });
  }
  function reflectedStreet() {
    const left = curb(0.01),
      right = (x) => lanePoint(x, 24);
    const street = [...arc(left, -45, 46, road, 0.34), ...arc(right, 46, -45, road, 0.34)];
    clip(street, () =>
      seeded(829372, () => {
        for (const side of [-1, 1]) {
          for (let i = 0; i < 22; i++) {
            const f = (i + rand(0.08, 0.95)) / 22;
            const p = outer(side)(f);
            const high = rand(8, 14.5);
            const tone =
              side < 0
                ? pick(['#ec9042', '#fcbb49', '#ff6723', '#ffce75'])
                : pick(['#00a790', '#63bba3', '#e19246', '#46ae9c']);
            rainLight(p, high, road, rand(4, 13), rand(25, 75), tone, rand(0.17, 0.65));
          }
          for (const t of [0.047, 0.093, 0.3, 0.477, 0.505, 0.69, 0.94]) {
            rainLight(outer(side)(t), 9.8, road, 5.37, 42.78, '#ffdb8c', 0.67);
          }
        }
        for (let i = 0; i < 36; i++) {
          const p = gates(0)(rand(-10, 11));
          rainLight(
            p,
            rand(4.31, 14.26),
            road,
            rand(3.67, 8.36),
            rand(12.7, 55.22),
            pick(['#c5572a', '#8ab3bd', '#f4be67', '#ecad6a']),
            rand(0.17, 0.46)
          );
        }
        for (const x of [-22.1, -8.85, 11.63, 27.36]) {
          for (let k = -1; k <= 1; k += 2) {
            const p = curb(-0.58)(x + k * 0.28);
            rainLight(p, sidewalk + 4.36, road, 7.7, 31.22, '#ffd679', 0.91);
          }
        }
        for (let x = -29; x < 39; x += rand(0.4, 1.32)) {
          const p = curb(0.37)(x);
          const [u, v] = V(p, road);
          shine(u, v, 5.7, rand(4.62, 17.19), '#ffc865', rand(0.21, 0.59));
        }
        for (let j = 0; j < 36; j++) {
          const p = lanePoint(rand(-22, 38), rand(1, 23));
          const [x, y] = V(p, road);
          const color = pick(['#5289ad', '#386380', '#1d365b', '#b28771']);
          shine(x, y, rand(11, 25), rand(21, 48), color, rand(0.15, 0.36));
        }
      })
    );
  }
  function dampPavement() {
    const patches = [
      ...arc(curb(-3.16), -42, 46, sidewalk, 0.21),
      ...arc(curb(0), 46, -42, sidewalk, 0.21),
    ];
    clip(patches, () =>
      seeded(61294, () => {
        for (let u = -37; u < 40; u += rand(0.43, 1.06)) {
          const p = curb(-3.3)(u);
          const [x, y] = V(p, sidewalk);
          shine(
            x,
            y,
            rand(3, 13),
            rand(15, 44),
            pick(['#efb259', '#ee9956', '#ffcf88', '#fff1ca', '#2d4363']),
            rand(0.23, 0.63)
          );
        }
      })
    );
    const tile = [...arc(curb(-9.51), -39, 42, 0, 0.29), ...arc(curb(-5.7), 42, -39, 0, 0.29)];
    clip(tile, () =>
      seeded(51755, () => {
        for (const side of [-1, 1])
          for (let i = 0; i < 49; i++) {
            const p = outer(side)(i / 49);
            const tone =
              side < 0
                ? pick(['#ff9859', '#ffd98a', '#e99647', '#ffe7bb'])
                : pick(['#42baa5', '#ffedbc', '#ffba56', '#195349']);
            rainLight(p, rand(0.33, 1.56), 0, rand(4, 9), rand(4.27, 21.9), tone, rand(0.43, 0.88));
          }
        for (let x = -8; x < 10; x++) {
          const [u, v] = V(gates(3.16)(x));
          shine(u, v, 7, rand(27, 52), pick(['#ffc472', '#ffd78a', '#f74c28', '#8abfbc']), 0.63);
        }
      })
    );
  }
  // FLOOR MANAGEMENT. Reserve footprints on the same level before painting.
  // The depth order and head clearances also protect the sightline from
  // this particular camera. Windows, stair treads and seats own their users.
  const footprints = [],
    heads = [];
  function deckQueue(name, y) {
    const events = [];
    const queue = (p, draw, priority = 0) => events.push({ z: axial(...p)[1] + priority, draw });
    const flush = () => {
      events.sort((a, b) => a.z - b.z).forEach((e) => e.draw());
      events.length = 0;
    };
    function reserve(p, w, d, event, screen, high = y) {
      const [x, z] = p;
      const conflict = footprints.some(
        (o) =>
          abs(o.h - high) < 0.36 && abs(o.x - x) < (w + o.w) * 0.5 && abs(o.z - z) < (d + o.d) * 0.5
      );
      const blocked =
        screen &&
        heads.some(
          (q) =>
            abs(q[3] - z) < 6.1 &&
            abs(q[0] - screen[0]) < (q[2] + screen[2]) * 0.114 &&
            abs(q[1] - screen[1]) < (q[2] + screen[2]) * 0.166
        );
      if (conflict || blocked) {
        audit.skipped++;
        return false;
      }
      footprints.push({ x, z, w, d, h: high, event, area: name });
      if (screen) heads.push([...screen, z]);
      return true;
    }
    function visitor(p, mode, id, dir, style = {}, opts = {}) {
      const H = opts.base ?? y;
      const f = style.child ? rand(1.01, 1.29) : 1.73 * (style.height ?? lookbook(id).height);
      const [x, v] = V(p, H),
        h = heightHuman(p, f);
      const width = opts.w ?? (style.child ? 0.52 : mode === 'roll' ? 1.21 : style.item ? 0.87 : 0.664);
      const depth = opts.d ?? 0.53;
      const neck = gestures[style.reservedPose || mode][1];
      const head = [x + dir * (neck[0] + 0.8) * h * 0.01, v + h * (neck[1] - 8.36) * 0.01, h];
      if (behindFlight(p, H, head) || !reserve(p, width, depth, mode, head, H)) return false;
      const data = { id, area: name, pose: mode, p, h: H, metres: f, head };
      audit.people.push(data);
      audit.areas[name] = (audit.areas[name] || 0) + 1;
      queue(
        p,
        () => {
          if (!fine) return;
          if (!empty) contactShadow(p, H, h, mode, dir, style);
          if (seatedPose(mode))
            stoolAt(x, v, h / 100, dir, opts.chair || '#bc7845', mode === 'stool', !opts.audience);
          figure(x, v, h, id, mode, dir, {
            ...style,
            zone: name,
            crossing: name === 'Traffic',
            crowd: !!(opts.crowd || opts.audience),
          });
          if (opts.audience) audienceBack(x, v, h, dir, opts.audience, opts.chair);
        },
        opts.depth ?? 0
      );
      return true;
    }
    function duet(p, key, id, dir = 1, shade = '#ae6341', wordmark = 'ORIEL') {
      const [x, v] = V(p, y),
        h = heightHuman(p, 1.726);
      const w = pairWidth[key];
      const groupHead = [
        x,
        v - (key === 'fitting' || key === 'tea' || key === 'bar' ? 0.66 : 0.878) * h,
        h * 1.72,
      ];
      if (behindFlight(p, y, groupHead) || !reserve(p, w, 1.04, key, groupHead)) return false;
      const seatCount = ['bar', 'laptop', 'meal', 'tea'].includes(key)
        ? 2
        : ['reading', 'fitting', 'bookSigning'].includes(key)
          ? 1
          : 0;
      if (seatCount) audit.seats.push({ area: name, type: key, h: y, count: seatCount });
      audit.groups.push({
        area: name,
        type: key,
        id,
        p,
        h: y,
        width: w,
        dir,
        color: shade,
        wordmark,
        center: [x, v - h * 0.49],
      });
      audit.areas[name] = (audit.areas[name] || 0) + 2;
      queue(p, () => {
        if (!fine) return;
        if (!empty) ellipse(...p, y, w * 0.55, 0.36, '#29193643', 0);
        groupAt(key, x, v, h, id, dir, shade, wordmark, name);
      });
      return true;
    }
    function fixture(p, w, d, name, draw, depth = 0) {
      if (!reserve(p, w, d, name, null)) return false;
      audit.props.push({ p, w, d, h: y, name });
      queue(p, draw, depth);
      return true;
    }
    return { name, y, events, queue, flush, reserve, visitor, duet, fixture };
  }
  const walkers = [
    'stride',
    'stroll',
    'swing',
    'brisk',
    'text',
    'stroll',
    'turn',
    'swing',
    'hurry',
    'stride',
    'glance',
    'carry',
    'approach',
    'stride',
    'stepOut',
    'stroll',
    'brisk',
  ];
  const stopping = [
    'phone',
    'idle',
    'look',
    'pocket',
    'call',
    'turn',
    'gesture',
    'browse',
    'drink',
    'folded',
    'wait',
    'pause',
  ];
  const shoppingMarks = [
    'LIEN',
    'ORIEL',
    'NÉRO',
    'WATT',
    'A V E N',
    'FOLD',
    'ORIEL',
    'ÉTAT',
    'SERA',
    'MORÉ',
  ];
  function shoppingStyle(mode, away, options = {}) {
    const moving = [
      'hurry',
      'stroll',
      'turn',
      'stride',
      'swing',
      'brisk',
      'stepOut',
      'pause',
      'downhill',
    ].includes(mode);
    const item = moving && odds(0.53) ? pick(['bag', 'bag', 'case', 'bags', 'bag']) : null;
    const back = odds(away ? 0.61 : 0.21);
    const pack = back && odds(0.31);
    return {
      item,
      back,
      pack,
      lookOver: back && odds(0.18),
      mark: pick(shoppingMarks),
      tallBag: odds(0.26),
      ...options,
    };
  }
  function passer(layer, p, key, direction = 1, linger = false, options = {}) {
    return seeded(key, () => {
      const mode = options.mode || pick(linger ? stopping : walkers);
      const pose =
        mode === 'carry' && ![198917, 131268, 65785].includes(key)
          ? ['stroll', 'swing', 'stepOut', 'brisk'][key % 4]
          : mode;
      const style = shoppingStyle(pose, options.away || false, options.style);
      return layer.visitor(p, pose, key, direction, style, { ...options, crowd: true });
    });
  }

  // Xujiahui beyond the glass. Stepped roofs and the service balconies
  // of residential towers are visible through the gap in the two slabs.
  function apartment(x, y, w, bays, stories, d, lit, flipped) {
    const pitch = (w / bays) * 0.91,
      s = bound(pitch / 16, 0.38, 1.24),
      stroke = 0.69 * s;
    const shadeSide = pick(['#1b304a', '#24364f', '#343953', '#1b3650']);
    const stone = pick(['#3d5369', '#2c445b', '#495769', '#6b6066', '#445671', '#6b615b', '#475166']);
    const dx = flipped ? -1 : 1,
      dy = rand(0.063, 0.18);
    const rose = pick(['#ac6558', '#d38842', '#80828c', '#55657a', '#618092']);
    const warm = ['#f4b564', '#ebd485', '#ef9754', '#fbcb6d', '#f9e2ab', '#f7a04a'];
    const shadow = ['#132746', '#243552', '#203349', '#172a40', '#385468', '#214157'];
    if (mass || section) {
      rect(x - w / 2, y, w, stories * pitch, stone, 0.64);
      return;
    }
    local(
      x,
      y,
      dx,
      () => {
        const A = -w / 2,
          B = w / 2;
        const pt = (u, v) => [u, v + (u - A) * dy],
          face = (u, v, width, h, c, k = 0) =>
            poly([pt(u, v), pt(u + width, v), pt(u + width, v + h), pt(u, v + h)], c, k);
        face(A, 0, w, stories * pitch, stone, stroke);
        poly(
          [
            pt(B, 0),
            move(pt(B, 0), d, -d * 0.241),
            move(pt(B, pitch * stories), d, -d * 0.241),
            pt(B, pitch * stories),
          ],
          shadeSide,
          stroke
        );
        poly(
          [pt(A, 0), pt(B, 0), move(pt(B, 0), d, -d * 0.241), move(pt(A, 0), d, -d * 0.241)],
          '#263755',
          stroke
        );
        const bay = w / bays;
        for (let j = 0; j < stories; j++) {
          const y = j * pitch;
          const old = odds(0.27);
          const sun = pick(warm);
          face(A, y + 0.11 * pitch, w, 0.72 * pitch, pick(shadow), 0.46);
          for (let k = 0; k < bays; k++) {
            const u = A + k * bay;
            const on = odds(lit);
            const tint = on ? (odds(0.58) ? sun : pick(warm)) : pick(shadow);
            face(u + bay * 0.05, y + pitch * 0.14, bay * 0.87, 0.61 * pitch, tint, stroke);
            const v = y + 0.73 * pitch;
            if (odds(0.76)) {
              face(
                u + 0.05 * bay,
                y + 0.175 * pitch,
                0.22 * bay,
                0.54 * pitch,
                shade(tint, rand(-0.55, 0.21)),
                stroke * 0.6
              );
            }
            if (j % 4 !== 0)
              line([pt(u + bay * 0.55, y + pitch * 0.15), pt(u + bay * 0.55, v)], ink, 0.38);
            if (on && odds(0.75)) {
              face(
                u + rand(0.06, 0.48) * bay,
                y + pitch * rand(0.4, 0.61),
                0.31 * bay,
                0.18 * pitch,
                pick(shadow),
                0.21
              );
              if (odds(0.4)) oval(...pt(u + 0.41 * bay, y + 0.45 * pitch), s * 0.74, s * 1.17, ink);
            }
            if (k % 3 === 0) {
              face(u - 0.34 * s, y, 1.1 * s, pitch, stone, stroke * 0.7);
              if (odds(0.71)) {
                const b = pt(u + 0.11 * bay, v + 0.67 * s);
                rect(...b, bay * 0.46, pitch * 0.25, '#818087', 0.41);
                oval(...move(b, 0.314 * bay, 0.132 * pitch), 0.096 * bay, 0.094 * bay, shadeSide, 0.31);
              }
            }
            if (old || odds(0.23)) {
              line([pt(u, v - 0.2 * pitch), pt(u + bay, v - 0.2 * pitch)], ink, 0.49);
              for (let t = 1; t <= 4; t++)
                line(
                  [pt(u + (bay * t) / 5, v - 0.2 * pitch), pt(u + (bay * t) / 5, v + 0.5 * s)],
                  ink,
                  0.28
                );
            }
          }
          for (let k = 0.77; k < d - 1; k += pitch * 0.67) {
            const v = pt(B, y + 0.23 * pitch);
            const color = odds(lit * 0.66) ? pick(warm) : pick(shadow);
            poly(
              [
                move(v, k, -k * 0.24),
                move(v, k + pitch * 0.41, -k * 0.24 - 0.8),
                move(v, k + pitch * 0.41, pitch * 0.45 - k * 0.24 - 0.8),
                move(v, k, pitch * 0.45 - k * 0.24),
              ],
              color,
              0.45
            );
          }
          face(
            A - 0.74 * s,
            y + pitch * 0.88,
            w + 1.33 * s,
            pitch * 0.11,
            j % 5 === 1 ? rose : stone,
            stroke
          );
          line(
            [pt(B, y + pitch * 0.98), move(pt(B, y + pitch * 0.98), d, -d * 0.24)],
            ink,
            stroke * 0.7
          );
        }
        for (let j = 0; j < 6; j++) {
          const u = rand(A + 2, B - 4),
            v = pt(u, -rand(1, 5) * s);
          const w0 = rand(3, 12) * s;
          rect(...v, w0, rand(2, 5) * s, shadeSide, stroke);
          if (odds(0.56)) {
            const tip = move(v, 1, -rand(6, 18) * s);
            line([v, tip], ink, 0.69);
            oval(...tip, 0.81 * s, 0.85 * s, '#f34439', 0.33);
          }
        }
        face(A, -1.01 * s, w, 1.77 * s, rose, stroke);
      },
      1
    );
  }
  function background() {
    rect(0, 0, 1200, 1600, wash(0, 0, 0, 451, '#10233d', '#204669', '#966f65'));
    seeded(96871, () => {
      for (let j = 0; j < 6; j++) {
        const depth = [4.8, 6.4, 8.7, 10.61, 13.6, 17.42][j];
        for (let t = 264; t < 1090; ) {
          const b = int(5, 11),
            w = depth * b * rand(0.81, 1.21);
          const y = -16 + j * 51 + rand(-3.1, 2.81) * depth;
          apartment(t, y, w, b, int(13, 24), w * rand(0.15, 0.33), rand(0.36, 0.68), odds(0.5));
          t += w * rand(0.76, 1.13);
        }
        rect(235, 0, 816, 631, '#1720370a');
      }
      apartment(617, 109, 122, 9, 18, 33, 0.46, false);
      apartment(803, 56, 104, 7, 23, 32, 0.38, true);
      apartment(734, 189, 152, 11, 18, 46, 0.48, true);
      apartment(506, 194, 176, 12, 26, 37, 0.46, false);
    });
  }
  const officeLights = ['#f9bf6a', '#fae29e', '#ffcb57', '#bcdadd', '#fac777', '#ffb351', '#f4e8cf'];
  const officeGlass = [
    '#172942',
    '#162c46',
    '#193349',
    '#233855',
    '#264059',
    '#284059',
    '#162d4b',
    '#182945',
  ];
  const officeCast = [];
  function officeWorker(x, y, h, id, towards, suite) {
    // De-correlate overlapping bays across storeys, including narrow
    // rooms whose integer world-coordinate keys would otherwise coincide.
    const tf = g.getTransform();
    const px = (tf.a * x + tf.c * y + tf.e + ox) / scale,
      py = (tf.b * x + tf.d * y + tf.f + oy) / scale;
    const nearby = officeCast.filter((v) => abs(px - v.px) < 81 && abs(py - v.py) < 79);
    const key = personSeed(id + round(px * 31) + suite * 127, 541);
    seeded(key, () => {
      const jobs = [
        'reading',
        'coffee',
        'gesture',
        'call',
        'briefing',
        'folded',
        'checking',
        'hip',
        'pocket',
        'pause',
        'wait',
        'lapel',
      ];
      const free = jobs.filter((m) => nearby.every((v) => v.m !== m));
      const m = pick(free.length ? free : jobs);
      const dir = odds(0.6) ? towards : -towards;
      const tones = [
        '#ebebda',
        '#a3b4c4',
        '#dbbd84',
        '#a25845',
        '#496077',
        '#f5e3b9',
        '#35645e',
        '#d9c4ae',
        '#374358',
        '#6291a6',
      ];
      const swatches = tones.filter((c) => nearby.every((v) => v.c !== c));
      const c = pick(swatches.length ? swatches : tones);
      officeCast.push({ px, py, m, c });
      figure(x, y, h, key, m, dir, {
        style: pick(['shirt', 'jumper', 'shirt', 'jacket', 'cardigan']),
        shirt: c,
        hat: '',
        zone: 'Office ' + suite,
        office: true,
        reservedPose: 'point',
        reservationId: id,
        originalDir: towards,
        shoulderBag: false,
        pattern: 'plain',
        shades: false,
      });
    });
  }
  function officeInterior(a, b, y, h, warm, suite) {
    const p = V(a, y),
      q = V(b, y),
      upper = y + h - 0.58;
    const bounds = [p, q, V(b, upper), V(a, upper)];
    const width = q[0] - p[0];
    if (width < 2.41) return;
    const lamp = pick(officeLights),
      night = pick(officeGlass);
    const mid = lerpPt(a, b, 0.5),
      u = metres(mid),
      k = round(8234 * mid[0] + 1901 * y);
    const count = max(1, round(width / (u * 1.86)));
    const mode = abs(suite + round(mid[0] * 2)) % 7;
    const closing = personSeed(k, 256) % 5 === 0;
    const studio = warm && width / u > 3.8 && mode === 3;
    const occupied = warm && !closing;
    if (warm)
      audit.suites.push({
        k,
        suite,
        lightsOnly: closing,
        kind: studio ? 'pin-up' : mode === 5 ? 'library' : mode === 4 ? 'meeting' : 'desk',
        at: p,
      });
    const partition = warm ? shade(lamp, -0.24) : shade(night, 0.061);
    const warmWhite = warm ? '#ffefae' : '#3d6176';
    const dark = warm ? '#4d4450' : '#101c30';
    const vein = warm ? '#956a45' : '#182b3e';
    clip(bounds, () =>
      local(...p, u, () => {
        const w = width / u;
        g.transform(1, (q[1] - p[1]) / width, 0, 1, 0, 0);
        const colour = warm ? lamp : night;
        rect(
          -0.1,
          -4.03,
          w + 0.2,
          4.15,
          wash(0, -3.73, 0, 0, shade(colour, -0.22), colour, shade(colour, -0.09), shade(colour, -0.32))
        );
        rect(-0.02, -0.53, w + 0.08, 0.62, warm ? '#875642' : '#0e192b', 0.038);
        const furnishing = warm
          ? pick(['#22506a', '#803832', '#374f4a', '#ad844b', '#f2d39c'])
          : '#24344a';
        for (let j = 0; j < count; j++) {
          const x = (w * (j + 0.5)) / count;
          if (studio && j === 0) {
            // Pin-ups and a drafting shelf span the full bay.
            const L = 0.23;
            rect(L, -2.63, w - 0.46, 1.65, '#957655', 0.038);
            for (let n = 0; n < 5; n++) {
              const X = L + 0.09 + (n * (w - 0.58)) / 5.07;
              rect(
                X,
                -2.48 + (n % 2) * 0.12,
                (w - 0.91) / 5.32,
                1.1,
                n === 1 ? '#7999a3' : '#f4e7c8',
                0.021
              );
              for (let i = 0; i < 3; i++)
                rect(
                  X + 0.087 + i * 0.177,
                  -2.21 + i * 0.086,
                  0.135,
                  0.47 - i * 0.053,
                  n === 1 ? light : vein,
                  0.019
                );
              oval(X + 0.17, -2.4 + (n % 2) * 0.12, 0.038, 0.034, '#ae3727');
            }
          } else if (!studio && odds(mode === 5 ? 0.84 : mode === 1 ? 0.27 : 0.48)) {
            const span = rand(0.62, 1.47);
            rect(x - span * 0.5, -2.64, span, 1.96, partition, 0.052);
            for (let row = 0; row < 5; row++) {
              const level = -0.76 - row * 0.35;
              rect(x - span * 0.5, level, span, 0.062, vein, 0.027);
              for (let m = 0; m < 6; m++) {
                const tall = rand(0.111, 0.295);
                if (odds(0.76))
                  rect(
                    x - span * 0.44 + m * span * 0.147,
                    level - tall,
                    span * 0.125,
                    tall,
                    pick([dark, vein, furnishing, warmWhite]),
                    0.017
                  );
              }
            }
          } else if (!studio) {
            const X = x - 0.5;
            const art = abs(k + j * 53) % 6;
            if (art === 0) {
              oval(x, -2.21, 0.319, 0.316, warmWhite, 0.055);
              line(
                [
                  [x - 0.226, -2.259],
                  [x, -2.21],
                  [x - 0.067, -2.053],
                ],
                ink,
                0.038
              );
            } else if (art === 1 || art === 2) {
              for (let l = 0; l < 9; l++)
                line(
                  [
                    [X, -2.9 + l * 0.146],
                    [X + 1.05, -2.9 + l * 0.146],
                  ],
                  vein,
                  0.031
                );
            } else {
              rect(X, -2.59, 1.01, 0.88, vein, 0.044);
              rect(X + 0.06, -2.53, 0.89, 0.76, warmWhite);
              for (let t = 0; t < 3; t++) {
                const c = [furnishing, dark, vein][t];
                if (art === 3) oval(X + 0.29 + 0.2 * t, -2.36 + 0.12 * t, 0.16, 0.15, c);
                else if (art === 4) rect(X + 0.11 + t * 0.25, -2.42, 0.18, rand(0.17, 0.44), c);
                else
                  poly(
                    [
                      [X + 0.1, -2.37 + t * 0.17],
                      [X + 0.74, -2.5 + t * 0.173],
                      [X + 0.86, -2.31 + t * 0.17],
                    ],
                    c
                  );
              }
            }
          }
          if (j % 3 === 1) rect(x + 0.49, -3.5, 0.12, 2.96, dark, 0.038);
          for (let t of [-0.49, 0.49]) {
            const length = rand(0.14, 0.51);
            line(
              [
                [x + t, -3.5],
                [x + t, -3.5 + length],
              ],
              dark,
              0.041
            );
            box(x + t - 0.32, -3.5 + length, 0.74, 0.061, 0.029, warmWhite, 0.018);
          }
          if (!warm) continue;
          const room = 'Office ' + suite;
          if (studio) {
            if (j === 0 && occupied) {
              figure(x, -0.31, 1.69, k + 271, 'point', 1, {
                zone: room,
                office: true,
                cut: 'wave',
                back: true,
                shirt: '#41667a',
                style: 'shirt',
                hat: '',
                skirt: false,
                pattern: 'plain',
              });
            } else if (j === 1 && occupied) {
              figure(x - 0.19, -0.21, 1.64, k + 412, 'folded', -1, {
                zone: room,
                office: true,
                back: true,
                style: 'coat',
                cut: 'bob',
                hat: '',
                shirt: shade(lamp, 0.51),
              });
            } else {
              rect(x - 0.45, -0.93, 0.89, 0.78, vein, 0.047);
              for (let j = 0; j < 3; j++)
                line(
                  [
                    [x - 0.41, -0.72 + j * 0.17],
                    [x + 0.41, -0.72 + j * 0.17],
                  ],
                  dark,
                  0.019
                );
              for (let j = 0; j < 5; j++)
                rect(x - 0.3, -1.04 - 0.05 * j, 0.65, 0.05, j % 2 ? warmWhite : vein, 0.015);
            }
            continue;
          }
          if (!occupied && j % 2) {
            bouquet(x, -0.37, 1.33);
            continue;
          }
          if ((mode === 1 && j === 0) || odds(0.116)) {
            bouquet(x, -0.37, rand(0.93, 1.51));
          } else if (occupied && (mode === 2 || mode === 5)) {
            if (j % 2 === 0) {
              const dir = j < count - 1 ? 1 : -1;
              officeWorker(x, -0.32, 1.73, k + j, dir, suite);
            } else {
              if (mode === 5) groupAt('reading', x, -0.18, 1.67, k + j, 1, furnishing, '', room);
              else groupAt('laptop', x, -0.18, 1.67, k + j, 1, furnishing, '', room);
            }
          } else if (occupied && mode === 4 && j === 0) {
            const sx = x + 0.07;
            groupAt('pair', sx, -0.31, 1.66, k + j, 1, vein, '', room);
          } else {
            const dir = j % 2 ? -1 : 1,
              X = x - dir * 0.34;
            stoolAt(X, -0.139, 0.0169, dir, '#30404b');
            if (occupied && odds(0.71)) {
              const style = {
                zone: room,
                office: true,
                shoulderBag: false,
                pattern: 'plain',
                shirt: pick(['#335263', '#422e33', '#c6513a', '#ece2c1', '#337294']),
                back: odds(0.29),
                hat: '',
              };
              figure(X, -0.14, 1.69, k + j, pick(['keys', 'sitRead', 'sit', 'sip']), dir, style);
            }
            const center = x + dir * 0.24;
            for (let s of [-0.48, 0.48])
              line(
                [
                  [center + s, -0.842],
                  [center + s, -0.13],
                ],
                dark,
                0.068
              );
            rect(center - 0.61, -0.85, 1.28, 0.093, '#5b4040', 0.043);
            const bx = center + 0.12 * dir;
            rect(bx - 0.033, -1.21, 0.061, 0.35, ink);
            rect(bx - 0.257, -1.36, 0.54, 0.381, '#112438', 0.04);
            if (occupied) {
              rect(bx - 0.218, -1.318, 0.47, 0.29, pick(['#85a8b7', '#c7e1df', '#283e56']));
              for (let t = 0; t < 3; t++)
                line(
                  [
                    [bx - 0.176, -1.27 + t * 0.063],
                    [bx + rand(0.07, 0.21), -1.27 + t * 0.063],
                  ],
                  warmWhite,
                  0.032
                );
            }
            if (occupied) rect(center - 0.56, -1, 0.15, 0.16, cream, 0.039);
          }
        }
        if (odds(0.42)) {
          const n = int(3, 14);
          for (let i = 0; i < n; i++)
            rect(0, -3.55 + 0.092 * i, w, 0.059, warm ? '#74574395' : '#7896b048');
        }
        rect(0, -3.62, w, 3.66, warm ? '#19325429' : '#10234348');
      })
    );
  }
  function doubleImage(a, b) {
    // Reflect the real roof in this plane before projecting it. The same
    // projection applies to the reflected strips and to the glass joints.
    const U = mul(sub(b, a), 1 / distance(a, b));
    const n = [-U[1], U[0]];
    const mirror = (p) => {
      const d = sub(p, a);
      return sub(p, mul(n, 2 * (d[0] * n[0] + d[1] * n[1])));
    };
    const reflected = (u, v) => {
      const [x, z, h] = roofPoint(u, v);
      return V(mirror([x, z]), h);
    };
    const shape = [V(a, 0), V(b, 0), V(b, 87), V(a, 87)];
    clip(shape, () =>
      alpha(0.52, () => {
        for (let i = 0; i < 14; i++) {
          const v = (i * PI) / 28,
            w = ((i + 1) * PI) / 28;
          for (let j = 0; j < 52; j++) {
            const u = (j * TAU) / 52,
              t = ((j + 1) * TAU) / 52;
            const ca =
              i < 4
                ? pick(['#91775c', '#a0835e', '#c19f73', '#525a63'])
                : pick(['#4e677f', '#365268', '#1b2e42']);
            poly([reflected(u, v), reflected(t, v), reflected(t, w), reflected(u, w)], ca, 0.64);
          }
        }
        for (let i = 0; i < 4; i++) {
          const r = [31.8, 31.8, 30.8, 24][i],
            y = [24, 30, 36.8, 43.4][i];
          const f = (t) => mirror(cylinder(r)(t));
          span(f, -1.66, 1.67, y, y + 1.14, '#a6855a', 0.91, ink, 0.06);
          rule(f, -1.66, 1.67, y + 0.35, '#f4b758', 1.53, 0.04);
          for (let t = -1.5; t < 1.6; t += 0.034) upright(f(t), y + 1.11, y + 4.7, '#918166', 0.64);
        }
      })
    );
  }
  function towers() {
    for (let lot = 0; lot < 2; lot++) {
      const pts = towerLots[lot];
      for (let j = 0; j < pts.length - 1; j++)
        seeded(60815 + lot * 337 + j * 17, () => {
          const a = pts[j],
            b = pts[j + 1],
            f = between(a, b),
            dist = distance(a, b);
          const side = j === 1 || j === 2;
          const skin = side ? '#243c56' : '#14283c';
          panel(a, b, 0, 88, skin, 1.67);
          if (mass || section) {
            for (let y = 0; y < 88; y += 4.19) panel(a, b, y, 0.38, '#243649', 0.49);
            return;
          }
          const n = max(5, round(dist / 1.41));
          const m = 4.12;
          for (let t = 0; t < n; t++) {
            panel(f(t / n), f((t + 1) / n), 0.16, 87, pick(officeGlass), 0.73);
          }
          for (let y = 0.41, i = 0; y < 81; y += m, i++) {
            const lit = odds(0.31),
              flag = odds(0.13);
            for (let t = 0; t < n; ) {
              const stride = min(int(2, 6), n - t),
                left = f(t / n),
                right = f((t + stride) / n);
              const on = odds(lit ? 0.78 : 0.173) || flag;
              if (on || odds(0.38))
                seeded(83951 + lot * 926 + j * 4219 + i * 417 + t * 113, () =>
                  officeInterior(left, right, y, m, on, i)
                );
              t += stride;
            }
            panel(a, b, y + m - 0.64, 0.64, side ? '#192f49' : '#18293e', 0.78);
            line([V(a, y + m - 0.14), V(b, y + m - 0.14)], '#496578', 0.84);
            if (i % 5 === 4) {
              panel(a, b, y + m - 0.7, 0.38, '#203448', 0.78);
              for (let l = 0; l < 4; l++)
                line(
                  [V(a, y + m - 0.66 + l * 0.083), V(b, y + m - 0.66 + l * 0.083)],
                  l === 0 ? '#728499' : '#0f2136',
                  0.47
                );
            }
          }
          doubleImage(a, b);
          for (let t = 0; t < n; t++) {
            const left = f(t / n),
              right = f((t + 1) / n);
            panel(
              left,
              right,
              0,
              85,
              pick(['#000b2922', '#2652702a', '#28628113', '#7197ca14', '#08193c19']),
              0.5
            );
            upright(left, 0, 85, ink, t % 4 === 0 ? 2.27 : 1.26);
            const edge = f((t + 0.08) / n);
            upright(edge, 0, 85, t % 4 === 0 ? '#758395' : '#44586f', t % 4 === 0 ? 0.92 : 0.47);
            if (t % 6 === 1) upright(f((t + 0.93) / n), 0.01, 82, '#7994a92f', 1.56);
            for (let h = 0; h < 74; h += m)
              if (odds(0.42)) {
                const h0 = h + rand(0.27, 1.21);
                line([V(left, h0), V(right, h0)], '#7c95a454', 0.63);
              }
          }
          for (let y = 0; y < 80; y += m) line([V(a, y + 0.42), V(b, y + 0.42)], ink, 0.91);
          upright(a, 0, 85, '#0e1a2a', 3.23);
          upright(a, 0, 86, '#7f8a93', 1.01);
        });
    }
  }
  // The forecourt is elevated by four stone risers. The eastern route
  // slopes down to the public footway. The two sides follow the junction.
  const pavementZ = (x) => 36.8 - 0.0183 * x * x + 0.042 * x;
  const curb = (d) => (x) => [x, pavementZ(x) + d];
  const stepStart = -5.67,
    sidewalk = -0.58,
    road = -0.744;
  const edgeY = (x, d = 0) => V(curb(d)(x), sidewalk);
  function paving() {
    rect(0, 958, 1200, 644, '#253349');
    deck(curb(-25.31), curb(-5.66), -49, 49, 0, mass ? '#b4aa98' : '#655254');
    const piazza = (x) => hall(x, -1.3);
    deck(piazza, curb(-10), -32, 32, 0, mass ? '#aa9983' : '#d4b799', 0.7, 0.3);
    if (fine) {
      for (let i = 0; i < 29; i++) {
        const f = (x) => lerpPt(piazza(x), curb(-10)(x), i / 29);
        rule(f, -32, 32, 0, '#7956467a', 0.51);
      }
      for (let x = -31; x <= 31; x += 1.47) line([V(piazza(x)), V(curb(-10)(x))], '#78584b75', 0.44);
      const plate = wash(0, 1060, 0, 1450, '#e3c598', '#c89977', '#786e68', '#50566b');
      deck(curb(-24.82), curb(stepStart), -49, 49, 0, plate, 0.56);
      for (let d = -24.12; d <= stepStart; d += 1.13) rule(curb(d), -47, 47, 0, '#59483d80', 0.43);
      for (let x = -45; x < 46; x += 1.33)
        line([V(curb(-24.82)(x), 0), V(curb(stepStart)(x), 0)], '#40394080', 0.42);
      for (let d of [-20.74, -19.71, -17.91, -12.65, -7.78])
        rule(curb(d), -39, 39, 0, '#ffdfa782', 1.32);
      for (let d of [-16.84, -7.72]) rule(curb(d), -36, 36, 0, '#725848bf', 1.22);
    }
    deck(curb(-3.43), curb(0.03), -48, 47, sidewalk, section ? '#738193' : '#485c6e', 0.93);
    for (let i = 0; i < 4; i++) {
      const high = -0.145 * i,
        low = high - 0.145,
        z = stepStart + i * 0.61;
      for (let [a, b] of [
        [-45, 21.2],
        [27.2, 46],
      ]) {
        deck(
          curb(z),
          curb(z + 0.61),
          a,
          b,
          high,
          mass ? '#aea68e' : i % 2 ? '#867668' : '#696875',
          0.63
        );
        span(curb(z + 0.61), a, b, low, high, '#523f34', 0.41);
        if (fine) {
          rule(curb(z + 0.61), a, b, high - 0.053, '#ffa737', 1.63);
          rule(curb(z + 0.61), a, b, high, '#fff5c2', 0.64);
          for (let x = a; x < b; x += 2.04)
            line([V(curb(z)(x), high), V(curb(z + 0.61)(x), high)], '#4f3a4282', 0.57);
        }
      }
    }
    // Flat landings connect to the upper plaza on the left and sidewalk
    // on the right. Along the incline, both rails follow the walking grade.
    const rampPt = (t, d, h = 0) =>
      V(curb(d)(21.2 + 6 * bound(t)), sidewalk * bound((t - 0.16) / 0.68) + h);
    const surface = [0, 0.16, 0.84, 1];
    for (let i = 0; i < 3; i++) {
      const a = surface[i],
        b = surface[i + 1];
      poly(
        [rampPt(a, -5.7), rampPt(b, -5.7), rampPt(b, -3.12), rampPt(a, -3.12)],
        i === 1 ? '#a68e78' : '#c6b290',
        0.72
      );
    }
    for (let i = 0; i <= 22; i++) {
      const u = 0.16 + (i * 0.68) / 22;
      line([rampPt(u, -5.7), rampPt(u, -3.12)], i % 3 ? '#6247355e' : '#f4cc9099', 0.53);
    }
    slopeRail(false);
    if (fine) {
      dampPavement();
      for (let x = -44; x < 45; x += 1.28) line([edgeY(x, -3.19), edgeY(x)], '#353343', 0.59);
      for (let d of [-2.13, -1.05, -0.37]) rule(curb(d), -45, 46, sidewalk, '#4c4650', 0.6);
      for (let i = 0; i < 4; i++) rule(curb(-1.44 + i * 0.08), -42, 41, sidewalk, '#d6af72', 0.62);
    }
    span(curb(0), -48, 48, road, sidewalk, '#2a2835', 0.69);
    rule(curb(0), -48, 48, sidewalk, '#c9b99c', 1.17);
  }

  function slopeRail(front) {
    const d = front ? -3.12 : -5.7,
      a = front ? 0 : 0.16,
      b = front ? 0.84 : 1;
    const P = (t, h) => V(curb(d)(21.2 + 6 * t), sidewalk * bound((t - 0.16) / 0.68) + h);
    const steps = [...new Set([a, 0.16, 0.33, 0.5, 0.67, 0.84, b])];
    for (const t of steps) rod(P(t, 0.02), P(t, 0.96), '#7f7770', 0.67, 0.27);
    for (const h of [0.13, 0.64, 0.97]) {
      const p = steps.map((t) => P(t, h));
      line(p, ink, h > 0.9 ? 1.67 : 1);
      line(p, h > 0.9 ? '#fae8bc' : '#c4afa0', h > 0.9 ? 0.62 : 0.32);
    }
  }
  function rampCrossing() {
    const d = -4.42,
      t = 0.54,
      x = 21.2 + t * 6;
    const p = curb(d)(x),
      h = (sidewalk * (t - 0.16)) / 0.68;
    const [X, Y] = V(p, h),
      H = metres(p) * 1.68;
    const q = V(curb(d)(x + 0.35), h + (sidewalk * 0.35) / 4.08);
    const slope = (q[1] - Y) / (q[0] - X);
    const along = deckQueue('Ramp', h);
    along.visitor(p, 'stroll', 184816, 1, {
      grade: slope,
      style: 'jacket',
      shirt: '#c34c28',
      pants: '#23384e',
      hat: '',
      cut: 'crop',
      back: true,
      pack: true,
      pattern: 'plain',
      bag: '#e8c781',
    });
    along.flush();
    slopeRail(true);
  }

  // CABINS. Each vehicle is a single room. First locate the seat, then
  // the shoulders, hands and controls. Glass is painted over the room.
  function carSeat(person, seat, dir, s, driver, occupant, shadeSeat) {
    const S = lookbook(person, {
      cut: ['sweep', 'fade', 'wave', 'crop', 'bob', 'bun'][abs(person) % 6],
      style: 'jumper',
      shades: false,
      hat: '',
      headphones: false,
      yaw: driver ? 0.97 : [0.3, 0.7, 0.87][abs(person) % 3],
      back: false,
      glasses: person % 5 === 1,
      child: false,
      scarf: false,
      tilt: driver ? -0.04 : [0.03, 0.29, 0.16][abs(person) % 3],
      shoulderBag: false,
    });
    const fabric = driver
      ? ['#627589', '#41576a', '#78685a', '#576d6b', '#44517b'][abs(person) % 5]
      : ['#7c423d', '#50536d', '#c5925f', '#737f85', '#8a9586'][abs(person) % 5];
    S.skin = shade(S.skin, -0.13);
    S.hair = shade(S.hair, -0.05);
    S.shirt = fabric;
    local(
      ...seat,
      dir * s,
      () => {
        // The headrest is behind the occupant. Its stays join the seatback.
        rod([-7, 7], [-8, 1], '#465666', 1.14, 0.48);
        box(-12.14, -4.71, 7.9, 9.88, 2.48, shadeSeat, 1.01);
        paint(
          trace(
            [-13.2, 24],
            [
              [-13.09, 7, -10.52, 6.3],
              [-4.69, 4.51, -2.42, 10.6],
              [0.32, 25.44],
            ],
            true
          ),
          shadeSeat,
          0.99
        );
        line(
          [
            [-11.56, 19],
            [-10.82, 9.48],
            [-9.36, 7.57],
          ],
          '#c6d8dd47',
          0.8
        );
        if (!occupant || empty) return;
        const pose = [[0, 35], [0.83, 7.73], driver ? 0.01 : 0.05, 0.84];
        const face = identity(S, pose, 'ride', person);
        const body = trace(
          [-6.42, 24],
          [
            [-7.91, 11.77, -6.53, 7.66, -1.14, 7.18],
            [6.11, 6.77, 8.61, 10.21, 8.93, 16.07],
            [11.47, 25],
          ],
          true
        );
        paint(body, fabric, 1.1);
        poly(
          [
            [-2.23, 7.76],
            [1.83, 12.13],
            [4.63, 8.22],
          ],
          '#d3c49d',
          0.72
        );
        if (driver) {
          // Dashboard and rim are in front of the driver, below the eye.
          poly(
            [
              [18.8, 22],
              [20.2, 13.5],
              [26, 11.6],
              [31, 10.9],
              [36, 26],
            ],
            '#1b2d3a',
            1.12
          );
          line(
            [
              [20, 19],
              [24, 21],
            ],
            ink,
            2.31
          );
          oval(18.11, 15.7, 2.19, 6.71, null, 1.41, ink, 0.48);
          armCloth(
            [2.26, 10.36],
            [10, 13.1],
            [19.94, 11.8],
            2.66,
            2.32,
            1.4,
            shade(fabric, -0.26),
            0.81
          );
          curledHand([19.81, 11.86], S.skin, 0.44, 0.74);
        }
        headStudy({ style: S, face, throat: pose[1] });
        const belt = [
          [-6.4, 6.48],
          [2.84, 14.55],
          [8.15, 21.65],
        ];
        line(belt, '#192434', 2.18);
        line(belt, '#9399a4', 0.52);
        armCloth(
          [-3.21, 11.24],
          [5.56, 20.16],
          driver ? [15.95, 17.24] : [12.14, 22.2],
          3.04,
          2.41,
          1.78,
          fabric,
          0.99
        );
        if (driver) curledHand([16.42, 17.24], S.skin, 0.41, 0.77);
        else if (person % 3 === 1) {
          box(10.42, 14.61, 4.23, 6.72, 0.69, ink, 0.46);
          rect(10.99, 15.04, 3.02, 5.47, '#87b9c0');
          curledHand([12.36, 20.64], S.skin, -0.35, 0.8);
        }
      },
      s
    );
  }
  function vehicleCabin({
    x,
    d,
    sign,
    H,
    skin,
    X,
    hood,
    tail,
    front,
    van,
    taxi,
    coupe,
    nearWindow,
    windshield,
    N,
    which,
    t,
  }) {
    const id = round(2231 * x + 71 * d),
      seed = personSeed(id, 411);
    const nearDriver = sign === -1,
      seatTrim = seed % 5 === 1 ? '#584748' : '#263746';
    const backRider = taxi ? seed % 4 !== 0 : !coupe && seed % 5 === 0;
    const partner = !taxi && !van && seed % 4 === 1;
    const opposite = nearDriver ? partner : true;
    const rows = [];
    const rim = skin(X, 0.9, 0.92),
      roof = skin(X, 0.77, H);
    const F = van ? 0.131 : coupe ? 0.05 : 0.087,
      back = van ? -0.381 : taxi ? -0.282 : -0.297;
    const person = (f, seat, driver, occupant) => {
      const loc = skin(f, 0.765, H - (van ? 0.471 : coupe ? 0.182 : 0.268));
      const scale = t * (van ? 0.0178 : coupe ? 0.0142 : 0.0174);
      rows.push({ seat, driver, occupant, loc, scale });
      carSeat(
        abs(id) + (driver ? 49 : seat === 'rear' ? 3 : 29),
        loc,
        sign,
        scale,
        driver,
        occupant,
        seatTrim
      );
    };
    clip(nearWindow, () => {
      poly(nearWindow, wash(...roof, ...rim, '#122133', '#263949', '#152a3c'));
      line([skin(tail, 0.81, H - 0.147), skin(front, 0.77, H - 0.13)], '#8197a895', 0.46);
      // The opposite door trim and the empty rear seat remain visible.
      line([skin(tail - 0.19, 0.853, 1.071), skin(hood - 0.09, 0.853, 1.047)], '#778385', 0.73);
      if (opposite) {
        const loc = skin(F - 0.094, 0.12, H - (van ? 0.484 : coupe ? 0.249 : 0.28));
        const scale = t * (van ? 0.0162 : coupe ? 0.0137 : 0.0166);
        rows.push({ seat: 'opposite', driver: !nearDriver, occupant: true, loc, scale });
        carSeat(abs(id) + 37, loc, sign, scale, !nearDriver, true, '#152839');
        poly(nearWindow, '#10203381');
      }
      if (!coupe) person(back, 'rear', false, backRider);
      person(F, 'front', nearDriver, nearDriver || partner);
      const glass = wash(...roof, ...rim, '#13283f92', '#40718d41', '#192c4233', '#16324397');
      poly(nearWindow, glass);
      const mid = (seed % 3) * 0.03;
      for (const a of [tail + 0.018, 0.18 + mid]) {
        poly(
          [
            skin(a, 0.81, H),
            skin(a + 0.064, 0.81, H),
            skin(a - 0.059, 0.96, 0.86),
            skin(a - 0.193, 0.96, 0.87),
          ],
          '#d3f5ff19'
        );
      }
      line([skin(tail - 0.02, 0.8, H - 0.046), skin(front - 0.042, 0.78, H - 0.036)], '#cde9ea5e', 0.6);
      for (let j = 0; j < 4; j++) {
        const u = mix(tail, front, ((seed >> (j * 3)) & 7) / 8);
        line(
          [skin(u, 0.85, 1.038), skin(u + 0.042, 0.85, 1.05)],
          j % 2 ? '#ffcb6557' : '#93bbd54c',
          0.47
        );
      }
    });
    // The front and side views are contiguous. Do not stamp a second
    // face on the windscreen. The dashboard, rearview mirror and roof
    // reflection occupy most of the shallow foreground view.
    clip(windshield, () => {
      const top = N(0.132, 0.1, H),
        base = N(hood, 0.1, 0.93);
      poly(windshield, wash(...top, ...base, '#132337', '#314a60', '#526876', '#20344b'));
      if (which > 0) {
        const A = windshield[0],
          O = windshield[1],
          B = windshield[2],
          z = windshield[4];
        poly(
          [A, lerpPt(A, windshield[5], 0.16), lerpPt(O, z, 0.27), lerpPt(B, windshield[3], 0.16), B, O],
          '#122535d8'
        );
        const mirror = lerpPt(z, O, 0.27);
        line([z, mirror], ink, 0.71);
        box(mirror[0] - 1.74, mirror[1] - 0.48, 3.44, 1.16, 0.41, '#172635', 0.38);
        for (const [u, v] of [
          [A, O],
          [O, B],
        ]) {
          const start = lerpPt(u, v, 0.83);
          const stop = lerpPt(lerpPt(u, v, 0.18), z, 0.12);
          line([start, stop], '#111d2c', 0.56);
        }
      } else {
        for (let j = 1; j <= 5; j++) {
          const u = j / 6;
          line(
            [lerpPt(windshield[0], windshield[5], u), lerpPt(windshield[2], windshield[3], u)],
            '#c6e6fa3c',
            0.36
          );
        }
      }
      const upper = lerpPt(windshield[4], windshield[3], 0.45);
      const lower = lerpPt(windshield[1], windshield[0], 0.56);
      line([upper, lower], '#a1c8e333', 3.36);
      line([move(upper, 2, 0.08), move(lower, 2, 0.02)], '#fffacc4c', 0.7);
      line([windshield[3], windshield[4], windshield[5]], '#0a1626bb', 2.1);
    });
    audit.vehicles.push({
      type: taxi ? 'taxi' : van ? 'van' : coupe ? 'coupe' : 'saloon',
      id,
      x,
      d,
      sign,
      frontSide: nearDriver ? 'driver' : 'passenger',
      rows,
      driverCount: empty ? 0 : rows.filter((r) => r.driver && r.occupant).length,
      passengers: empty ? 0 : rows.filter((r) => !r.driver && r.occupant).length,
    });
  }

  // The bus is heading left on the north side of the road. We see the
  // driver's side. Entry and exit doors are across the aisle on the right.
  function cityBus({ q, p, R, L, sign, side, x, d }) {
    const cabin = [
      q(L - 0.13, R, 1.06),
      q(-L + 0.18, R, 1.06),
      q(-L + 0.18, R, 2.788),
      q(L - 0.13, R, 2.788),
    ];
    const at = (u, h) => q(u, R, h),
      seats = [],
      poles = [],
      riders = [];
    // Foreshorten depth consistently for the seat and its occupant,
    // to fit the raised section viewpoint into the shallow glazing.
    const inside = (u, z) => p(u, R - z * 0.51);
    const rail = (u, y, to, h, c, w) => line([at(u, y), at(to, h)], c, w);
    const gripBar = '#e8ac42',
      upholstery = '#28516b';
    const glassBand = (l, r, b, t, c, w = 0.49) => poly([at(l, b), at(r, b), at(r, t), at(l, t)], c, w);
    const occupants = [
      // seat x, row, platform height, stature, key, action, wardrobe
      [
        4.62,
        0.32,
        0.52,
        1.76,
        34012,
        'keys',
        { shirt: '#7593a8', cut: 'crop', style: 'shirt', role: 'driver', slender: false, yaw: 0.96 },
      ],
      [
        3.25,
        0.32,
        0.69,
        1.17,
        23112,
        'sit',
        {
          child: true,
          shirt: '#efb737',
          style: 'hood',
          byWindow: true,
          hat: 'cap',
          bag: '#cc3922',
          smile: 'smile',
          cut: 'crop',
          yaw: 0.25,
        },
      ],
      [
        2.37,
        0.32,
        0.67,
        1.62,
        23118,
        'seated',
        { shirt: '#884844', style: 'cardigan', cut: 'lob', tilt: 0.19 },
      ],
      [
        1.46,
        0.32,
        0.41,
        1.67,
        42161,
        'sitRead',
        { shirt: '#55736a', cut: 'sweep', hair: '#8b8177', glasses: true, style: 'jumper' },
      ],
      [
        -0.81,
        0.33,
        0.41,
        1.72,
        24131,
        'sit',
        { shirt: '#a7714a', style: 'coat', cut: 'pony', yaw: 0.56 },
      ],
      [
        -1.67,
        0.31,
        0.43,
        1.62,
        24132,
        'seated',
        { shirt: '#213653', style: 'jacket', cut: 'fade', headphones: true, tilt: 0.27 },
      ],
      [
        -3.28,
        0.33,
        0.68,
        1.65,
        24134,
        'sit',
        { shirt: '#e9dbba', style: 'jumper', cut: 'bob', yaw: 0.32 },
      ],
      [
        -4.26,
        0.33,
        0.76,
        1.69,
        24135,
        'sit',
        { shirt: '#53616d', cut: 'wave', style: 'jacket', headphones: true, yaw: 0.87, tilt: 0.18 },
      ],

      [-3.712, 1.55, 0.62, 1.61, 96302, 'seated', { shirt: '#71535c', cut: 'fade' }],
      [-1.27, 1.53, 0.42, 1.69, 96303, 'seated', { shirt: '#455255', cut: 'bun' }],
    ];
    const standing = [
      [1.87, 0.907, 1.64, 9821, 'observe', 1, '#655651'],
      [0.436, 1.08, 1.68, 9822, 'checking', -1, '#b97349'],
      [-0.145, 1.02, 1.72, 9823, 'observe', -1, '#526f7c'],
      [-2.296, 0.974, 1.69, 9824, 'observe', -1, '#57484c'],
    ];
    function chair(u, b, depth, h, style, driver) {
      const U = metres(inside(u, depth));
      const pos = V(inside(u, depth), road + b);
      local(
        ...pos,
        sign * U,
        () => {
          const C = driver ? '#213140' : style;
          poly(
            'M-.21 .04 L-.33 -.6 Q-.36 -.78 -.22 -.76 Q-.13 -.75 -.13 -.61 L.025 -.13 L.33 -.11 L.37 .03 Z',
            C,
            0.025
          );
          paint(
            trace([-0.256, -0.731], [[-0.28, -0.806, -0.12, -0.83, -0.154, -0.57]]),
            null,
            0.029,
            '#e0ad50'
          );
          line(
            [
              [-0.249, -0.63],
              [-0.122, -0.1],
              [0.293, -0.061],
            ],
            '#8bb4bc',
            0.021
          );
        },
        U
      );
    }
    function seated(row) {
      const [u, z, h, H, id, mode, clothes] = row;
      const seat = h + 0.457,
        base = seat - H * 0.235,
        location = inside(u, z);
      const pos = V(location, road + base),
        height = H * metres(location);
      const driver = clothes.role === 'driver';
      seats.push({
        u,
        z,
        seat,
        base,
        H,
        id,
        mode,
        driver,
        headLevel: base + H * (0.28 + 0.32 + 0.076),
      });
      chair(u, seat, z, H, upholstery, driver);
      if (driver) {
        const dash = at(5.078, 1.21);
        line([at(5.27, 1.09), dash, at(5.07, 1.46)], '#1b2833', 1.68);
        oval(...at(5.026, 1.352), 1.21, 3.61, null, 0.82, ink, 0.58);
        const grip = at(5.026, 1.451);
        const other = at(5.103, 1.498);
        clothes.secondHand = {
          side: 'far',
          target: [((other[0] - pos[0]) * 100 * sign) / height, ((other[1] - pos[1]) * 100) / height],
        };
        clothes.hand = {
          side: 'near',
          target: [((grip[0] - pos[0]) * 100 * sign) / height, ((grip[1] - pos[1]) * 100) / height],
        };
      }
      const ctx = figure(...pos, height, id, mode, sign, {
        seat: id,
        zone: 'Bus',
        role: 'seated',
        skirt: false,
        hat: '',
        scarf: false,
        pattern: 'plain',
        shades: false,
        shoulderBag: false,
        ...clothes,
      });
      if (ctx && driver) {
        poly([at(5.275, 1.184), at(5.265, 1.529), at(5.147, 1.46), at(5.082, 1.156)], '#162532', 0.44);
        oval(...at(5.041, 1.38), 1.36, 3.61, null, 0.69, ink, 0.59);
        oval(...at(5.022, 1.448), 0.86, 0.66, ctx.style.skin, 0.34);
        line([at(4.719, 1.701), at(4.446, 1.149)], '#24344a', 0.88);
      }
      if (z < 1 && !driver) {
        const edge = V(inside(u - 0.245, z), road + seat + 0.4);
        line([move(edge, 0, 1.06), move(edge, -1.09, 10)], '#112e49', 2.18);
      }
    }
    clip(cabin, () => {
      poly(cabin, wash(...at(0, 2.83), ...at(0, 1.07), '#141e2e', '#b9a77b', '#65787d', '#253446'));
      // Remaining parts of the opposite frame can be seen between people.
      for (const t of [4.14, 0.24, -4.56]) {
        glassBand(t - 0.56, t + 0.519, 1, 2.34, '#1d3745', 0.62);
        for (const k of [-0.253, 0.234]) {
          glassBand(t + k - 0.201, t + k + 0.202, 1.17, 2.29, '#456274', 0.38);
          rail(t + k - 0.18, 1.7, t + k + 0.15, 1.85, '#b6dbc24e', 0.66);
        }
      }
      for (const s of [3.55, 1.83, 0, -1.83, -3.51]) rail(s, 1, s, 2.58, '#1b3548a0', 0.79);
      rail(-5.1, 2.56, 5.24, 2.56, ink, 1.43);
      for (const [a, b] of [
        [-4.95, -2.22],
        [-1.92, 1.24],
        [1.52, 3.71],
        [4.16, 5.1],
      ]) {
        rail(a, 2.492, b, 2.492, '#ffeeb8', 0.96);
      }
      // Several vacant seat backs are visible even in the full scene.
      for (const a of [-4.33, 1.54, 3.63]) chair(a, 1.02, 1.64, 1.78, '#304558');
      for (const row of occupants.filter((r) => r[1] > 1)) seated(row);
      poly(cabin, '#10253c46');
      // The near sill is below a shallow sliding driver's window.
      rail(4.073, 1.18, 4.073, 2.57, '#b8b5a8', 1.34);
      rail(4.071, 2.07, 5.252, 2.07, '#26384b', 0.74);
      const handles = [];
      for (const [a, z, H, id, mode, dir, shirt] of standing) {
        const place = inside(a, z),
          pos = V(place, road + 0.405),
          height = H * metres(place);
        const subid = id - 9821;
        const opt = {
          zone: 'Bus',
          role: 'standing',
          shirt,
          style: ['jacket', 'jumper', 'shirt', 'coat'][subid],
          cut: ['wave', 'pony', 'fade', 'sweep'][subid],
          shoulderBag: false,
          hat: '',
          scarf: false,
          shades: false,
          pattern: 'plain',
          yaw: 0.75,
          glasses: subid === 3,
        };
        if (id === 9824) {
          const grab = at(-2.03, 1.806);
          opt.hand = {
            side: 'far',
            target: [((grab[0] - pos[0]) * dir * 100) / height, ((grab[1] - pos[1]) * 100) / height],
          };
          opt.yaw = 0.93;
          opt.tilt = 0.14;
        } else if (mode === 'observe') {
          const u = a + sign * dir * 0.219;
          const top = at(u, 2.54);
          const wrist = move(pos, dir * height * 0.134, -height * 1.004);
          handles.push({ top, wrist, id });
          opt.busGrip = true;
          opt.hand = { side: 'far', target: [13.4, -100.4] };
          rod(top, move(wrist, 0, -2.25), gripBar, 0.61, 0.17);
          oval(wrist[0], wrist[1] - 1.25, 1.42, 1.28, null, 1.16, ink);
          oval(wrist[0], wrist[1] - 1.25, 1.42, 1.28, null, 0.67, '#ffd671');
        }
        riders.push({ id, u: a, z, level: 0.405, H, mode, grip: !!opt.hand });
        figure(...pos, height, id, mode, dir, opt);
      }
      for (const u of [3.8, 1.008, -1.068, -3.963]) {
        rail(u, 2.51, u, 2.26, gripBar, 0.67);
        oval(...at(u, 2.204), 1.27, 1.19, null, 0.69, '#ffd975');
      }
      for (const u of [-3.91, -2.03, 0.96, 3.93]) {
        poles.push(u);
        rod(at(u, 1.02), at(u, 2.51), gripBar, 0.75, 0.2);
      }
      poly(cabin, '#122d451c');
      for (const row of occupants.filter((r) => r[1] < 1)) seated(row);
      // Lower seat rail, shared side-window tint and shop lights on glass.
      // Inside the driver's sliding window, behind the black glazing bars.
      rail(4.071, 2.098, 5.26, 2.098, '#b6ced0', 0.45);
      rail(4.195, 2.09, 4.195, 2.588, '#172532', 0.63);
      rail(4.237, 2.09, 4.237, 2.588, '#bfd6d858', 0.48);
      rail(4.83, 2.098, 4.978, 2.098, '#141e26', 0.99);
      rail(L - 0.1, 1.094, -L + 0.16, 1.094, '#132536', 1.3);
      poly(
        cabin,
        wash(...at(0, 2.78), ...at(0, 1.06), '#14263edb', '#27657d36', '#20517a1f', '#1a394873')
      );
      for (const u of [-4.99, -4.51, -2.3, -0.42, 0.86, 1.39, 3.62, 4.48]) {
        poly([at(u, 2.78), at(u + 0.163, 2.78), at(u - 0.34, 1.08), at(u - 0.79, 1.08)], '#a8ebe920');
        rail(u + 0.28, 2.77, u - 0.28, 1.11, '#d4f1fb3c', 0.49);
      }
      seeded(931202, () => {
        for (let i = 0; i < 20; i++) {
          const u = rand(-4.85, 4.78),
            h = rand(1.24, 2.42);
          rail(u, h, u + 0.046, h + 0.01, odds(0.56) ? '#ffd9a753' : '#97ddfe47', 0.53);
        }
      });
      for (const u of [4.012, 2.821, 1.17, -0.521, -2.759, -3.86]) {
        rail(u, 1, u, 2.88, '#121e2a', 1.79);
        rail(u + 0.018, 1, u + 0.018, 2.88, '#42525ab0', 0.43);
      }
      rail(-5.3, 2.63, 5.32, 2.63, ink, 0.73);
      // A single sill runs across both seat rows. Legs and under-seat
      // frames disappear together beyond the bottom edge of the glass.
      glassBand(-5.22, 5.27, 1.06, 1.175, '#203644', 0.3);
      rail(-5.17, 1.18, 5.23, 1.18, '#79979f', 0.45);
    });
    poly(cabin, null, 1.18);
    side(-L + 0.193, -L + 0.857, 2.49, 2.93, '#101d2a', 0.47);
    label('836', ...at(-L + 0.524, 2.699), 4.31, '#ffb844', 'Arial', 'bold');
    const start = 1.96,
      end = 3.954;
    glassBand(start, end, 2.52, 2.935, '#0d1b27', 0.46);
    const v = at(end, 2.729),
      u = at(start, 2.729);
    local(
      ...lerpPt(v, u, 0.5),
      1,
      () => {
        label('836', -13.22, 0, 5.66, '#ffc54d', 'Arial', 'bold');
        label('往  华 漕', 7.51, 0.03, 4.25, '#ffcc6f', 'Microsoft YaHei', 'bold');
      },
      1,
      angle(v, u)
    );
    for (const a of [3.82, 2.91, 1.28, -1.73, -3.04, -4.33]) rail(a, 0.32, a, 1.041, '#3c59684c', 0.53);
    for (const a of [3.91, -2.31, -3.39]) {
      rail(a, 0.93, a + 0.23, 0.93, '#3a5668', 0.58);
    }
    audit.vehicles.push({
      type: 'bus',
      route: 836,
      x,
      d,
      sign,
      driverCount: empty ? 0 : seats.filter((s) => s.driver).length,
      seatRows: seats,
      standees: riders,
      posts: poles,
      doors: 'far',
      passengers: empty ? 0 : seats.length + riders.length - 1,
    });
    audit.seating.push(...seats);
  }

  // The carriages follow the tangent and normal of the actual kerb.
  function lanePoint(x, d) {
    const slope = 0.042 - 0.0366 * x,
      q = hypot(1, slope);
    return move(curb(0)(x), (-slope * d) / q, d / q);
  }
  function vehicle(x, d, sign, color, type = 'saloon') {
    const C = lanePoint(x, d),
      slope = 0.042 - 0.0366 * x,
      F = hypot(1, slope);
    const u = [sign / F, (slope * sign) / F],
      v = [-slope / F, 1 / F];
    const p = (a, b) => sum(C, sum(mul(u, a), mul(v, b)));
    const q = (a, b, h = 0) => V(p(a, b), road + h);
    const taxi = type === 'taxi',
      bus = type === 'bus',
      van = type === 'van';
    const length = bus ? 10.8 : van ? 5.05 : taxi ? 4.77 : 4.61,
      L = length / 2;
    const R = bus ? 1.24 : van ? 0.997 : 0.939;

    const side = (X, Y, Z, H, c, w = 0.81) =>
      poly([q(X, R, Z), q(Y, R, Z), q(Y, R, H), q(X, R, H)], c, w);
    const top = (X, Y, Z, b0, b1, c, w = 0.77) =>
      poly([q(X, b0, Z), q(Y, b0, Z), q(Y, b1, Z), q(X, b1, Z)], c, w);
    const end = (a, y0, y1, u, v, c, w = 0.79) =>
      poly([q(a, u, y0), q(a, u, y1), q(a, v, y1), q(a, v, y0)], c, w);
    const tyre = (x, w = 0.342) => {
      const centre = q(x, R + 0.014, w);
      const edge = points(0, TAU, (a) => q(x + w * sin(a), R + 0.022, w + w * cos(a)), 0.21);
      poly(edge, '#111525', 1.18);
      const wheel = (k) => edge.map((z) => lerpPt(centre, z, k));
      poly(wheel(0.67), '#8c9096', 0.62);
      poly(wheel(0.48), '#2f3b48', 0.39);
      const spokes = bus ? 8 : taxi ? 6 : van ? 7 : 5;
      for (let k = 0; k < spokes; k++) {
        const a = (k * TAU) / spokes + abs(x) * 0.57;
        const point = q(x + w * 0.59 * sin(a), R + 0.03, w + w * 0.6 * cos(a));
        if (bus || van) oval(...point, 0.61, 0.57, '#171d2b');
        else line([centre, point], '#c6cecb', 0.79);
      }
      poly(wheel(0.23), bus ? '#556d77' : '#cdd5d3', 0.43);
      poly(wheel(0.11), '#3c4a53', 0.12);
    };
    const view = mul(
      [sin(angleView) + camera.shift * cos(angleView), cos(angleView) - camera.shift * sin(angleView)],
      camera.distance
    );
    const towards = sub(view, C),
      which = towards[0] * u[0] + towards[1] * u[1] > 0 ? 1 : -1;
    const deep = shade(color, -0.37),
      slate = '#14283e';
    seeded(45789 + round(x * 421) + round(77 * d), () => {
      for (const s of [-1, 1]) {
        const tone = s === 1 ? '#ffdf8d' : '#fb3426';
        for (const b of [-0.67, 0.67]) {
          const light = p(s * L, b * R);
          rainLight(light, 0.67 + road, road, 5.9, rand(11.4, 23.58), tone, 0.87);
        }
        const [u, v] = q(0.19 * s * L, R, 0);
        shine(u, v, 32, rand(6, 15), color, 0.48);
      }
    });
    top(-L - 0.08, L + 0.06, 0, -R - 0.15, R + 0.16, '#10121ea8', 0.16);
    for (const i of [-1, 1]) {
      const [X, Y] = q(i * L, 0, 0.65);
      for (let j = 0; j < 33; j++) {
        const offset = rand(2, 32),
          a = rand(-8, 8);
        line(
          [
            [X + a, Y + offset],
            [X + a + rand(1.41, 5.31), Y + offset - 0.1],
          ],
          i === -1 ? '#eb59376c' : '#fff4b65a',
          rand(0.27, 1.21)
        );
      }
    }
    if (bus) {
      const H = 3.24;
      side(-L, L, 0.27, H, '#d3d7c9', 1.23);
      side(-L, L, 0.28, 0.64, color, 0.51);
      side(-L, L, 1.11, 2.94, '#182737', 0.64);
      cityBus({ q, p, R, L, sign, side, x, d });
      for (let j = 0; j < 6; j++) {
        const a = -L + j * 0.113;
        side(a, a + 0.068, 0.62, 0.94, '#607080', 0.33);
      }
      for (const t of [-L + 0.22, L - 0.23]) side(t, t + 0.12, 0.49, 0.99, '#eb792e', 0.52);
      const logo = q(1.55, R, 0.87);
      local(
        ...logo,
        1,
        () => {
          oval(-13.6, -0.44, 3.25, 3.12, '#236888', 0.21);
          for (let t of [-1, 1])
            line(
              [
                [-15.8, t - 0.58],
                [-14.3, t - 1.4],
                [-12.4, t - 0.35],
                [-11.4, t - 1.14],
              ],
              cream,
              0.57
            );
          label('公共交通', 1, 0, 4.36, '#194464', 'Microsoft YaHei', 'bold');
        },
        1,
        angle(q(2.1, R, 0.82), q(1.2, R, 0.82))
      );
      for (let j = 0; j < 3; j++)
        line(
          [q(-L + 0.49, R, 0.381 + j * 0.076), q(L - 0.38, R, 0.38 + j * 0.076)],
          ['#5e8790', '#3a97ae', '#9dc799'][j],
          0.66
        );
      end(L * which, 0.3, H, -R, R, color);
      end(L * which, 1.22, 2.93, -R + 0.06, R - 0.06, slate);
      if (which > 0) {
        const a = q(L, -R + 0.09, 2.61),
          b = q(L, R - 0.09, 2.61);
        brand('836', a, b, 5.66, '#ffc55a', 1);
      }
      top(-L, L, H, -R, R, '#bfcec6', 1.13);
      top(-L + 0.11, L - 0.16, H + 0.008, -R + 0.1, R - 0.16, '#c1c5bb', 0.48);
      for (let i = 0; i < 6; i++)
        line(
          [q(-L + 0.22, -0.94 + i * 0.374, H + 0.01), q(L - 0.23, -0.94 + i * 0.374, H + 0.01)],
          '#71757780',
          0.54
        );
      for (let j = 0; j < 2; j++) {
        const a = 2.16 + 1.64 * j;
        top(a, a + 0.95, H + 0.066, -0.65, 0.65, '#838a8f', 0.81);
        top(a + 0.08, a + 0.89, H + 0.092, -0.59, 0.59, '#c9d1c3', 0.46);
      }
      for (let t of [-1, 1]) {
        line(
          [
            q(L - 0.53, t * R, 2.87),
            q(L + 0.08, t * (R + 0.23), 2.91),
            q(L + 0.12, t * (R + 0.25), 2.38),
          ],
          ink,
          1.4
        );
        oval(...q(L + 0.12, t * (R + 0.25), 2.33), 1.66, 3.08, '#405665', 0.84);
      }
      top(-3.09, 1.47, H + 0.116, -0.94, 0.94, '#a7a9a2');
      for (let t = 0; t < 11; t++)
        line([q(-2.89 + t * 0.18, -0.84, H + 0.14), q(-2.89 + t * 0.18, 0.72, H + 0.14)], ink, 0.67);
      for (let x of [-3.67, 3.68]) tyre(x, 0.449);
      for (let b of [-0.44, 0.44]) {
        const X = q(0.49, b, H + 0.16);
        oval(...X, 6.34, 3.21, '#6e8087', 0.78);
        for (let i = 0; i < 6; i++) {
          const t = (i * PI) / 3;
          line([X, move(X, cos(t) * 5, sin(t) * 2.67)], ink, 0.48);
        }
      }
    } else {
      // Sweep a tapered shoulder and a second, shorter arc for the cabin.
      const skin = (a, b, z) => q(L * a, R * b, z);
      const curve = (list, side) => list.map(([a, b, z]) => skin(a, side * b, z));
      const roofed = (list, c) => poly([...curve(list, 1), ...curve(list, -1).reverse()], c, 0.82);
      const estate = van || taxi,
        coupe = type === 'coupe';
      const nose = which > 0 ? 1 : -1;
      const topLine = [
        [-1, 0.72, 0.7],
        [-0.96, 0.896, 0.79],
        [-0.77, 0.98, 0.923],
        [-0.21, 1, 0.905],
        [0.31, 1, 0.86],
        [0.68, 0.98, 0.82],
        [0.85, 0.93, 0.754],
        [0.966, 0.8, 0.637],
        [1, 0.64, 0.581],
      ];
      const low = topLine.map(([t, r], i) => [
        t * 0.988,
        r * 0.972,
        i === 0 || i === 8 ? 0.344 : 0.207,
      ]);
      roofed(low, deep);
      ribbon(
        curve(low, 1),
        curve(topLine, 1),
        wash(...q(0, R, 0.91), ...q(0, R, 0.22), shade(color, 0.28), color, deep),
        0.91
      );
      roofed(topLine, shade(color, 0.16));
      const N = (a, b, h) => skin(nose * a, b, h);
      const edge = which > 0 ? 8 : 0;
      poly(
        [curve(low, 1)[edge], curve(topLine, 1)[edge], curve(topLine, -1)[edge], curve(low, -1)[edge]],
        shade(color, -0.23),
        0.98
      );
      const trunk = estate ? -0.909 : coupe ? -0.764 : -0.694,
        hood = coupe ? 0.37 : van ? 0.639 : 0.515;
      const tail = van ? -0.783 : taxi ? -0.576 : coupe ? -0.391 : -0.47,
        front = van ? 0.241 : taxi ? 0.149 : coupe ? 0.07 : 0.132;
      const H = van ? 1.896 : taxi ? 1.614 : coupe ? 1.309 : 1.474;
      const belt = [
        [trunk, 0.8, 0.88],
        [trunk + 0.04, 0.915, 0.929],
        [-0.23, 0.953, 0.964],
        [0.12, 0.94, 0.929],
        [hood - 0.043, 0.86, 0.94],
        [hood, 0.746, 0.878],
      ];
      const glass = [
        [tail - 0.089, 0.62, H - 0.085],
        [tail, 0.737, H],
        [mix(tail, front, 0.36), 0.786, H + 0.029],
        [front - 0.107, 0.762, H + 0.018],
        [front, 0.719, H],
        [front + 0.072, 0.613, H - 0.05],
      ];
      for (const s of [-1, 1])
        ribbon(
          curve(belt, s),
          curve(glass, s),
          wash(...skin(0, 0.78, H), ...skin(0, 0.94, 0.9), '#182b46', '#415b67', '#1b3545'),
          0.84
        );
      const nearWindow = [...curve(belt, 1), ...curve(glass, 1).reverse()];
      const e = which === 1 ? 5 : 0;
      const windshield = [
        curve(belt, -1)[e],
        skin(which === 1 ? hood + 0.025 : trunk - 0.025, 0, 0.86),
        curve(belt, 1)[e],
        curve(glass, 1)[e],
        skin(which === 1 ? front + 0.042 : tail - 0.041, 0, H),
        curve(glass, -1)[e],
      ];
      const X = estate ? -0.15 : -0.07;
      vehicleCabin({
        x,
        d,
        sign,
        H,
        skin,
        X,
        hood,
        tail,
        front,
        van,
        taxi,
        coupe,
        nearWindow,
        windshield,
        N,
        which,
        t: metres(C),
      });
      roofed(
        glass,
        wash(
          ...skin(0.16, -0.8, H),
          ...skin(0.16, 0.8, H),
          shade(color, 0.27),
          shade(color, 0.13),
          shade(color, -0.043)
        )
      );
      for (let i of [1, 4]) line([curve(belt, 1)[i], curve(glass, 1)[i]], color, 2.16);
      line([skin(X, 0.95, 0.93), skin(X - 0.024, 0.78, H)], ink, 1.62);
      if (estate) line([skin(-0.48, 0.93, 0.93), skin(-0.436, 0.78, H)], ink, 1.32);
      line(curve(belt, 1), ink, 0.99);
      line(curve(topLine, 1), shade(color, 0.61), 0.8);
      line(curve(low, 1), shade(color, -0.54), 1.16);
      if (taxi) {
        side(-L * 0.798, L * 0.721, 0.666, 0.777, '#f5e4bb', 0.48);
        poly(
          [
            q(-0.71, 0.23, H + 0.035),
            q(0.13, 0.23, H + 0.035),
            q(0.13, 0.23, H + 0.237),
            q(-0.71, 0.23, H + 0.237),
          ],
          '#efdd98',
          0.58
        );
        top(-0.71, 0.13, H + 0.234, -0.22, 0.22, '#fbefae', 0.61);
        local(
          ...q(-0.31, 0.011, H + 0.237),
          1,
          () => label('TAXI', 0, 0, 4.23, ink, 'Arial', 'bold'),
          0.92,
          angle(q(-0.71 * sign, 0, H + 0.23), q(0.13 * sign, 0, H + 0.23))
        );
        for (const t of [-0.244, 0.226]) {
          const badge = skin(t, 1, 0.559);
          oval(...badge, 1.76, 1.47, '#eef3cd', 0.44);
          oval(...badge, 0.76, 0.96, '#237582');
        }
      } else if (van)
        for (let t of [-0.6, 0.6]) line([skin(-0.74, t, H + 0.02), skin(0.16, t, H + 0.08)], ink, 0.9);
      else if (coupe || odds(0.71))
        top((tail + 0.07) * L, (front - 0.021) * L, H + 0.05, -0.58, 0.58, '#172d45', 0.65);
      for (let t of [-0.54, X, 0.416]) {
        line(
          [skin(t, 1, 0.875), skin(t + 0.034, 0.99, 0.37), skin(t + 0.019, 0.97, 0.24)],
          '#19202da9',
          0.63
        );
        if (t < 0.4) line([skin(t + 0.035, 1, 0.759), skin(t + 0.11, 1, 0.754)], ink, 0.97);
      }
      if (!estate) {
        for (const s of [-1, 1])
          line([skin(0.55, s * 0.59, 0.91), skin(0.89, s * 0.667, 0.738)], shade(color, 0.45), 0.76);
      }
      for (let t of [-1, 1]) {
        poly(
          [
            N(0.987, t * 0.31, 0.591),
            N(0.968, t * 0.67, 0.621),
            N(0.88, t * 0.91, 0.68),
            N(0.934, t * 0.91, 0.52),
            N(0.998, t * 0.4, 0.49),
          ],
          which === 1 ? '#fff7c0' : '#ee3322',
          0.71
        );
        glow(...N(0.995, t * 0.66, 0.61), 8.4, which === 1 ? '#fddd79' : '#ff4921', 0.63);
        if (which === 1)
          line([N(0.581, t * 0.61, 0.84), N(0.922, t * 0.7, 0.684)], shade(color, -0.31), 0.68);
      }
      if (which < 0) {
        line([N(0.989, -0.49, 0.64), N(0.98, 0.48, 0.64)], '#6a2432', 1.43);
        line([N(0.971, -0.356, 0.772), N(0.971, 0.324, 0.772)], '#ff4c2e', 1.31);
      }
      line([N(1.001, -0.68, 0.276), N(1.019, 0, 0.217), N(1.001, 0.68, 0.276)], ink, 1.87);
      if (which === 1) line([N(1, -0.38, 0.549), N(1, 0, 0.49), N(1, 0.38, 0.547)], ink, 1.48);
      end(which * L, 0.311, 0.472, -0.22, 0.22, odds(0.68) ? '#9ad694' : '#40619b', 0.61);
      const axis = van ? 0.674 : 0.645;
      for (let t of [-axis, axis]) {
        const arch = points(
          -PI / 2,
          PI / 2,
          (a) => q(t * L + 0.395 * sin(a), R + 0.019, 0.314 + 0.402 * cos(a)),
          0.24
        );
        poly(arch, '#111f2f', 0.8);
        line(arch, shade(color, 0.27), 0.85);
        tyre(t * L, van ? 0.363 : 0.327);
      }
      oval(...skin(0.287, 1.029, 0.93), 2.63, 1.32, color, 0.82);
    }
  }
  function streets() {
    const lanes = (d) => (x) => lanePoint(x, d);
    const solid = (a, b, d, color, width) => rule(lanes(d), a, b, road + 0.011, color, width, 0.31);
    const fleet = deckQueue('Traffic', road);
    const strip = (d1, d2, x1, x2, c) => deck(lanes(d1), lanes(d2), x1, x2, road + 0.013, c, 0, 0.26);
    deck(
      lanes(0.008),
      lanes(41),
      -52,
      53,
      road,
      section ? '#273f58' : wash(4, 1191, 6, 1600, '#182941', '#1b3049', '#0e1d35'),
      0.41,
      0.34
    );
    if (!fine) return;
    setSeed(51681);
    for (let i = 0; i < 1450; i++) {
      const x = rand(-31, 41),
        d = rand(0.21, 22);
      const p = V(lanePoint(x, d), road);
      if (p[1] > 1600 || p[0] > 1210 || p[0] < -20) continue;
      line(
        [p, move(p, rand(1.46, 19.7), -0.3)],
        pick(['#879fce34', '#d8c38649', '#9e8d5839', '#16172e76']),
        rand(0.31, 1.27)
      );
    }
    reflectedStreet();
    for (let s of [0.29, 0.427])
      for (const [a, b] of [
        [-45, crossing.left - 0.18],
        [crossing.right + 0.21, 49],
      ])
        solid(a, b, s, '#ebb446', 1.27);
    for (let x = -29; x <= 38; x += 4.93)
      for (let d of [3.82, 7.22, 10.79, 14.45]) {
        if ((x > -18 && x < -10) || (x > 24 && x < 30)) continue;
        strip(d, d + 0.106, x, x + 1.53, '#ded6c0');
      }
    // A stop line and a crossing in front of the first taxi.
    for (let s = 0; s < 21; s++) {
      const d = crossing.paintStart + s * 0.91;
      strip(d, d + 0.514, crossing.left, crossing.right, '#d8dbcf');
    }
    strip(0.77, 11, -9.41, -9.11, '#e1dfc9');
    seeded(82915, () => {
      for (let i = 0; i < 280; i++) {
        const p = lanePoint(rand(-15.6, -9), rand(0.96, 14));
        const [x, y] = V(p, road);
        line(
          [
            [x, y],
            [x + rand(1, 9.71), y + rand(-0.14, 0.37)],
          ],
          pick(['#23467241', '#ffa86263', '#fbfff95c']),
          rand(0.11, 0.87)
        );
      }
    });
    strip(10.88, 11.04, -9.12, 42, '#c4914f');
    strip(11.26, 11.39, -9.13, 42, '#c4914f');
    const stripCars = [
      [-5.44, 2.11, -1, '#268d98', 'taxi'],
      [1.61, 2.32, -1, '#f4e6c7', 'saloon'],
      [8.94, 2.2, -1, '#273a50', 'saloon'],
      [15.52, 2.18, -1, '#ad382a', 'coupe'],
      [21.77, 2.24, -1, '#427790', 'taxi'],
      [29.44, 2.19, -1, '#e7ddd3', 'van'],
      [35.2, 2.24, -1, '#323f5a', 'saloon'],
      [-4.81, 5.43, -1, '#566979', 'saloon'],
      [5.31, 5.45, -1, '#136582', 'bus'],
      [15.78, 5.47, -1, '#d1caca', 'saloon'],
      [22.46, 5.48, -1, '#282c3a', 'coupe'],
      [27.87, 5.44, -1, '#738798', 'saloon'],
      [-4, 8.92, -1, '#eadbc8', 'van'],
      [8.88, 8.91, -1, '#973c3a', 'saloon'],
      [16.46, 8.87, -1, '#31968e', 'taxi'],
      [25.5, 8.87, -1, '#dbd9d3', 'saloon'],
      [22, 13.07, 1, '#24415a', 'saloon'],
      [14, 13.07, 1, '#597288', 'van'],
      [31, 13.07, 1, '#6d3343', 'saloon'],
    ];
    for (let [x, d, sg, c, type] of stripCars) {
      const p = lanePoint(x, d),
        [X, Y] = V(p, road);
      if (X < -140 || X > 1352 || Y > 1727) continue;
      fleet.queue(p, () => seeded(round((x + 21.7) * 732 + d * 367), () => vehicle(x, d, sg, c, type)));
    }
    sheltered(fleet, lanePoint(-11.77, 2.32), 53969, 1, '#eac059', { shirt: '#b31529' });
    fleet.duet(lanePoint(-12.89, 5.18), 'shared', 59145, -1);
    sheltered(fleet, lanePoint(-10.92, 8.83), 230185, 1, 'clear', { back: true, shirt: '#d74a25' });
    sheltered(fleet, lanePoint(-13.86, 9.21), 112335, -1, '#337593', { back: false, shirt: '#fbecc9' });
    for (let d = 0.96; d < 14; d += rand(0.64, 1.73)) {
      for (let x = -14.16; x < -10.21; x += rand(0.99, 2.52)) {
        const key = int(123240, 244201);
        passer(fleet, lanePoint(x, d), key, x < -12.31 ? -1 : 1, false, {
          away: x >= -12.31,
          mode: pick(['stroll', 'stepOut', 'approach', 'downhill', 'stroll', 'brisk']),
          style: { back: x >= -12.31, lookOver: odds(0.19) },
        });
      }
    }
    fleet.flush();
  }
  // Glazing is almost clear at the centre of a panel. The rail, shoe
  // and the reflections change together at landings and returns.
  function balustrade(curve, a, b, h, options = {}) {
    const { height = 1.2, gap = 1.42, warm = false, heavy = false } = options;
    const len = arc(curve, a, b, h, 0.1).reduce(
      (sum, v, i, arr) => (i ? sum + distance(v, arr[i - 1]) : sum),
      0
    );
    const k = max(1, round(len / (metres(curve((a + b) * 0.5)) * gap)));
    span(
      curve,
      a,
      b,
      h + 0.08,
      h + height,
      warm ? '#e9e4b425' : '#9bd9e433',
      0.26,
      ink,
      abs(a - b) / k
    );
    for (let i = 0; i <= k; i++) {
      const t = mix(a, b, i / k);
      upright(curve(t), h + 0.07, h + height, heavy ? '#161f2d' : '#232532c1', heavy ? 1.17 : 0.66);
      if (i < k) {
        const u = mix(a, b, (i + 0.06) / k),
          v = mix(a, b, (i + 0.27) / k);
        line([V(curve(u), h + 0.17), V(curve(v), h + height - 0.12)], '#fffce960', 0.56);
      }
    }
    const step = abs(b - a) / (k * 2);
    rule(curve, a, b, h + 0.075, ink, heavy ? 1.95 : 1.24, step);
    rule(curve, a, b, h + height, ink, heavy ? 2.42 : 1.56, step);
    rule(curve, a, b, h + height + 0.029, warm ? '#ffe7a2' : '#c9e9e5', heavy ? 0.83 : 0.45, step);
  }

  function apron(x) {
    if (x < 0) x = -x;
    return (
      0.17 +
      1.37 * bound((x - 4.2) / 1.23) * bound((18.77 - x) / 1.65) +
      2.34 * bound((x - 18.64) / 4.12)
    );
  }
  const railEdge = (x) => hall(x, apron(x));
  function headroom(x, i) {
    if (i === 5) return 3.96;
    const p = hall(x, -3.17),
      a = V(p, floorY[i]);
    let l = -31,
      r = 31;
    for (let j = 0; j < 22; j++) {
      const u = (l + r) / 2;
      if (V(railEdge(u))[0] < a[0]) l = u;
      else r = u;
    }
    return (a[1] - V(railEdge(r), floorY[i + 1] - 1.1)[1]) / metres(p);
  }
  const columns = [-28, -19.54, -8.05, 8.26, 19.53, 28];
  function promenade(i) {
    const y = floorY[i],
      h = floorY[i + 1] - y;
    const front = gallery(-3.21);
    deck(front, railEdge, -31, 31, y, i === 0 ? '#dec59e' : '#c8b292', 0.75, 0.24);
    if (fine) {
      seeded(7739 + i * 983, () => {
        let start = -31;
        for (const [b, , , palette] of leases[i]) {
          const tint = interiors[palette][1];
          const c = wash(
            ...V(front((start + b) / 2), y),
            ...V(railEdge((start + b) / 2), y),
            tint + 'ba',
            '#ffefc966',
            '#8372691f',
            '#61577341'
          );
          deck(front, railEdge, start, b, y, c, 0, 0.13);
          for (let x = start + 0.25; x < b; x += rand(0.76, 1.43)) {
            const end = min(x + rand(0.21, 0.81), b);
            const along = (u) => lerpPt(front(u), railEdge(u), 0.52);
            deck(
              front,
              along,
              x,
              end,
              y,
              pick(['#fff5d932', '#fffff22d', '#674b5026', tint + '55']),
              0,
              0.23
            );
          }
          start = b;
        }
      });
      for (let x = -30; x < 31; x += 1.46) line([V(front(x), y), V(railEdge(x), y)], '#986f595c', 0.5);
      for (let k = 1; k <= 3; k++)
        rule((x) => lerpPt(front(x), railEdge(x), k * 0.25), -30, 30, y, '#97736467', 0.51);
    }
    for (const x of columns) {
      const p = hall(x, -3.11);
      footprints.push({
        x,
        z: p[1],
        w: 0.72,
        d: 0.74,
        h: y,
        event: 'column',
        area: 'Galleria ' + (i + 1),
      });
      const [X, Y] = V(p, y),
        k = metres(p),
        r = k * 0.34;
      const v = h * k;
      ellipse(...p, y, 0.46, 0.63, '#472b274b', 0);
      rect(
        X - r,
        Y - v,
        2 * r,
        v,
        wash(X - r, 0, X + r, 0, '#724733', '#f7dc95', '#cf9458', '#704c39'),
        0.86
      );
      for (const v0 of [y + 0.17, y + 0.35, y + h - 0.84])
        ellipse(...p, v0, 0.352, 0.322, '#916844', 0.77);
      if (fine && x === -19.54) {
        const [u, v] = V(p, y + (i === 1 ? 1.71 : 2.21));
        box(u - 4.78, v - 5.49, 9.56, 10.98, 0.72, '#1c2936', 0.71);
        label(String(i + 1) + 'F', u, v, 5.16, '#fff2bb', 'Arial', 'bold');
      }
    }
    if (i > 0) {
      const edge = railEdge;
      span(edge, -31, 31, y - 0.96, y, '#354257', 1.03, ink, 0.17);
      rule(edge, -31, 31, y - 0.82, '#151f32', 2.31, 0.23);
      rule(edge, -31, 31, y - 0.94, '#ffd389', 1.42, 0.23);
      rule(edge, -31, 31, y - 0.27, '#73818a', 1.19, 0.23);
      if (fine) {
        for (let x = -30; x < 31; x += 2.74) upright(railEdge(x), y - 0.87, y - 0.1, '#222c40', 0.46);
        for (let x = -30; x < 31; x += 1.53)
          oval(...V(railEdge(x), y - 1.03), 1.38, 0.68, '#fffcd7', 0.39);
      }
    }
    if (fine) galleryLife(i);
    if (i > 0) {
      for (const side of [-1, 1]) {
        const rails = (a, b) => balustrade(railEdge, side * a, side * b, y, { warm: true });
        const stepOut = hasFlight(i, side),
          stepIn = hasFlight(i - 1, side);
        let begin = 0;
        if (stepOut) {
          rails(0, 5.04);
          begin = 7.22;
        }
        if (stepIn) {
          rails(begin, 16.02);
          begin = 18.22;
        }
        if (i === 2) {
          rails(begin, 20.69);
          begin = 25.88;
        }
        rails(begin, 30.88);
      }
    }
  }
  function rotunda() {
    const g0 = gallery(-3.19);
    stairSightlines();
    for (let i = 0; i < 6; i++) {
      const y = floorY[i],
        h = floorY[i + 1] - y;
      span(g0, -31, 31, y, y + h, '#4a3431');
      let a = -31;
      leases[i].forEach(([b, kind, name, p], j) => {
        store(i, j, a, b, kind, name, p);
        a = b;
      });
      promenade(i);
    }
    for (let side of [-1, 1]) for (let i = 0; i < 5; i++) movingWalk(i, side);
  }
  // Storefront rhythm. The right edge of each lease is the left edge
  // of the next. Deep jewel cases, open sports stores, food counters
  // and cinema foyers never share a generic rack of products.
  const leases = [
    [
      [-22, 'leather', 'LE MONT', 0],
      [-14, 'gem', 'VALE', 3],
      [-6, 'perfume', 'SÈVE', 2],
      [5, 'passage', '', 4],
      [14, 'gem', 'MERIDIA', 5],
      [22, 'fashion', 'ALBA', 1],
      [31, 'beauty', 'ORBE', 6],
    ],
    [
      [-23, 'watch', '', 4],
      [-13.6, 'fashion', 'FOLD', 3],
      [-5, 'bag', 'AVEN', 6],
      [4.5, 'gem', 'ÉLAN', 0],
      [12, 'beauty', '', 5],
      [21, 'fashion', 'ALTO', 2],
      [31, 'watch', 'MINUIT', 1],
    ],
    [
      [-21, 'beauty', 'LAVEN', 5],
      [-11, 'tailor', 'OTTO', 0],
      [-3, 'fashion', '', 2],
      [6, 'perfume', 'OPALE', 3],
      [13.7, 'fashion', 'LUNE', 7],
      [22, 'bag', '', 4],
      [31, 'tailor', 'FORME', 6],
    ],
    [
      [-23, 'tech', '', 3],
      [-15, 'shoe', 'RELAY', 1],
      [-7, 'sport', '', 7],
      [4, 'tech', 'Nº 7', 4],
      [12, 'shoe', 'ATLAS', 6],
      [21.5, 'sport', 'DASH', 3],
      [31, 'tech', '', 2],
    ],
    [
      [-22, 'kid', 'POM', 6],
      [-13, 'home', 'MOSS', 3],
      [-4, 'books', '页间', 5],
      [7.65, 'books', 'FOLIO', 1],
      [15, 'tea', 'OCHA', 2],
      [23, 'kid', '', 7],
      [31, 'home', 'CABIN', 0],
    ],
    [
      [-22, 'food', '', 0],
      [-15.8, 'tea', 'LILT', 5],
      [-9, 'food', '焙房', 2],
      [2, 'film', 'LUMEN', 4],
      [11, 'food', 'EMBER', 6],
      [18, 'tea', '', 3],
      [25, 'food', 'NOMAÏ', 0],
      [31, 'food', '', 7],
    ],
  ];
  const interiors = [
    ['#70332a', '#ffc760', '#d46325', '#fff2d6'],
    ['#16293d', '#d4e4e3', '#b58048', '#fff8df'],
    ['#d6bb85', '#ffefba', '#c18047', '#182535'],
    ['#114d56', '#83bec3', '#288d8d', '#fff2bf'],
    ['#17223c', '#6c8baa', '#308db3', '#ffea9f'],
    ['#e5b252', '#ffdb87', '#bb7336', '#251d29'],
    ['#902d29', '#f59967', '#d3341e', '#fff5cf'],
    ['#ad6243', '#ffdfb3', '#c14832', '#fff1ba'],
  ];
  const productTones = [
    '#b12b23',
    '#d05933',
    '#f0a932',
    '#192b45',
    '#326076',
    '#e5c19c',
    '#f2dfbc',
    '#3a3337',
    '#44736c',
    '#cc8456',
  ];
  function mark(i, x, y, size, c, alt) {
    local(x, y, size, () => {
      if (i % 6 === 0) {
        for (let t of [-0.21, 0.21]) oval(t, 0, 0.29, 0.54, null, 0.111, c, 0.4);
      } else if (i % 6 === 1) {
        poly('M-.56 .23L.03 -.52L.57 -.08L.16 -.14L-.1 .28L.43 .04L-.1 .57Z', c);
      } else if (i % 6 === 2) {
        line(
          [
            [-0.57, 0.39],
            [-0.13, -0.36],
            [0.27, 0.39],
            [0.48, -0.34],
          ],
          c,
          0.117
        );
        line(
          [
            [-0.38, 0.4],
            [0, -0.19],
            [0.34, 0.39],
          ],
          c,
          0.064
        );
      } else if (i % 6 === 3) {
        for (let j = 0; j < 4; j++)
          oval(
            cos((j * PI) / 2) * 0.29,
            sin((j * PI) / 2) * 0.29,
            0.194,
            0.247,
            c,
            0,
            c,
            (j * PI) / 2 - PI / 2
          );
        oval(0, 0, 0.08, 0.08, alt || c);
      } else if (i % 6 === 4) {
        oval(0, 0, 0.52, 0.52, null, 0.08, c);
        line(
          [
            [0.16, -0.44],
            [0.16, 0.12],
            [-0.22, 0.24],
          ],
          c,
          0.13
        );
      } else {
        for (let j = 0; j < 3; j++)
          poly(
            [
              [-0.61 + j * 0.34, 0.43],
              [-0.19 + j * 0.34, -0.43],
              [0.04 + j * 0.34, -0.43],
              [-0.39 + j * 0.34, 0.43],
            ],
            c
          );
      }
    });
  }
  function brand(name, a, b, h, c, mode = 0) {
    const [x, y] = lerpPt(a, b, 0.5),
      width = abs(a[0] - b[0]);
    const type = mode % 3 === 0 ? 'Georgia' : mode % 3 === 1 ? 'Arial' : 'Times New Roman';
    const weight = mode % 3 === 1 ? 'bold' : 'normal';
    const span = min(width, h * (name.length * 0.88 + 1.13));
    if (width < 1) return;
    g.save();
    g.translate(x, y);
    g.transform(1, (b[1] - a[1]) / (b[0] - a[0]), 0, 1, 0, 0);
    if (!name) mark(mode, 0, 0, h, c);
    else if (/[^\u0000-\u00FF]/.test(name))
      label([...name].join('  '), 0, 0, h * 1.12, c, 'Microsoft YaHei', 'bold', 'center', width);
    else if (mode % 3 === 2) label(name, 0, 0, h * 1.18, c, type, weight, 'center', span);
    else {
      let at = (-(name.length - 1) * span) / (name.length * 2);
      for (const ch of name) {
        label(ch, at, 0, h, c, type, weight, 'center', (span / name.length) * 0.98);
        at += span / name.length;
      }
    }
    g.restore();
  }
  function purse(x, y, w, c) {
    const h = w * 0.64;
    paint(
      trace(
        [x - w * 0.25, y - h + 0.22],
        [[x - w * 0.32, y - h * 1.86, x + w * 0.23, y - h * 1.83, x + w * 0.26, y - h + 0.09]]
      ),
      null,
      0.6
    );
    poly(
      [
        [x - w * 0.49, y],
        [x - w * 0.4, y - h],
        [x + w * 0.38, y - h],
        [x + w * 0.51, y],
      ],
      c,
      0.62
    );
    line(
      [
        [x - w * 0.38, y - h * 0.73],
        [x, y - h * 0.35],
        [x + w * 0.34, y - h * 0.72],
      ],
      shade(c, -0.53),
      0.42
    );
    rect(x - 0.39, y - h * 0.54, 0.81, 0.72, '#ffd873');
  }
  function sneaker(x, y, w, c, sign = 1) {
    local(
      x,
      y,
      w * 0.1 * sign,
      () => {
        poly(
          'M-4.8 -.26 L-4.69 -3.46 Q-3.19 -2.78 -2.36 -3.07 L-.69 -4.33 L1.14 -2.64 Q1.81 -1.99 4.31 -1.49 L4.71 0 L-4.5 .1Z',
          c,
          0.74
        );
        line(
          [
            [-4.56, -0.36],
            [4.23, -0.4],
          ],
          light,
          0.93
        );
        line(
          [
            [-3, -2.61],
            [-0.74, -1.67],
            [1.03, -2.48],
          ],
          shade(c, -0.61),
          0.58
        );
      },
      w * 0.1
    );
  }
  function jewel(x, y, s, c = cream) {
    local(x, y, s, () => {
      poly(
        'M-3.8 0L-3.5 -3.3L-1.51 -4.19L-1.31 -6.36L1.49 -6.19L1.73 -4.07L3.69 -3.14L3.32 0Z',
        c,
        0.43
      );
      paint(trace([-1.93, -4.54], [[0.02, 1.36, 1.99, -4.53]]), null, 0.49, '#b78435');
      oval(0.04, -1.56, 0.53, 0.66, '#f8f7c7', 0.23);
    });
  }
  function bouquet(x, y, h) {
    local(x, y, h / 18, () => {
      box(-3.6, -6.1, 7.27, 6.21, 1.28, pick(['#a94c20', '#507c7a', '#da9242', '#928f83']), 0.64);
      for (let j = 0; j < 13; j++) {
        const x = rand(-4, 4),
          v = rand(-16, -7.3);
        line(
          [
            [0, -5.82],
            [x, v],
          ],
          ink,
          0.46
        );
        oval(
          x,
          v,
          rand(0.7, 1.48),
          rand(2, 3.69),
          pick(['#236c53', '#407451', '#697f49', '#155343']),
          0.34,
          ink,
          x * 0.33
        );
        if (odds(0.41)) oval(x, v - 2.25, 1.34, 1.32, pick(['#fdc835', '#e54a2a', cream]), 0.43);
      }
    });
  }
  function apparel(x, y, h, c, type = 0) {
    local(x, y, h / 14, () => {
      line(
        [
          [-2.61, -12.18],
          [0, -14.29],
          [2.44, -12.38],
        ],
        ink,
        0.46
      );
      const dress = type === 1;
      poly(
        dress
          ? 'M-1.15 -12.23L-2.85 -11.16L-2.31 -8.23L-3.86 0Q0 .75 3.81 -.07L2.19 -8.33L2.69 -11.51L1.23 -12.23Q0 -10.3 -1.15 -12.23Z'
          : 'M-1.1 -12.1L-3.15 -11.2 L-4.12 -3.4 L-2.71 -3.1 L-2.17 -7 L-2.19 -.84 L2.35 -.86 L2.24 -7.27 L2.94 -3.45 L4.06 -3.65 L3.09 -11.06 L1.07 -12.18 Q0 -10.22 -1.1 -12.1Z',
        c,
        0.52
      );
      if (!dress)
        line(
          [
            [0.04, -11.1],
            [0.16, -1.37],
          ],
          shade(c, -0.49),
          0.42
        );
      else
        line(
          [
            [-2.1, -7.93],
            [2, -7.92],
          ],
          '#ecc493',
          0.62
        );
    });
  }
  function mannequin(x, y, s, key, color, style) {
    if (!fine) return;
    const opt = {
      style,
      slender: true,
      shirt: color,
      hair: '#d5b493',
      pants: pick(bottoms),
      wide: true,
      scarf: false,
      cut: 'fade',
      hat: '',
      glasses: false,
      shades: false,
      skin: '#dcc3a1',
      skirt: style === 'dress',
      pattern: 'plain',
      shoes: ink,
      shoulderBag: false,
    };
    const save = state;
    const shape = lookbook(key, opt);
    const pose = gestures.idle;
    const ctx = {
      style: shape,
      pose,
      mode: 'idle',
      pelvis: pose[0],
      throat: pose[1],
      depth: pose[3],
      sit: false,
    };
    local(x, y, s * 0.01, () => {
      humanLeg(ctx, true);
      humanLeg(ctx, false);
      if (opt.skirt) skirt(ctx);
      sleeve(ctx, true);
      silhouette(ctx);
      line(
        [
          [0.5, -81],
          [0.5, -88],
        ],
        opt.skin,
        4
      );
      oval(1.5, -91.2, 5.84, 7.83, opt.skin, 1.06);
      sleeve(ctx, false);
      oval(0, 0.73, 10.14, 0.93, '#bf9853', 0.78);
    });
    state = save;
  }

  // The window is a room behind a reveal, not a row of symbols on glass.
  // Product scale is in drawing units. Keep the hand, jewel and tray on
  // the same little horizontal surface even where the facade bends.
  const metal = '#d4a053',
    ivory = '#fff0cc',
    carbon = '#1c2332';
  function glint(x, y, s = 0.9) {
    local(x, y, s, () => {
      poly('M0 -1.44 Q.1 -.06 1.12 0 Q.12 .1 0 1.53 Q-.15 .13 -1.21 0 Q-.07 -.1 0 -1.44Z', '#fffddf');
    });
  }
  function stone(x, y, r, c = '#157f76', theta = 0) {
    local(
      x,
      y,
      r,
      () => {
        const p = [
          [-0.65, -1.1],
          [0.57, -1.1],
          [0.92, -0.68],
          [0.92, 0.73],
          [0.44, 1.11],
          [-0.62, 1.09],
          [-0.96, 0.68],
          [-0.96, -0.69],
        ];
        poly(p, metal, 0.16);
        const q = p.map((t) => mul(t, 0.84)),
          b = p.map((t) => mul(t, 0.52));
        poly(q, shade(c, -0.16), 0.09);
        for (let k = 0; k < 8; k++) {
          const j = (k + 1) % 8;
          poly(
            [q[k], q[j], b[j], b[k]],
            shade(c, [-0.13, 0.22, -0.21, 0.38, 0.14, 0.55, -0.36, 0.29][k]),
            0.044,
            shade(c, -0.52)
          );
        }
        poly(b, c, 0.04);
        line([b[0], b[1], b[2]], '#fff8c8', 0.081);
        for (const i of [0, 2, 4, 6]) oval(...q[i], 0.113, 0.103, ivory);
      },
      r,
      theta
    );
  }
  function ringStudy(x, y, r, gem, roll = 0) {
    local(
      x,
      y,
      r,
      () => {
        oval(0, 0, 2.67, 1.86, null, 0.86, ink, 0.09);
        oval(0, 0, 2.67, 1.86, null, 0.56, metal, 0.09);
        paint(trace([-2.54, 0.21], [[-1.06, 2.42, 1.51, 2.11, 2.52, 0.56]]), null, 0.16, light);
        for (let i = -2; i <= 2; i++) oval(i * 0.64, -1.85 + 0.051 * i * i, 0.24, 0.28, ivory, 0.08);
        stone(0, -2.46, 1.09, gem, 0.12);
        glint(-0.7, -3.32, 0.46);
      },
      r,
      roll
    );
  }
  function watchFace(x, y, s, color, strap, theta = 0) {
    local(
      x,
      y,
      s,
      () => {
        for (const t of [-1, 1]) {
          poly(
            [
              [-2.14, 2.09 * t],
              [-1.77, 7.37 * t],
              [1.84, 7.37 * t],
              [2.17, 2.09 * t],
            ],
            strap,
            0.29
          );
          for (let j = 0; j < 4; j++)
            line(
              [
                [-1.77, (j + 0.09 + 3.6) * t],
                [1.77, (j + 0.09 + 3.6) * t],
              ],
              shade(strap, -0.41),
              0.13
            );
          for (const u of [-1, 1])
            line(
              [
                [1.36 * u, 3.27 * t],
                [1.26 * u, 7.23 * t],
              ],
              shade(strap, 0.32),
              0.17
            );
        }
        box(2.79, -0.57, 1.03, 1.11, 0.21, metal, 0.21);
        oval(0, 0.28, 3.32, 3.34, '#754939', 0.32);
        oval(0, 0, 3.29, 3.29, metal, 0.24);
        oval(0, 0, 2.94, 2.94, ivory, 0.13);
        oval(0, 0, 2.75, 2.75, color, 0.13);
        for (let j = 0; j < 12; j++) {
          const t = (j * PI) / 6;
          line(
            [
              [2.56 * cos(t), 2.56 * sin(t)],
              [2.19 * cos(t), 2.19 * sin(t)],
            ],
            ivory,
            j % 3 ? 0.13 : 0.23
          );
        }
        line(
          [
            [-1.4, -0.91],
            [0, 0],
            [1.64, -1.19],
          ],
          ivory,
          0.207
        );
        line(
          [
            [0, 0],
            [0.75, 1.63],
          ],
          '#ec7950',
          0.11
        );
        oval(0, 0, 0.26, 0.25, metal, 0.07);
        glint(-2.2, -2.42, 0.46);
      },
      s,
      theta
    );
  }
  function jewelPiece(type, x, y, s, tone = '#243949', gem = '#27857d') {
    local(x, y, s, () => {
      const base = (width, height, c) => {
        oval(0, 0, width * 0.54, 0.52, '#37253644');
        box(-width * 0.5, -height, width, height, 0.18, c, 0.22);
        line(
          [
            [-width * 0.42, -height + 0.21],
            [width * 0.42, -height + 0.21],
          ],
          '#fcdaa2',
          0.13
        );
      };
      if (type === 'ring' || type === 'bands') {
        base(8, 1.08, tone);
        if (type === 'ring') {
          poly(
            [
              [-2.26, -1.06],
              [-1.74, -2.11],
              [1.67, -2.11],
              [2.32, -1.06],
            ],
            ivory,
            0.19
          );
          ringStudy(0, -3.17, 0.64, gem, -0.24);
        } else
          for (const k of [-1, 1]) ringStudy(k * 1.68, -2.08, 0.45, k > 0 ? gem : '#f1d392', k * 0.37);
      } else if (type === 'drops') {
        base(6.91, 0.68, tone);
        rod([0, -0.58], [0, -6.94], metal, 0.34, 0.108);
        rod([-2.74, -6.78], [2.74, -6.78], metal, 0.29, 0.11);
        for (const i of [-1, 1]) {
          const X = i * 1.96;
          line(
            [
              [X, -6.71],
              [X, -3.46],
            ],
            metal,
            0.22
          );
          oval(X, -6.5, 0.43, 0.42, ivory, 0.11);
          oval(X, -4.21, 0.71, 1.08, null, 0.26, metal);
          stone(X, -3.4, 0.69, gem, PI * 0.25);
          oval(X, -2.33, 0.39, 0.51, ivory, 0.12);
        }
      } else if (type === 'cuff') {
        base(8.52, 0.91, tone);
        box(-3.24, -3.58, 6.48, 2.69, 0.91, shade(tone, 0.21), 0.21);
        for (let u of [-1.42, -0.36, 1.23]) {
          oval(u, -2.28, 0.64, 1.62, null, 0.39, '#b57638', -0.14);
          oval(u - 0.04, -2.33, 0.54, 1.63, null, 0.19, ivory, -0.14);
        }
        stone(-0.37, -3.88, 0.47, gem);
      } else if (type === 'time') {
        base(6.13, 0.81, tone);
        box(-2.4, -5.41, 4.8, 4.59, 0.87, shade(tone, 0.24), 0.25);
        watchFace(0, -3.85, 0.49, gem, '#c5a06d', -0.12);
      } else if (type === 'brooch') {
        base(6.71, 1.17, tone);
        rod([0, -1], [0, -4.43], metal, 0.29, 0.084);
        for (let i = 0; i < 6; i++) {
          const a = (i * PI) / 3;
          oval(
            1.59 * sin(a),
            -4.59 + 1.59 * cos(a),
            0.82,
            1.74,
            i % 2 ? ivory : '#dba653',
            0.19,
            '#976441',
            -a
          );
        }
        stone(0, -4.59, 1.21, gem, 0.76);
      } else {
        // A real neck form appears only where a chain needs to drape.
        const collar = trace(
          [-3.77, -0.41],
          [
            [-4.23, -4.63],
            [-3.41, -5.08, -1.81, -5.37, -1.74, -6.54],
            [-1.71, -8.46],
            [1.69, -8.41],
            [1.8, -6.54],
            [1.8, -5.53, 3.24, -5.32, 4.17, -4.65],
            [3.74, -0.39],
          ],
          true
        );
        paint(collar, wash(-4, 0, 4, 0, shade(tone, -0.23), tone, shade(tone, 0.14)), 0.27);
        oval(0, -8.43, 1.73, 0.37, shade(tone, 0.31), 0.22);
        base(7.97, 0.51, tone);
        const chain = (t) => [2.29 * t, -2.38 - 3.51 * t * t];
        paint(trace(chain(-1), [[0, 1.13, ...chain(1)]]), null, 0.23, metal);
        if (type === 'pearls')
          for (let i = -9; i <= 9; i++) oval(...chain(i / 9), 0.237, 0.26, ivory, 0.046);
        else {
          for (let i of [-0.87, -0.48, -0.23, 0.23, 0.48, 0.87]) oval(...chain(i), 0.19, 0.19, light);
          stone(0, -1.97, 0.78, gem, 0.35);
        }
      }
    });
  }
  function metalCase(x, y, w, h, style = 'ink', items = ['ring'], angleY = 0) {
    const c = style === 'ink' ? '#2d3541' : style === 'jade' ? '#194949' : '#a36b49';
    const glass = style === 'jade' ? '#ddfafa51' : '#f4fcff42';
    const thick = min(h * 0.36, w * 0.14),
      toe = 0.21 * h;
    local(
      x,
      y,
      1,
      () => {
        oval(0, -0.06, w * 0.54, 1.41, '#24193255');
        box(-w * 0.41, -h, w * 0.82, h, 0.44, c, 0.57);
        rect(-w * 0.41, -toe, w * 0.82, toe, shade(c, -0.32));
        rect(-w * 0.34, -h + 1, w * 0.12, h - 1, shade(c, 0.11));
        poly(
          [
            [-w * 0.5, -h],
            [w * 0.5, -h],
            [w * 0.5 + 2, -h - 2],
            [-w * 0.5 + 2, -h - 2],
          ],
          '#faeac6',
          0.55
        );
        box(-w * 0.51, -h, w * 1.02, 1.88, 0.16, '#b38451', 0.53);
        line(
          [
            [-w * 0.49, -h + 0.36],
            [w * 0.49, -h + 0.36],
          ],
          '#fcdb9f',
          0.4
        );
        const ht = max(thick, 4.47);
        for (let i = 0; i < items.length; i++) {
          const X = ((i + 0.5) * w) / items.length - w * 0.5;
          jewelPiece(
            items[i],
            X,
            -h - 0.86,
            min((0.115 * w) / items.length, ht / 8.7),
            i % 2 ? '#efe1c8' : '#1d3740',
            i % 2 ? '#812542' : '#146f78'
          );
        }
        const Y = -h - ht - 1.15;
        poly(
          [
            [-w * 0.5, -h],
            [w * 0.5, -h],
            [w * 0.5, Y],
            [-w * 0.5, Y],
          ],
          glass,
          0.45,
          '#496469'
        );
        poly(
          [
            [-w * 0.5, Y],
            [w * 0.5, Y],
            [w * 0.5 + 2, Y - 2],
            [2 - w * 0.5, Y - 2],
          ],
          '#edffff69',
          0.42,
          '#648989'
        );
        poly(
          [
            [w * 0.5, -h],
            [w * 0.5 + 2, -h - 2],
            [w * 0.5 + 2, Y - 2],
            [w * 0.5, Y],
          ],
          '#c4e5ef49',
          0.36,
          '#6d837d'
        );
        line(
          [
            [-w * 0.48, Y + 0.34],
            [w * 0.49, Y + 0.34],
          ],
          '#fffbd9',
          0.58
        );
        line(
          [
            [-w * 0.29, -h],
            [-w * 0.17, Y],
          ],
          '#fffde886',
          0.93
        );
      },
      1,
      angleY
    );
  }

  function bagStudy(x, y, s, c, kind) {
    local(x, y, s, () => {
      oval(0, 0, 5.8, 0.93, '#3726364a');
      if (kind === 0) {
        paint(trace([-2.94, -4.12], [[-3.5, -11.54, 2.49, -11.07, 3.13, -4.12]]), null, 0.72, ink);
        paint(
          trace([-2.94, -4.12], [[-3.5, -11.54, 2.49, -11.07, 3.13, -4.12]]),
          null,
          0.36,
          shade(c, 0.23)
        );
        poly('M-5 -.34L-4.19 -6.01L3.83 -6.01L5 -.12Q.33 .23 -5 -.34Z', c, 0.38);
        poly('M-4.2 -5.68L3.89 -5.63L3.6 -3.56L.12 -2.16L-3.81 -3.46Z', shade(c, 0.12), 0.21);
        box(-0.62, -3.23, 1.26, 1.27, 0.14, metal, 0.23);
        line(
          [
            [-4.21, -0.77],
            [3.91, -0.64],
          ],
          shade(c, -0.24),
          0.17
        );
      } else if (kind === 1) {
        const shape = trace(
          [-4.51, -0.4],
          [
            [-5.17, -2.03, -4.61, -6.23, -3.86, -6.77],
            [3.87, -6.79],
            [5.14, -4.19, 4.76, -1.64, 4.11, -0.16],
            [0, 0.42, -4.51, -0.4],
          ],
          true
        );
        paint(
          trace([-2.24, -5.91], [[-2.21, -12.79, 2, -12.63, 2.39, -5.98]]),
          null,
          0.59,
          shade(c, -0.38)
        );
        paint(shape, c, 0.32);
        clip(shape, () => {
          for (let i = -11; i <= 11; i++)
            for (let d of [-1, 1])
              line(
                [
                  [i, -7.51],
                  [i + d * 6.3, 1],
                ],
                d < 0 ? '#f6cd8d' : '#66391e',
                0.16
              );
        });
        for (const j of [-3.33, 2.82]) oval(j, -6.51, 0.34, 0.44, metal, 0.13);
        line(
          [
            [2.98, -6.51],
            [3.58, -4.23],
            [5.17, -2.32],
          ],
          '#1d5057',
          0.35
        );
        for (let i = 0; i < 5; i++)
          oval(
            4.52 + 0.68 * cos(i * 1.257),
            -3.33 + 0.67 * sin(i * 1.257),
            0.63,
            0.51,
            i % 2 ? '#d54e27' : '#ffc93b',
            0.13
          );
      } else {
        paint(trace([-4.51, -4.31], [[-6.6, -12.2, 8.61, -11.34, 4.21, -3.52]]), null, 0.31, metal);
        box(-5.11, -4.87, 10.22, 4.81, 1.33, c, 0.34);
        line(
          [
            [-4.92, -3.43],
            [4.86, -3.43],
          ],
          shade(c, -0.31),
          0.19
        );
        oval(-0.14, -3.41, 0.92, 0.82, metal, 0.14);
        oval(0.21, -3.52, 0.53, 0.52, null, 0.15, light);
      }
    });
  }
  function dressStand(x, y, H, c, cut = 0) {
    const s = H / 100;
    local(x, y, s, () => {
      oval(0.03, 0.89, 10.39, 1.56, '#5e4b4980');
      oval(0, -0.62, 8.59, 1.74, '#b08853', 1.11);
      rod([0.08, -1.54], [0.08, -64.4], '#b38e56', 1.39, 0.51);
      oval(0.11, -94.67, 3.39, 2.33, '#ba9748', 0.88);
      box(-2.98, -93, 6.15, 9.44, 0.51, '#ccba96', 0.92);
      const coat = cut === 1,
        flare = cut === 2;
      const p = coat
        ? 'M-3.18 -87.64L-12 -84L-15 -77L-18 -52L-12 -50L-9 -64L-14 -21Q2 -18 15 -22L10 -66L13 -50L19 -52L15 -79L12 -84L3.26 -87.64Z'
        : flare
          ? 'M-4 -87L-10 -83L-11 -72L-7 -61Q-16 -37 -22 -16Q-4 -11 19 -15Q13 -41 7 -61L11 -71L9 -84L4 -87Q0 -82 -4 -87Z'
          : 'M-4 -87L-10 -84L-13 -78L-9 -74L-6 -62L-14 -25Q-1 -20 15 -26L6 -63L10 -73L13 -78L9 -84L3 -87Q0 -80 -4 -87Z';
      poly(p, c, 1.32);
      clip(p, () => {
        if (!coat) {
          for (let i = -4; i <= 4; i++) {
            const a = i * (flare ? 4.3 : 2.97);
            poly(
              [
                [a * 0.25, -61],
                [a, -12],
                [a + 2.31, -12],
              ],
              '#16122638'
            );
            if (i % 2 === 1)
              line(
                [
                  [a * 0.28, -60],
                  [a + 0.47, -13],
                ],
                '#ffeeb644',
                0.95
              );
          }
        } else {
          poly('M-5 -88L-8 -80L-4 -79L-6 -74L-.9 -62L5 -85Z', shade(c, 0.27), 0.89);
          line(
            [
              [0, -64],
              [0.23, -20],
            ],
            shade(c, -0.61),
            0.93
          );
          for (let i = 0; i < 4; i++) oval(2, -68 + 7 * i, 0.93, 1.17, '#dbb777', 0.41);
          for (let t of [-1, 1])
            line(
              [
                [t * 11, -52],
                [t * 5, -48],
              ],
              ink,
              0.95
            );
        }
        line(
          [
            [-12, -61],
            [11, -61],
          ],
          shade(c, -0.42),
          2.77
        );
        box(-2.53, -62.66, 5.17, 3.4, 0.45, null, 0.77, '#ffd994');
      });
    });
  }

  function shopPoster(x, y, w, h, key, mode) {
    const c = pick(['#0d6372', '#db4c28', '#604c76', '#154274', '#cd7726']);
    const left = x - w * 0.5;
    const paper = pick(['#ffbc47', '#eee4c9', '#8acdc4', '#e25034']);
    rect(left, y - h, w, h, c, 0.74);
    clip(
      [
        [left, y - h],
        [left + w, y - h],
        [left + w, y],
        [left, y],
      ],
      () => {
        if (mode === 'film') {
          if (key % 3 === 1) {
            oval(x + 1, y - h * 0.63, h * 0.26, h * 0.28, '#f8bb52');
            for (let j = 0; j < 3; j++) {
              const c = ['#355772', '#134464', '#161d38'][j];
              let y0 = y - h * (0.55 - 0.1 * j);
              const outline = points(
                left,
                left + w,
                (u) => [u, y0 + sin(u * 0.21 + 1.7 * j) * 3 + rand(-1.3, 1.3)],
                2.5
              );
              poly([[left, y], ...outline, [left + w, y]], c, 0.51);
            }
          } else if (key % 3 === 2) {
            poly(
              [
                [left, y],
                [left + w, y - h],
                [left + w, y],
              ],
              '#eb9038',
              0.72
            );
            const p = [x + w * 0.12, y - h * 0.71];
            for (let j = 0; j < 4; j++)
              oval(...p, 2.06 + j * 2.48, h * (0.111 + j * 0.09), null, 0.78, light, -0.37);
            line([move(p, -w, -2), move(p, +w, +2)], ink, 2.17);
            oval(...p, w * 0.093, w * 0.09, '#eb352b', 0.49);
          } else {
            rect(left, y - h, w, h * 0.63, '#3389a5');
            oval(x - w * 0.21, y - h * 0.79, h * 0.089, h * 0.09, '#fff4be');
            for (let j = 0; j < 6; j++) {
              const u = left + j * (w / 6);
              rect(
                u,
                y - h * rand(0.47, 0.73),
                w * 0.22,
                h * 0.78,
                j % 2 ? '#1b3045' : '#234c5d',
                0.39
              );
              for (let k = 0; k < 5; k++)
                rect(u + 0.64, y - h * 0.44 + 2.03 * k, w * 0.09, 0.81, light);
            }
          }
          rect(left, y - h * 0.25, w, h * 0.25, '#0b1929');
          label(
            ['BLUE', 'ECHO', 'TIDE'][key % 3],
            x,
            y - h * 0.144,
            min(4.7, w * 0.26),
            light,
            'Georgia',
            'bold',
            'center',
            w - 2.74
          );
          return;
        }
        // A silk scarf and a single sharp profile on a backlit panel.
        oval(x, y - h * 0.58, w * 0.47, w * 0.61, paper);
        local(x, y - h * 0.36, min(w / 29, h / 38), () => {
          const style = lookbook(key, {
            cut: key % 2 ? 'bob' : 'sweep',
            hair: '#182034',
            hat: '',
            slender: true,
            shades: key % 2 === 1,
            skin: '#f7c79d',
          });
          const neck = [0.25, -3.65];
          poly('M-16 16L-11 2L-4-2L5-1L13 2L17 16Z', '#193851', 0.85);
          posterHead({ style, throat: neck, pose: [0, 0, -0.09], depth: 0.83 });
          poly('M-6-4L4-1L8-2L3 4L9 11L-1 6L-2 2Z', '#e7351c', 0.96);
        });
        line(
          [
            [left + 2, y - 2.75],
            [left + w * 0.62, y - 2.75],
          ],
          cream,
          1.04
        );
      }
    );
  }
  function toys(x, y, w, h, key) {
    const left = x - w / 2;
    const rainbow = ['#ac2925', '#e88928', '#f4c644', '#578d91', '#24718d'];
    for (let j = 0; j < 3; j++) {
      const Y = y - 1.74 - j * (h / 3);
      rect(left + 0.23, Y, w - 0.46, 1.35, '#ffc556', 0.69);
      line(
        [
          [left + 0.91, Y - 0.86],
          [left + w - 1, Y - 0.86],
        ],
        '#edc996',
        0.85
      );
      const k = (key + j) % 3;
      if (k === 0) {
        const count = w > 22 ? 3 : 2;
        for (let d = 0; d < count; d++) {
          const X = left + (w * (d + 0.5)) / count,
            c = pick(['#de7b38', '#e8ba70', '#eab371', '#ffebc9', '#bf8860']);
          local(X, Y, min(w / (count * 7.9), h / 37), () => {
            for (const sign of [-1, 1]) oval(2.16 * sign, -8.4, 1.76, 1.64, c, 0.49);
            oval(0, -3.7, 2.74, 3.52, c, 0.71);
            oval(0, -7.26, 3.15, 2.78, c, 0.65);
            oval(0.08, -6.42, 1.49, 1.07, '#fff3cc', 0.35);
            for (const sign of [-1, 1]) {
              oval(1.1 * sign, -7.72, 0.32, 0.41, ink);
              oval(sign * 2.47, -1.39, 1.39, 1.24, c, 0.48);
            }
            line(
              [
                [-2.01, -4.76],
                [2.06, -4.76],
              ],
              pick(rainbow),
              1.26
            );
          });
        }
      } else if (k === 1) {
        const n = max(2, round(w / 5));
        for (let j = 0; j < n; j++) {
          const a = left + (j * w) / n + 1,
            high = rand(4.6, h * 0.227);
          rect(a, Y - high, w / n - 1.12, high, pick(rainbow), 0.58);
          rect(a + 0.58, Y - high + 0.88, w / n - 2.23, 1.43, cream);
          oval(a + (w / n) * 0.39, Y - 1.87, 1.11, 0.89, '#fff1c0', 0.31);
        }
      } else {
        const d = min(w * 0.31, h * 0.225);
        for (let i = 0; i < 5; i++) {
          const r = d * (1 - i * 0.19);
          line(
            points(0, PI, (a) => [x + r * cos(a), Y - r * sin(a)], 0.24),
            rainbow[i],
            d * 0.205
          );
        }
      }
    }
  }
  function livingRoom(x, y, w, h, key) {
    const left = x - w * 0.5;
    const colour = pick(['#bb411f', '#e2a825', '#1a5157', '#406e78', '#754329']);
    if (key % 3 === 0) {
      rect(left + 3, y - h * 0.78, w - 6, h * 0.57, '#161f32', 0.58);
      rect(left + 4, y - h * 0.78 + 1, w - 8, h * 0.57 - 2, '#fff1d6');
      oval(x, y - h * 0.54, w * 0.21, w * 0.23, colour);
      poly(
        [
          [left + 3, y - h * 0.23],
          [x - 1, y - h * 0.52],
          [x + 5, y - h * 0.31],
          [left + w - 3, y - h * 0.57],
          [left + w - 3, y - h * 0.23],
        ],
        '#e76c33',
        0.38
      );
    } else {
      const r = min(w * 0.26, 6.68);
      line(
        [
          [x, y - h],
          [x, y - h * 0.68],
        ],
        ink,
        0.76
      );
      oval(x, y - h * 0.63, r, r * 0.81, light, 0.67);
      rect(x - r * 1.21, y - h * 0.716, r * 2.42, 2.41, colour, 0.53);
      glow(x, y - h * 0.58, r * 1.8, '#ffde97', 0.53);
    }
    if (key % 2) {
      for (const s of [-1, 1])
        line(
          [
            [x + s * w * 0.29, y - 5.5],
            [x + s * w * 0.36, y],
          ],
          ink,
          0.91
        );
      box(left + w * 0.124, y - 12, w * 0.75, 9.6, 3, colour, 0.69);
      box(left + w * 0.1, y - 7, w * 0.8, 4.33, 1.28, shade(colour, 0.13), 0.65);
      box(x + 0.11 * w, y - 11, w * 0.209, 4.53, 1.2, '#ebb23c', 0.53);
    } else {
      for (const t of [-0.27, 0.27])
        line(
          [
            [x + w * t, y - 9],
            [x + w * t, y],
          ],
          ink,
          0.94
        );
      rect(left + 2, y - 9, w - 4, 2.27, '#ab6c3b', 0.71);
      bouquet(x, y - 9, 12.6);
    }
  }
  function bakeryCase(x, y, w, h, cols) {
    rect(x - w / 2, y - h, w, h, '#66392e', 0.54);
    for (let j = 0; j < 3; j++) {
      const Y = y - 1.91 - (h * j) / 3;
      rect(x - w * 0.5, Y, w, 1.19, '#ebb672', 0.61);
      for (let k = 0; k < cols; k++) {
        const X = x - w / 2 + (w * (k + 0.5)) / cols;
        const r = (w / cols) * 0.41;
        if (j === 0) {
          box(X - r, Y - 3.3, r * 2, 2.95, 0.56, '#ffd986', 0.49);
          box(X - r, Y - 3.87, r * 2, 1.53, 0.36, cream, 0.32);
          oval(X, Y - 4.86, 1.09, 1.16, '#ed2a23', 0.38);
        } else {
          oval(X, Y - 2.77, r, 2.78, j === 2 ? '#e8b467' : '#c47a35', 0.57, ink, -0.18);
          for (let t = -1; t < 2; t++)
            line(
              [
                [X + r * 0.41 * t - 1, Y - 3.89],
                [X + r * 0.42 * t + 0.22, Y - 2.23],
              ],
              light,
              0.41
            );
        }
      }
    }
    poly(
      [
        [x - w * 0.48, y],
        [x - w * 0.34, y],
        [x - 0.73, y - h],
        [x - w * 0.21, y - h],
      ],
      '#ffe6c62e'
    );
  }
  // Preserve the existing shop artwork independently of the crowd.
  function posterHead(ctx) {
    const { style: S, throat: n, pose, depth } = ctx;
    const yaw = S.yaw ?? depth,
      profile = yaw > 0.68,
      rear = S.back && !S.lookOver;
    const tilt = pose[2] + S.tilt;
    const hair = S.hair,
      trim = shade(hair, 0.31),
      face = S.skin;
    const x = n[0] + (S.lookOver ? -1 : 0.8) + tilt * 3.2,
      y = n[1] - 8.36 + abs(tilt) * 1.9;
    const K = S.child ? 1.42 : S.age ? 1.15 : 1.091;
    const neck = move(n, 0, 2.43);
    poly(
      [
        move(neck, -2.56, -0.29),
        [x - 3.29, y + 1.22],
        [x + 2.1, y + 1.9],
        move(neck, 3.34, -0.65),
        move(neck, 0.46, 1.93),
      ],
      shade(face, -0.12),
      0.93
    );
    if (S.style === 'shirt' || S.style === 'jacket') {
      const [a, b] = neck;
      poly(
        [
          [a - 4.29, b - 2.03],
          [a + 0.79, b + 1.8],
          [a - 1.93, b + 4.56],
          [a - 5.61, b + 1.36],
        ],
        S.style === 'jacket' ? S.under : shade(S.shirt, 0.21),
        0.74
      );
    }
    local(
      x,
      y,
      (S.lookOver ? -K : K) * S.jaw,
      () => {
        if (S.cut === 'long' || S.cut === 'lob' || S.cut === 'bob') {
          const L = S.cut === 'long' ? 14 : S.cut === 'lob' ? 10 : 5.21;
          paint(
            trace(
              [-4.7, -4.2],
              [
                [-7.71, -1, -4.73, 3.41, -8.87, L - 1.53],
                [-5.31, L - 1.21, -4.56, L + 1.68],
                [0.9, L - 0.86],
                [2.21, -2.88],
                [-4.7, -4.2],
              ],
              true
            ),
            hair,
            0.96
          );
        }
        if (S.cut === 'pony') {
          poly('M-4 -3 Q-10 -5 -10 2 Q-9.2 6 -14.9 7.8 Q-6.5 9 -6 2 Q-6 -.1 -2 -1Z', hair, 0.99);
          line(
            [
              [-6.93, -2.94],
              [-6.06, 0.12],
            ],
            '#ffc145',
            1.03
          );
        }
        if (S.cut === 'bun') oval(-3.24, -6.75, 3.42, 3.15, hair, 1.07);
        if (!rear) {
          const shape = profile
            ? 'M-5 -.52 C-5 -7.97 3.87 -9.17 5.02 -3.58 L5.26 -.98 Q5.12 -.27 6.65 1.31 L5.23 1.81 Q4.92 6.52 3.35 6.33 L.22 5.76 Q-5.29 4.36 -5 -.52Z'
            : 'M-5.11 -2.14 Q-4.11 -7.1 .61 -6.99 Q5.84 -6.62 5.44 -.23 L4.77 3.21 Q3.03 6.4 1.29 6.47 Q-1.88 6.31 -3.69 3.68Z';
          poly(shape, face, 1.07);
        }
        if (rear) {
          const H = S.cut === 'long' ? 13.75 : S.cut === 'lob' ? 11 : S.cut === 'bob' ? 7.21 : 4.87;
          paint(
            trace(
              [-5.79, 0.42],
              [
                [-6.49, -9.47, 5.92, -9.41, 5.72, -0.58],
                [5.89, 3.41, 5.48, H - 0.88],
                [1.73, H + 1.21, -4.89, H - 0.56],
                [-5.72, 3.22, -5.79, 0.42],
              ],
              true
            ),
            hair,
            1
          );
          if (S.cut === 'wave')
            for (const [a, b] of [
              [-3, -5.1],
              [0, -5.64],
              [3, -4.32],
            ])
              oval(a, b, 2.21, 2.22, hair);
          line(
            [
              [-4.15, -2.13],
              [-3.19, -4.52],
              [0.48, -5.72],
            ],
            trim,
            0.69
          );
        } else {
          const styles = {
            sweep:
              'M-5.36 2.82 Q-8.47 -5.04 -2.92 -6.84 Q2.01 -9.21 5.32 -5.28 L6.27 -3.94 Q5.45 -1.64 1.64 -1.37 L2.52 -3.17 Q1.41 -1.94 -1.64 -.97 L-2.81 2.62Z',
            fade: 'M-5.11 3.38 Q-7.9 -4.59 -3.37 -6.41 Q.13 -8.47 4.57 -5.94 L5.35 -3.94 L-.41 -3.44 L-2.09 .93 L-2.43 3.19Z',
            crop: 'M-5.12 3.08 Q-8.17 -2.63 -4.98 -5.59 Q-1.66 -9.26 3.71 -6.66 L6.49 -4.66 L4.81 -2.41 L3 -2.74 L1.61 -1.94 L-1 -2.65 L-1.92 1.42 L-3 1.76 L-3.21 4.97Z',
            wave: 'M-5.74 2.87 Q-8.44 .04 -6.5 -2.2 Q-7.49 -5 -4.43 -5.88 Q-3.68 -9.21 -.43 -7.83 Q2.01 -9.08 3.58 -6.78 Q7.25 -7.18 6.31 -4.3 Q7.5 -2.27 4.6 -1.73 Q3.92 -3.89 2.13 -1.41 Q.22 -2.31 -1.31 -.97 L-2.87 2.3 L-4.72 4.08Z',
            bun: 'M-4.78 4.07 Q-8.43 -.82 -4.98 -5.36 Q-.73 -10.08 4.32 -5.47 Q2.12 -2.27 -1.68 -.58 L-3.34 2.63Z',
            bob: 'M-5.74 5.91 Q-8.81 -6.98 -1.5 -7.36 Q5.51 -8.7 5.48 -1.81 L1.41 -1.67 L.46 -3.01 L-.16 -1.66 L-1.52 -1.35 L-.48 5.82 Q-4.66 7.78 -5.74 5.91Z',
            long: 'M-7.06 6.87 C-4.42 1.84 -9.53 -4.74 -2.22 -7.09 Q3 -8.94 5.23 -4.37 Q1.12 -3 -1.45 .85 L-1.95 7.61Z',
          };
          const cut = S.cut === 'pony' ? 'bun' : S.cut === 'lob' ? 'long' : S.cut;
          poly(styles[cut] || styles.crop, hair, 0.92);
          if (!['bob', 'lob', 'long'].includes(S.cut)) oval(-2.29, 1.21, 1.04, 1.46, face, 0.52);
          if (S.slender && S.cut !== 'bob' && !S.child) oval(-2.39, 2.93, 0.58, 0.7, '#fff4a8', 0.37);
          line(
            [
              [-4.82, -2.87],
              [-3.56, -4.77],
              [-0.94, -5.88],
            ],
            trim,
            0.6
          );
          const eye = profile ? 3.63 : 3.08;
          if (S.shades) {
            box(profile ? 1.31 : 0.21, -1.66, profile ? 4.21 : 5.23, 2.78, 0.94, ink);
            line(
              [
                [-1.56, -0.16],
                [3, -0.68],
              ],
              ink,
              0.68
            );
          } else {
            for (let X of profile ? [eye] : [eye, 0.17]) {
              oval(X, -0.04 + S.eye, 0.42, 0.57, ink);
              line(
                [
                  [X - 0.88, -1.09 + S.eye],
                  [X + 0.38, -1.22 + S.eye],
                ],
                ink,
                0.41
              );
              if (S.glasses) oval(X, -0.1 + S.eye, 1.56, 1.25, null, 0.48);
            }
            if (S.glasses)
              line(
                [
                  [-1.51, -0.29],
                  [eye - 1.34, -0.24],
                ],
                ink,
                0.53
              );
          }
          if (!profile)
            line(
              [
                [1.52, 0.53],
                [2.21, 1.51],
                [1.77, 1.73],
              ],
              '#9f5e46',
              0.39
            );
          const k = profile ? 3.45 : 1.38;
          paint(
            trace([k - 1.03, 3.08], [[k + 0.06, 3.94, k + 1.21, 3.23]]),
            null,
            0.67,
            S.slender ? '#812526' : '#813f36'
          );
        }
        if (S.headphones) {
          paint(trace([-4.52, 1.56], [[-5.7, -6.76, -1.81, -9.32, 2.18, -7.17]]), null, 1.77, ink);
          oval(-3.08, 1.22, 2.39, 3.49, '#c9d8da', 0.91);
          oval(-3.23, 1.16, 1.4, 2.18, '#788495', 0.55);
        }
        if (S.hat === 'cap') {
          poly(
            'M-6.07 -1.56 Q-5.18 -8.12 -1.21 -7.58 Q5.13 -8.2 5.71 -2.84 L8.63 -1.98 L8.4 -1.21 L2.33 -2.05 L-5.96 -.53Z',
            S.bag,
            1
          );
        }
        if (S.hat === 'beret') oval(-0.33, -5.83, 6.57, 2.73, S.bag, 0.97, ink, -0.18);
      },
      K,
      tilt
    );
  }
  // These bays are drawn in an upright elevation at the rear of the lease.
  function fitout(kind, x, y, w, h, colors, key) {
    const [trim, wall, accent] = colors;
    const dark = shade(trim, -0.46);
    const topY = y - h,
      left = x - w * 0.5;
    rect(left, topY, w, h, wash(0, topY, 0, y, shade(wall, -0.18), shade(wall, 0.38), wall), 0.65);
    const shelf = (dy) => {
      rect(left + 0.16, y - dy - 0.63, w - 0.32, 1.13, trim, 0.42);
      line(
        [
          [left + 0.18, y - dy + 0.76],
          [left + w - 0.12, y - dy + 0.76],
        ],
        '#ffeba6',
        0.68
      );
    };
    const poster = (mode) => shopPoster(x, y - 1, w - 2.52, h - 3, key, mode);
    if (kind === 'passage') {
      rect(left, topY, w, h, '#283243', 0.66);
      for (let j = 0; j < 6; j++)
        rect(left + 1 + (j * w) / 6, topY + 2, w / 13, h - 2, j % 3 ? '#756855' : '#bb8d57');
      return;
    }
    if (kind === 'film') {
      poster(kind);
      return;
    }
    if (kind === 'kid') {
      toys(x, y, w, h, key);
      return;
    }
    if (kind === 'home') {
      livingRoom(x, y, w, h, key);
      return;
    }
    if (kind === 'food' && key % 4 === 1) {
      bakeryCase(x, y, w - 1, h * 0.689, max(2, round(w / 7.4)));
      return;
    }
    if (['beauty', 'perfume', 'bag', 'leather'].includes(kind) && key % 4 === 0 && w > 13) {
      poster('garment');
      return;
    }
    if (['gem', 'watch'].includes(kind)) {
      const hh = h * 0.57;
      rect(left + 2, y - h * 0.77, w - 4, hh, trim, 0.79);
      rect(left + 3.4, y - h * 0.77 + 1, w - 6.8, hh - 2.32, '#fbdb94', 0.53);
      if (kind === 'watch') {
        const d = min(w * 0.29, h * 0.24),
          v = y - h * 0.51;
        oval(x, v, d, d, '#1e3945', 1.08);
        oval(x, v, d * 0.84, d * 0.84, cream, 0.46);
        line(
          [
            [x - 1, v - d * 0.46],
            [x, v],
            [x + d * 0.7, v],
          ],
          ink,
          0.57
        );
      } else jewel(x, y - h * 0.29, min(w / 10, h / 17), pick(['#453335', cream, '#386067']));
      return;
    }
    if (kind === 'books') {
      rect(left + 1, topY + 2, w - 2, h - 2, '#503d39', 0.72);
      for (let j = 0; j < 6; j++) {
        const step = (h - 2) / 6;
        for (let t = left + 2; t < left + w - 3; ) {
          const hh = step * rand(0.54, 0.99),
            width = rand(0.86, 2.09);
          rect(t, y - j * step - hh, width, hh, pick([...productTones, cream, cream, '#fff0bf']), 0.23);
          if (odds(0.57)) rect(t + 0.09, y - j * step - hh + 0.5, width * 0.8, 0.51, '#f6e0bd');
          t += width + 0.22;
        }
        shelf(step * j);
      }
      return;
    }
    if (['bag', 'leather', 'perfume', 'beauty', 'shoe', 'tech'].includes(kind)) {
      const n = ['bag', 'leather', 'tech'].includes(kind) ? 3 : 4;
      for (let j = 0; j < n; j++) {
        const dy = 2.4 + (j * (h - 5)) / n,
          Y = y - dy - 0.91;
        if (kind === 'bag' || kind === 'leather') {
          if (w < 19 || odds(0.51)) purse(x, Y, min(w * 0.44, h * 0.21), pick(productTones));
          else
            for (let t of [-1, 1])
              purse(x + t * w * 0.228, Y, min(w * 0.32, h * 0.2), pick(productTones));
        } else if (kind === 'shoe') {
          const n = max(1, round(w / 10.5));
          for (let i = 0; i < n; i++)
            sneaker(
              left + ((i + 0.5) * w) / n,
              Y,
              min((w / n) * 0.84, 9.14),
              pick([...productTones, cream, light]),
              j % 2 ? 1 : -1
            );
        } else if (kind === 'beauty' || kind === 'perfume') {
          const c = pick(['#b25631', '#c99642', '#34585d', '#e0bea2', '#7d3530']);
          for (let t = left + 1.46; t < left + w - 1.88; t += rand(1.94, 3.11)) {
            const z = rand(1.41, h * 0.117);
            box(t, Y - z, 1.51, z, 0.25, c, 0.34);
            rect(t + 0.16, Y - z - 0.87, 1.09, 0.81, dark);
            rect(t + 0.18, Y - z * 0.76, 1.18, z * 0.41, light);
          }
        } else if (kind === 'tech') {
          const ww = min(w * 0.61, h * 0.366);
          box(x - ww / 2, Y - ww * 0.61, ww, ww * 0.59, 0.72, ink, 0.46);
          rect(
            x - ww * 0.45,
            Y - ww * 0.57,
            ww * 0.9,
            ww * 0.47,
            pick(['#d84b43', '#34a597', '#92bdbd', '#e4a74f'])
          );
          oval(x + ww * 0.12, Y - ww * 0.32, ww * 0.146, ww * 0.146, '#e8e0da');
        }
        shelf(dy);
      }
      return;
    }
    if (kind === 'food' || kind === 'tea') {
      if (key % 3 === 1) {
        rect(left + 1.41, y - h * 0.84, w - 2.82, h * 0.39, dark, 0.66);
        for (let j = 0; j < 5; j++)
          line(
            [
              [left + 3, y - h * (0.78 - j * 0.065)],
              [left + rand(0.59, 0.9) * w, y - h * (0.78 - j * 0.065)],
            ],
            cream,
            0.59
          );
        rect(left + 1, y - h * 0.29, w - 2, h * 0.26, shade(accent, -0.37), 0.74);
      } else {
        for (let j = 0; j < 3; j++) {
          const dy = 1 + j * (h * 0.188);
          for (let s = left + 1.9; s < left + w - 2.89; s += 3.36) {
            const h0 = rand(2.36, h * 0.127);
            box(
              s,
              y - dy - h0,
              2.86,
              h0,
              0.37,
              pick(['#733b2d', '#233845', '#d49145', '#fff0b2']),
              0.47
            );
            rect(s + 0.53, y - dy - h0 - 1.21, 1.51, 1.46, ink);
          }
          shelf(dy);
        }
      }
      return;
    }
    if (key % 4 === 1 && w > 14) {
      poster('garment');
      return;
    }
    const bottom = y - 5.11;
    const count = max(2, round(w / 4.04));
    const palette = pick([
      ['#253852', '#284f67', '#eef2d7', '#b8c4bb'],
      ['#cb4326', '#e9a163', '#f6e0bd', '#f1b536'],
      ['#294746', '#93a18b', '#dbcfb8', '#714c3e'],
    ]);
    const height = h * rand(0.458, 0.594);
    for (let j = 0; j < count; j++) {
      apparel(
        left + 2 + ((w - 4) * (j + 0.5)) / count,
        bottom + rand(-0.18, 0.51),
        height * rand(0.949, 1.055),
        pick(palette),
        kind === 'fashion' && key % 2
      );
    }
    line(
      [
        [left + 1, bottom - height],
        [left + w - 1, bottom - height],
      ],
      ink,
      0.89
    );
    shelf(3.71);
    for (let x0 = left + 1.5; x0 < left + w - 4; x0 += 4.26) {
      rect(x0, y - 3.36, 3.87, 3.13, pick(productTones), 0.41);
      line(
        [
          [x0, y - 2.43],
          [x0 + 3.7, y - 2.43],
        ],
        ink,
        0.37
      );
    }
    line(
      [
        [left + 1, bottom - height - 2.03],
        [left + w - 1, bottom - height - 2.03],
      ],
      dark,
      1.37
    );
  }
  // Each rear wall has a programme along the length of the lease.
  // The viewer sees the lower shelves through the opening first.
  function shopWall(kind, name, j, bays, w, h, colors, key) {
    const [trim, wall, accent] = colors,
      x = w * 0.5,
      slot = (j + bays) % bays;
    const chapter = (slot + key) % 5;
    const lit = shade(wall, 0.47),
      night = shade(trim, -0.48);
    const paper = '#ffebc8',
      brass = '#c19155',
      teal = '#185358';
    const shadeBack = () => rect(0, -h, w, h, wash(0, -h, 0, 0, shade(trim, -0.08), wall, lit), 0.53);
    const ledge = (v, c = trim) => {
      rect(0.22, -v, w - 0.44, 1.21, c, 0.36);
      line(
        [
          [0.7, 1.2 - v],
          [w - 0.6, 1.2 - v],
        ],
        '#fff3ba',
        0.56
      );
    };
    const plinth = (u, Y, W, H, c) => {
      box(u - W / 2, Y - H, W, H, 0.31, c, 0.39);
      line(
        [
          [u - W / 2 + 0.47, Y - H + 0.31],
          [u + W / 2 - 0.47, Y - H + 0.31],
        ],
        light,
        0.32
      );
    };
    if (['watch', 'gem'].includes(kind)) {
      shadeBack();
      const band = kind === 'watch',
        mirror = chapter === 2;
      rect(1, -0.88 * h, w - 2, 0.85 * h, night, 0.54);
      rect(
        2,
        -0.85 * h,
        w - 4,
        0.75 * h,
        mirror ? '#98aeab' : chapter % 2 ? lit : '#29434b',
        0.45,
        brass
      );
      if (mirror) {
        poly(
          [
            [3, -6],
            [w * 0.5, -h * 0.81],
            [w * 0.81, -h * 0.81],
            [w * 0.39, -6],
          ],
          '#f0fcff59'
        );
        line(
          [
            [w * 0.53, -5],
            [w * 0.89, -h * 0.74],
          ],
          '#f4f5de',
          0.6
        );
        ledge(h * 0.11, brass);
        return;
      }
      const z = h * 0.13;
      const tone = chapter % 2 ? '#274449' : '#dfc6a0';
      if (band && chapter % 2 === 0) {
        watchFace(
          x,
          -z - h * 0.28,
          min(w / 12, h / 29),
          chapter === 0 ? '#90382f' : '#273443',
          chapter === 0 ? brass : '#744527',
          0.18
        );
      } else {
        const sets = band
          ? [['time'], ['bands', 'time'], [], ['time', 'time'], ['time']]
          : [['drops', 'ring'], ['brooch'], [], ['pearls'], ['cuff', 'bands']];
        const items = sets[chapter];
        items.forEach((piece, i) => {
          const X = (w * (i + 1)) / (items.length + 1),
            ph = chapter === 1 ? h * 0.135 : i ? h * 0.05 : h * 0.097;
          plinth(X, -z, (w * 0.62) / items.length, ph, shade(tone, -0.26));
          jewelPiece(
            piece,
            X,
            -z - ph,
            min((w * 0.063) / items.length, h * 0.039),
            tone,
            chapter % 2 ? '#aa2934' : '#156166'
          );
        });
      }
      for (const u of [0.3, 0.71]) oval(u * w, -h * 0.8, 0.8, 0.41, light);
      ledge(z, brass);
      return;
    }
    if (['beauty', 'perfume'].includes(kind)) {
      shadeBack();
      if (chapter === 4 || (kind === 'beauty' && chapter === 0)) {
        const radius = min(w * 0.31, h * 0.243);
        oval(x, -h * 0.43, radius, radius * 1.47, '#afbdba', 1.14, brass);
        for (let i = 0; i < 12; i++) {
          const a = (i * PI) / 6;
          oval(x + radius * cos(a), -0.43 * h + radius * 1.47 * sin(a), 0.69, 0.72, light, 0.17, brass);
        }
        line(
          [
            [x - 0.31 * radius, -h * 0.28],
            [x + 0.32 * radius, -h * 0.59],
          ],
          '#e8f2e6',
          1
        );
        ledge(h * 0.12);
        return;
      }
      for (let row = 0; row < 3; row++) {
        const bottom = 2.9 + row * h * 0.276;
        const n = 2 + ((row + chapter) % 3);
        const tone = ['#aa5137', '#db9955', '#2b6061', '#d6ad88', '#713741'][(row + chapter) % 5];
        for (let i = 0; i < n; i++) {
          const X = ((i + 1) * w) / (n + 1),
            size = min(1.24, w / (n * 5.8), h * 0.029);
          local(X, -bottom, size, () => bottle((i + chapter + row) % 4, tone));
        }
        ledge(bottom, shade(trim, -0.22));
      }
      return;
    }
    if (kind === 'bag' || kind === 'leather') {
      shadeBack();
      if (chapter === 3) {
        shopPoster(x, -0.83, w - 0.8, h - 0.51, key, 'garment');
        return;
      }
      const n = chapter % 2 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const bottom = (0.126 + 0.35 * i) * h;
        ledge(bottom);
        bagStudy(
          x,
          -bottom - 0.4,
          min(w * 0.071, h * (n === 1 ? 0.051 : 0.031)),
          ['#643531', teal, '#c47033', '#912538', '#333b53'][(chapter + i) % 5],
          (chapter + i) % 3
        );
      }
      return;
    }
    if (kind === 'kid' && slot !== 1) {
      shadeBack();
      const tone = ['#cf4928', '#2b6b78', '#e9b135', '#41659b', '#30807d'][chapter];
      const wood = '#c8884a';
      local(x, -2.54, min(w / 23, h / 33), () => {
        if (slot === 0) {
          // A dolls' house with a pitched roof, stairs and two lit windows.
          rect(-8.03, -13.35, 16.06, 13.35, paper, 0.66);
          poly(
            [
              [-10, -13],
              [0, -21],
              [10, -13],
            ],
            tone,
            0.72
          );
          for (const d of [-1, 1]) {
            rect(d * 4.1 - 1.79, -11, 3.58, 4.04, '#47798a', 0.47);
            line(
              [
                [d * 4.1, -10.86],
                [d * 4.1, -7],
              ],
              light,
              0.4
            );
            rect(d * 4.1 - 1.84, -5, 3.68, 3.38, '#eeb456', 0.44);
          }
          box(-1.7, -5.89, 3.4, 5.89, 0.69, tone, 0.49);
          oval(0.77, -2.73, 0.31, 0.32, metal);
        } else if (slot === 2) {
          for (let i = 0; i < 3; i++) {
            const u = (i - 1) * 6.4;
            rect(u - 3, -5, 6, 3.5, i === 2 ? teal : tone, 0.56);
            if (i === 2) {
              rect(u - 1.2, -9, 4.2, 4, tone, 0.59);
              rect(u - 0.51, -8.42, 2.77, 2.47, paper, 0.48);
            }
            for (let d of [-1, 1]) oval(u + d * 1.81, -1.23, 1.29, 1.29, ink);
          }
          line(
            [
              [-10, -12],
              [10, -12],
            ],
            wood,
            0.82
          );
          for (let i = -1; i <= 1; i++) {
            rect(i * 5 - 2.46, -17, 4.87, 4.91, [tone, teal, wood][i + 1], 0.52);
            label('ABC'[i + 1], i * 5, -14.39, 3.87, light, 'Arial', 'bold');
          }
        } else {
          // Lift-off, with a small moon and stars.
          oval(4.51, -18, 3.22, 3.19, '#ffd465', 0.42);
          for (const [u, v] of [
            [-7, -16],
            [1, -21],
            [6, -11],
          ])
            glint(u, v, 1.27);
          poly('M-3 -8L-7 -5L-7 0L0 -3L7 0L7 -5L3 -8Z', tone, 0.7);
          poly('M-3 -3Q-5 -13 0 -19Q5 -13 3 -3Z', paper, 0.67);
          poly('M-2.39 -14L0 -19L2.39 -14Z', '#c94129', 0.43);
          oval(0, -10, 1.83, 1.83, teal, 0.56);
          rect(-1.96, -3, 3.92, 2.26, wood, 0.47);
        }
      });
      ledge(2.54);
      return;
    }
    if (kind === 'tech' && chapter !== 2) {
      shadeBack();
      // One landscape spread over the media wall, with a soundbar.
      const h1 = min(h * 0.51, w * 0.688);
      const y = -h * 0.12 - h1;
      box(0.69, y, w - 1.38, h1, 0.89, '#162638', 0.54);
      clip(
        [
          [1.4, y + 0.83],
          [w - 1.4, y + 0.83],
          [w - 1.4, y + h1 - 0.83],
          [1.4, y + h1 - 0.83],
        ],
        () => {
          rect(1, y, w, h1, wash(0, y, 0, y + h1, '#284765', '#f29756', '#f8d07a'));
          if (chapter === 0) oval(x, y + h1 * 0.47, h1 * 0.19, h1 * 0.19, '#ffea99');
          for (let i = 0; i < 3; i++)
            poly(
              [
                [0, 0],
                ...points(
                  0,
                  w,
                  (t) => [t, y + h1 * (0.47 + i * 0.16 + 0.105 * sin(4 * (t / w + slot) + i * 2))],
                  1
                ),
                [w, 0],
              ],
              ['#85656a', '#3c5464', '#203645'][i]
            );
        }
      );
      box(w * 0.25, -h * 0.1, w * 0.5, 1.43, 0.54, night, 0.42);
      return;
    }
    if (kind === 'film' && (slot === 1 || slot === 3)) {
      rect(0, -h, w, h, '#1e2b38', 0.69);
      for (let j = 0; j < 9; j++) {
        const u = (w * (j + 0.5)) / 9;
        line(
          [
            [u, 0],
            [u, -h],
          ],
          j % 2 ? '#81392e' : '#9a4634',
          w / 9
        );
      }
      box(x - 5, -h * 0.658, 10, 5.7, 0.42, ink, 0.53);
      label(slot === 1 ? '01' : '02', x, -h * 0.582, 4.34, light, 'Arial', 'bold');
      return;
    }
    if (kind === 'food' || kind === 'tea') {
      shadeBack();
      if (name === '焙房') {
        if (slot % 2 === 1) {
          for (let i = 0; i < 4; i++) {
            const X = (w * (i + 1)) / 5;
            oval(
              X,
              -11 - (i % 2) * 2,
              1.81,
              10.6,
              pick(['#d18838', '#cd6a31', '#e3a054']),
              0.46,
              ink,
              0.09 * (i - 2)
            );
            for (let k = 0; k < 4; k++)
              line(
                [
                  [X - 0.69, -9 - k * 2.65],
                  [X + 0.82, -10.2 - k * 2.65],
                ],
                '#ffdb87',
                0.61
              );
          }
          plinth(x, 0, w * 0.87, 7.36, '#854130');
          return;
        }
        bakeryCase(x, 0, w * 0.95, h * 0.727, max(2, round(w / 7.4)));
        return;
      }
      if (chapter === 1 || chapter === 4) {
        rect(1, -h * 0.68, w - 2, h * 0.47, '#233a38', 0.74);
        for (let i = 0; i < 5; i++) {
          const y = -h * (0.596 - i * 0.074);
          line(
            [
              [3, y],
              [rand(0.41, 0.68) * w, y],
            ],
            paper,
            0.53
          );
          line(
            [
              [w - 5, y],
              [w - 3, y],
            ],
            paper,
            0.47
          );
        }
        rect(0, -h * 0.16, w, h * 0.16, night, 0.64);
        return;
      }
      if (kind === 'food') {
        rect(0.63, -h * 0.79, w - 1.26, h * 0.76, night, 0.74);
        for (let i = 0; i < 3; i++) {
          const X = (w * (i + 0.5)) / 3;
          if (chapter === 3) {
            for (let k = 0; k <= i + 1; k++) {
              const Y = -4.6 - 2.84 * k;
              box(X - w * 0.135, Y - 2.78, w * 0.27, 3, 0.34, '#dca04b', 0.39);
              oval(X, Y - 2.78, w * 0.133, 0.77, '#ffda8e', 0.38);
            }
          } else {
            line(
              [
                [X, -h * 0.81],
                [X, -h * 0.47 - (i % 2) * 3],
              ],
              ink,
              0.69
            );
            const v = -h * 0.47 - (i % 2) * 3;
            poly(
              [
                [X - 1.5, v],
                [X + 1.5, v],
                [X + 3.41, v + 2.72],
                [X - 3.41, v + 2.72],
              ],
              accent,
              0.5
            );
            oval(X, v + 2.84, 2.77, 0.59, light);
            glow(X, v + 3, 4.41, '#ffc768', 0.54);
            for (let j = 0; j < 3; j++) oval(X, -5.6 - j * 1.23, 2.57, 1.05, paper, 0.44);
          }
        }
        ledge(4.6);
        return;
      }
    }
    if (kind === 'books' && chapter === 2) {
      shadeBack();
      for (let j = 0; j < 2; j++) {
        const v = 1.66 + j * h * 0.375;
        for (let i = 0; i < 3; i++) {
          const X = ((i + 0.5) * w) / 3,
            wide = min(w * 0.254, h * 0.203),
            HH = wide * 1.29;
          box(X - wide * 0.5, -v - HH, wide, HH, 0.17, pick(productTones), 0.45);
          oval(X, -v - HH * 0.47, wide * 0.27, wide * 0.25, paper);
          line(
            [
              [X - wide * 0.34, -v - HH * 0.83],
              [X + wide * 0.34, -v - HH * 0.83],
            ],
            cream,
            0.46
          );
        }
        ledge(v);
      }
      return;
    }
    if (['tailor', 'sport', 'fashion'].includes(kind) && chapter % 2 === 0) {
      shadeBack();
      // Mirror and folded jersey piles in between the hanging garments.
      if (chapter === 2) {
        box(w * 0.146, -h * 0.92, w * 0.709, h * 0.88, 1.4, '#8ba9ab', 1.11, trim);
        poly(
          [
            [w * 0.21, -h * 0.15],
            [w * 0.56, -h * 0.9],
            [w * 0.77, -h * 0.9],
            [w * 0.37, -h * 0.15],
          ],
          '#faffff63'
        );
      } else
        for (let i = 0; i < 3; i++) {
          const v = 2.71 + h * i * 0.257;
          for (let d of [-1, 1]) {
            const c = pick(productTones);
            for (let j = 0; j < 2 + ((i + chapter + (d > 0)) % 3); j++) {
              const left = x + d * w * 0.22 - w * 0.177 + rand(-0.76, 0.76);
              box(left, -v - (j + 1) * 1.86, w * 0.35, 1.93, 0.69, shade(c, j * 0.17), 0.37);
            }
          }
          ledge(v);
        }
      return;
    }
    fitout(kind, x, 0, w, h, colors, key + slot);
  }
  function bottle(shape, tone) {
    const r = [1.76, 1.32, 1.06, 1.42][shape],
      h = [3.67, 5.49, 6.04, 4.21][shape];
    box(-r, -h, 2 * r, h, shape === 0 ? 1.34 : 0.39, tone, 0.33);
    box(-0.68, -h - 1.38, 1.36, 1.46, 0.19, shape % 2 ? ink : metal, 0.25);
    if (shape === 2) rect(-0.78, -h - 1.74, 2.17, 0.48, ink);
    rect(-r * 0.71, -h * 0.67, 1.42 * r, h * 0.36, '#fff3cf');
    line(
      [
        [-r * 0.78, -h * 0.73],
        [-r * 0.78, -h * 0.25],
      ],
      '#fbf3d3',
      0.17
    );
  }

  // Small service encounters. Distances are hundredths of an adult's height.
  // Anchor the product at the shared target, with the furniture behind it.
  Object.assign(pairWidth, { tester: 1.84, strap: 1.96, tablet: 1.9, tasting: 1.85, pickup: 1.91 });
  for (const name of ['tester', 'strap', 'tablet', 'tasting', 'pickup']) {
    encounters[name] = (actor, { key, color, dir, wordmark }) => {
      const low = name === 'strap',
        tray = name === 'pickup',
        demo = name === 'tablet';
      const counterHeight = low ? 42 : demo ? 50 : 54;
      const top = -counterHeight;
      const visitor = low
        ? 'sitTalk'
        : demo
          ? 'lean'
          : name === 'tester'
            ? 'browse'
            : tray
              ? 'gesture'
              : 'pause';
      if (low) stoolAt(-34, 0, 1, 1, '#824c37');
      const left = low ? -34 : -29;
      const A = [
        name === 'tester' ? -9 : low ? -4 : demo ? 0 : -5,
        top - (name === 'tester' ? 16 : low ? 2 : demo ? 7 : tray ? 4 : 2),
      ];
      const B = [tray ? 3 : low ? 3 : demo ? 8 : 7, top - (low ? 2 : demo ? 5 : tray ? 5 : 2)];
      const guest = actor(left, visitor, 1, {
        hand: { side: 'far', target: [A[0] - left, A[1]] },
        role: 'customer',
        tilt: low ? 0.16 : 0.24,
        hat: '',
        shoulderBag: false,
        scarf: false,
        back: false,
        shades: false,
        pattern: 'plain',
      });
      const who = (tray && wordmark !== 'RELAY') || name === 'tasting' ? server : crew;
      const staff = actor(32, low ? 'lean' : demo ? 'offer' : 'lean', -1, {
        ...who,
        hand: { side: 'far', target: [32 - B[0], B[1]] },
        role: 'staff',
        cut: demo ? 'crop' : tray ? 'bun' : 'sweep',
        slender: !demo,
        skirt: false,
        style: demo ? 'tee' : who.style,
        shirt: demo ? '#1b5361' : who.shirt,
      });
      if (low || demo) coffeeTable(0, 0, 1, 38, counterHeight, 'desk');
      else {
        box(-17, top, 34, counterHeight, 1.3, shade(color, -0.17), 1.56);
        rect(-15, top + 4, 29, counterHeight - 8, shade(color, 0.11), 0.66);
        rect(-19, top, 38, 2.47, light, 0.92);
        for (let x of [-11, -6, -1, 4, 9])
          line(
            [
              [x, top + 6],
              [x, -7],
            ],
            '#36191756',
            0.65
          );
      }
      if (demo) {
        poly(
          [
            [-11, top],
            [-7, top - 14],
            [10, top - 13],
            [7, top],
          ],
          ink,
          1
        );
        poly(
          [
            [-9, top - 1],
            [-6, top - 13],
            [9, top - 12],
            [6, top - 1],
          ],
          '#3887a3',
          0.62
        );
        poly(
          [
            [-8, top - 2],
            [-1, top - 8],
            [2, top - 5],
            [6, top - 9],
            [5, top - 2],
          ],
          '#c7e1bf'
        );
      } else if (low) {
        box(-13, top - 1.78, 26, 2.1, 0.51, '#294452', 0.86);
        watchFace(6.7, top - 1.95, 0.52, '#1d334a', '#844838', PI * 0.5);
      } else if (name === 'tester') {
        local(-10, top, 1.76, () => bottle(0, '#d57f52'));
        local(8, top, 1.41, () => bottle(2, '#7b463c'));
        if (!empty) line([A, move(A, -4.63, -6.18)], '#fff6dc', 1.51);
      } else if (name === 'tasting') {
        for (let u of [-7, 6]) {
          oval(u, top, 5.17, 1.23, '#ebc890', 0.84);
          poly(
            [
              [u - 3.5, top - 5],
              [u + 3.5, top - 5],
              [u + 2.76, top - 0.6],
              [u - 2.6, top - 0.6],
            ],
            '#eee7c9',
            0.83
          );
          oval(u, top - 5, 3.39, 0.98, '#996138', 0.79);
        }
      } else {
        box(-8, top - 6, 16, 5.89, 0.66, '#c88a53', 0.98);
        box(-9, top - 7.7, 18, 2.46, 0.47, cream, 0.83);
        line(
          [
            [1, top - 7.46],
            [1, top - 0.3],
          ],
          '#b94227',
          1.34
        );
      }
      if (!empty) {
        guest((ctx) => curledHand(ctx.pose[6].slice(2), ctx.style.skin, 0.15, 0.93));
        staff((ctx) => curledHand(ctx.pose[6].slice(2), ctx.style.skin, 0.04, 0.94));
        if (low) watchFace(-7, top - 2.5, 0.72, '#152737', '#c28b3f', 0);
      }
    };
  }
  function shopLife({
    plan,
    i,
    shop,
    k,
    kind,
    name,
    W,
    y,
    q,
    trim,
    accent,
    ht,
    a,
    b,
    front,
    entry,
    half,
  }) {
    const code = name || kind;
    const log = {
      level: i + 1,
      code,
      shop,
      opening: [entry - half, entry + half],
      fixtures: [],
      parties: [],
    };
    audit.districts.push(log);
    const edge = (station) => V(front(station), ht);
    // Locate the exact point on the curved sign directly above a head.
    function clearance(p, tall) {
      const [x, Y] = V(p, y + tall);
      let left = a,
        right = b;
      for (let t = 0; t < 15; t++) {
        const u = (left + right) * 0.5;
        if (edge(u)[0] < x) left = u;
        else right = u;
      }
      return Y - edge(right)[1];
    }
    const add = (u, d, w, cat, draw) => {
      const x = a + u * W;
      if (abs(x - entry) < half + w * 0.5 + 0.04 || x - w / 2 < a + 0.04 || x + w / 2 > b - 0.04)
        return false;
      const p = q(u, d),
        unit = metres(p);
      const ok = plan.fixture(p, w, 0.63, cat, () => {
        const [X, Y] = V(p, y);
        const l = V(q(u - (w * 0.5) / W, d), y),
          r = V(q(u + (w * 0.5) / W, d), y),
          width = r[0] - l[0];
        g.save();
        g.transform(1, (r[1] - l[1]) / width, 0, 1, X, Y);
        draw(width, unit);
        g.restore();
      });
      if (ok) log.fixtures.push({ cat, x, w, p });
      return ok;
    };
    const solo = (u, d, pose, id, dir, style = {}, opts = {}) => {
      const tall = style.child ? 1.28 : 1.73 * (style.height ?? lookbook(id).height);
      for (const v of [d, d + 0.24, d + 0.46, d + 0.73, d + 0.95]) {
        if (v > -4.25) continue;
        const p = q(u, v);
        if (clearance(p, tall + 0.07) < 0.14) continue;
        if (plan.visitor(p, pose, id, dir, style, opts)) {
          log.parties.push({ id, pose, p });
          return true;
        }
      }
      return false;
    };
    const duo = (u, d, pose, id, dir = 1, color = accent, word = name || 'ORIEL') => {
      const need = ['laptop', 'tea', 'meal', 'bar', 'fitting'].includes(pose) ? 1.41 : 1.81;
      for (const dx of [0, -0.036, 0.04, -0.08, 0.08]) {
        const f = u + dx;
        if (f * W < pairWidth[pose] * 0.5 + 0.04 || (1 - f) * W < pairWidth[pose] * 0.5 + 0.04)
          continue;
        for (const v of [d, d + 0.32, d + 0.63, d + 0.93, d + 1.19]) {
          if (v > -4.38) continue;
          const p = q(f, v);
          if (clearance(p, need) < 0.3) continue;
          if (plan.duet(p, pose, id, dir, color, word)) {
            log.parties.push({ id, pose, p });
            return true;
          }
        }
      }
      return false;
    };
    const associate = { ...crew, role: 'staff', height: 0.964 };
    const client = { role: 'customer', hat: '', shades: false, shoulderBag: false, scarf: false };
    const left = entry > a + W * 0.52,
      side = name === 'FOLD' ? 0.814 : left ? 0.19 : 0.81,
      visit = left ? 0.79 : 0.204,
      face = left ? -1 : 1;
    const sided = (u) => (left ? u : 1 - u);
    const spanW = min(1.93, W * 0.24);
    if (['leather', 'fashion', 'tailor', 'sport', 'bag'].includes(kind)) {
      if (kind === 'bag' || kind === 'leather' || kind === 'sport') {
        add(side, -4.63, spanW, 'island', (w, m) => {
          const h = m * (kind === 'sport' ? 0.55 : 0.71);
          box(-w * 0.47, -h, w * 0.94, h, 0.76, shade(trim, -0.13), 0.72);
          rect(-w * 0.5, -h, w, 1.42, cream, 0.57);
          if (kind === 'sport') {
            for (let j of [-1, 1])
              sneaker(j * w * 0.22, -h - 0.6, w * 0.38, j === 1 ? '#c74128' : '#ede8c2', -face);
          } else {
            bagStudy(-w * 0.166, -h - 0.44, min(w / 23, 1.07), '#745138', shop % 3);
            bagStudy(w * 0.245, -h - 0.52, min(w / 28, 0.87), '#b94625', (shop + 1) % 3);
          }
        });
      } else {
        add(side, -4.64, 0.77, 'tailor form', (w, m) =>
          dressStand(
            0,
            -0.27,
            m * 1.57,
            name === 'LUNE' ? '#ffda96' : pick(productTones),
            kind === 'tailor' ? 1 : shop % 3
          )
        );
      }
      if (name === 'FOLD') duo(0.22, -5.39, 'handover', k + 41, 1);
      else if (name === 'OTTO' || name === 'LUNE') duo(visit, -5.14, 'choosing', k + 16, face);
      else if (kind === 'sport')
        solo(visit, -5.18, name === 'DASH' ? 'checking' : 'turn', k + 7, face, {
          ...client,
          style: 'hood',
          headphones: true,
        });
      else solo(visit, -5.28, 'browse', k + 16, face, { ...client, back: true, yaw: 0.67 });
    } else if (['gem', 'watch', 'beauty', 'perfume'].includes(kind)) {
      const precious = kind === 'gem' || kind === 'watch';
      const stock =
        kind === 'watch'
          ? ['time', 'bands']
          : name === 'VALE'
            ? ['brooch', 'drops']
            : name === 'ÉLAN'
              ? ['cuff', 'ring']
              : ['bands', 'drops', 'ring'];
      add(side, -4.56, spanW, precious ? 'glass case' : 'testers', (w, m) => {
        if (precious) metalCase(0, 0, w * 0.92, m * 0.72, shop % 2 ? 'jade' : 'ink', stock);
        else {
          const h = m * 0.92;
          box(-w * 0.46, -h, w * 0.92, h, 0.5, trim, 0.59);
          rect(-w * 0.5, -h, w, 1.06, light, 0.58);
          for (let j = 0; j < 3; j++)
            local(w * (j - 1) * 0.266, -h - 0.02, min(1.07, w * 0.058), () =>
              bottle((j + shop) % 4, ['#804332', '#d38f4e', '#386059'][j])
            );
        }
      });
      const action = kind === 'watch' ? 'strap' : kind === 'gem' ? 'consult' : 'tester';
      if (name === 'MERIDIA' || name === 'MINUIT' || name === 'ORBE' || name === 'OPALE')
        solo(visit, -5.06, 'checking', k + 78, face, associate);
      else duo(visit, -5.12, action, k + 78, face, kind === 'gem' ? '#a78a65' : '#c6957a');
      if ((i === 0 && name === 'VALE') || name === 'ÉLAN' || name === 'LAVEN')
        solo(side, -5.39, 'observe', k + 93, -face, associate);
    } else if (kind === 'food' || kind === 'tea' || kind === 'film') {
      add(side, -4.63, spanW, 'counter', (w, m) => {
        const h = m * 0.96;
        box(-w * 0.47, -h, w * 0.94, h, 0.74, shade(trim, -0.19), 0.58);
        rect(-w * 0.5, -h, w, 1.53, paperTone(), 0.58);
        for (let j = -2; j <= 2; j++)
          line(
            [
              [j * w * 0.16, -h + 3],
              [j * w * 0.16, -1],
            ],
            '#1b203183',
            0.54
          );
        box(-w * 0.41, -h - 5.53, w * 0.28, 5.46, 0.54, ink, 0.42);
        rect(-w * 0.39, -h - 5.1, w * 0.24, 3.68, '#9dcac4');
        if (kind === 'film') {
          for (let j = 0; j < 2; j++) {
            const u = w * (j * 0.25 + 0.05);
            box(u - 2.18, -h - 4.82, 4.36, 4.92, 0.34, '#b73327', 0.52);
            for (let i = -1; i < 2; i++)
              oval(u + i * 1.42, -h - 4.79 - abs(i) * 0.32, 1.06, 1.13, light, 0.24);
          }
        } else if (name === '焙房') bakeryCase(w * 0.17, -h, w * 0.55, 6.92, 2);
        else {
          for (let i = 0; i < 3; i++) {
            const x = w * 0.26;
            oval(x, -h - i * 1.16, 3.64, 1.14, cream, 0.41);
          }
        }
        function paperTone() {
          return kind === 'film' ? '#e2a956' : cream;
        }
      });
      solo(
        side,
        -5.56,
        kind === 'film' ? 'briefing' : name === '焙房' ? 'pause' : 'pour',
        k + 32,
        -face,
        kind === 'film' ? associate : { ...server, role: 'staff', height: 0.963 }
      );
      const action =
        kind === 'film'
          ? 'directions'
          : name === '焙房'
            ? 'pickup'
            : name === 'OCHA'
              ? 'tasting'
              : kind === 'tea'
                ? shop === 1
                  ? 'laptop'
                  : 'bar'
                : shop === 4
                  ? 'tasting'
                  : shop === 6
                    ? 'bar'
                    : 'meal';
      if (!duo(visit, -5.24, action, k + 34, face)) solo(visit, -4.91, 'coffee', k + 44, face, client);
    } else if (kind === 'books') {
      duo(side, -5.19, name === '页间' ? 'reading' : 'laptop', k + 75, -face);
      solo(visit, -5.66, name === 'FOLIO' ? 'reach' : 'browse', k + 72, face, {
        ...client,
        back: true,
      });
      const s = sided(0.665);
      add(s, -4.48, 1.07, 'new books', (w, m) => {
        rect(-w * 0.48, -m * 0.55, w * 0.96, m * 0.55, trim, 0.54);
        for (let d of [-1, 1])
          for (let j = 0; j < (d === 1 ? 5 : 3); j++) {
            rect(
              w * (d * 0.225 - 0.19) + rand(-0.5, 0.5),
              -m * 0.55 - j * 1.2 - 1.19,
              w * 0.384,
              1.23,
              pick(productTones),
              0.32
            );
          }
      });
    } else if (kind === 'tech') {
      if (shop === 6) solo(visit, -5.17, 'checking', k + 36, face, client);
      else duo(visit, -5.1, 'tablet', k + 36, face);
      if (shop === 3) solo(side, -5.47, 'phone', k + 38, -face, client);
      else
        add(side, -4.7, 1.46, 'audio demo', (w, m) => {
          box(-w * 0.48, -m * 0.93, w * 0.96, m * 0.93, 0.36, trim, 0.63);
          for (let d of [-1, 1]) {
            const x = d * w * 0.21;
            box(x - 3, -m * 0.93 - 9, 6, 9, 0.46, '#23303b', 0.57);
            for (let u of [2.11, 6.1]) oval(x, -m * 0.93 - u, 1.57, 1.53, '#645752', 0.54);
          }
        });
    } else if (kind === 'shoe') {
      if (name === 'ATLAS') duo(0.31, -4.97, 'fitting', k + 7, 1);
      else duo(0.254, -5.14, 'pickup', k + 7, 1, '#685948', 'RELAY');
      solo(0.812, -5.41, 'browse', k + 81, -1, { ...client, back: true });
    } else if (kind === 'kid') {
      duo(side, -5.23, shop === 0 ? 'family' : 'shoelace', k + 24, -face);
      solo(visit, -5.52, 'browse', k + 25, face, { ...client, child: true, back: true, skirt: false });
    } else if (kind === 'home') {
      duo(side, -5.07, shop === 1 ? 'tea' : 'reading', k + 71, -face);
      add(visit, -4.83, 0.81, 'plant', (w, m) => bouquet(0, 0, m * 1.31));
    }
  }

  // The back wall, display, customer, window, then gallery form a cutaway.
  function store(i, shop, a, b, kind, name, palette) {
    const k = 7702 + shop * 561 + i * 10467;
    setSeed(k);
    const y = floorY[i],
      h = floorY[i + 1] - y;
    const W = b - a,
      mid = 0.5 * (a + b);
    const back = gallery(-6.31),
      front = gallery(-3.17),
      colors = interiors[palette],
      [trim, wall, accent, logo] = colors;
    const A = front(a),
      B = front(b);
    const visible = min(headroom(mid, i), headroom(a + 0.81, i), headroom(b - 0.81, i));
    const glassTop = y + (i === 5 ? 3.075 : bound(visible - 0.036, 2.81, 3.92));
    audit.shops.push({ i, shop, a, b, kind, name, front: [A, B] });
    if (!fine) {
      span(front, a, b, y, y + h, section ? wall : '#a99680', 1.17);
      if (section) span(front, a, b, y + 3.31, glassTop, trim, 0.68);
      return;
    }
    const opening = [...arc(front, a, b, y, 0.24), ...arc(front, b, a, y + h, 0.24)];
    clip(opening, () => {
      span(front, a, b, y, y + h, shade(trim, -0.11));
      span(back, a - 5, b + 5, y, y + h, wall);
      const downLight = wash(
        ...V(front(mid), y + 3.56),
        ...V(front(mid), y),
        '#22112446',
        '#f2b76012',
        '#fff3bc1f'
      );
      const bays = kind === 'film' ? 5 : kind === 'kid' ? 4 : max(2, round(W / rand(1.54, 2.38)));
      for (let j = -2; j < bays + 2; j++) {
        const l = a + (W * j) / bays,
          r = l + W / bays;
        const p = V(back(l), y),
          q = V(back(r), y);
        const w = q[0] - p[0];
        if (w < 2) continue;
        g.save();
        g.transform(1, (q[1] - p[1]) / w, 0, 1, p[0], p[1]);
        const height = metres(back(l)) * 2.68;
        clip(
          [
            [0, 0],
            [w + 0.36, 0],
            [w + 0.36, -height],
            [0, -height],
          ],
          () => seeded(k * 137 + j, () => shopWall(kind, name, j, bays, w + 0.4, height, colors, k))
        );
        g.restore();
      }
      span(front, a, b, y, y + 4.12, downLight, 0);
      deck(back, front, a - 5, b + 5, y, shade(wall, 0.18), 0.65);
      const falloff = wash(...V(front(mid), y), ...V(back(mid), y), '#f7d29110', '#52315134');
      deck(back, front, a - 5, b + 5, y, falloff, 0);
      const side = mid < 6 ? a : b;
      panel(back(side), front(side), y, 4.46, shade(wall, -0.21), 0.56);
      for (let u = a + 0.4; u < b; u += 1.1) line([V(back(u), y), V(front(u), y)], '#573d354e', 0.43);
      const plan = deckQueue('L' + (i + 1) + ' · ' + (name || kind), y);
      const q = (f, d) => hall(mix(a, b, f), d + 0.76);
      const ht = glassTop - (kind === 'passage' ? 0.731 : i === 5 ? 0.645 : 0.626);
      const half = min(0.993, W * 0.143);
      const desired = name === 'FOLD' ? 0.61 : shop % 2 ? 0.433 : 0.567;
      const centres = [
        desired,
        1 - desired,
        0.5,
        0.389,
        0.611,
        0.345,
        0.655,
        0.283,
        0.717,
        0.243,
        0.757,
      ].map((u) => mix(a, b, u));
      const entrance =
        name === 'FOLD'
          ? a + W * 0.541
          : (centres.find((u) => columns.every((x) => abs(x - u) > half + 0.45)) ?? mid);
      if (kind !== 'passage') {
        shopLife({
          plan,
          i,
          shop,
          k,
          kind,
          name,
          W,
          y,
          q,
          trim,
          accent,
          glassTop,
          ht,
          a,
          b,
          front,
          entry: entrance,
          half,
        });
      } else {
        audit.districts.push({
          level: i + 1,
          shop,
          code: 'passage',
          opening: [a + 0.41, b - 0.39],
          fixtures: [],
          parties: [],
        });
        const left = front(a + 0.41),
          right = front(b - 0.39);
        const far = gallery(-7.94);
        const wallA = far(a + 1.5),
          wallB = far(b - 1.5);
        panel(left, right, y, 3.49, '#132336', 1.22);
        panel(wallA, wallB, y, 3.08, '#163749', 0.76);
        deck(
          far,
          front,
          a,
          b,
          y,
          wash(...V(far(mid)), ...V(front(mid)), '#24364c', '#768b91', '#667077'),
          0.6,
          0.26
        );
        for (const side of [-1, 1]) {
          const edge = side < 0 ? left : right;
          const rear = side < 0 ? wallA : wallB;
          panel(rear, edge, y, 2.91, side < 0 ? '#806444' : '#594335', 0.75);
          for (let j = 0; j < 6; j++) {
            const point = lerpPt(edge, rear, j / 6);
            upright(point, y + 0.12, y + 2.86, '#2b2731', 0.61);
          }
          line([V(edge, y + 0.14), V(rear, y + 0.14)], '#ffe088', 0.72);
          line([V(edge, y + 0.86), V(rear, y + 0.86)], '#291e26', 1.46);
          const x = mid + side * 2.15;
          const a0 = front(x),
            b0 = far(x);
          line([V(a0), V(b0)], '#c3b17a', 1.21);
          for (const b of [-0.12, 0.12]) line([V(move(a0, b, 0)), V(move(b0, b, 0))], '#bd9864', 0.42);
        }
        for (let j = 0; j < 5; j++) {
          const d = j / 5;
          const led = lerpPt(V(far(mid), y + 0.92), V(front(mid), y + 2.52), d);
          const len = mix(14, 53, d);
          line([move(led, -len, 0), move(led, len, 0)], '#fff2bfa3', 0.73 + d * 0.44);
        }
        for (const x of [a + 0.61, b - 0.61]) {
          panel(front(x - 0.25), front(x + 0.25), 0, 3.1, '#987859', 0.49);
          upright(front(x), y + 0.11, y + 2.88, light, 0.81);
        }
        const exits = [
          [0.097, -4.27, 'brisk', -1, false],
          [0.226, -5.34, 'approach', 1, true],
          [0.33, -4.04, 'text', 1, false],
          [0.512, -4.86, 'stroll', -1, true],
          [0.65, -5.18, 'stepOut', 1, false],
          [0.801, -4.17, 'swing', -1, false],
          [0.91, -4.67, 'approach', -1, true],
        ];
        exits.forEach(([u, d, mode, dir, away], j) => {
          const shirt = ['#147479', '#d6b787', '#a4343d', '#283954', '#e1992a', '#99b2b2', '#bbdce0'][
            j
          ];
          passer(plan, q(u, d), k + j, dir, false, {
            mode,
            style: { shirt, back: away, pack: away && j !== 1, pattern: 'plain', height: 0.96 },
          });
        });
      }
      plan.flush();
      for (const [u, v] of [
        [a, entrance - half],
        [entrance + half, b],
      ]) {
        if (['books', 'food', 'tea', 'passage', 'film'].includes(kind)) continue;
        span(front, u, v, y + 0.06, glassTop, '#d3eefd16', 0.46);
        const n = max(1, round((v - u) / 1.78));
        for (let t = 0; t <= n; t++) {
          const station = mix(u, v, t / n);
          const r = t === 0 || t === n ? station : windowJoint(station, u, v, front, y, glassTop);
          upright(front(r), y, glassTop, ink, t === 0 || t === n ? 1.05 : 0.56);
          if (t < n) {
            const L = V(front(r), y + 0.19),
              U = V(front(r), glassTop);
            if (
              audit.figures.some(
                (f) => f.head[1] > U[1] && f.head[1] < L[1] && abs(f.head[0] - L[0] - 4.65) < 5.7
              )
            )
              continue;
            poly([move(L, 0.73, 0), move(U, 5.45, 0), move(U, 7.96, 0), move(L, 2.07, 0)], '#fffef34c');
          }
        }
        rule(front, u, v, y + 0.17, trim, 1.42);
      }

      const signCenter = V(front(mid), ht + 0.41);
      if (name) audit.signs.push([signCenter[0], signCenter[1], name.length * 3.02 + 6.1]);
      if (kind === 'passage') audit.signs.push([signCenter[0], signCenter[1], 65]);
      span(front, a, b, ht, glassTop + 0.49, trim, 0.81);
      const signSize = metres(front(mid)) * (name ? (i === 5 ? 0.402 : 0.438) : 0.598);
      if (kind === 'passage') {
        const a = V(front(mid), ht + 0.42);
        local(...a, 1.04, () => {
          box(-59, -5.85, 118, 11.85, 1.06, '#132539', 0.76);
          label('↘  B1', -44, 0, 7.42, light, 'Arial', 'bold');
          label('徐家汇站', -10, 0, 6.58, '#fff5db', 'Microsoft YaHei', 'bold');
          for (let i = 0; i < 3; i++) {
            const x = 16 + 15 * i;
            box(x - 5.76, -4.11, 11.53, 8.22, 0.61, ['#c52b32', '#70b8d9', '#873044'][i], 0.36);
            label(['1', '9', '11'][i], x, 0, 7.2, '#fffdf0', 'Arial', 'bold');
          }
        });
      } else {
        const padding = W * 0.107;
        // Keep letterforms off the cylindrical columns.
        const left = a + padding,
          right = b - padding;
        const shift = columns.find((x) => abs(x - mid) < 1.44);
        const offset =
          name === 'ATLAS'
            ? 2.26
            : shift === undefined
              ? 0
              : (shift < mid ? 1 : -1) * min(W * 0.21, 1.79);
        const h = ht + 0.309;
        const from = left + max(0, offset * 2),
          to = right + min(0, offset * 2);
        brand(name, V(front(from), h), V(front(to), h), signSize, logo, palette);
      }
      rule(front, a, b, ht, shade(logo, 0.32), 0.86);
      for (let u = a + 0.43; u < b - 0.14; u += 1.53) {
        const [x, v] = V(front(u), ht - 0.076);
        oval(x, v, 1.22, 0.65, '#fff8c8', 0.36);
        glow(x, v, 6.83, '#ffdf82', 0.26);
      }
    });
    const pier = front(a);
    panel(pier, move(pier, 0.294, 0.03), y, h, shop % 3 === 1 ? '#7e755f' : '#dec7a5', 0.84);
    upright(pier, y, y + h, '#513830', 1.11);
  }
  function windowJoint(station, u, v, front, bottom, top) {
    const first = V(front(station), bottom);
    const y = V(front(station), top)[1];
    const subjects = audit.figures.filter(
      (f) => f.head[1] > y && f.head[1] < first[1] && abs(f.head[0] - first[0]) < 12
    );
    // Between fixed jambs, move a glazing seam clear of a face.
    for (const d of [0, -0.13, 0.13, -0.24, 0.24, -0.344, 0.344]) {
      const s = station + d;
      if (s < u || s > v) continue;
      const [x] = V(front(s));
      if (!subjects.some((f) => abs(x - f.head[0]) < f.height * 0.16)) return s;
    }
    return station;
  }
  // Each balcony has its own event. Standing room, the lift landings
  // and both terrace bridges are reserved before the passing traffic.
  function galleryLife(i) {
    const y = floorY[i],
      floor = deckQueue('Galleria ' + (i + 1), y);
    const visits = [
      [
        [-19.6, 'oldFriends'],
        [-9.26, 'directions'],
        [1.17, 'companions'],
        [13.62, 'trace'],
      ],
      [
        [-23.46, 'pair'],
        [-9.7, 'choosing'],
        [2.14, 'pair'],
        [12.7, 'companions'],
        [21.88, 'photo'],
      ],
      [
        [-25.18, 'trace'],
        [-13.6, 'balloon'],
        [-7.3, 'family'],
        [3.26, 'selfie'],
        [18.94, 'pram'],
      ],
      [
        [-24.36, 'pair'],
        [-19.6, 'shoelace'],
        [2.55, 'directions'],
        [11.83, 'family'],
        [22.73, 'companions'],
      ],
      [
        [-23.2, 'companions'],
        [-14.43, 'icecream'],
        [-1.33, 'reading'],
        [11.21, 'trace'],
        [21.13, 'oldFriends'],
      ],
      [
        [-25.3, 'pair'],
        [-16.65, 'companions'],
        [-3.62, 'selfie'],
        [4.03, 'family'],
        [14.14, 'oldFriends'],
        [21.76, 'pair'],
      ],
    ];
    const cutouts = (x) => {
      const side = Math.sign(x),
        u = abs(x);
      return (
        (hasFlight(i, side) && abs(u - 6.13) < 1.55) ||
        (hasFlight(i - 1, side) && abs(u - 17.12) < 1.55) ||
        (i === 2 && u > 20.2 && u < 26.3)
      );
    };
    // Sample without replacement inside a viewing party. Only those
    // leaning on the rail need a projected grip. Keep the other hand free.
    function watch(x, proposal, key, style, party) {
      if (cutouts(x)) return;
      const dir = x < -3 ? 1 : -1;
      const p = hall(x, apron(x) - 0.43);
      const choices = [
        'crane',
        'against',
        'photo',
        'observe',
        'hip',
        'folded',
        'coffee',
        'lapel',
        'checking',
        'pocket',
        'pause',
        'look',
      ];
      const start = personSeed(key, 383) % choices.length;
      const allowed = (m) =>
        !party.includes(m) &&
        !(['crane', 'against'].includes(m) && party.some((q) => q === 'crane' || q === 'against'));
      let pose = allowed(proposal)
        ? proposal
        : choices.map((_, k) => choices[(start + k) % choices.length]).find(allowed);
      if (pose === 'crane' || pose === 'against') {
        const size = heightHuman(p, 1.73 * lookbook(key).height);
        const [x0, y0] = V(p, y);
        const far = pose === 'against',
          side = 'far';
        const aim = far ? [22, -61] : [26, -59];
        const shoulder = shoulderJoint(
          gestures[pose],
          lookbook(tile?.peopleSeed ? personSeed(key, 11) : key, style),
          true
        );
        let best = Infinity,
          hand;
        for (let j = 0; j <= 24; j++) {
          const q = V(railEdge(x + (0.08 + j * 0.017) * dir), y + 1.18);
          const t = [((q[0] - x0) * dir * 100) / size, ((q[1] - y0) * 100) / size];
          const cost = distance(t, aim);
          if (
            distance(shoulder, t) >= 10.5 &&
            distance(shoulder, t) <= 33.5 &&
            cost < best &&
            t[0] >= (far ? 14 : 21) &&
            t[0] <= 27 &&
            t[1] >= -72 &&
            t[1] <= -51
          ) {
            best = cost;
            hand = { side, target: t };
          }
        }
        if (hand) style.hand = hand;
        else pose = choices.slice(3).find(allowed);
      }
      const tilt = seeded(personSeed(key, 45), () => rand(-0.086, 0.102));
      if (
        floor.visitor(p, pose, key, dir, {
          hat: '',
          tilt,
          back: false,
          ...style,
          reservedPose: proposal,
          rail: true,
          party: i + '-' + party.anchor,
        })
      )
        party.push(pose);
    }
    seeded(5190 + i * 722, () => {
      let key = 61258 + i * 743;
      for (const [x, kind] of visits[i]) {
        floor.duet(hall(x, -1.83), kind, (key += 73), x < -3 ? 1 : -1);
      }
      const viewing = [
        [],
        [
          [-25.66, 4],
          [-2.9, 5],
          [7.78, 7],
          [18.71, 3],
        ],
        [
          [-15.3, 6],
          [-5.1, 4],
          [1.64, 3],
          [17.42, 3],
        ],
        [
          [-24.6, 6],
          [-1.41, 4],
          [6.72, 6],
          [20.74, 5],
        ],
        [
          [-21.16, 3],
          [-8.94, 6],
          [0.67, 3],
          [17.91, 4],
        ],
        [
          [-27.21, 2],
          [-11.9, 3],
          [-5.18, 4],
          [9.4, 4],
          [20.17, 3],
        ],
      ];
      const filled = [
        [],
        [-22.04, -5.9, 5.45, 23.18],
        [-17.75, -8.86, 14.32],
        [-16.41, 4.51, 14.5],
        [-25.46, -13.62, 25.48],
        [-15.53, 0.4, 6.33, 24.75],
      ];
      for (const x of filled[i]) {
        if (cutouts(x)) continue;
        const p = hall(x, apron(x) - 0.59),
          h = abs(x) > 15 ? 1.96 : 1.32;
        const id = (key += 39);
        floor.fixture(p, 1.15, 1.08, 'indoor planting', () => planter(p, y, 0.51, 0.54, id, h));
      }
      for (const [start, count] of viewing[i]) {
        let x = start;
        const party = [];
        party.anchor = start;
        for (let k = 0; k < count; k++) {
          const pose = pick([
            'crane',
            'against',
            'photo',
            'crane',
            'wait',
            'look',
            'idle',
            'against',
            'phone',
            'crane',
          ]);
          watch(x, pose, (key += 57), { shoulderBag: odds(0.17), shirt: pick(tops) }, party);
          x += rand(0.72, 1.18);
        }
      }
      if (i === 4) floor.duet(hall(-11.64, -0.91), 'bookSigning', 45861, 1, '#277371');
      if (i === 3) floor.duet(hall(12.46, 0.42), 'pair', 53517, -1);
      if (i === 1)
        floor.visitor(hall(14.57, -0.13), 'checking', 89972, -1, {
          shirt: '#35576b',
          hat: '',
          scarf: false,
          style: 'jumper',
        });
      if (i === 5) {
        for (const [x, kind] of [
          [-23.6, 'meal'],
          [-18.52, 'laptop'],
          [-13.9, 'tea'],
          [4.2, 'bar'],
          [13.23, 'meal'],
          [16.85, 'tea'],
        ]) {
          floor.duet(
            hall(x, 0.05),
            kind,
            (key += 113),
            x < 0 ? 1 : -1,
            odds(0.5) ? '#417883' : '#bb482d'
          );
        }
      }
      for (let row = 0; row < 2; row++) {
        for (let x = -29.32; x < 29.8; ) {
          const dir = odds(row ? 0.41 : 0.63) ? 1 : -1;
          const gap = odds(0.13) ? 2.46 : 0;
          const pair = odds(0.125);
          const d = row === 0 ? rand(-2.72, -1.58) : min(apron(x) - 0.51, rand(-0.94, 0.51));
          const id = (key += 317);
          const inFrontOfStory =
            (i === 1 && abs(x + 20.74) < 1.21) ||
            (i === 4 && abs(V(hall(x, d), y)[0] - 990) < 16) ||
            (i === 3 && abs(V(hall(x, d), y)[0] - 379) < 11);
          if ((row === 0 || !cutouts(x)) && !inFrontOfStory) {
            if (pair) floor.duet(hall(x, d), pick(['pair', 'companions', 'pair']), id, dir);
            else if (i === 5 && row === 0 && odds(0.23))
              floor.visitor(hall(x, d), 'deliver', id, dir, server);
            else
              passer(floor, hall(x, d), id, dir, odds(row === 0 ? 0.14 : 0.26), {
                away: !row && odds(0.42),
              });
          }
          x += gap + (pair ? rand(1.58, 2.32) : rand(0.77, 1.91));
        }
      }
    });
    floor.flush();
  }
  // The exposed end of each ring shows a dark column, its two flanges
  // and the lit metal casing. The same profile closes the roof galleries.
  function endOfRing(r, angle, y, top, depth) {
    const edge = (u) => cylinder(r - depth * u)(angle);
    const x = V(edge(0), y)[0],
      w = abs(V(edge(1), y)[0] - x);
    panel(edge(0), edge(1), y, top - y, '#232c40', 1.12);
    if (!fine) return;
    for (let t of [0.046, 0.151, 0.848, 0.95]) {
      upright(
        edge(t),
        y + 0.053,
        top - 0.06,
        t < 0.5 ? '#836b59' : '#a67b50',
        t === 0.151 ? 1.42 : 0.92
      );
    }
    if (w > 8) {
      for (let j = 0; j < 4; j++) {
        let low = mix(y, top, 0.064 + 0.21 * j),
          high = low + (top - y) * 0.193;
        panel(edge(0.23), edge(0.77), low, high - low, j === 0 ? '#26354a' : '#314058', 0.56);
        if (j === 3) {
          for (let k = 0; k < 6; k++)
            line(
              [
                V(edge(0.267), low + 0.06 + (k * (high - low)) / 7),
                V(edge(0.72), low + 0.06 + (k * (high - low)) / 7),
              ],
              '#11192a',
              0.63
            );
        } else {
          upright(edge(0.31), low + 0.08, high - 0.05, '#748089', 0.43);
        }
      }
    }
    for (const h of [y + 0.11, top - 0.24, top - 0.09])
      line([V(edge(0), h), V(edge(1), h)], h === top - 0.24 ? '#a6804f' : '#0d182a', 1.13);
  }
  function returnWall(i, side) {
    const { from, to, r } = returnAngle(i, side),
      f = cylinder(r);
    const y = floorY[i],
      top = floorY[i + 1],
      paneEnd = top - 0.86;
    const n = ceil((abs(to - from) * r) / 0.53);
    const band = (l, h, c) => span(f, from, to, l, h, c, 0.8, ink, 0.012);
    const edge = (h, c, w) => rule(f, from, to, h, c, w, 0.014);
    if (!fine) {
      band(y, top, section ? '#a48460' : '#aa9982');
    } else {
      // Seen obliquely through the narrow bronze fins, the diners,
      // lamps and the circulation corridor fall in and out of view.
      band(y, top, '#433631');
      const base = ['#f2cb83', '#a57b49', '#ab8563', '#ffdf89', '#edc465', '#f1bf77'][i];
      const glass = wash(
        ...V(f(from), y),
        ...V(f(from), paneEnd),
        '#57403c',
        shade(base, -0.18),
        base,
        '#fff3be',
        '#624a44'
      );
      band(y + 0.12, paneEnd, glass);
      const inner = cylinder(r - 0.83);
      clip([...arc(f, from, to, y + 0.32, 0.016), ...arc(f, to, from, paneEnd, 0.016)], () => {
        for (let j = 0; j < n; j += 5) {
          const t = mix(from, to, (j + 2.5) / n);
          const p = inner(t),
            [X, Y] = V(p, y + 0.17);
          const key = 61428 + i * 1387 + side * 376 + j;
          if (i === 3 || i === 5 || j % 3 === 2) {
            const tone = pick(['#734748', '#123d4d', '#84664c', '#284453', '#49313e']);
            const w = 3.22;
            upright(p, y, y + 2.51, tone, w);
            const s = V(p, y + 2.54);
            line([move(s, 0, -20), s], ink, 0.53);
            oval(...s, 2.86, 2.62, '#fff5b2', 0.82);
            glow(...s, 9.25, '#fff39e', 0.49);
          }
          if (j % 2 === 0)
            groupAt('meal', X, Y, metres(p) * 1.68, key, side, undefined, undefined, 'Side dining');
          else
            figure(X, Y, metres(p) * 1.67, key, pick(['text', 'stride', 'drink']), side, {
              zone: 'Side dining',
              back: odds(0.62),
            });
        }
      });
      const fins = ['#896546', '#cf9f67', '#907357', '#f1c479', '#634839', '#d0995c'];
      for (let j = 0; j < n; j++) {
        const t = mix(from, to, j / n);
        const color = pick(fins);
        const fraction = j % 7 === 0 ? 0.66 : i % 2 === 0 ? 0.39 : 0.23;
        const s = mix(from, to, (j + fraction) / n);
        panel(f(t), f(s), y + 0.14, top - y - 1.0, color, 0.55);
        upright(f(t), y + 0.15, paneEnd, '#fff0a8', 0.72);
        upright(f(s), y + 0.15, paneEnd, '#281d29', 0.71);
        if (j % 4 === 0) upright(f(s), y + 0.21, paneEnd, '#70472c', 1.03);
      }
      edge(y + 0.37, '#473643', 2);
      edge(y + 0.42, '#ffe29a', 0.91);
      edge(y + 1.38, '#392633', 1.33);
      edge(y + 1.42, '#faca80', 0.73);
    }
    band(top - 0.88, top, '#1b2a3e');
    edge(paneEnd - 0.09, '#ffe4a0', 1.75);
    edge(top - 0.29, '#627285', 1.04);
    edge(top - 0.05, '#151725', 1.83);
    endOfRing(r, from, y, top, 1.13);
    if (i > 0) {
      const prev = returnAngle(i - 1, side);
      if (abs(prev.from) < abs(from)) {
        deck(f, cylinder(prev.r - 1.13), prev.from, from, y, '#6c6862', 0.75, 0.012);
        rule(f, prev.from, from, y + 0.045, '#fce4b2', 1.11, 0.01);
      }
    }
  }
  function skin() {
    for (const side of [-1, 1])
      for (let i = 0; i < 6; i++) seeded(77127 + side * 639 + i * 34, () => returnWall(i, side));
  }
  // Split the traffic where the galleries open on both sides. At each
  // one-sided opening a second flight carries the opposite flow.
  const banks = [[-1, 1], [-1], [1], [-1], [1]];
  function hasFlight(level, side) {
    return banks[level]?.includes(side) ?? false;
  }
  // In projection the solid spandrel can hide a head while the legs
  // remain visible. Reserve that strip before populating the galleries.
  const spandrels = [];
  function stairSightlines() {
    for (const [i, sides] of banks.entries())
      for (const side of sides) {
        const z = sides.length === 1 ? 3.1 : 1.54;
        const A = move(railEdge(side * 6.13), 0, z);
        const B = move(railEdge(side * 17.12), 0, z);
        const a = V(A, floorY[i]),
          b = V(B, floorY[i + 1]);
        spandrels.push({ a, b, depth: A[1], high: floorY[i + 1], low: floorY[i] });
      }
  }
  function behindFlight(p, y, head) {
    for (const { a, b, depth, high, low } of spandrels) {
      if (y < low - 6.7 || y > high + 0.04 || p[1] > depth + 0.25) continue;
      const t = (head[0] - a[0]) / (b[0] - a[0]);
      if (t < -0.097 || t > 1.086) continue;
      const edge = mix(a[1], b[1], bound(t));
      const gap = head[1] - edge;
      if (gap > -5 && gap < 18.5) return true;
    }
    return false;
  }
  function movingWalk(i, side) {
    if (!hasFlight(i, side)) return;
    const pair = banks[i].length === 1;
    escalator(i, side, 0, 1, pair ? 3.13 : 1.62);
    if (pair) escalator(i, side, 1.56, -1, 3.13);
  }
  function escalator(i, side, offset, dir, apronDepth) {
    seeded(34207 + i * 763 + side * 7719 + dir * 3497, () => {
      const y0 = floorY[i],
        y1 = floorY[i + 1],
        x0 = 6.13,
        x1 = 17.12;
      const lo = railEdge(side * x0),
        hi = railEdge(side * x1);
      const length = distance(lo, hi),
        steps = round(length / 0.404),
        rise = (y1 - y0) / steps;
      const at = (t, d) => move(lerpPt(lo, hi, t), 0, d);
      const v = (t, d, h = 0) => V(at(t, d), mix(y0, y1, t) + h);
      const front = offset + 1.54,
        back = offset + 0.085;
      const thick = 1.085;
      const guard = 1.038;
      const axis = side > 0 ? 1 : -1;
      const beam = (u, v0) => [v(0, u, v0), v(1, u, v0)];
      function landing(t, level, sign) {
        const foot = t === 0 ? lo : hi;
        const a = move(foot, -1.09, 0),
          b = move(foot, 1.09, 0);
        const c = move(b, 0, apronDepth),
          d = move(a, 0, apronDepth);
        const left = railEdge(a[0]),
          right = railEdge(b[0]);
        cap([move(left, 0, -0.42), move(right, 0, -0.42), c, d], level, '#b0a393', 0.81);
        for (let k = -0.75; k < apronDepth; k += 0.16) {
          line([V(move(a, 0.27, k), level), V(move(b, -0.27, k), level)], '#33334272', 0.44);
        }
        if (level === 0) return;
        panel(left, d, level - 0.97, 0.97, '#362c35', 0.66);
        panel(right, c, level - 0.97, 0.97, '#3c3035', 0.66);
        panel(d, c, level - 0.97, 0.97, '#614541', 0.94);
        for (let dy of [-0.24, -0.79, -0.98])
          line([V(d, level + dy), V(c, level + dy)], dy === -0.98 ? light : ink, 0.78);
        const tip = axis * sign > 0 ? c : d;
        const start = axis * sign > 0 ? right : left;
        balustrade(between(start, tip), 0, 1, level, { height: 1.2, gap: 1.43 });
        const end = move(foot, axis * sign * 0.85, apronDepth - 0.074);
        upright(end, level, level + 0.92, ink, 1.38);
        line([V(tip, level + 1.2), V(end, level + 0.98)], ink, 1.43);
      }
      if (offset === 0) {
        landing(0, y0, -1);
        landing(1, y1, 1);
      }
      const soffit = (d) => [v(0, d, -min(y0, thick)), v(1, d, -thick)];
      ribbon(soffit(back), soffit(front), '#503833', 0.85);
      ribbon(beam(back, guard), beam(back, 0), '#6f878a9c', 0.64);
      line(beam(back, guard), ink, 1.8);
      for (let j = steps - 1; j >= 0; j--) {
        const a = j / steps,
          b = (j + 1) / steps;
        const H = y0 + j * rise;
        const L = at(a, back),
          R = at(a, front),
          K = at(b, front),
          J = at(b, back);
        cap([L, J, K, R], H, j % 2 ? '#7b8582' : '#646d71', 0.49);
        panel(J, K, H, rise, '#2d3643', 0.52);
        line([V(J, H + rise), V(K, H + rise)], '#f7d47b', 0.52);
      }
      if (fine) {
        const candidates = [];
        for (let step = int(1, 6); step < steps - 1; step += int(3, 9)) {
          if (odds(0.12)) continue;
          candidates.push(step);
        }
        let previous = -3,
          previousPose = null;
        for (const requested of candidates) {
          const id = 127013 + i * 1347 + side * 239 + requested + dir * 67;
          const actualHeight = rand(1.56, 1.844);
          const j = [requested, requested + 1, requested - 1, requested + 2, requested - 2].find(
            (k) => {
              if (k < 1 || k < previous + 3 || k >= steps - 1) return false;
              const point = at((k + 0.5) / steps, offset + 0.84);
              const [u, w] = V(point, y0 + k * rise);
              const height = metres(point) * actualHeight;
              return !audit.figures.some(
                (f) =>
                  abs(f.reserved[0] - u) < height * 0.245 &&
                  abs(f.reserved[1] - w + height * 0.911) < height * 0.227
              );
            }
          );
          if (j === undefined) continue;
          previous = j;
          const t = (j + 0.5) / steps;
          const coords = at(t, offset + 0.84),
            h = y0 + j * rise;
          const [x, y] = V(coords, h),
            H = metres(coords) * actualHeight;
          const mode = pick(['ride', 'ride', 'railPhone', 'ride', 'rest']);
          let grip = mode !== 'railPhone' && odds(0.69);
          const opt = shoppingStyle('ride', side * dir < 0, {
            skirt: odds(0.21),
            back: side * dir < 0 && odds(0.66),
            item: mode === 'rest' ? 'bag' : null,
            shoulderBag: odds(0.21),
          });
          if (odds(0.52) && mode === 'ride') opt.farItem = pick(['bag', 'bags', 'case']);
          if (grip) {
            // Slide the palm along the actual rail. Skip the grip if the
            // projected rail is at face height or beyond a relaxed reach.
            const far = mode === 'rest',
              style = lookbook(id, opt),
              pose = gestures[mode];
            const a = shoulderJoint(pose, style, far);
            let best = Infinity;
            for (let j = -14; j <= 16; j++) {
              const q = v(bound(t + dir * axis * j * 0.003), far ? back : front, guard - 0.053);
              const target = [(((q[0] - x) * 100) / H) * dir + 2, ((q[1] - y) * 100) / H];
              const d = distance(a, target),
                cost = distance(target, far ? [21, -61] : [12, -54]);
              if (
                (far && target[0] < 11) ||
                d > 33.5 ||
                d < 14 ||
                cost >= best ||
                target[1] < -72 ||
                target[1] > -42
              )
                continue;
              best = cost;
              opt.hand = { side: far ? 'far' : 'near', target };
            }
            grip = !!opt.hand;
          }
          // When two riders on the same flight have the same stance,
          // offer the next one a different task without changing the step.
          let action = mode;
          if (previousPose === mode) {
            if (mode === 'ride' && !opt.farItem) {
              action = 'railPhone';
              opt.hand = null;
              grip = false;
              opt.item = null;
            } else if (mode === 'ride') {
              action = 'rest';
              opt.item = opt.farItem;
              opt.farItem = null;
              opt.hand = null;
              grip = false;
            } else if (mode === 'railPhone') action = 'rest';
            else if (mode === 'rest') {
              action = 'ride';
              opt.hand = null;
              grip = false;
            }
          }
          opt.zone = 'Escalator';
          opt.reservedPose = mode;
          previousPose = action;
          const personHeight = H / metres(coords);
          const tread = length / steps;
          const shift = personHeight * 0.02;
          const clearance = tread / 2 - personHeight * 0.103;
          audit.steps.push({
            i,
            side,
            j,
            id,
            h,
            rise,
            tread,
            clearance,
            grip,
            coords,
            mode: action,
            dir,
          });
          figure(x - dir * shift * metres(coords), y, H, id, action, dir, opt);
        }
      }
      const bronze = wash(...v(0.4, front), ...v(0.4, front, -thick), '#618191', '#33455b', '#131c31');
      ribbon(soffit(front), beam(front, 0.072), bronze, 0.91);
      for (let u of [-0.97, -0.87, -0.15, 0.01])
        line(
          y0 > 0 ? beam(front, u) : [v(0, front), v(1, front, u)],
          u === -0.87 ? '#ffcd6d' : ink,
          u === -0.87 ? 1.31 : 0.68
        );
      for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        line([v(u, front, (-thick + 0.09) * (y0 ? 1 : u)), v(u, front, -0.11)], '#45322b84', 0.61);
      }
      ribbon(beam(front, 0.075), beam(front, guard), '#9ccccc3e', 0.64);
      for (let k = 1; k < 8; k++) {
        const u = k / 8;
        line([v(u, front, 0.14), v(u, front, guard)], '#344253b2', 0.69);
        line([v(u + 0.012, front, 0.15), v(u + 0.038, front, 0.95)], '#fffbe780', 0.78);
      }
      if (fine) {
        for (let i = 0; i < 2; i++) {
          const s = side * (i === 0 ? -1 : 1);
          const a = v(i, front, 0.085),
            b = v(i, front, guard);
          poly([a, b, move(b, s * 11, 0), move(a, s * 12, 0)], '#85b2bf54', 0.5);
          oval(...move(a, s * 10, -3.9), 1.48, 1.35, s === dir ? '#eb614a' : '#4af4b8', 0.54);
        }
      }
      const p = v(0, front, guard),
        q = v(1, front, guard);
      const tail = move(p, -axis * 13, 0),
        tip = move(q, axis * 13, 0);
      const rail = trace(move(tail, 0, 9.34), [
        move(tail, -axis * 3, 0.08).concat(tail),
        p,
        q,
        tip,
        move(tip, axis * 3, 0.14).concat(move(tip, 0, 9.3)),
      ]);
      paint(rail, null, 2.37, ink);
      line([p, q], '#b69c7b', 0.62);
    });
  }
  function audienceBack(x, y, h, dir, amount, chair) {
    local(
      x,
      y,
      h * 0.01 * dir,
      () => {
        const half = 9.7 * amount + 2.09;
        const X = -(1 - amount) * 11.21;
        for (const s of [-1, 1]) {
          const u = X + s * (half - 1.19);
          rod([u, -39.8], [u * 1.13, 0], '#bf9858', 1.17, 0.58);
        }
        box(X - half, -43.8, 2 * half, 13.83, 2.16, chair, 1.34);
        line(
          [
            [X - half + 1, -42.14],
            [X + half - 1, -42.14],
          ],
          '#c68758',
          0.83
        );
        line(
          [
            [X - 3, -40.74],
            [X + 3, -40.74],
          ],
          '#f0cc82',
          1.18
        );
      },
      h * 0.01
    );
  }
  function listeners(layer) {
    const [x, z] = dais;
    for (let row = 0; row < 3; row++) {
      const r = 5.97 + row * 1.19;
      for (const side of [-1, 1]) {
        const count = 8 + 2 * row;
        for (let k = 0; k < count; k++) {
          const gap = (0.49 + row * 0.12) / r;
          const a = side * (gap + ((k + 0.53) * 0.922) / r + (k >= count / 2 ? 0.16 : 0));
          const p = circle(x, z, r)(a);
          const id = int(800000, 990000),
            dir = side > 0 ? -1 : 1;
          const seat = pick(['#244b60', '#16405c', '#206679', '#335a73']);
          const towards = bound((cos(a) + 0.12) * 0.92, 0.18, 1);
          if (odds(0.1)) {
            const [X, Y] = V(p);
            const H = metres(p) * 1.68;
            layer.fixture(p, 0.68, 0.76, 'empty seat', () => {
              stoolAt(X, Y, H / 100, dir, seat, false, false);
              audienceBack(X, Y, H, dir, towards, seat);
            });
            continue;
          }
          const pose =
            abs(a) < 0.55
              ? pick(['bench', 'attentive', 'spectator'])
              : abs(a) < 0.97
                ? pick(['spectator', 'bench', 'attentive'])
                : pick(['crossed', 'listen', 'seated', 'cross']);
          const options = {
            back: abs(a) < 1.08,
            audienceView: true,
            lookOver: odds(0.019),
            shoulderBag: false,
            hat: '',
            pack: false,
          };
          layer.visitor(p, pose, id, dir, options, {
            w: 0.629,
            d: 0.77,
            chair: seat,
            audience: towards,
          });
        }
      }
    }
    const specials = [
      [-12.85, 0.28, 'shoulders', 81458, 1],
      [-11.1, 9.7, 'trace', 36811, 1],
      [-6.36, 12.13, 'oldFriends', 38117, 1],
      [1.03, 11.52, 'family', 15197, -1],
      [-16.92, 5.32, 'icecream', 31612, 1],
      [-8.1, -6.93, 'pair', 719182, 1],
      [1.65, -6.24, 'selfie', 3781, -1],
      [-13.52, -6.69, 'pram', 142517, 1],
    ];
    for (const [u, v, scene, key, dir] of specials) layer.duet([u, v], scene, key, dir);
    // Leave an aisle from the doors to the red carpet. Give onlookers
    // behind the piano a clear route back to the underground passage.
    for (let ring = 0; ring < 3; ring++) {
      const radius = 9.77 + ring * 1.04;
      for (let a = -3.03; a < 2.95; a += rand(0.063, 0.128)) {
        if (
          abs(a) < 0.126 ||
          abs(a - 1.04) < 0.117 ||
          abs(a + 0.95) < 0.122 ||
          odds(ring === 2 ? 0.53 : 0.245) ||
          (cos(a) < -0.86 && abs(sin(a)) < 0.25)
        )
          continue;
        const p = circle(x, z, radius + rand(-0.18, 0.17))(a);
        const id = int(630782, 691058);
        if (distance(p, [-12.85, 0.28]) < 1.43) continue;
        const facingStage = cos(a) > 0.36;
        const mode = pick([
          'observe',
          'pocket',
          'look',
          'wait',
          'lapel',
          'folded',
          'idle',
          'photo',
          'pause',
          'hip',
        ]);
        passer(layer, p, id, a < 0 ? 1 : -1, true, {
          mode,
          style: {
            audienceView: true,
            back: facingStage,
            lookOver: false,
            tilt: 0.03,
            yaw: facingStage ? 0.27 : abs(sin(a)) * 0.89,
            pack: facingStage && odds(0.12),
          },
        });
      }
    }
    for (let row = 0; row < 3; row++) {
      for (let u = -24; u < 26; u += rand(1.12, 2.99)) {
        const p = [u, wallZ(u) + 1.39 + row * 1.27 + rand(-0.38, 0.41)];
        if (distance(p, dais) < 12.12 || abs(abs(p[0]) - 6) < 1.5 || abs(abs(p[0]) - 17.12) < 1.44)
          continue;
        passer(layer, p, int(26000, 39200), row % 2 ? 1 : -1, odds(0.16));
      }
    }
  }
  // A short quartet recital in the atrium. All instruments and chairs
  // stand on the same raised dais, including the endpin of the cello.
  const dais = [-3.46, 2.44],
    platform = 0.51;
  function roundStage(x, z, r, h, bottom, front, top) {
    const f = circle(x, z, r);
    span(f, -1.51, 1.61, bottom, h, front, 0.97, ink, 0.048);
    ellipse(x, z, h, r, r, top, 0.94);
  }
  function musicStand(x, y, s, dir = 1) {
    local(
      x,
      y,
      dir * s,
      () => {
        line(
          [
            [-13, 0],
            [0, -8.41],
            [9, 0.11],
          ],
          ink,
          2.41
        );
        line(
          [
            [0, -7.38],
            [0, -47.82],
          ],
          ink,
          2.11
        );
        poly(
          [
            [-12, -44],
            [14, -44.32],
            [10, -60.63],
            [-15.66, -61],
          ],
          '#141a24',
          1.22
        );
        poly(
          [
            [-11, -45],
            [12, -45.64],
            [9, -59.52],
            [-14, -60.67],
          ],
          '#fff3d8',
          0.83
        );
        for (let j = 0; j < 5; j++) {
          line(
            [
              [-11, -57 + j * 2.09],
              [7.64, -56.82 + j * 2.09],
            ],
            ink,
            0.57
          );
          oval(rand(-9, 8), -57 + j * 2.09, 0.9, 0.77, ink);
        }
      },
      s
    );
  }
  function grand(x, y, s) {
    local(x, y, s, () => {
      for (const [u, v] of [
        [-29, 0],
        [49, -6],
        [15, -15],
      ]) {
        poly(
          [
            [u - 3, -44],
            [u + 3, -44],
            [u + 0.87, v],
            [u - 1.43, v],
          ],
          '#221e23',
          1.11
        );
        oval(u, v, 2.31, 1.27, '#c4933c', 0.88);
      }
      poly('M-39 -45 L-39 -57 Q-26 -62 24 -62 Q70 -62 61 -45 Q43 -36 -9 -38 L-9 -44Z', '#1a1721', 1.6);
      poly('M-37 -58 Q-28 -62 -6 -69 Q53 -74 61 -59 Q60 -47 28 -45 L-10 -46Z', '#835535', 1.43);
      for (let i = 0; i < 15; i++)
        line(
          [
            [-15, -55 + i * 0.51],
            [24 + i * 2.11, -67 + i * 0.98],
          ],
          '#dfad55',
          0.65
        );
      line(
        [
          [41, -54],
          [38, -93],
        ],
        ink,
        2.3
      );
      poly('M-33 -63 Q-22 -79 32 -103 Q55 -107 65 -86.5 L-14 -58Z', '#1b1925', 1.4);
      line(
        [
          [-12, -65],
          [41, -93],
        ],
        '#526675',
        1.36
      );
      poly(
        [
          [-44, -47],
          [-22, -54],
          [-18, -51],
          [-41, -42],
        ],
        light,
        1.34
      );
      for (let i = 0; i < 13; i++)
        line(
          [
            [-43 + i * 1.66, -47 - i * 0.48],
            [-40 + i * 1.65, -43 - i * 0.48],
          ],
          ink,
          0.7
        );
      poly(
        [
          [-30, -58],
          [-17, -62],
          [-18, -76],
          [-31, -72],
        ],
        cream,
        1.58
      );
      line(
        [
          [-25, -72],
          [-23.7, -60],
        ],
        ink,
        0.77
      );
    });
  }
  // In the player's coordinates, the scroll, hand stops and bow share the
  // same two axes. The endpin sits on the local floor. No separate screen
  // offsets are necessary for players on the far side of the platform.
  function instrument(mode) {
    const [heel, scroll, bowGrip, finger, contact, span] = {
      violin: [[1.1, -81.35], [40, -83.31], [11.85, -66.37], 0.745, 0.386, 43],
      cello: [[16.79, 0], [17.02, -79.7], [1.33, -37.77], 0.748, 0.415, 48],
      bass: [[23.61, 0], [17.94, -108.4], [6.11, -49.77], 0.808, 0.419, 49],
    }[mode];
    const stop = lerpPt(heel, scroll, finger),
      meet = lerpPt(heel, scroll, contact);
    const unit = mul(sub(meet, bowGrip), 1 / distance(meet, bowGrip));
    return { heel, scroll, bowGrip, stop, meet, unit, span };
  }
  function playStrings(ctx) {
    const { mode, style: S } = ctx;
    const { heel, scroll, stop } = instrument(mode);
    const violin = mode === 'violin',
      bass = mode === 'bass';
    const L = distance(heel, scroll),
      s = L / 91,
      theta = angle(heel, scroll) + PI / 2;
    const wood = bass ? '#9f3c19' : violin ? '#d76b22' : '#b64b1c';
    local(
      ...heel,
      s,
      () => {
        if (!violin) rod([0, -16], [0, -0.62], '#b4a38e', 0.91, 0.47);
        const panel =
          'M0 -7 C-12 -5 -19 -15 -15 -24 Q-14 -26 -12 -28 L-14 -31 C-9 -29 -6 -39 -11 -41 L-10 -44 C-15 -52 -7 -59 0 -57 C8 -59 15 -52 10 -44 L11 -41 C6 -39 9 -29 14 -31 L12 -28 Q15 -26 16 -21 C19 -12 9 -6 0 -7Z';
        local(1.85, 0.86, 1, () => poly(panel, '#652719', 1.38));
        poly(
          panel,
          wash(-14, -24, 15, -28, '#8a3519', wood, '#cf742e', wood, '#933817'),
          violin ? 1.85 : 1.22
        );
        local(0.09, -1, 0.924, () => poly(panel, null, 0.47, '#54251e'), 0.963);
        paint(trace([-12.6, -17], [[-11.73, -10.81, -4.63, -9.6]]), null, 1.03, '#ffc773');
        paint(trace([-8.93, -47], [[-8.51, -52.53, -4.11, -54.39]]), null, 1.27, '#ffce84');
        for (const side of [-1, 1]) {
          local(
            7.21 * side,
            -35,
            side,
            () => {
              paint(
                trace(
                  [-0.16, -3.33],
                  [
                    [3.18, -2.93, -1.8, 0.91, -1.38, 4.95],
                    [-1.42, 6.62, -2.18, 7.83, -3.01, 7.91],
                  ]
                ),
                null,
                1.21,
                '#361827'
              );
              for (const p of [
                [-0.21, -3.57],
                [-2.83, 7.71],
              ])
                oval(...p, 0.92, 0.93, '#321622');
            },
            1
          );
        }
        rod([0, -55], [0, -89], '#7c3e25', 3.76, 0.57);
        poly('M-1.61 -88L1.61 -88L2.79 -40H-2.79Z', ink, 0.54);
        poly('M-1.51 -8L-3.07 -22L3.07 -22L1.45 -8Z', ink, 0.74);
        poly('M-4 -28L-3.51 -30.36L3.7 -30.36L4 -28Z', '#ffe19d', 0.64);
        for (const u of [-1.5, -0.5, 0.5, 1.5])
          line(
            [
              [u * 0.68, -86],
              [u, -30.4],
              [u, -22],
            ],
            '#f6da92',
            0.31
          );
        for (const k of [-1, 1])
          for (const j of [0, 1]) oval(k * 3.23, -82 - j * 4.21 + k, 1.21, 1.02, ink);
        oval(0, -90.55, 2.92, 3.09, '#963c19', 1.11);
        oval(-0.39, -90.86, 1.21, 1.32, null, 0.67, '#ffcb7b');
        if (violin) oval(6, -11, 5.8, 7.24, ink, 0.69);
      },
      s,
      theta
    );
    curledHand(stop, shade(S.skin, -0.05), theta + 0.16, violin ? 0.82 : 1);
  }
  function curledHand(p, skin, theta, scale = 1) {
    local(
      ...p,
      scale,
      () => {
        poly(
          'M-2.14 -1.13 Q-.55 -2.94 1.18 -2.11 Q2.73 -1.71 2.46 .37 Q2.42 2.82 .26 2.11 L-1.48 1.76 Q-2.53 .47 -2.14 -1.13Z',
          skin,
          0.8
        );
        paint(
          trace(
            [-1.86, 0.3],
            [
              [-0.89, -0.61, 0.33, -0.83],
              [1.27, -0.34, 0.33, 0.12],
            ]
          ),
          null,
          0.44,
          '#713832'
        );
        for (const y of [0.13, 1.03])
          line(
            [
              [1.04, y],
              [2.13, y + 0.21],
            ],
            '#814235',
            0.37
          );
      },
      scale,
      theta
    );
  }
  function playBow(ctx) {
    const { mode, style: S } = ctx;
    const { bowGrip, unit, span } = instrument(mode);
    const a = sum(bowGrip, mul(unit, -5.1)),
      b = sum(bowGrip, mul(unit, span));
    const tilt = angle(a, b),
      n = normal(a, b);
    const hair = (v) => sum(v, mul(n, 1.42));
    const mid = sum(lerpPt(a, b, 0.54), mul(n, -1.04));
    paint(trace(a, [[...mid, ...b]]), null, 1.56, ink);
    paint(trace(a, [[...mid, ...b]]), null, 0.77, '#915139');
    line([a, hair(a), hair(b), b], ink, 1.28);
    line([hair(a), hair(b)], '#ffedc6', 0.76);
    local(...a, 1, () => box(0, -0.75, 5.85, 2.18, 0.27, ink), 1, tilt);
    curledHand(bowGrip, S.skin, tilt, 0.96);
  }
  function playerOptions(mode) {
    const { stop, bowGrip } = instrument(mode);
    return {
      music: true,
      yaw: 0.73,
      hand: { side: 'far', target: stop },
      secondHand: { side: 'near', target: bowGrip },
      shades: false,
      glasses: false,
      hat: '',
      scarf: false,
    };
  }
  function quartet() {
    if (!fine) return;
    const s = metres(dais) * 1.81;
    const key = (a, b) => V(move(dais, a, b), platform);
    const formal = {
      ...crew,
      zone: 'Stage',
      role: 'musician',
      shirt: '#192139',
      under: '#fff7ed',
      style: 'jacket',
      pattern: 'plain',
    };
    const grandPos = key(-0.78, -1.92),
      player = key(-1.99, -1.92);
    if (!empty)
      for (const [u, z, w] of [
        [-1.51, -1.71, 1.74],
        [2.07, -1.4, 0.84],
        [1.11, 1.3, 0.67],
        [-1.87, 1.3, 0.69],
      ]) {
        ellipse(dais[0] + u, dais[1] + z, platform, w, 0.36, '#4210256b', 0);
      }
    stoolAt(...player, s * 0.01, 1, ink, false, false);
    grand(...grandPos, s * 0.01);
    figure(...player, s, 176, 'keys', 1, {
      ...formal,
      slender: true,
      cut: 'bun',
      shirt: '#f6edce',
      hand: { side: 'near', target: [22.48, -39.8] },
      secondHand: { side: 'far', target: [30.88, -44.39] },
    });
    const bass = key(2.34, -1.65);
    figure(...bass, s * 1.06, 426, 'bass', -1, {
      ...formal,
      ...playerOptions('bass'),
      cut: 'wave',
      broad: 1.15,
      tilt: 0.067,
    });
    const cellist = key(1.33, 1.16);
    stoolAt(...cellist, s * 0.01, -1, '#692d33', false);
    figure(...cellist, s, 445, 'cello', -1, {
      ...formal,
      ...playerOptions('cello'),
      slender: true,
      broad: 1,
      cut: 'lob',
      style: 'dress',
      shirt: '#742539',
      tilt: 0.09,
    });
    const violin = key(-2.01, 1.41);
    figure(...violin, s * 1.067, 584, 'violin', 1, {
      ...formal,
      ...playerOptions('violin'),
      shirt: '#efe4cd',
      under: '#223650',
      broad: 1.02,
      cut: 'fade',
      tilt: -0.16,
    });
    musicStand(...key(-0.88, 1.79), s * 0.0084, 1);
    musicStand(...key(0.28, 2.1), s * 0.008, -1);
    for (const [u, z] of [
      [3.28, -0.52],
      [-3.39, 0.63],
      [-2.18, 2.61],
      [2.39, 2.12],
    ]) {
      const p = key(u, z);
      const socket = key(u * 0.9, z + 0.63);
      paint(trace(p, [[p[0] + 4, p[1] + 3, socket[0] - 0.56, socket[1]]]), null, 0.47, '#351829');
      oval(...socket, 1.26, 0.67, ink);
      line([move(p, -3, 0.17), move(p, 0, -2), move(p, 3, 0.45)], ink, 0.7);
      rod(move(p, 0, -1), move(p, 0, -21.6), '#564044', 0.68, 0.27);
      line([move(p, 0, -20.9), move(p, 4.3, -23.3)], ink, 0.77);
      oval(...move(p, 4.3, -23.3), 1.27, 0.61, ink);
    }
  }
  function salonGround() {
    const [x, z] = dais;
    ellipse(x, z, 0, 13.32, 13.32, '#be9c77', 1.2);
    ellipse(x, z, 0, 12.95, 12.95, '#e3caa2', 0.71);
    if (fine) {
      for (let j = 0; j < 66; j++) {
        const a = (j * TAU) / 66,
          b = a + TAU / 66,
          r0 = circle(x, z, 4.4),
          r = circle(x, z, 12.66);
        cap([r(a), r0(a), r0(b), r(b)], 0, j % 3 === 0 ? '#e6cfa9' : '#f2dab1', 0.36, '#b0926d');
      }
      for (let r of [12.1, 10.6, 9.02, 7.42, 5.87]) ellipse(x, z, 0, r, r, null, 0.76, '#95714d');
    }
  }
  function concert() {
    const [x, z] = dais;
    const lineUp = deckQueue('Atrium', 0);
    lineUp.fixture(
      dais,
      8.66,
      8.66,
      'quartet',
      () => {
        roundStage(x, z, 4.67, 0.16, 0, '#281c25', '#bf573a');
        roundStage(x, z, 4.51, 0.34, 0.17, '#6e2a28', '#cb6340');
        roundStage(x, z, 4.26, platform, 0.35, '#482230', '#9b2927');
        if (fine) {
          ellipse(
            x,
            z,
            platform,
            4.04,
            4.04,
            wash(
              ...V([x - 3, z - 4], platform),
              ...V([x + 3, z + 4], platform),
              '#99232d',
              '#de3022',
              '#b5232a',
              '#871e2e'
            ),
            1.05,
            '#efb76b'
          );
          for (let j = 0; j < 42; j++) {
            const a = ((j + 0.5) * PI) / 42 - PI / 2;
            const p = V(circle(x, z, 4.61)(a), 0.32);
            oval(...p, 0.76, 0.52, '#ffdf91', 0.36);
          }
          for (const s of [-1, 1]) {
            const p = V([x + s * 1.35, z + 3.32], platform);
            local(...p, 0.94, () => {
              poly('M-5 0L-4-6L4-6L6-1L4 1L-5 1Z', '#161d2e', 0.72);
              line(
                [
                  [-4, -4],
                  [4, -4],
                ],
                '#768797',
                0.68
              );
              line(
                [
                  [-3.56, -2.55],
                  [4.13, -2.55],
                ],
                '#495665',
                0.7
              );
              oval(0.3, 0.12, 0.58, 0.34, '#f86b4a');
            });
          }
          ellipse(x, z, platform, 3.93, 3.93, null, 0.76, '#da8752');
          quartet();
        }
      },
      0.41
    );
    if (!fine) {
      lineUp.flush();
      return;
    }
    seeded(21786, () => listeners(lineUp));
    lineUp.flush();
  }
  // Folded brass birds, suspended from the ring above the concert.
  // The visible arc is composed in space and checked again in projection.
  function hangingMusic() {
    if (!fine) return;
    seeded(97122, () => {
      const flock = [];
      const reds = ['#f13217', '#d12925', '#ed4425', '#f74d13', '#ba1f21', '#e95615'];
      const gold = ['#fcbb39', '#ffdf80', '#dc7614', '#ffefa4', '#ed8c2c'];
      const clear = (p, r, angle) => {
        if (audit.signs.some(([x, y, w]) => abs(x - p[0]) < w + r && abs(y - p[1]) < 6 + 0.61 * r))
          return false;
        if (
          audit.figures.some((f) => {
            const dx = f.reserved[0] - p[0],
              dy = f.reserved[1] - p[1];
            const u = dx * cos(angle) + dy * sin(angle),
              v = dy * cos(angle) - dx * sin(angle);
            return (
              (u / (r + f.height * 0.09 + 1.6)) ** 2 + (v / (r * 0.61 + f.height * 0.095 + 1.64)) ** 2 <
              1
            );
          })
        )
          return false;
        return !flock.some((b) => distance(b.p, p) < (r + b.r) * 0.76);
      };
      for (let i = 0; i < 99; i++) {
        const q = (i + 0.3) / 99;
        const turn = -2.32 + TAU * (q * 1.18 + 0.058 * sin(TAU * q));
        const ring = 4.32 + 0.71 * sin(PI * q);
        const x0 = -0.28 + ring * sin(turn) + 2.13 * q;
        const z0 = -0.61 + 3.36 * cos(turn);
        const size = rand(0.312, 1.03) * (0.71 + 0.51 * sin(PI * q));
        for (let j = 0; j < 6; j++) {
          const x = x0 + rand(-1.75, 1.75),
            z = z0 + rand(-1.92, 1.92);
          const v = mix(8.23, 37.6, q) + rand(-0.85, 0.85);
          const p = P(x, z, v);
          const s = metres([x, z]) * size;
          const r = s * 1.26;
          const tilt = 0.49 * sin(turn * 2) + rand(-0.67, 0.67);
          if (p[1] < 498 || p[1] > 954 || !clear(p, r, tilt)) continue;
          const c = pick(i > 89 || i < 19 || odds(0.19) ? gold : reds);
          flock.push({ p, x, z, tilt, s, r, c });
          break;
        }
      }
      flock.sort((a, b) => a.z - b.z);
      for (const { p, x, z, s } of flock) {
        const hook = P(x, z, 44.71);
        line([p, hook], '#0d172c36', 0.32);
        if (s > 9.6) line([move(p, 0.38, 0), move(hook, 0.38, 0)], '#ffebc85f', 0.31);
      }
      for (const { p, s, tilt, c } of flock) {
        local(
          ...p,
          s,
          () => {
            const flutter = rand(-0.46, 0.36);
            const shoulder = [0.03, 0.06],
              tail = [-0.16, 0.43],
              nose = [0.28, -0.3];
            const left = [-1.24, -0.29 + flutter],
              right = [1.23, -0.45 - flutter * 0.7];
            poly(
              [left, [-0.39, -0.14], nose, shoulder, tail, [-0.64, 0.2 + flutter * 0.25]],
              c,
              0.91 / s
            );
            poly(
              [left, [-0.39, -0.14], shoulder, [-0.56, 0.02 + flutter * 0.23]],
              shade(c, 0.48),
              0.38 / s
            );
            poly([tail, shoulder, right, [0.69, 0.2], [-0.03, 0.24]], shade(c, -0.26), 0.85 / s);
            poly([nose, shoulder, [0.53, -0.32], right, [0.81, -0.027]], shade(c, 0.13), 0.62 / s);
            line([[-0.13, 0.31], shoulder, right], '#ffdb8c', 0.82 / s);
            line([left, shoulder, nose], ink, 0.57 / s);
            oval(0.044, -0.041, 0.047, 0.054, '#fff6cc', 0.4 / s);
          },
          s,
          tilt
        );
      }
    });
  }
  // ORIEL and VÉRAN are invented shopfronts. The left is ribbed gold
  // faience, the right is cast green glass in a brass lattice.
  const glazedGold = [
    '#a65529',
    '#b4632a',
    '#df9550',
    '#edaa54',
    '#f7c477',
    '#a4532c',
    '#cb7333',
    '#ad602f',
  ];
  const bottleGlass = [
    '#146758',
    '#187c68',
    '#228061',
    '#319877',
    '#12916b',
    '#128866',
    '#218872',
    '#339c72',
    '#165451',
  ];
  function sheath(side) {
    const f = outer(side),
      gold = side < 0;
    const n = gold ? 69 : 43,
      m = gold ? 25 : 13;
    span(f, 0, 1, 0, 12.57, gold ? '#9a4824' : '#135442', 1, ink, 0.013);
    if (!fine) return;
    for (let j = 0; j < m; j++) {
      for (let i = 0; i < n; i++) {
        const edge = gold && j % 2 ? 0.5 : 0;
        const a = (i + edge) / n,
          b = (i + 1 + edge) / n;
        if (b > 1) continue;
        const low = (12.5 * j) / m,
          high = (12.5 * (j + 1)) / m;
        const v = 0.52 + 0.23 * sin(i * 0.234 + j * 0.12) + 0.12 * cos(j * 0.42 + i * 0.184);
        const c = pick(gold ? glazedGold : bottleGlass);
        const p = V(f(a), low),
          q = V(f(b), low),
          u = V(f(b), high),
          vtx = V(f(a), high);
        const sheen = (v - 0.41) * 0.32 + (j < 3 ? -0.25 : 0);
        poly([p, q, u, vtx], shade(c, sheen), gold ? 0.35 : 0.52, gold ? '#6e4026bb' : '#133e38');
        if (gold) {
          line([move(p, 0, -0.39), move(q, 0, -0.47)], odds(0.67) ? '#ffe6a6a4' : '#ffce7777', 0.51);
          if (odds(0.41)) line([vtx, lerpPt(p, vtx, 0.14)], '#ffdc8e9f', 0.52);
        } else {
          const center = lerpPt(lerpPt(p, q, rand(0.23, 0.77)), lerpPt(vtx, u, 0.51), 0.57);
          poly([p, vtx, center], '#071e2952');
          poly([q, u, center], '#91ffc64d');
          line([lerpPt(vtx, u, 0.18), center, lerpPt(p, q, 0.8)], '#c2ffd345', 0.62);
          for (let l = 0; l < 7; l++) {
            const t = rand(0.03, 0.97),
              k = lerpPt(lerpPt(p, q, t), lerpPt(vtx, u, t), rand(0.07, 0.93));
            oval(
              ...k,
              rand(0.19, 0.86),
              rand(0.28, 1.03),
              pick(['#fff4ba8d', '#cdffe04e', '#123d2f52'])
            );
          }
        }
      }
    }
    const brass = (p, q, w = 2.18) => {
      line([p, q], ink, w + 1.55);
      line([p, q], '#b8884b', w);
      line([move(p, 0.42, -0.37), move(q, 0.42, -0.37)], '#ffdc8e', 0.61);
    };
    const goldLine = (u, v, y, w = 1.47) => {
      const pts = arc(f, u, v, y, 0.011);
      line(pts, ink, w + 1.61);
      line(pts, '#bc8d53', w);
      line(
        pts.map((p) => move(p, 0, -0.23)),
        '#ffe19c',
        0.47
      );
    };
    if (!gold) {
      for (let i = 0; i <= 10; i++) {
        const s = i * 0.1;
        if (i === 5) continue;
        const height = [12.14, 9.62, 8.84, 9.75, 9.21, 11, 9.19, 9.74, 8.84, 9.63, 12.14][i];
        brass(V(f(s), 0), V(f(s), height), 1.79);
        if (i === 0 || i === 10) continue;
        const dir = i < 5 ? -1 : 1;
        const end = s + 0.028 * dir;
        brass(V(f(s), height), V(f(end), height + 0.74));
        goldLine(end, s + 0.1 * dir, height + 0.74, 2.12);
      }
      goldLine(0, 1, 11.99);
      goldLine(0.012, 0.302, 11.4);
      goldLine(0.69, 0.985, 11.4);
      for (const u of [0.017, 0.983]) brass(V(f(u), 11.44), V(f(u), 0.45));
    } else {
      for (let i = 0; i < 5; i++) upright(f(i * 0.217), 0.19, 12.27, '#51260d9e', 0.71);
      rule(f, 0.012, 0.986, 6.26, '#6035199a', 0.74, 0.03);
    }
    span(f, 0, 1, 0, 0.38, '#372e32', 0.97, ink, 0.03);
    goldLine(0, 1, 0.39, 0.97);
  }
  // The vertical axis of each bay stays plumb. Horizontal edges follow
  // the local facade. Stands, rails and shelving sit behind the reveal.
  function inset(side, a, b, y, h, type, seq) {
    const f = outer(side),
      west = side < 0,
      glass = (t) => f(mix(a, b, west ? 1 - t : t));
    const id = (west ? 'ORIEL' : 'VÉRAN') + '-' + seq,
      key = (west ? 61000 : 66000) + seq * 2947;
    const L = V(glass(0), y),
      R = V(glass(1), y),
      w = R[0] - L[0],
      dY = R[1] - L[1],
      mid = glass(0.5),
      m = metres(mid);
    const H = h * m,
      slope = dY / w,
      door = type === 'entrance' || type === 'bridge';
    const rim = (q) => [
      ...arc(glass, q * 0.013, 1 - q * 0.013, y + q * 0.29, 0.032),
      ...arc(glass, 1 - q * 0.013, q * 0.013, y + h - q * 0.29, 0.032),
    ];
    const outline = rim(0);
    const entry = {
      id,
      kind: type,
      at: V(mid, y + h * 0.5),
      width: w,
      level: y,
      objects: [],
      occupants: [],
      door,
    };
    audit.displays.push(entry);
    const inventory = entry.objects;
    const ornament = (t, bottom, name, scale, color, gem) => {
      inventory.push(name);
      jewelPiece(name, t * w, -bottom, scale, color, gem);
    };
    const frame = (q, c, width) => poly(rim(q), null, width, c);
    frame(-0.14, ink, 5.04);
    frame(-0.08, '#b6834d', 3.36);
    frame(-0.026, '#ffe1a1', 1.53);
    // Local levels are measured in screen units up from the sill.
    // Restore the vertical figure instead of shearing its feet with the sign.
    const uprightAt = (t, bottom, draw) => {
      g.save();
      g.translate(t * w, -bottom);
      g.transform(1, -slope, 0, 1, 0, 0);
      draw();
      g.restore();
    };
    const guest = (t, bottom, height, person, act, dir, opt = {}) => {
      entry.occupants.push({ person, act, t, bottom, role: opt.role || 'visitor' });
      if (!empty) oval(w * t, -bottom, height * 0.19, height * 0.049, '#1c223a49');
      uprightAt(t, bottom, () =>
        figure(0, 0, height, person, act, dir, {
          zone: id,
          hat: '',
          shades: false,
          shoulderBag: false,
          scarf: false,
          ...opt,
        })
      );
    };
    const stage = (t, bottom, z, wide, c) => {
      const l = t * w - wide / 2,
        r = l + wide,
        back = west ? -1.47 : 2.41,
        drop = min(2.58, wide * 0.17);
      oval(t * w, -bottom + 0.13, wide * 0.59, 1.09, '#4c363442');
      poly(
        [
          [r, -bottom],
          [r + back, -bottom - drop],
          [r + back, -bottom - z - drop],
          [r, -bottom - z],
        ],
        shade(c, -0.31),
        0.52
      );
      rect(l, -bottom - z, wide, z, c, 0.52);
      poly(
        [
          [l, -bottom - z],
          [l + back, -bottom - z - drop],
          [r + back, -bottom - z - drop],
          [r, -bottom - z],
        ],
        shade(c, 0.29),
        0.51
      );
      line(
        [
          [l + 0.31, -bottom - z + 0.73],
          [r - 0.55, -bottom - z + 0.73],
        ],
        '#f6d8a6',
        0.45
      );
      return bottom + z + drop * 0.47;
    };
    const niche = (x, bottom, ww, hh, c, profile = '#835942') => {
      rect(x - ww * 0.5, -bottom - hh, ww, hh, profile, 0.67);
      rect(x - ww * 0.5 + 1.02, -bottom - hh + 1.12, ww - 2.04, hh - 2.3, c, 0.43);
      line(
        [
          [x - ww * 0.39, -bottom - hh + 1.93],
          [x + ww * 0.39, -bottom - hh + 1.93],
        ],
        '#ffeab0',
        0.64
      );
      line(
        [
          [x - ww * 0.45, -bottom - 1.5],
          [x + ww * 0.45, -bottom - 1.5],
        ],
        metal,
        0.64
      );
    };
    const beam = (t, width, reach) => {
      const X = w * t,
        Y = -H + 3.26;
      poly(
        [
          [X - 1, Y],
          [X + 1, Y],
          [X + width, Y + reach],
          [X - width, Y + reach],
        ],
        wash(X, Y, X, Y + reach, '#ffe9a794', '#fff6bb03')
      );
      oval(X, Y, 1.74, 0.65, '#fffde4', 0.41);
      glow(X, Y + 0.12, 6.3, '#ffdb91', 0.43);
    };
    const seam = (u, wid = 0.59) =>
      line(
        [
          [u * w, -H],
          [u * w, 0],
        ],
        '#152830b2',
        wid
      );
    clip(outline, () =>
      seeded(key, () =>
        local(...L, 1, () => {
          g.transform(1, slope, 0, 1, 0, 0);
          const color = west ? '#d7a470' : '#dfcaa3',
            plaster = west ? '#f9deae' : '#efe6d0';
          rect(-2, -H - 4, w + 4, H + 8, wash(0, -H, 0, 0, shade(color, -0.27), plaster, color), 0.51);
          const floor = bound(m * (door ? 0.69 : 0.55), 4, H * 0.27);
          for (let j = 0; j < 6; j++) {
            const X = ((j + 0.23) * w) / 6;
            line(
              [
                [X, -H],
                [X, -floor],
              ],
              '#926f4c58',
              0.31
            );
          }
          rect(0, -floor, w, floor + 2, shade(plaster, -0.03), 0.65);
          for (let i = 0; i < 5; i++)
            line(
              [
                [(i * w) / 4, -floor],
                [(i * w) / 4 + (west ? -5 : 4), 0.5],
              ],
              '#78614e61',
              0.39
            );
          rect(0, -H, w, 2.19, '#483937', 0.44);
          if (door) {
            // A recessed entry has a floor that continues into the room.
            // Merchandise is confined to its flanks; nothing blocks the centre.
            entry.clearWidth = (w / m) * 0.53;
            const c = west ? '#744432' : '#263e3a';
            inventory.push('recessed passage', 'handle', 'floor mat');
            rect(
              w * 0.17,
              -H + 4,
              w * 0.66,
              H - floor - 3,
              wash(0, -H, 0, -floor, c, shade(c, 0.23), shade(c, 0.47)),
              0.73
            );
            for (const t of [0.305, 0.65]) {
              rect(w * t, -floor - 2.32 * m, w * 0.12, 2.32 * m, shade(c, 0.18), 0.52);
              line(
                [
                  [w * t, -floor - 2.3 * m],
                  [w * t, -floor],
                ],
                '#f7d798',
                0.53
              );
            }
            for (const u of [0.19, 0.8])
              line(
                [
                  [w * u, -H + 5],
                  [w * u, -floor],
                ],
                metal,
                1.18
              );
            poly(
              [
                [0.169 * w, -0.27],
                [0.812 * w, -0.27],
                [0.727 * w, -floor - 6],
                [0.282 * w, -floor - 6],
              ],
              '#515554',
              0.69
            );
            for (let j = 0; j < 6; j++)
              line(
                [
                  [w * (0.241 + j * 0.091), -0.93],
                  [w * (0.304 + j * 0.069), -floor - 5],
                ],
                '#b1b2a17b',
                0.46
              );
            if (h > 5) {
              // A double-height lobby and a cluster of pendant fixtures.
              const upper = H * 0.55;
              rect(0.07 * w, -upper - 1.23, w * 0.86, 1.22, metal, 0.42);
              for (const [u, k] of [
                [0.26, 0.24],
                [0.42, 0.34],
                [0.514, 0.214],
                [0.679, 0.29],
                [0.794, 0.168],
              ]) {
                line(
                  [
                    [u * w, -H + 1],
                    [u * w, -H + k * H],
                  ],
                  ink,
                  0.41
                );
                oval(u * w, -H + k * H, 2.67, 4.16, '#ffe4aa', 0.6);
                glow(u * w, -H + k * H, 10, '#ffd584', 0.34);
              }
            } else
              line(
                [
                  [w * 0.23, -H * 0.765],
                  [w * 0.77, -H * 0.765],
                ],
                '#ffeaae',
                0.82
              );
            for (const [k, t] of [0.091, 0.91].entries()) {
              niche(w * t, floor + 4, w * 0.168, H * 0.51, west ? '#c17f47' : '#4e4b43', c);
              if (west) bagStudy(w * t, -floor - 9, w * 0.011, k ? '#ba4327' : '#4c382c', k ? 1 : 0);
              else ornament(t, floor + 8, k ? 'drops' : 'time', w * 0.012, cream, '#145260');
            }
            const uniform = {
              ...crew,
              role: 'staff',
              style: 'jacket',
              slender: !west,
              cut: west ? 'fade' : 'bun',
              yaw: 0.79,
            };
            if (type !== 'bridge')
              guest(
                west ? 0.284 : 0.235,
                floor * 0.72,
                m * 1.69,
                key,
                west ? 'folded' : 'observe',
                1,
                uniform
              );
            if (!west || type === 'bridge')
              guest(
                type === 'bridge' ? 0.384 : 0.533,
                floor * 0.94,
                m * 1.65,
                key + 1,
                type === 'bridge' ? 'stepOut' : 'stroll',
                -1,
                {
                  back: true,
                  cut: type === 'bridge' ? 'sweep' : 'bob',
                  style: 'coat',
                  shirt: west ? '#415878' : '#b57444',
                  skirt: false,
                }
              );
            if (west)
              guest(
                type === 'bridge' ? 0.708 : 0.675,
                floor * 0.15,
                m * 1.73,
                key + 2,
                type === 'bridge' ? 'brisk' : 'stepOut',
                1,
                {
                  item: type === 'bridge' ? null : 'bag',
                  mark: west ? 'ORIEL' : 'VÉRAN',
                  style: west ? 'cardigan' : 'jacket',
                  cut: 'sweep',
                  yaw: 0.55,
                  role: 'customer',
                }
              );
            for (let j of [0.153, 0.851]) {
              const edge = j < 0.3 ? 0.02 : 0.981;
              const height = min(H - 3, 2.99 * m);
              poly(
                [
                  [w * edge, -height],
                  [w * j, -height],
                  [w * j, 0],
                  [w * edge, 0],
                ],
                '#bde2e935',
                0.61
              );
              rod([w * j, -0.2], [w * j, -height], metal, 1.31, 0.43);
              rod(
                [w * (j < 0.5 ? j - 0.032 : j + 0.032), -m * 0.79],
                [w * (j < 0.5 ? j - 0.032 : j + 0.032), -m * 1.43],
                light,
                0.83,
                0.29
              );
            }
            line(
              [
                [0, -0.6],
                [w, -0.6],
              ],
              '#fff1c2',
              1.02
            );
            beam(0.31, w * 0.23, H * 0.63);
            beam(0.69, w * 0.18, H * 0.57);
          } else if (west) {
            if (seq === 0) {
              inventory.push('silk-dress', 'tailor-pole', 'handbag');
              // Silk, a small companion bag and a rust-coloured folded screen.
              const c = ['#ac4127', '#c6562e', '#d85e35', '#a94427'];
              for (let j = 0; j < 4; j++) {
                const X = w * (0.08 + 0.16 * j);
                rect(X, -H + 7, w * 0.16, H - 7 - floor, c[j], 0.4, '#893923');
                line(
                  [
                    [X + 0.51, -H + 8],
                    [X + 0.51, -floor],
                  ],
                  '#f9c486',
                  0.4
                );
              }
              const level = stage(0.375, floor * 0.63, 3.17, w * 0.435, '#b48059');
              uprightAt(0.375, level, () => dressStand(0, 0, m * 1.96, '#f6e6c2', 2));
              const ledge = stage(0.722, 5.2, m * 0.84, w * 0.216, '#754334');
              bagStudy(w * 0.73, -ledge, 1.03, '#19525a', 0);
              line(
                [
                  [0.79 * w, -H + 5],
                  [0.79 * w, -H * 0.61],
                ],
                '#503735',
                0.59
              );
              oval(w * 0.79, -H * 0.612, 3.31, 4.57, '#fff0bb', 0.55);
              beam(0.33, w * 0.26, H * 0.61);
            } else if (type === 'bag') {
              inventory.push('woven bag', 'ceramic shelf');
              rect(1.41, -H + 4.7, w - 3.14, H - floor - 4.7, '#9c4b2e', 0.41);
              const t = stage(0.48, 6, m * 0.81, w * 0.66, '#d5b080');
              uprightAt(0.48, t, () => bagStudy(0, 0, min(1.35, w * 0.061), '#ac542a', 1));
              beam(0.51, w * 0.39, H * 0.69);
            } else if (seq === 2) {
              inventory.push('coat on rail', 'silk scarf', 'shoes');
              const x = w * 0.45;
              rect(0.09 * w, -H + 6, 0.8 * w, H - floor - 6, '#9d563a', 0.46);
              for (let t of [0.21, 0.82]) rod([t * w, -H], [t * w, -H * 0.763], metal, 0.54, 0.18);
              rod([0.167 * w, -H * 0.763], [w * 0.87, -H * 0.763], metal, 0.97, 0.23);
              uprightAt(0.426, H * 0.762, () => {
                const len = H * 0.49;
                apparel(0, len, len, '#153b53');
                line(
                  [
                    [-1, 6],
                    [0.46, 14],
                    [1.66, 26],
                  ],
                  '#eeb951',
                  2.07
                );
                line(
                  [
                    [1.65, 6],
                    [2.64, 14],
                    [2.21, 21],
                  ],
                  '#ffedca',
                  1.44
                );
              });
              const step = stage(0.53, 4, 3.6, w * 0.69, '#dcab71');
              for (let i = 0; i < 2; i++)
                sneaker(x + i * 6.34, -step - i * 0.43, 7.63, i ? '#853727' : '#9c4323', 1);
              beam(0.42, w * 0.24, H * 0.58);
            } else {
              inventory.push('leathercraft poster', 'travel trunk');
              niche(w * 0.48, floor, w * 0.85, H - floor - 4, '#293637');
              for (const t of [0.24, 0.55, 0.78]) {
                const Y = -H * (t === 0.55 ? 0.71 : 0.53);
                oval(
                  t * w,
                  Y,
                  w * 0.064,
                  H * 0.19,
                  t === 0.55 ? '#efa848' : '#a35535',
                  0.51,
                  ink,
                  t * 0.91
                );
              }
              const t = stage(0.51, 3, 7.92, w * 0.52, '#9c693b');
              bagStudy(w * 0.52, -t, 1.3, '#c85b31', 2);
              beam(0.44, w * 0.21, H * 0.42);
            }
          } else if (type === 'lightbox') {
            // One illuminated campaign across the upper window, not five
            // scaled copies of the sculptures at street level.
            inventory.push('watch campaign');
            rect(0, -H - 1, w, H + 2, wash(0, 0, w, -H, '#142532', '#193846', '#07202b'));
            for (let j = 0; j < 4; j++) {
              const X = w * (0.11 + j * 0.246);
              paint(
                trace([X - 22, 1], [[X - 1, -H * 0.86, X + 18, -H * 0.11, X + 34, -H]]),
                null,
                j === 1 ? 0.71 : 0.44,
                '#dbb55d99'
              );
            }
            const cy = -H * 0.46,
              cx = w * 0.65;
            for (let j = 0; j < 3; j++) oval(cx, cy, 23 + j * 4, 23 + j * 4, null, 0.53, '#b6946580');
            watchFace(cx, cy, 4.66, '#19445d', '#a78355', 0.67);
            label(
              'V É R A N',
              w * 0.225,
              -H * 0.552,
              7.14,
              light,
              'Georgia',
              'normal',
              'center',
              w * 0.36
            );
            label(
              'H O R L O G E R I E',
              w * 0.225,
              -H * 0.366,
              2.6,
              '#e2ba84',
              'Arial',
              'normal',
              'center',
              w * 0.32
            );
          } else if (type === 'solitaire') {
            inventory.push('ruby ring campaign');
            rect(0, -H, w, H, '#522133', 0.54);
            for (let j = 0; j < 9; j++) {
              const a = j * 0.7;
              oval(
                0.46 * w + cos(a) * 22,
                -H * 0.52 + sin(a) * 24,
                10.67,
                24.42,
                j % 2 ? '#702c3c' : '#873742',
                0.34,
                '#e3b27a68',
                a
              );
            }
            ringStudy(w * 0.51, -H * 0.43, min(w / 9.3, H / 9.6), '#c92543', -0.42);
            label(
              'R U B I S',
              w * 0.5,
              -H * 0.126,
              4.52,
              '#fff1c7',
              'Georgia',
              'normal',
              'center',
              w * 0.49
            );
          } else if (type === 'gem' && seq === 0) {
            // The stone is displayed on a single velvet neck form. The
            // matching earrings and a ring are lower and off-centre.
            const cx = w * 0.395;
            rect(w * 0.12, -H + 5.3, w * 0.57, H - 6 - floor, '#355356', 0.44);
            for (let u = 0; u < 3; u++) {
              const r = 16.4 + u * 3.2;
              paint(
                trace(
                  [cx - r, -floor],
                  [
                    [cx - r, -H * 0.58],
                    [cx - r, -H * 0.987, cx + r, -H * 0.987, cx + r, -H * 0.58],
                    [cx + r, -floor],
                  ]
                ),
                null,
                0.74,
                '#e1b976'
              );
            }
            const plinth = stage(0.391, 5.63, m * 1.17, w * 0.403, '#ab764a');
            ornament(0.397, plinth, 'pearls', 1.87, '#1f3540', '#117b69');
            const lower = stage(0.735, 6.09, m * 0.78, w * 0.246, '#bda077');
            ornament(0.738, lower, 'drops', 1.32, '#223a41', '#0e7569');
            const step = stage(0.645, 3.61, m * 0.42, w * 0.19, '#e1c397');
            ornament(0.647, step, 'ring', 1.01, '#333c3e', '#137b70');
            beam(0.39, w * 0.24, H * 0.7);
            beam(0.75, w * 0.142, H * 0.84);
          } else if (type === 'gem') {
            // A low glass island stands before a plum-blossom brooch.
            rect(1, -H, w - 2, H - floor, '#223949', 0.6);
            for (const i of [0, 1]) {
              const u = w * (0.32 + 0.43 * i);
              oval(u, -H * 0.58, 17.6, 17.6, i ? '#cd7642' : '#e6b664', 0.65);
              oval(u + 1, -H * 0.57, 15.66, 15.66, i ? '#8f3b32' : '#744432', 0.46);
            }
            const z = stage(0.675, 7.73, 16.43, w * 0.25, '#3f353a');
            ornament(0.674, z, 'brooch', 2.83, '#253a3f', '#c42934');
            inventory.push('cuff', 'bands');
            metalCase(w * 0.31, -5.86, w * 0.418, 15.71, 'ivory', ['cuff']);
            ornament(0.31, H * 0.52, 'bands', 1.54, '#4f403f', '#247174');
            beam(0.64, w * 0.198, H * 0.55);
          } else if (type === 'consult') {
            inventory.push('settings', 'presentation tray', 'mirror', 'visitor fitting');
            for (const [u, name] of [
              [0.2, 'drops'],
              [0.486, 'bands'],
            ]) {
              niche(w * u, floor + 14, 0.226 * w, H * 0.44, '#29323b', '#b1834b');
              ornament(u, floor + 16.34, name, 1.42, '#eedabb', '#124e52');
            }
            // The guest has their own stool. Their wrists meet the box at
            // the table, behind the lower rail, not on the street plinth.
            const U = 0.629,
              level = 7.57;
            const X = w * U;
            const tx = X + 1,
              top = -level - m * 0.805;
            const atHand = (t, base, hh, dir, u, v) => [
              ((u - w * t) * dir * 100) / hh,
              ((v + base + (u - w * t) * slope) * 100) / hh,
            ];
            const T = 0.779,
              B = 0.492,
              C = m * 1.657;
            uprightAt(T, level, () => stoolAt(0, 0, C * 0.01, -1, '#795339'));
            const staffH = m * 1.736;
            guest(B, level + 0.57, staffH, key + 9, 'lean', 1, {
              ...crew,
              slender: true,
              cut: 'bun',
              role: 'staff',
              tilt: 0.05,
              yaw: 0.93,
              hand: { side: 'far', target: atHand(B, level + 0.57, staffH, 1, tx - 3.06, top - 1.39) },
            });
            guest(T, level, C, key + 12, 'sitTalk', -1, {
              style: 'cardigan',
              shirt: '#984436',
              cut: 'lob',
              role: 'customer',
              hand: { side: 'far', target: atHand(T, level, C, -1, tx + 4.13, top - 1.14) },
            });
            entry.contacts = [
              { target: 'fitting tray', point: [tx, top], roles: ['staff', 'customer'] },
            ];
            box(X - 9, top, 18, m * 0.805, 1.1, '#ae8359', 0.72);
            rect(X - 9.75, top, 19.51, 1.26, '#ead2af', 0.51);
            box(tx - 3.79, top - 1.21, 7.92, 1.07, 0.13, '#3a2936', 0.46);
            oval(tx - 0.33, top - 2.37, 1.73, 1.32, null, 0.47, ivory);
            stone(tx - 0.21, top - 3.51, 0.66, '#145d5c', 0.11);
            glint(tx - 0.7, top - 4, 0.41);
            for (const [u, c] of [
              [0.19, '#d89b5d'],
              [0.488, '#a6bbac'],
            ]) {
              const z = u * w;
              line(
                [
                  [z, -floor - 15],
                  [z, -floor - 14 - H * 0.379],
                ],
                c,
                0.33
              );
              stone(z, -floor - 15 - H * 0.178, 1.16, u < 0.3 ? '#319288' : '#a73033');
            }
            rod([w * 0.933, -level], [w * 0.933, -H * 0.69], metal, 0.58, 0.36);
            oval(w * 0.914, -H * 0.65, 3.45, 6.67, '#93a6ae', 0.83);
            line(
              [
                [w * 0.902, -H * 0.6],
                [w * 0.937, -H * 0.69],
              ],
              '#e1f6ef',
              0.71
            );
            beam(0.629, 13, H * 0.655);
          } else {
            inventory.push('workbench', 'task lamp', 'jewellery trays', 'tools');
            rect(0, -H, w, H - floor, '#635047', 0.5);
            for (const [u, k] of [
              [0.171, 0],
              [0.413, 1],
              [0.78, 2],
            ]) {
              const d = k === 1 ? 0.182 : 0.266;
              niche(w * u, H * 0.523, w * d, H * 0.351, k === 1 ? '#162e3a' : '#3d4340', '#a78254');
              if (k === 1) {
                for (let d of [-1, 1])
                  for (let row of [0, 1]) {
                    const X = w * u + d * 4.7,
                      Y = -H * (0.73 - 0.114 * row);
                    box(X - 3.6, Y - 1.94, 7.2, 3.88, 0.38, '#926249', 0.31);
                    line(
                      [
                        [X - 1.06, Y],
                        [X + 1.06, Y],
                      ],
                      ivory,
                      0.43
                    );
                  }
                continue;
              }
              for (let j = 0; j < (k === 2 ? 6 : 4); j++) {
                const x = w * u + (j - 1.45) * w * 0.036;
                line(
                  [
                    [x, -H * 0.799],
                    [x + 0.29, -H * 0.654],
                  ],
                  k === 2 ? cream : metal,
                  0.49
                );
                if (k === 2)
                  rect(x - 0.67, -H * 0.651, 1.39, 3.21, j % 2 ? '#873229' : '#376779', 0.29);
                else oval(x, -H * 0.621, 0.82, 1.47, j % 2 ? metal : '#c6d6d3', 0.32);
              }
            }
            for (const [t, person, dir] of [
              [0.36, 15764, 1],
              [0.789, 7673, -1],
            ]) {
              const ht = 1.694 * m,
                level = 4.83;
              uprightAt(t, level, () => stoolAt(0, 0, ht * 0.01, dir, '#654333'));
              guest(t, level, ht, person, dir > 0 ? 'write' : 'sitRead', dir, {
                ...crew,
                role: 'artisan',
                cut: dir > 0 ? 'wave' : 'bun',
                shirt: dir > 0 ? '#516570' : '#853d30',
                style: 'jumper',
                glasses: true,
                apron: '#433539',
                tilt: 0.081,
              });
              uprightAt(t, level, () =>
                local(
                  0,
                  0,
                  dir,
                  () => {
                    const h = ht * 0.413;
                    box(-1, -h, ht * 0.567, h, 1.01, '#a7744f', 0.54);
                    for (const k of [1, 2, 3])
                      line(
                        [
                          [1, -h + k * 2.67],
                          [ht * 0.54, -h + k * 2.67],
                        ],
                        '#533939',
                        0.36
                      );
                    rect(-1.9, -h - 0.42, ht * 0.66, 1.14, '#fedaa0', 0.51);
                    box(3.76, -h - 1.41, 8, 1.41, 0.22, '#3b4941', 0.42);
                    if (dir > 0) {
                      line(
                        [
                          [15.63, -h],
                          [17.89, -h - 8.5],
                          [12.46, -h - 12.31],
                          [9.66, -h - 10.18],
                        ],
                        ink,
                        0.76
                      );
                      poly(
                        [
                          [8.83, -h - 11.33],
                          [11.44, -h - 9.33],
                          [9.92, -h - 7.04],
                          [6.38, -h - 9.02],
                        ],
                        '#496064',
                        0.49
                      );
                      glow(8.43, -h - 5.38, 6.44, '#ffcf67', 0.54);
                      oval(7.53, -h - 2.21, 1.34, 0.82, null, 0.39, '#ffec95');
                    } else {
                      box(13.3, -h - 2.26, 5.89, 2.08, 0.27, '#2e4148', 0.38);
                      for (const j of [0, 1, 2])
                        line(
                          [
                            [14 + j * 1.48, -h - 1.97],
                            [13.43 + j * 1.48, -h - 5.61 + j * 0.56],
                          ],
                          cream,
                          0.49
                        );
                    }
                  },
                  1
                )
              );
            }
            for (const u of [0.13, 0.916])
              metalCase(w * u, -4.31, 14.27, 12.96, 'ink', u < 0.5 ? ['time'] : ['cuff']);
          }
          // Thin reflecting bands leave a clear central field of view.
          const tint = west ? '#f0ca8b0e' : '#8dcede12';
          rect(0, -H, w, H, tint);
          for (const t of door
            ? [0.066, 0.859]
            : seq % 2
              ? [0.09, 0.19, 0.829]
              : [0.066, 0.74, 0.825]) {
            const dx = min(w * 0.139, H * 0.26);
            poly(
              [
                [w * t - dx * 0.55, 0],
                [w * t, -H],
                [w * t + w * 0.027, -H],
                [w * t - dx * 0.55 + w * 0.051, 0],
              ],
              '#e3f7ff2c'
            );
          }
          if (!door && w > 114) for (const u of [0.23, 0.866]) seam(u);
          line(
            [
              [0, -2.24],
              [w, -2.24],
            ],
            '#ffe3a3',
            0.56
          );
        })
      )
    );
    frame(0.17, ink, 1.58);
    frame(0.33, '#e8b85f', 0.69);
  }

  function wings() {
    for (const side of [-1, 1]) {
      seeded(712208 + side * 6185, () => {
        const f = outer(side),
          rear = outerAt(side, -7.35),
          gold = side < 0;
        panel(rear(1), f(1), 0, 12.57, '#32344a', 1.01);
        panel(rear(0), f(0), 0, 12.6, gold ? '#7d4025' : '#24544d', 1);
        sheath(side);
        if (gold) {
          const a = f(0),
            b = rear(0);
          for (let i = 0; i < 19; i++) {
            const m = lerpPt(a, b, i / 19),
              n = lerpPt(a, b, (i + 1) / 19);
            panel(m, n, 0, 12.4, pick(['#884622', '#8a471e', '#84442b', '#974e2b']), 0.45);
          }
          panel(lerpPt(a, b, 0.21), lerpPt(a, b, 0.81), 0.45, 4.64, '#38272a', 1.6);
          panel(lerpPt(a, b, 0.27), lerpPt(a, b, 0.75), 0.67, 4.13, '#fad584', 0.81);
          if (fine) {
            const p = V(lerpPt(a, b, 0.48), 0.71);
            for (let j = 0; j < 5; j++) {
              const base = V(lerpPt(a, b, 0.31 + 0.079 * j), 1.14);
              line([base, move(base, 0, -48)], '#c68052', 0.73);
            }
            local(...p, 1, () => {
              oval(0, 0, 7.28, 1.97, '#6546374d');
              box(-5.71, -14.1, 11.37, 14.1, 0.33, '#773b25', 0.6);
              oval(0, -14.12, 6.06, 1.77, '#f8dc93', 0.44);
              bagStudy(0, -14.8, 1.14, '#234754', 2);
            });
            oval(...move(p, 0, -47), 3.19, 2, '#fff9d8', 0.64);
            glow(...move(p, 0, -43), 12.1, '#fff1a7', 0.46);
          }
        }
        if (fine) {
          const windows = gold
            ? [
                [0.036, 0.211, 0.4, 4.01, 'dress'],
                [0.247, 0.427, 0, 4.46, 'entrance'],
                [0.491, 0.727, 0.49, 3.95, 'gallery'],
                [0.777, 0.951, 0.52, 3.83, 'bag'],
                [0.055, 0.263, 6.65, 3.9, 'bridge'],
                [0.616, 0.94, 6.75, 3.01, 'gallery'],
              ]
            : [
                [0.032, 0.18, 0.62, 3.93, 'gem'],
                [0.211, 0.378, 0.51, 4.01, 'consult'],
                [0.424, 0.581, 0, 6.36, 'entrance'],
                [0.627, 0.783, 0.55, 4.08, 'gem'],
                [0.817, 0.967, 0.55, 4.12, 'solitaire'],
                [0.095, 0.362, 6.67, 2.6, 'lightbox'],
                [0.645, 0.907, 6.67, 2.62, 'atelier'],
              ];
          windows.forEach((w, i) => inset(side, ...w, i));
          const lo = gold ? 0.293 : 0.318,
            hi = gold ? 0.584 : 0.697,
            h = gold ? 9.33 : 10.51;
          const p = V(f(lo), h),
            q = V(f(hi), h);
          for (const [amount, c] of [
            [1.63, '#241d21'],
            [0, '#fff1c9'],
          ]) {
            brand(
              gold ? 'ORIEL' : 'VÉRAN',
              move(p, 0, amount),
              move(q, 0, amount),
              gold ? 15.65 : 20.6,
              c,
              0
            );
          }
          if (!gold) {
            const m = V(f(0.5), 7.88);
            mark(0, ...m, 20.86, '#f5e8b8');
          }
          const begin = gold ? 0.231 : 0.402,
            end = gold ? 0.452 : 0.603,
            z = gold ? 4.62 : 6.51;
          const awning = outerAt(side, 1.38);
          deck(f, awning, begin, end, z, '#675350', 0.83, 0.02);
          span(awning, begin, end, z - 0.22, z, '#846443', 0.84, ink, 0.017);
          rule(awning, begin, end, z - 0.18, cream, 1, 0.017);
          for (let k = 0; k < 5; k++) {
            const a = mix(begin, end, (k + 0.5) / 5);
            line([V(f(a), z + 0.64), V(awning(a), z)], ink, 0.66);
            oval(...V(awning(a), z - 0.23), 1.41, 0.62, light, 0.47);
          }
        }
        deck(f, rear, 0, 1, 12.6, '#9f8566', 1.18, 0.024);
        span(f, 0, 1, 12.15, 12.56, '#ac9365', 1.16, ink, 0.018);
        rule(f, 0, 1, 12.52, cream, 1.22, 0.019);
        if (fine) terrace(side);
      });
    }
  }
  // Trees are clusters on a branching skeleton. Leaves share a lit edge
  // and remain sparse enough for the dark fork of a branch to show.
  function canopyTree(x, y, H, key, night = false) {
    seeded(key, () =>
      local(x, y, H / 100, () => {
        const leaves = night
          ? ['#163747', '#123642', '#153c43', '#20514d', '#295348', '#3f6350', '#727342']
          : ['#1b4038', '#1d463a', '#2a5240', '#345c3f', '#477043', '#759045', '#b6ad51'];
        const lean = rand(-6, 6);
        const rim = night ? '#827c4f' : '#ccab57';
        const outline = '#11242a';
        const bark = night ? '#343942' : '#644a3c';
        const head = [lean, -65];
        const crownShift = rand(-6, 6);
        const origins = [[0, 0], [-1.1, -26.5], move(head, -1.24, 6.4)];
        joint(...origins, 2.13, 1.78, 1.32, bark, 0.87);
        const branches = [];
        for (let j = 0; j < 11; j++) {
          const q = ((j + 0.5) / 11 - 0.5) * 2,
            x = lean + q * rand(29, 39) + crownShift * (1 - q * q),
            y = rand(-97, -80) + q * q * 26;
          const root = lerpPt(origins[1], origins[2], rand(0.1, 0.99));
          const fork = [x * rand(0.25, 0.78), y + rand(18, 27)],
            tip = [x, y];
          joint(root, fork, tip, 1.18, 0.76, 0.25, bark, 0.58);
          for (let i = 0; i < 3; i++) {
            const a = move(tip, rand(-8, 8), rand(-1, 12));
            line([fork, lerpPt(fork, a, 0.58), a], outline, 0.74);
            branches.push([a, rand(6.1, 12.91)]);
          }
        }
        branches.sort((a, b) => b[0][1] - a[0][1]);
        for (const [[u, v], r] of branches) {
          const contour = [],
            n = 14;
          for (let k = 0; k < n; k++) {
            const a = (k * TAU) / n,
              t = rand(0.64, 1.16);
            contour.push([u + cos(a) * t * r, v + sin(a) * t * r * 0.87]);
          }
          poly(contour, leaves[int(0, 5)], 0.56, outline);
          for (let i = 0; i < 19; i++) {
            const angle = rand(TAU),
              t = r * sqrt(roll());
            const dx = t * cos(angle),
              dy = t * sin(angle) * 0.77;
            const c = leaves[bound(floor(2.89 - dy * 0.23 - dx * 0.084 + rand(-2.4, 1.33)), 0, 6)];
            oval(
              u + dx,
              v + dy,
              rand(1.62, 4.59),
              rand(0.89, 2.72),
              c,
              0.29,
              outline,
              rand(-0.83, 0.84)
            );
            if (odds(0.32)) oval(u + dx - 1, v + dy - 1.42, 1.72, 0.62, rim, 0, ink, rand(-1, 0.7));
          }
        }
        line(
          [
            [0, -1.1],
            [-2.1, -26],
            [-1.74, -33.6],
          ],
          '#cc9f5c',
          0.73
        );
      })
    );
  }
  function planter(p, h, r, height, key, tree = false, night = false) {
    const [x, z] = p;
    ellipse(x, z, h, r * 1.14, r * 0.91, '#13182855', 0);
    roundStage(x, z, r, h + height, h, night ? '#425163' : '#8b6544', '#342e2d');
    rule(circle(x, z, r), -1.59, 1.58, h + height - 0.07, '#e2ba77', 0.84, 0.05);
    const top = V(p, h + height),
      m = metres(p);
    seeded(key, () => {
      for (let i = 0; i < round(r * 19); i++) {
        const u = rand(-r, r) * m * 0.89;
        const c = pick(
          night ? ['#184039', '#386056', '#193849'] : ['#325336', '#5b7833', '#607546', '#425739']
        );
        oval(
          top[0] + u,
          top[1] + rand(-4, 3),
          rand(2, 5),
          rand(2.55, 6),
          c,
          0.48,
          ink,
          rand(-1.7, 1.7)
        );
      }
      if (tree) canopyTree(...top, m * tree, key, night);
      else
        for (let j = 0; j < 21; j++) {
          const a = move(top, rand(-1, 1) * r * m * 0.83, rand(-2, 2)),
            b = move(a, rand(-5, 5), rand(-4.31, -9));
          paint(
            trace(
              a,
              [
                [a[0], b[1], ...b],
                [b[0], b[1] + 2, ...a],
              ],
              true
            ),
            pick(['#969f45', '#3b5736', '#527349']),
            0.34
          );
          if (j % 3 === 0) oval(...b, 1.24, 1.25, pick(['#ff6c29', '#f7cb39', '#ee5434']), 0.33);
        }
    });
  }
  function parasol(p, h, r, color) {
    const f = circle(...p, r),
      pole = V(p, h + 2.51);
    const crown = move(pole, 0, -5.21);
    const rim = h + 2.04;
    const skin = shade(color, -0.13);
    rod(V(p, h + 0.74), crown, '#b28b60', 1.33, 0.69);
    const n = 10;
    const pane = (s) => [V(f(s), rim), V(f(s + TAU / n), rim)];
    for (let i = 3; i <= 7; i++) poly([...pane((i * TAU) / n), crown], skin, 0.77);
    for (let i of [8, 7, 2, 1, 9, 0]) {
      const [a, b] = pane((i * TAU) / n);
      poly([a, b, crown], i % 2 ? color : shade(color, -0.086), 0.69);
      poly([a, b, move(b, 0, 2.41), move(a, 0, 2.76)], shade(color, -0.24), 0.53);
    }
    oval(...crown, 1.46, 1.11, '#b28a4e', 0.66);
  }
  function linkTerrace(side) {
    const y = floorY[2],
      edge = outerAt(side, -7.35),
      a = 0.417,
      b = 0.63;
    const rear = (t) => railEdge(side * (10.5 + 24.42 * t));
    deck(rear, edge, a, b, y, '#987658', 0.83, 0.011);
    for (let j = 1; j < 15; j++)
      rule((t) => lerpPt(rear(t), edge(t), j / 15), a, b, y, '#534340', 0.55, 0.021);
    for (let u of [a, b]) {
      const f = between(rear(u), edge(u));
      span(f, 0, 1, y - 0.83, y, '#694638', 0.7, ink, 0.08);
      rule(f, 0, 1, y - 0.51, '#ffca73', 1.3);
      balustrade(f, 0, 1, y, { height: 1.14, gap: 1.34 });
    }
    if (fine) {
      const q = deckQueue('Terrace passage', y);
      for (let j = 0; j < 6; j++) {
        const s = mix(a, b, rand(0.16, 0.83)),
          t = rand(0.15, 0.9);
        passer(q, lerpPt(rear(s), edge(s), t), 80051 + side * 52 + j * 419, odds(0.35) ? 1 : -1);
      }
      q.flush();
    }
  }
  function terrace(side) {
    const f = outer(side),
      back = outerAt(side, -7.35),
      Y = floorY[2];
    const at = (t, d) => move(f(t), 0, -d);
    const L = deckQueue(side < 0 ? 'West terrace' : 'East terrace', Y);
    const outdoor = wash(
      ...V(back(0.41), Y),
      ...V(f(0.41), Y),
      '#4b3a3b',
      '#a8754b',
      '#b58e62',
      '#644f42'
    );
    deck(f, back, 0, 1, Y, outdoor, 0.78, 0.016);
    for (let j = 1; j < 23; j++) {
      const s = j / 23;
      line([V(f(s), Y), V(back(s), Y)], '#4639439a', 0.74);
    }
    for (let j = 1; j < 6; j++) rule(outerAt(side, -j * 1.24), 0, 1, Y, '#563f3699', 0.71, 0.021);
    const roofLine = outerAt(side, -7.25);
    for (let j of [0, 1]) {
      const a = j ? 0.63 : 0.023,
        b = j ? 0.969 : 0.417;
      const frame = outerAt(side, -5.76);
      span(frame, a, b, Y, Y + 2.47, '#19333a', 0.69, ink, 0.023);
      const canopies = outerAt(side, -4.25);
      if (side === -1) {
        deck(frame, canopies, a, b, Y + 2.19, '#e2c7a2', 0.68, 0.014);
      }
      for (let i = 0; i < 10; i++) {
        const lo = mix(a, b, i / 10),
          hi = mix(a, b, (i + 0.9) / 10);
        span(
          frame,
          lo,
          hi,
          Y + 0.12,
          Y + 2.26,
          pick(['#795f41', '#d7914f', '#d9a367', '#ffd479', '#22434b']),
          0.53,
          ink,
          0.019
        );
        const s = (lo + hi) * 0.5;
        if (i % 5 !== 0) {
          span(
            frame,
            lo,
            hi,
            Y + 0.05,
            Y + 0.81,
            pick(['#ac5732', '#53423d', '#5d5c46']),
            0.51,
            ink,
            0.021
          );
          for (let k = 0; k < 3; k++) {
            const q = V(frame(mix(lo, hi, 0.16 + 0.312 * k)), Y + 0.85);
            const tone = pick(['#733820', '#ebe1c2', '#164343', '#e5bc62']);
            const h = rand(2.77, 5.52);
            rect(q[0] - 0.85, q[1] - h, 1.7, h, tone, 0.41);
            rect(q[0] - 0.38, q[1] - h - 1, 0.76, 1.19, ink, 0.21);
            rect(q[0] - 0.64, q[1] - h * 0.71, 1.28, 1.14, cream);
          }
          if (i === 2 || i === 6) {
            const [u, w] = V(frame(s), Y + 1.61);
            rect(u - 5.38, w, 10.77, 9.74, '#193136', 0.49);
            for (let row = 0; row < 4; row++)
              line(
                [
                  [u - 3.8, w + 1.54 + row * 1.86],
                  [u + rand(0.2, 4), w + 1.54 + row * 1.86],
                ],
                cream,
                0.48
              );
          } else if (i % 2 === 1) {
            const left = frame(lo),
              right = frame(hi);
            panel(left, right, Y + 1.29, 0.39, '#754a32', 0.54);
            for (let glass = 0; glass < 3; glass++) {
              const q = V(frame(mix(lo, hi, (glass + 0.5) / 3)), Y + 1.33);
              oval(...move(q, 0, -3), 1.24, 1.31, '#edf0d3', 0.41);
              line([move(q, 0, -2), q], cream, 0.71);
            }
          }
          rule(frame, lo, hi, Y + 0.81, cream, 0.8, 0.011);
          rule(frame, lo, hi, Y + 1.69, shade(cream, -0.22), 0.91, 0.016);
        }
        const p = V(frame(s), Y + 1.81);
        oval(...p, 1.47, 1.17, light, 0.54);
        glow(...p, 8.42, '#ffba49', 0.47);
        if (side < 0) {
          const r = i % 2 ? '#aa3023' : '#f9dec0';
          const end = mix(a, b, (i + 1) / 10);
          deck(frame, canopies, lo, end, Y + 2.19, r, 0.57, 0.013);
          span(canopies, lo, end, Y + 2, Y + 2.19, r, 0.56, ink, 0.017);
        }
      }
      deck(frame, roofLine, a, b, Y + 2.51, '#324449', 0.96, 0.023);
      span(frame, a, b, Y + 2.13, Y + 2.53, side < 0 ? '#264036' : '#612a2e', 0.69, ink, 0.019);
      rule(frame, a, b, Y + 2.31, '#c9ad79', 0.58, 0.023);
      const potWall = outerAt(side, -6.46);
      span(potWall, a, b, Y + 2.53, Y + 2.71, '#292e35', 0.56, ink, 0.023);
      for (let j = 0; j < 55; j++) {
        const s = mix(a + 0.011, b - 0.011, rand());
        const p = V(potWall(s), Y + 2.74);
        oval(
          ...p,
          rand(1.46, 4.04),
          rand(1.62, 4.08),
          pick(['#233d3a', '#325040', '#627043', '#445e32']),
          0.38,
          ink,
          rand(-0.4, 0.4)
        );
        if (odds(0.34))
          oval(...move(p, 0.51, -1.05), 0.95, 1.05, pick(['#ece3a2', '#cc6633', '#c08937']), 0.27);
      }
      if (j === 0) {
        const low = mix(a, b, 0.176),
          high = mix(a, b, 0.64);
        span(frame, low, high, Y + 1.88, Y + 2.37, '#253637', 0.5, ink, 0.02);
        brand(
          side > 0 ? 'LE JARDIN' : 'PALMA',
          V(frame(low), Y + 2.12),
          V(frame(high), Y + 2.12),
          5.43,
          '#ffedbe',
          1
        );
      }
    }
    for (let s of [0.001, 0.999]) {
      panel(at(s, -0.01), at(s, 7.35), Y - 0.38, 0.4, '#825842', 0.67);
    }
    const stops = side < 0 ? [0.031, 0.317, 0.637, 0.96] : [0.021, 0.383, 0.737, 0.982];
    for (const [j, s] of stops.entries()) {
      const p = at(s, j % 2 ? 2.44 : 1.61),
        tree = j === 1 ? 3.4 : j === 2 ? 2.6 : 0;
      L.fixture(p, 1.3, 1.31, 'potted tree', () =>
        planter(p, Y, 0.67, 0.57, j * 317 + side * 42 + 634, tree)
      );
    }
    const patrons =
      side < 0
        ? [0.138, 0.225, 0.387, 0.52, 0.723, 0.831]
        : [0.116, 0.211, 0.301, 0.464, 0.557, 0.66, 0.831, 0.912];
    for (const [j, s] of patrons.entries()) {
      const p = at(s, 1.55 + (j % 2) * 0.46);
      const id = 41159 + side * 83 + j * 317;
      const kind =
        side > 0
          ? ['tea', 'meal', 'laptop', 'meal', 'tea', 'bar', 'meal', 'tea'][j]
          : ['meal', 'tea', 'bar', 'tea', 'meal', 'tea'][j];
      const ok = L.duet(p, kind, id, j % 2 ? 1 : -1, side > 0 ? '#39878a' : '#cc772f');
      if (ok && ((side === 1 && [0, 3, 7].includes(j)) || (side < 0 && [0, 4].includes(j)))) {
        L.queue(p, () => parasol(p, Y, 1.4, side === 1 ? '#f1e0c1' : '#b6462f'), 1.21);
      }
    }
    const service = side < 0 ? [0.142, 0.75] : [0.211, 0.828];
    for (const s of service) {
      const pass = s < 0.36;
      L.visitor(
        at(s, pass ? 3.07 : 4.13),
        pass ? 'deliver' : 'briefing',
        round(82639 * s),
        pass ? -1 : 1,
        {
          ...server,
          cut: pass ? 'bun' : 'fade',
          slender: pass,
          apron: side > 0 ? '#28463f' : '#582c21',
        }
      );
    }
    L.duet(at(side < 0 ? 0.48 : 0.684, 4.14), side < 0 ? 'companions' : 'pair', 71045 + side, -side);
    for (let j = 0; j < 12; j++) {
      const p = at(rand(0.044, 0.952), rand(3.58, 5.09)),
        id = 9285 + side * 73 + j * 1721;
      if (j === 0 || j === 3)
        L.visitor(p, 'observe', id, j % 2 ? 1 : -1, {
          back: true,
          windowView: true,
          tilt: -0.08,
          hat: '',
        });
      else passer(L, p, id, j % 3 ? 1 : -1, odds(0.25));
    }
    L.flush();
    if (side > 0) stringLights(f, Y);
    balustrade(f, 0, 1, Y, { height: 1.22, heavy: true, warm: true });
    for (let s of [0, 1]) balustrade(between(f(s), back(s)), 0, 1, Y);
  }
  function stringLights(f, h) {
    const poles = [0.01, 0.258, 0.424, 0.622, 0.776, 0.997];
    for (const t of poles) rod(V(f(t), h + 0.28), V(f(t), h + 3.07), '#6a5037', 1.16, 0.43);
    for (let k = 1; k < poles.length; k++) {
      const bulb = (t) => V(f(mix(poles[k - 1], poles[k], t)), h + 3 - 0.38 * sin(PI * t));
      line(points(0, 1, bulb, 0.09), '#161a2a', 0.68);
      for (let i = 0; i < 8; i++) {
        const p = bulb((i + 0.5) / 8);
        line([p, move(p, 0, 2.7)], ink, 0.84);
        oval(...move(p, 0, 3.6), 1.23, 1.48, '#fff8c1', 0.49);
        glow(...move(p, 0, 3.6), 6.07, '#ffbf52', 0.59);
      }
    }
  }
  // The gold frontage turns away into a much narrower wet arcade.
  function streetCorner() {
    const edge = curb(-8.06);
    const behind = curb(-11.11);
    const start = -48.1,
      end = -34.79;
    const walk = curb(-5.66);
    seeded(15512, () => {
      deck(edge, walk, -51, end, 0, '#485269', 0.79, 0.21);
      span(edge, start, end, 0.03, 11.6, '#2e303d', 0.83, ink, 0.21);
      deck(edge, behind, start, end, 11.6, '#3a4558', 0.78, 0.21);
      if (fine) {
        const wall = curb(-10.69);
        span(wall, start, end, 11.57, 12.71, '#19293b', 0.77, ink, 0.2);
        for (let x = start; x < end; x += 0.71) {
          const p = curb(-9.33)(x);
          const q = V(p, 11.61);
          const k = round(-143 * x);
          oval(
            ...q,
            rand(4, 9),
            rand(3.33, 7.88),
            pick(['#143d35', '#294e48', '#30514a']),
            0.57,
            ink,
            rand(-1, 1)
          );
          if (k % 3 === 0) canopyTree(...q, rand(24, 42), k, true);
        }
        rule(edge, start, end, 11.67, light, 0.86, 0.14);
      }
      for (const floor of [0, 4.57, 8.12]) {
        const h = floor === 0 ? 4.16 : 3.13;
        for (let x = start; x < end - 0.8; x += 1.27) {
          const c = pick(['#254457', '#fea954', '#ffdd91', '#e8a85c', '#39718d', '#60a0a8']);
          span(edge, x + 0.09, x + 1.08, floor + 0.32, floor + h, c, 0.51, ink, 0.18);
          rule(edge, x + 0.09, x + 1.08, floor + h - 0.39, ink, 0.92, 0.17);
          if (fine) {
            upright(edge(x + 0.61), floor + 0.32, floor + h, ink, 0.63);
            upright(edge(x + 0.09), floor + 0.19, floor + h + 0.2, '#ceb282', 0.82);
          }
        }
        rule(edge, start, end, floor + h, '#0e1829', 2.21, 0.11);
        rule(edge, start, end, floor + h + 0.12, '#fecc77', 0.74, 0.11);
      }
      deck(edge, curb(-7.06), start, end, 3.81, '#752923', 0.69, 0.11);
      span(curb(-7.06), start, end, 3.54, 3.81, '#b03621', 0.54, ink, 0.1);
      if (fine) {
        const arcade = deckQueue('Side arcade', 0);
        for (const x of [-45.22, -38.9]) {
          const p = curb(-6.38)(x);
          const height = rand(5.02, 6.42);
          arcade.fixture(p, 1.24, 1.24, 'street tree', () =>
            planter(p, 0, 0.62, 0.42, floor(-x * 519), height, true)
          );
        }
        for (const x of [-47.19, -42.3, -40.13, -36.58]) {
          const p = curb(-6.92)(x);
          const id = floor(-x * 1294);
          arcade.visitor(p, pick(['stroll', 'stepOut', 'brisk']), id, 1, { back: odds(0.45) });
        }
        arcade.flush();
      }
      const east = curb(-9.5);
      span(east, 34.63, 42.13, 0, 10.35, '#253349', 0.84, ink, 0.18);
      for (let x = 34.71; x < 41; x += 1.36) {
        for (const j of [0, 1, 2]) {
          panel(
            east(x),
            east(x + 1.21),
            j * 3.32 + 0.32,
            2.64,
            pick(['#ffc37b', '#764638', '#1a5570']),
            0.65
          );
          upright(east(x + 0.4), j * 3.32 + 0.32, j * 3.32 + 2.96, ink, 0.84);
        }
      }
    });
  }
  function overpass() {
    // The high street meets a landing set into the left-hand flagship.
    const a = outer(-1)(0.263),
      b = outer(-1)(0.055);
    const d = [-25, 12.13],
      p = (t) => sum(a, mul(d, t)),
      q = (t) => sum(b, mul(d, t)),
      Y = floorY[1];
    deck(p, q, 0, 1, Y, '#b27950', 1.14);
    if (fine) {
      for (let j = 0; j < 60; j++) {
        const t = j / 59;
        line([V(p(t), Y), V(q(t), Y)], j % 2 ? '#6f4939' : '#492e2c', 0.78);
      }
      for (let j = 0; j < 3; j++)
        rule((t) => lerpPt(p(t), q(t), 0.45 + j * 0.026), 0, 1, Y, '#ffcc76', 0.71, 0.06);
      balustrade(p, 0, 1, Y, { heavy: true });
      const level = deckQueue('Skywalk', Y);
      level.duet(lerpPt(p(0.172), q(0.172), 0.65), 'shared', 455309, 1);
      sheltered(level, lerpPt(p(0.311), q(0.311), 0.36), 122052, -1, '#e6ac2d', {
        back: false,
        shirt: '#425369',
      });
      for (let i = 0; i < 2; i++)
        for (let t = 0.06 + rand(0, 0.09); t < 0.51; ) {
          const simple = odds(0.74),
            k = int(120000, 150000);
          const pos = lerpPt(p(t), q(t), 0.27 + 0.44 * i + rand(-0.04, 0.04));
          if (simple) passer(level, pos, k, i === 1 ? -1 : 1, false, { away: i === 0 });
          else level.duet(pos, pick(['pair', 'companions']), k, i === 1 ? -1 : 1);
          t += simple ? rand(0.051, 0.14) : 0.121;
        }
      level.flush();
    }
    span(q, 0, 1, Y - 0.83, Y, '#344054', 1.07, ink, 0.02);
    rule(q, 0, 1, Y - 0.79, ink, 2.7, 0.027);
    rule(q, 0, 1, Y - 0.71, light, 1.89, 0.027);
    for (let t = 0.008; t < 0.59; t += 0.039) upright(q(t), Y - 0.61, Y - 0.04, ink, 0.69);
    balustrade(q, 0, 1, Y, { heavy: true });
  }
  // Roadside hardware shares the projected curb. A name plate reads
  // along the street. The pedestrian signal looks across the crossing.
  const crossing = { left: -14.7, right: -10.1, paintStart: 0.68, signal: -15.29, roadSign: -19.64 };
  function streetPole(p, height, w) {
    const foot = V(p, sidewalk),
      top = V(p, sidewalk + height);
    ellipse(...p, sidewalk, 0.27, 0.19, '#11172764', 0);
    rod(foot, top, '#677783', w, 0.45);
    line([move(foot, -w * 0.29, -1), move(top, -w * 0.29, 0)], '#cbd3c3', 0.35);
    const t = metres(p);
    local(...foot, t, () => {
      box(-0.118, -0.39, 0.237, 0.41, 0.042, '#394351', 0.028);
      box(-0.16, -0.081, 0.32, 0.095, 0.017, '#586573', 0.028);
      line(
        [
          [-0.089, -0.34],
          [-0.089, -0.091],
        ],
        '#9babaf',
        0.015
      );
    });
    return top;
  }
  function namePlate(p) {
    const level = sidewalk + 2.76;
    const head = streetPole(p, 2.98, 1.62);
    const b = V(p, level),
      axis = V(move(p, 1, (0.042 - 0.0366 * p[0]) * 0.46), level);
    const s = metres(p),
      slope = (axis[1] - b[1]) / (axis[0] - b[0]);
    const W = 1.94,
      H = 0.542;
    audit.roadItems.push({ kind: 'street-name', p, head, center: b, W, H, slope, level: 2.76 });
    local(...b, s, () => {
      g.transform(0.949, slope * 0.949, 0, 1, 0, 0);
      box(-W / 2 + 0.04, -H / 2 - 0.026, W, H, 0.041, '#415260', 0.029);
      box(-W / 2, -H / 2, W, H, 0.038, '#f3f2df', 0.033);
      box(-W / 2 + 0.021, -H / 2 + 0.02, W - 0.042, H - 0.04, 0.026, '#125094');
      box(-W / 2 + 0.039, -H / 2 + 0.04, W - 0.078, H - 0.08, 0.016, null, 0.011, '#c7e4f2');
      label('虹  桥  路', 0, -0.076, 0.226, '#fffdf3', 'Microsoft YaHei', 'bold', 'center', 1.26);
      label('Hongqiao Rd.', 0, 0.122, 0.126, '#f7faff', 'Arial', 'bold', 'center', 1.23);
      for (const d of [-1, 1]) {
        line(
          [
            [d * 0.658, -0.218],
            [d * 0.658, 0.215],
          ],
          '#c4dcef',
          0.012
        );
        const x = d * 0.795;
        label(d < 0 ? '西' : '东', x, -0.071, 0.159, light, 'Microsoft YaHei', 'bold');
        label(d < 0 ? 'W' : 'E', x, 0.123, 0.134, '#fff8ed', 'Arial', 'bold');
      }
    });
  }
  function crossingPost(p) {
    const x = metres(p),
      t = V(p, sidewalk + 2.51);
    streetPole(p, 2.93, 1.96);
    const q = V(move(p, 1, 0.042 - 0.0366 * p[0]), sidewalk + 2.51);
    const slope = bound((q[1] - t[1]) / (q[0] - t[0]), 0.2, 0.64);
    audit.roadItems.push({ kind: 'walk-signal', p, center: t, level: 2.51, slope });
    local(...t, x, () => {
      for (const v of [-0.31, 0.312]) rod([0, v], [0.129, v + 0.062], '#364857', 0.047, 0.026);
      g.transform(0.91, slope * 0.81, 0, 1, 0.051, -0.019);
      box(-0.14, -0.51, 0.53, 0.99, 0.07, '#495462', 0.043);
      box(-0.228, -0.414, 0.53, 0.99, 0.06, '#1c2b3d', 0.049);
      for (const v of [-0.184, 0.286]) {
        paint(
          trace(
            [-0.151, v + 0.043],
            [
              [-0.233, v - 0.281, 0.19, v - 0.327, 0.262, v - 0.136],
              [0.189, v - 0.059],
              [-0.128, v + 0.057],
            ],
            true
          ),
          '#394655',
          0.024
        );
        oval(0.025, v + 0.019, 0.189, 0.191, '#0c1423', 0.026, '#111926');
      }
      const mint = '#7dffd4';
      oval(0.037, 0.204, 0.036, 0.037, mint);
      line(
        [
          [-0.09, 0.298],
          [0.006, 0.249],
          [0.089, 0.294],
          [0.128, 0.263],
        ],
        mint,
        0.036
      );
      line(
        [
          [0.016, 0.239],
          [-0.011, 0.323],
          [0.092, 0.419],
        ],
        mint,
        0.044
      );
      line(
        [
          [-0.012, 0.31],
          [-0.053, 0.394],
          [-0.106, 0.401],
        ],
        mint,
        0.041
      );
      glow(0.021, 0.309, 0.334, '#4affaf', 0.34);
      line(
        [
          [-0.184, -0.371],
          [0.216, -0.371],
        ],
        '#8b9797',
        0.013
      );
    });
    const wet = V(move(p, -0.2, 0.72), road);
    seeded(6629, () => shine(wet[0], wet[1], 3.27, 9.13, '#3eebab', 0.41));
  }
  function curbCrossing() {
    const { left, right } = crossing;
    const t = curb(-0.046),
      u = curb(-1.05);
    cap([u(left), u(right), t(right), t(left)], sidewalk, '#767977', 0.36);
    for (let i = 1; i < 7; i++) {
      const at = mix(left, right, i / 7);
      line([V(u(at), sidewalk), V(t(at), sidewalk)], '#434c57', 0.36);
    }
    const lip = curb(0.044);
    ribbon(arc(t, left, right, sidewalk, 0.16), arc(lip, left, right, road, 0.16), '#8f8e82', 0.37);
    // The two tactile runs meet a dotted warning apron before the kerb.
    const join = (left + right) * 0.5;
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 6; i++) {
        const x = join - 0.971 + 0.327 * i,
          z = -0.905 + j * 0.328;
        const p = curb(z)(x),
          q = curb(z + 0.312)(x + 0.311);
        cap(
          [p, curb(z)(x + 0.31), q, curb(z + 0.312)(x)],
          sidewalk + 0.006,
          '#c5a25a',
          0.26,
          '#706249'
        );
        for (const ox of [0.065, 0.157, 0.244])
          for (const oz of [0.071, 0.174, 0.259])
            oval(...V(curb(z + oz)(x + ox), sidewalk + 0.012), 0.39, 0.26, '#ffe5a8', 0.13, '#846640');
      }
    for (let j = 0; j < 4; j++) {
      const x = join - 0.14 + j * 0.09;
      line([V(curb(-1.41)(x), sidewalk), V(curb(-0.89)(x), sidewalk)], '#dfba71', 0.89);
    }
    for (const x of [-17.7, -8.2, 6.94, 17.55, 26.29]) {
      const a = curb(-0.23),
        b = curb(-0.063);
      cap([a(x - 0.36), a(x + 0.36), b(x + 0.36), b(x - 0.36)], sidewalk + 0.01, '#1a2835', 0.36);
      for (let i = -3; i <= 3; i++)
        line(
          [V(a(x + i * 0.086), sidewalk + 0.016), V(b(x + i * 0.086), sidewalk + 0.016)],
          '#636d77',
          0.5
        );
    }
  }
  function bicycle(p, id) {
    const [x, y] = V(p, sidewalk),
      s = metres(p) / 18;
    const yellow = id % 3 === 0 || id === 11;
    const hue = id === 15 ? '#e66438' : yellow ? '#efb726' : '#11a1bd';
    const u = V(move(p, 1, 0.042 - 0.0366 * p[0]), sidewalk);
    local(
      x,
      y,
      s,
      () => {
        oval(0, -0.08, 15.4, 1.74, '#1020336b');
        for (const t of [-9.14, 9.14]) {
          const hub = [t, -5.54];
          oval(...hub, 5.38, 5.49, null, 1.48, ink);
          oval(...hub, 4.72, 4.82, null, 0.62, '#bcb491');
          for (let j = 0; j < 5; j++) {
            const a = j * PI * 0.2;
            const r = [4.79 * sin(a), 4.84 * cos(a)];
            line([sum(hub, r), sub(hub, r)], '#97958b', 0.42);
          }
          oval(...hub, 1.23, 1.24, hue, 0.41);
        }
        rod([-9.14, -5.54], [-3.67, -13], hue, 0.97, 0.42);
        rod([-3.67, -13], [-0.94, -5.11], hue, 1.31, 0.56);
        rod([-9.14, -5.54], [-0.94, -5.11], hue, 1.13, 0.42);
        rod([-0.94, -5.11], [6.01, -12.45], hue, 1.72, 0.48);
        rod([9.14, -5.54], [4.89, -17.83], hue, 1.08, 0.39);
        line(
          [
            [-4.38, -15.38],
            [-3.57, -12.98],
          ],
          ink,
          1.08
        );
        oval(-4.32, -15.16, 2.74, 0.77, ink);
        line(
          [
            [3.34, -17.47],
            [5.48, -18.26],
            [7.39, -18.12],
          ],
          ink,
          1.27
        );
        if (id !== 15) {
          poly(
            [
              [6.64, -16.09],
              [12.42, -16.09],
              [11.73, -12.36],
              [7.67, -12.36],
            ],
            '#2a3844',
            0.68
          );
          line(
            [
              [7.26, -14.3],
              [12, -14.3],
            ],
            '#867d73',
            0.55
          );
        } else
          line(
            [
              [-14, -12.1],
              [-5, -12.1],
              [-9, -5.4],
            ],
            ink,
            0.76
          );
        rod([-2.8, -5.19], [-4.77, -0.29], '#525862', 0.44, 0.26);
        oval(-0.94, -5.13, 1.61, 1.62, '#435254', 0.71);
        line(
          [
            [-0.92, -5.07],
            [0.44, -3.56],
            [1.53, -3.56],
          ],
          ink,
          0.83
        );
      },
      s,
      angle([x, y], u)
    );
  }
  const thresholdZ = (x) => 24.68 + 0.052 * x - 0.0107 * x * x;
  const gates = (d) => (x) => [x, thresholdZ(x) + d];
  function entrance() {
    const face = gates(0),
      finY = 4.52;
    const surface = gates(2.15),
      start = -10.53,
      end = 10.56;
    if (!fine) {
      span(face, start, end, 0, finY, '#9ebbbbaa', 1.2);
      deck(face, surface, start, end, finY, '#ad7d53');
      return;
    }
    const cuts = [-10.54, -8.43, -6.69, -3.47, -1.81, 1.81, 3.49, 6.68, 8.43, 10.51];
    for (let j = 0; j < cuts.length - 1; j++) {
      const a = cuts[j],
        b = cuts[j + 1],
        l = face(a),
        r = face(b);
      if (j === 2 || j === 4 || j === 6) {
        for (const i of [a - 0.19, b - 0.11]) {
          const q = face(i);
          panel(q, move(q, 0.27, 0), 0, finY, '#be8951', 0.97);
          upright(q, 0, finY, ink, 1.52);
          upright(move(q, 0.18, 0), 0.1, finY, '#ffe79f', 1.31);
        }
        deck(gates(-0.86), gates(0.83), a, b, 0.008, '#34494b', 0.69);
        span(face, a, b, 2.86, finY, '#243948a9', 0.67);
        span(face, a, b, 2.73, 3.04, '#765335', 0.65);
        rule(face, a, b, 2.81, cream, 1.15);
        oval(...V(face((a + b) * 0.5), 2.91), 2.16, 1.48, '#b9edc8', 0.51);
      } else {
        panel(l, r, 0, finY, '#47819648', 0.83);
        line([V(l, 0.07), V(r, finY)], '#fdf7df72', 1.29);
        for (let j of [0, 0.5, 1]) upright(lerpPt(l, r, j), 0, finY, ink, 1.12);
        rule(face, a, b, 1.07, '#937855', 2.78);
        span(face, a, b, 0.04, 0.21, '#725438', 0.56);
      }
    }
    for (let x of [-9.79, -2.84, 2.9, 9.82]) {
      const p = face(x);
      rod(V(p, 0), V(p, finY), '#a37a4f', 4, 1.04);
      line([move(V(p, 0), -0.72, 0), move(V(p, finY), -0.72, 0)], '#ffeec2', 0.91);
      const a = lerpPt(V(p, 0), V(p, finY), 0.78);
      line([a, V(surface(x - 0.53), finY)], ink, 1.29);
    }
    deck(face, surface, start, end, finY, '#75949996', 0.81);
    for (let j = 0; j <= 23; j++) {
      let x = mix(start, end, j / 23);
      line([V(face(x), finY), V(surface(x), finY)], ink, 1.32);
      if (j % 2) oval(...move(V(surface(x), finY), 0, 1.67), 1.97, 0.93, '#fff0b5', 0.6);
    }
    span(surface, start, end, finY - 0.46, finY + 0.05, '#3c3940', 0.88);
    rule(surface, start, end, finY - 0.36, '#ffcc74', 2.08);
    rule(surface, start, end, finY + 0.06, light, 0.88);
    const logoPoint = V(surface(0.32), finY + 0.06);
    oval(...logoPoint, 9.32, 9.09, '#273337', 1.37);
    mark(0, ...logoPoint, 10.72, '#ffcf7a');
  }
  function concourse() {
    const L = deckQueue('Inner foyer', 0);
    seeded(401945, () => {
      for (let row = 0; row < 5; row++) {
        for (let x = -15.6; x < 16.4; ) {
          const z = 13.22 + row * 2.2 + rand(-0.76, 0.72);
          const p = [x, z];
          if (distance(p, dais) > 11.24 && (abs(x) < 9.96 || z < 17.22)) {
            const key = int(114321, 116599);
            if (odds(0.2)) L.duet(p, pick(['pair', 'companions', 'family']), key, odds(0.62) ? 1 : -1);
            else passer(L, p, key, x < 0 ? 1 : -1, odds(0.24), { away: odds(0.67) });
          }
          x += rand(0.96, 2.74);
        }
      }
    });
    L.flush();
  }
  function lanternPost(p, y, h) {
    const s = metres(p);
    const [x, v] = V(p, y);
    local(x, v, s / 18, () => {
      oval(0, 0, 7.3, 2.44, '#0c162850');
      const top = -h * 18;
      rod([0, 0], [0, top], '#403d39', 2.22, 0.63);
      box(-2.56, -15, 5.26, 15, 0.77, '#313943', 0.91);
      for (let i of [-1, 1]) {
        const X = 7.36 * i,
          Y = top + 2.14;
        paint(trace([0, top + 16], [[X, top + 13.7, X, Y]]), null, 1.73);
        box(X - 2.4, Y - 8, 4.7, 9.1, 1.38, '#fff3bd', 1.17);
        box(X - 3.04, Y - 8.9, 5.91, 2.2, 0.71, ink);
        glow(X, Y - 3.7, 13.5, '#ffb959', 0.38);
      }
    });
  }
  function forecourt() {
    if (!fine) return;
    const plaza = deckQueue('Entrance apron', 0),
      pathway = deckQueue('Pavement', sidewalk);
    curbCrossing();
    const post = curb(-0.36)(crossing.signal);
    const sign = curb(-0.38)(crossing.roadSign);
    pathway.fixture(sign, 0.45, 0.46, 'street name', () => namePlate(sign));
    pathway.fixture(post, 0.68, 0.67, 'pedestrian signal', () => crossingPost(post));
    for (const x of [1.62, 5.74, 7.68, 24.83]) {
      const p = curb(-0.52)(x);
      pathway.fixture(p, 1.84, 0.61, 'parked bicycle', () => bicycle(p, round(x * 2)));
    }
    seeded(14147, () => {
      for (let x of [-27.7, -22.1, -8.85, 11.63, 18.27, 27.36, 35.61]) {
        const p = curb(-1.17)(x);
        const tall = abs(x) > 16.3 && abs(x) !== 22.1 && abs(x) !== 27.36;
        if (tall) {
          pathway.fixture(p, 1.78, 1.76, 'tree', () =>
            planter(
              p,
              sidewalk,
              0.83,
              0.55,
              floor(abs(x) * 720),
              x === 18.27 ? 3.48 : rand(4.18, 5.12),
              true
            )
          );
        } else {
          const l = curb(-0.59)(x);
          pathway.fixture(l, 0.55, 0.6, 'lamps', () => lanternPost(l, sidewalk, 4.31));
        }
      }
      for (let s of [-1, 1]) {
        const face = outer(s);
        for (let t of [0.075, 0.288, 0.675, 0.971]) {
          const q = move(face(t), 0, 1.04);
          if (q[1] > pavementZ(q[0]) - 6.4) continue;
          const fixture = t === 0.971 ? 'tree' : 'flower stand';
          plaza.fixture(q, 1.04, 1.04, fixture, () =>
            planter(q, 0, 0.51, 0.61, round(t * 610) + s * 113, t === 0.971 ? 3.2 : 0)
          );
        }
        const p = [s * 9.02, 27.46];
        plaza.fixture(p, 1.1, 1.12, 'planter', () =>
          planter(p, 0, 0.55, 0.61, round(5673 + s * 17), 2.37)
        );
      }
      plaza.duet([1.68, 27.27], 'family', 571, 1);
      plaza.duet([-5.26, 28.41], 'reunion', 3391, -1);
      plaza.duet([6.96, 26.22], 'pair', 2356, 1);
      plaza.visitor([-8.46, 27.86], 'pause', 91371, 1, {
        item: 'foldedUmbrella',
        bag: '#b93325',
        hat: '',
        cut: 'lob',
      });
      plaza.visitor([0.54, 29.37], 'pause', 8482, 1, {
        item: 'foldedUmbrella',
        cut: 'crop',
        slender: false,
        skirt: false,
      });
      sheltered(plaza, [7.01, 29.31], 196325, -1, 'clear', {
        back: false,
        shirt: '#d4412e',
        cut: 'long',
      });
      plaza.duet([-1.57, 29.86], 'selfie', 69069, 1);
      for (let j = 0; j < 3; j++)
        for (let x = -9.31; x < 10; ) {
          const p = [x, thresholdZ(x) + 0.57 + j * 1.91 + rand(-0.28, 0.43)];
          if (p[1] < pavementZ(x) - 5.9) {
            passer(plaza, p, int(196500, 202554), odds(0.51) ? 1 : -1, odds(0.14), { away: j === 0 });
          }
          x += rand(0.93, 2.34);
        }
      for (let s of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
          for (let t = 0.019; t < 0.998; ) {
            const p = move(outer(s)(t), 0, rand(0.8, 1.07) + k * 1.19);
            if (p[1] < pavementZ(p[0]) - 6.1) {
              const key = int(122300, 126565);
              // A couple stops at the dress. The two doorways and landing stay open.
              const byDoor = s < 0 ? t > 0.245 && t < 0.423 : t > 0.415 && t < 0.59;
              if (k === 0 && !byDoor && odds(0.54)) {
                const pose = pick(['look', 'idle', 'turn', 'pocket', 'observe']);
                if (s < 0 && t < 0.205 && t > 0.053) plaza.duet(p, 'trace', key, 1);
                else
                  passer(plaza, p, key, s, true, {
                    away: true,
                    style: { back: true, lookOver: odds(0.08), tilt: 0.03, windowView: true },
                    mode: pose,
                  });
              } else passer(plaza, p, key, odds(0.34) ? -s : s, false, { away: k === 1 });
            }
            t += rand(0.057, 0.128);
          }
        }
      }
      pathway.duet(curb(-2.48)(-3.64), 'pram', 6339, 1);
      pathway.duet(curb(-1.73)(4.11), 'shared', 81278, 1);
      pathway.visitor(curb(-0.93)(-6.49), 'wave', 105093, -1, {
        shirt: '#c32e26',
        cut: 'pony',
        slender: true,
        style: 'coat',
        skirt: true,
        bag: '#efb23a',
        mark: 'ORIEL',
      });
      pathway.visitor(curb(-1.43)(-7.84), 'roll', 88477, -1, {
        shirt: '#ffdfaf',
        bag: '#247481',
        hat: '',
        cut: 'wave',
        slender: false,
        skirt: false,
      });
      pathway.visitor(curb(-1.41)(12.26), 'shuffle', 5119, 1, {
        hair: '#d5bf9f',
        shirt: '#2c4558',
        age: true,
        style: 'jacket',
        skirt: false,
      });
      sheltered(pathway, curb(-1.41)(-21.47), 617580, 1, '#edab2f');
      sheltered(pathway, curb(-2.15)(-9.48), 394115, -1, '#b6302b', { back: true });
      sheltered(pathway, curb(-2.19)(9.16), 120098, -1, '#c43825', {
        back: true,
        style: 'jacket',
        slender: false,
      });
      sheltered(pathway, curb(-1.64)(19.08), 114521, 1, '#f2dcb1', { back: false });
      sheltered(pathway, curb(-2.12)(29.24), 873800, -1, '#38668c');
      pathway.duet(curb(-2.06)(15.41), 'companions', 21835, -1);
      for (let k = 0; k < 2; k++) {
        for (let x = -37; x < 40; ) {
          const p = curb(-2.47 + 1.63 * k + rand(-0.23, 0.29))(x);
          const clearSight = abs(x + 19.64) < 1.16 || abs(x + 15.29) < 0.59;
          if (clearSight) {
            x += 1.37;
            continue;
          }
          if (k === 0 && odds(0.11)) pathway.duet(p, pick(['family', 'pair']), int(22040, 24500), -1);
          else
            passer(pathway, p, int(126591, 172964), k === 1 ? 1 : -1, odds(0.14), { away: odds(0.31) });
          x += rand(1.02, 2.72);
        }
      }
      // The leading foot lands on the next tread. Project its position
      // relative to the supporting foot before solving the bent knee.
      const stairUsers = [
        [-20.51, 3, -1],
        [-17.94, 3, 1],
        [-15.88, 1, -1],
        [-11.74, 3, -1],
        [-6.78, 3, -1],
        [-3.33, 1, 1],
        [2.24, 1, 1],
        [5.91, 2, -1],
        [12.96, 2, 1],
        [16.73, 1, 1],
        [20.16, 2, -1],
        [28.49, 2, -1],
        [32.02, 3, 1],
      ];
      for (const [x, step, dir] of stairUsers) {
        const z = stepStart + (0.5 + step) * 0.61;
        const p = curb(z)(x),
          upper = curb(z - 0.61)(x + (dir > 0 ? 0.27 : 0.204)),
          H = -step * 0.145;
        const id = int(90200, 93200);
        const size = heightHuman(p, 1.73 * lookbook(id).height);
        const delta = sub(V(upper, H + 0.145), V(p, H));
        pathway.visitor(
          p,
          dir > 0 ? 'upstairs' : 'downstairs',
          id,
          dir,
          {
            higherFoot: [(delta[0] * 100 * dir) / size - 3, (delta[1] * 100) / size],
            back: dir > 0,
            lookOver: odds(0.13),
            item: odds(0.53) ? 'bag' : null,
            hat: '',
            mark: pick(shoppingMarks),
          },
          { base: H }
        );
      }
      for (let x = -32; x < 36; x += 1.48) {
        if (
          [-22.1, -8.85, 11.63, 27.36].some((u) => abs(x - u) < 0.92) ||
          abs(x - 5) < 4.6 ||
          abs(x + 12.4) < 2.77 ||
          abs(x - crossing.signal) < 1.07 ||
          abs(x - crossing.roadSign) < 1.11
        )
          continue;
        const q = curb(-0.3)(x);
        pathway.fixture(q, 0.34, 0.34, 'bollard', () => {
          ellipse(...q, sidewalk, 0.18, 0.18, '#192334', 0.53);
          const [px, py] = V(q, sidewalk),
            k = metres(q) * 0.74;
          box(px - 1.54, py - k, 3.12, k, 1.27, '#3c4852', 0.83);
          rect(px - 1.39, py - k + 2.41, 2.85, 2.08, '#f2dd95');
        });
      }
    });
    plaza.flush();
    rampCrossing();
    pathway.flush();
  }
  function roofGarden(r, a, b, h) {
    const side = Math.sign(a),
      edge = cylinder(r - 0.08),
      inside = cylinder(r - 2.98);
    const n = ceil(abs(a - b) * r);
    const curve = cylinder(r - 1.37);
    seeded(round(r * 148) + side * 863, () => {
      for (let i = 0; i < n; i++) {
        const t = mix(a, b, i / n);
        line([V(edge(t), h), V(inside(t), h)], '#212739', 0.58);
      }
      for (let j = 1; j < n - 1; j++) {
        const t = mix(a, b, j / n);
        const p = curve(t);
        if (j % 6 === 1) {
          planter(p, h, 0.54, 0.43, j * 236 + round(r) * 85 + side * 413, rand(1.66, 2.56), true);
        } else if (j % 6 === 4) {
          const pos = V(p, h);
          const m = metres(p);
          rod(pos, move(pos, 0, -m * 0.78), '#675343', 1.53, 0.61);
          const t = move(pos, 0, -m * 0.93);
          box(t[0] - 1.68, t[1] - 2.66, 3.36, 5.32, 0.37, '#fff7be', 0.84);
          glow(...t, 10.2, '#ffd47e', 0.73);
        }
      }
      const f = cylinder(r - 0.48);
      span(edge, a, b, h, h + 0.31, '#334453', 0.61, ink, 0.012);
      rule(edge, a, b, h + 0.29, '#bc9057', 0.6, 0.011);
      for (let i = 0; i < n * 11; i++) {
        const t = mix(a, b, rand(0.021, 0.985)),
          p = V(f(t), h + rand(0.3, 0.69));
        oval(
          ...p,
          rand(1.41, 3.31),
          rand(1.63, 5.22),
          pick(['#1f3537', '#183f34', '#356353', '#315943', '#87934f']),
          0.38,
          ink,
          rand(-1.1, 1.18)
        );
        if (odds(0.14))
          oval(...move(p, -0.5, -1.28), 0.91, 1.1, pick(['#fee387', '#e6d9aa', '#f45e36']));
      }
      balustrade(edge, a, b, h, { height: 1.04, gap: 1.32 });
      balustrade(between(inside(a), edge(a)), 0, 1, h, { height: 1.04 });
    });
  }
  // A low, ribbed glass roof. Panes are painted back-to-front. Meridians
  // terminate on a real compression ring rather than a common screen point.
  const domeBase = 46.65,
    domeR = 21.82;
  function roofPoint(a, v) {
    const e = domeR * cos(v);
    return [e * sin(a), -0.75 + e * 0.89 * cos(a), domeBase + 11.51 * sin(v)];
  }
  function crown() {
    // Successive set-backs of the crown. The centre of each ring is
    // removed only as far as the cut, leaving the steel soffit visible.
    const backing = cylinder(32.01);
    const A = -1.16,
      B = 1.607;
    const edge = (t) => V(backing(t), 36.52 + 8.92 * max(0, cos((t - 0.136) * 1.32)));
    const outerLine = points(A, B, edge, 0.023);
    const innerLine = arc(cylinder(23.97), A, B, 45.49, 0.023);
    ribbon(outerLine, innerLine, '#182437', 1.2);
    for (let h = 0; h < 2; h++)
      line(
        outerLine.map((p) => move(p, 0, 2.2 * h)),
        h ? '#e2b56c' : ink,
        h ? 1.1 : 2.2
      );
    for (let i = 0; i < 67; i++) {
      const t = mix(A, B, i / 67);
      line([edge(t), V(cylinder(24)(t), 45.6)], '#716755', 0.89);
      if (i % 3 === 1) oval(...move(edge(t), 0, -5), 1.33, 0.71, '#fff0ad', 0.37);
    }
    function ring(r, a, b, y, h, c) {
      const f = cylinder(r),
        n = ceil((abs(b - a) * r) / 0.413);
      const depth = r > 30 ? 3.63 : r > 25 ? 4.17 : 2.31;
      deck(f, cylinder(r - depth), a, b, h, '#3d4960', 0.9, 0.012);
      span(f, a, b, y, h, c, 0.94, ink, 0.022);
      if (fine)
        for (let j = 0; j < n; j++) {
          const l = mix(a, b, j / n),
            u = mix(a, b, (j + 1) / n);
          panel(
            f(l),
            f(u),
            y + 0.21,
            h - y - 0.52,
            pick(['#be925e', '#f1ce8b', '#aa7446', '#fff1bc']),
            0.43
          );
          upright(f(l), y + 0.23, h - 0.14, '#352534', 0.68);
        }
      rule(f, a, b, y, '#142031', 2.37, 0.028);
      rule(f, a, b, y + 0.1, '#ffdd97', 1.5, 0.028);
      rule(f, a, b, h, '#101c2e', 2.35, 0.028);
      rule(f, a, b, h - 0.19, '#fff1cb', 0.86, 0.028);
      if (!mass) endOfRing(r, a, y, h, min(2.42, depth));
    }
    for (let s of [-1, 1]) {
      const stop = s === -1 ? A : B;
      ring(32.01, mass ? 0 : returnAngle(5, s).from, stop, 36.6, 40.07, '#9f764d');
      ring(28.43, mass ? 0 : s === -1 ? -0.618 : 0.951, stop, 40.07, 43.33, '#c8985f');
    }
    ring(24.41, -1.244, 1.678, 43.33, 45.53, '#c0905c');
    ellipse(0, 0, 45.54, 24.15, 21.48, '#3a4750', 1.53);
    for (const [r, h, c] of [
      [24.22, 45.12, '#78523c'],
      [23.89, 45.44, '#fce198'],
      [23.57, 45.67, '#1c2934'],
      [22.61, 46.26, '#ad7e52'],
      [22.38, 46.51, '#ffe6a9'],
    ]) {
      span(cylinder(r), -1.22, 1.658, h, h + 0.26, c, 0.78, ink, 0.026);
    }
    const P0 = (a, v) => P(...roofPoint(a, v));
    const count = 80,
      rows = 13,
      panes = [];
    for (let i = 0; i < count; i++) {
      const a = (TAU * i) / count,
        b = a + TAU / count;
      for (let j = 0; j < rows; j++) {
        const v = (j * 1.444) / rows,
          q = ((j + 1) * 1.444) / rows;
        const [x, z, y] = roofPoint((a + b) * 0.5, (v + q) * 0.5);
        const depth = axial(x, z)[1] + 0.2 * y;
        panes.push({ i, j, a, b, v, q, depth });
      }
    }
    panes.sort((a, b) => a.depth - b.depth);
    const glass = ['#24455d', '#20415a', '#315771', '#345970', '#284964'];
    for (const { i, j, a, b, v, q } of panes) {
      const mid = (a + b) * 0.5;
      const horizon = cos(mid - 0.34) * 0.64 + 0.18 * cos(mid * 5 + v) + 0.27 * sin(mid * 3 + 0.14);
      const across = sin(mid - 0.25);
      const grazesTower = abs(across) > 0.31 && abs(across) < 0.93;
      const baseColour = horizon < -0.06 ? pick(['#132842', '#203145', '#1a3148']) : pick(glass);
      let fill = shade(baseColour, -0.035 * abs(j - 4));
      const halo = 2.1 + 1.46 * horizon + 0.84 * sin(8 * mid);
      if (j < halo) fill = pick(['#657483', '#676568', '#496372', '#997b5c', '#ae875f']);
      if (j === 0 && horizon > 0.04) fill = pick(['#fed18c', '#efaa4d', '#e8ba75', '#ffe389']);
      if (grazesTower && j > 1) fill = shade(fill, -0.14);
      const p = P0(a, v),
        r = P0(b, v),
        s = P0(b, q),
        t = P0(a, q);
      const cell = [p, r, s, t];
      poly(cell, mass || section ? '#465b67' : fill, 1.12, ink);
      if (fine) {
        const pt = (u, h) => lerpPt(lerpPt(p, r, u), lerpPt(t, s, u), h);
        // The two towers break into small, curved bands in the glass.
        // Reflections grow shorter and dimmer as the panes turn skyward.
        if (j < 10 && cos(mid) > 0.02) {
          const warm = pick(['#f0c47e', '#ffba58', '#fff5b0', '#e89d51', '#ffd181']);
          const dark = pick(['#041b32', '#142036', '#244458']);
          const reflected = sin(mid * 18 + v * 7.4) + 0.32 * cos(mid * 8);
          for (let row = 0; row < 3; row++) {
            const y0 = row / 3;
            const high = (row + 1) / 3;
            const hot = j < halo + 1 && horizon > 0.06;
            const lit = hot || (grazesTower && reflected > -0.92);
            for (let col = 0; col < 4; col++) {
              const x0 = col / 4;
              const x1 = x0 + rand(0.135, 0.222);
              const y = y0 + rand(0.053, 0.09);
              const d = abs(across) * 0.062;
              const lightOn = lit && odds(hot ? (j === 0 ? 0.91 : 0.67) : 0.33);
              const density = lightOn ? (hot ? 0.81 : 0.56) : 0.41;
              const colour = lightOn ? warm : dark;
              alpha(density * rand(0.56, 1), () =>
                poly([pt(x0, y), pt(x1, y + d), pt(x1, high - 0.07 + d), pt(x0, high - 0.07)], colour)
              );
              if (lightOn && odds(0.57)) line([pt(x0, y), pt(x1, y + d)], '#ffe196', 0.58);
            }
            if (lit) line([pt(0, high - 0.05), pt(1, high - 0.05)], '#06132590', 0.56);
          }
        }
        if (j < 9) {
          line([pt(0.5, 0), pt(0.5, 1)], '#06142a', 0.69);
          line([pt(0, 0.54), pt(1, 0.54)], '#102235a3', 0.61);
        }
        if ((i + 1) % 10 === 0 || odds(0.24)) line([pt(0.11, 0.01), pt(0.12, 0.98)], '#bcd9dd88', 0.74);
        if (j < 6 && odds(0.39)) {
          const x0 = rand(0.065, 0.79),
            y0 = rand(0.08, 0.7);
          line([pt(x0, y0), pt(x0 + 0.008, y0 + 0.17)], '#fff5c19c', 0.76);
        }
      }
      if (i % 4 === 0) {
        line([p, t], ink, 2.39);
        line([move(p, 0.58, 0), move(t, 0.58, 0)], '#7b8b91', 0.72);
      }
      if (j % 3 === 0) line([p, r], ink, 1.39);
    }
    for (let i = 0; i < 3; i++) {
      const r = 3.08 - i * 1.06;
      ellipse(0, -0.75, 58.021 + i * 0.174, r, r * 0.89, ['#102336', '#647a85', '#d9b379'][i], 1.26);
    }
    rule(cylinder(22.02, -0.75), -1.331, 1.721, domeBase, '#0c1827', 2.28, 0.02);
    if (fine)
      for (const s of [-1, 1]) {
        const stop = s < 0 ? A : B;
        roofGarden(28.43, s < 0 ? -0.618 : 0.951, stop, 43.33);
        roofGarden(32.01, returnAngle(5, s).from, stop, 40.07);
      }
  }
  // A common stroke field keeps coincident edges together. All lengths
  // are measured on paper, so a larger export gains detail, not bigger noise.
  function printPass() {
    const roughness = 1.24,
      body = 1.05,
      chroma = 0.134;
    if (W < 32 || H < 32) return;
    const s = scale;
    const w = 1203,
      h = 1603,
      n = w * h;
    const ax = new Float32Array(n),
      ay = new Float32Array(n);
    const tint = new Float32Array(n);
    setSeed(493056);
    const layer = (dx, dy, ampX, ampY, ampLight) => {
      const cols = Math.ceil(w / dx) + 1,
        rows = Math.ceil(h / dy) + 1;
      ampX *= roughness;
      ampY *= roughness;
      const values = Float32Array.from({ length: cols * rows * 3 }, () => rand(-1, 1));
      for (let y = 0; y < h; y++) {
        const j = floor(y / dy);
        let q = y / dy - j;
        q *= q * (3 - 2 * q);
        for (let x = 0; x < w; x++) {
          const i = floor(x / dx);
          let u = x / dx - i;
          u *= u * (3 - 2 * u);
          const k = (j * cols + i) * 3,
            next = k + 3 * cols,
            at = y * w + x;
          const a = (1 - u) * (1 - q),
            b = u * (1 - q),
            c = (1 - u) * q,
            d = u * q;
          ax[at] +=
            ampX * (a * values[k] + b * values[k + 3] + c * values[next] + d * values[next + 3]);
          ay[at] +=
            ampY *
            (a * values[k + 1] + b * values[k + 4] + c * values[next + 1] + d * values[next + 4]);
          tint[at] +=
            ampLight *
            (a * values[k + 2] + b * values[k + 5] + c * values[next + 2] + d * values[next + 5]);
        }
      }
    };
    layer(183, 133, 2.06, 1.98, 3.26);
    layer(76, 59, 0.96, 0.89, 2.19);
    layer(23, 31, 0.47, 0.45, 1.24);
    layer(6.6, 7.7, 0.29, 0.28, 1.03);
    layer(1.764, 1.806, 0.11, 0.13, 3.21);
    const src = g.getImageData(0, 0, W, H).data;
    const dst = g.createImageData(W, H),
      out = dst.data;
    const step = 4 * W;
    const red = 0,
      green = 1,
      blue = 2;
    for (let y = 0; y < H; y++) {
      const ty = (y + oy) / s,
        j = floor(ty),
        v = ty - j;
      const row = j * w;
      for (let x = 0, t = y * step; x < W; x++, t += 4) {
        const tx = (x + ox) / s,
          i = floor(tx),
          u = tx - i,
          p = row + i;
        const a = (1 - u) * (1 - v),
          b = u * (1 - v),
          c = (1 - u) * v,
          d = u * v;
        const X = x + s * (ax[p] * a + ax[p + 1] * b + ax[p + w] * c + ax[p + w + 1] * d);
        const Y = y + s * (ay[p] * a + ay[p + 1] * b + ay[p + w] * c + ay[p + w + 1] * d);
        const i0 = max(0, min(W - 2, floor(X))),
          j0 = max(0, min(H - 2, floor(Y)));
        const off = 4 * i0 + step * j0;
        const x1 = bound(X - i0),
          y1 = bound(Y - j0);
        const ul = (1 - x1) * (1 - y1),
          ur = x1 * (1 - y1),
          bl = (1 - x1) * y1,
          br = x1 * y1;
        // The grain uses sheet coordinates, so zooming into a tile
        // reproduces the same ink as viewing that part of the print.
        let grain = Math.imul(floor(x + ox), 77071) ^ Math.imul(floor(y + oy), 3158831);
        grain = Math.imul(grain ^ (grain >>> 15), 0x45d9f3b) >>> 0;
        const value =
          tint[p] * a +
          tint[p + 1] * b +
          tint[p + w] * c +
          tint[p + w + 1] * d +
          ((grain >>> 24) - 128) * 0.033;
        const sample = (channel) => {
          const m = off + channel;
          return src[m] * ul + src[m + 4] * ur + src[m + step] * bl + src[m + step + 4] * br;
        };
        const R = sample(red),
          G = sample(green),
          B = sample(blue);
        const grey = R * 0.26 + G * 0.61 + B * 0.13;
        const ink = value - 5.13 - grey * chroma;
        out[t] = R * (body + chroma) + ink + 2.71;
        out[t + 1] = G * (body + chroma) + ink + 0.41;
        out[t + 2] = B * (body + chroma) + ink + 1.26;
        out[t + 3] = 255;
      }
    }
    g.putImageData(dst, 0, 0);
  }
  // Restore the missing front in the massing study. The high roofs of
  // the two shops stay clear of the set-back front of the rotunda.
  function outerStudy() {
    const body = (level) => (u) => {
      const p = cylinder(32.01)(u);
      const inset = [3.55, 4.13, 8.38, 8.82, 9.16, 9.62][level];
      return move(p, 0, -inset * max(0, cos(u * 1.47)));
    };
    for (let i = 0; i < 6; i++) {
      const f = body(i),
        top = floorY[i + 1],
        base = floorY[i];
      const a = -1.16,
        b = 1.607;
      const surface = wash(
        114,
        0,
        1131,
        0,
        '#445772',
        '#bba782',
        '#ffe9ba',
        '#dfb979',
        '#8b745a',
        '#3a475c'
      );
      const skin = wash(79, 0, 1096, 0, '#26344c', '#4b626c', '#858a84', '#657885', '#2e435d');
      const bottom = i === 0 ? 4.38 : base + 0.18;
      if (i > 0) deck(body(i - 1), f, a, b, base, '#515969', 0.99, 0.018);
      span(f, a, b, base, top, skin, 1.14, ink, 0.017);
      span(f, a, b, bottom, top - 0.81, surface, 0.68, ink, 0.018);
      if (i > 0) rule(f, a, b, base + 0.13, '#f2c077', 1.44, 0.023);
      rule(f, a, b, top - 0.82, '#ffda89', 1.31, 0.025);
      for (let t = a; t < b; t += 0.023) {
        upright(f(t), bottom, top - 0.89, '#332638ae', 0.74);
        upright(f(t + 0.006), bottom, top - 0.89, '#fff2c9b3', 0.72);
      }
    }
    const f = body(5);
    deck(f, cylinder(32.01), -1.16, 1.607, 36.6, '#4a5361', 0.88, 0.014);
  }
  function eveningLight() {
    const edge = g.createRadialGradient(565, 904, 330, 569, 888, 1066);
    edge.addColorStop(0, '#1c1d3500');
    edge.addColorStop(0.69, '#091c3934');
    edge.addColorStop(1, '#0e1c3d73');
    rect(0, 0, 1200, 1600, edge);
    g.save();
    g.globalCompositeOperation = 'screen';
    glow(538, 1091, 143, '#ffb450', 0.12);
    glow(707, 970, 109, '#98c8ff', 0.081);
    glow(781, 387, 231, '#ffb951', 0.126);
    glow(268, 1159, 184, '#e68729', 0.139);
    glow(926, 1268, 184, '#63b498', 0.086);
    glow(813, 1020, 156, '#fb7827', 0.12);
    g.restore();
  }
  function mall() {
    background();
    towers();
    paving();
    streetCorner();
    if (mass) outerStudy();
    else {
      salonGround();
      rotunda();
      concert();
      concourse();
      skin();
      hangingMusic();
    }
    crown();
    if (!mass) for (const s of [-1, 1]) linkTerrace(s);
    entrance();
    wings();
    forecourt();
    streets();
    overpass();
    if (fine) alpha(0.58, eveningLight);
  }
  g.save();
  g.translate(-ox, -oy);
  g.scale(scale, scale);
  g.lineJoin = g.lineCap = 'round';
  if (stage === 'portrait' && tile?.subject) {
    const { type, id, dir, color, wordmark, area } = tile.subject;
    const size = type === 'shoulders' || type === 'balloon' || type === 'shared' ? 573 : 682;
    line(
      [
        [114, 816],
        [1086, 816],
      ],
      '#bab3a2',
      2.36
    );
    groupAt(type, 600, 815, size, id, dir, color, wordmark, area);
  } else if (stage === 'cast') portraitSheet();
  else if (stage === 'meet') meetings();
  else mall();
  g.restore();
  if (stage === 'finished' || stage === 'rooms') printPass();
  audit.footprints = footprints;
  return audit;
}
