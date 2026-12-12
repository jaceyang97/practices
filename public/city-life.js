// Drawing tools for the two Chinese panels of How life looks now.
// All dimensions are in a 900 x 1200 drawing. Local y = 0 is street or floor level.
function streetLife(g, seed, winter = false) {
  randomSeed(seed);
  g.scale(g.canvas.width / 900, g.canvas.height / 1200);
  g.lineJoin = 'round';
  g.lineCap = 'round';
  const ink = '#101928';
  const r = random;
  const pick = (values) => values[Math.floor(r(values.length))];
  const pop = ['#cc3027', '#f4ac20', '#207f91', '#235283', '#df6c36', '#5f8a69', '#f5e1af'];
  const coats = [
    '#152334',
    '#b62225',
    '#d28128',
    '#e7d0a1',
    '#104979',
    '#236469',
    '#1c2a44',
    '#354353',
    '#937667',
    '#23518a',
    '#1f353a',
    '#384b5e',
    '#947054',
    '#8e252e',
  ];
  const ivory = '#ffefd2';
  const shirts = [...coats, ivory, '#d5e5da', '#708e80', '#32679e', '#eb5035', '#f6cd28'];
  const complexions = ['#e4a475', '#fbc793', '#dc9662', '#c17b50', '#f5bd83', '#f4c290'];
  const hair = ['#232029', '#171c26', '#0e1a24', '#49332d', '#201e22', '#714531'];

  function rect(x, y, w, h, fill, edge = 0) {
    g.fillStyle = fill;
    g.fillRect(x, y, w, h);
    if (edge) {
      g.lineWidth = edge;
      g.strokeStyle = ink;
      g.strokeRect(x, y, w, h);
    }
  }
  function trace(points, closed = false) {
    g.beginPath();
    g.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
    if (closed) g.closePath();
  }
  function line(points, color = ink, weight = 0.52) {
    trace(points);
    g.strokeStyle = color;
    g.lineWidth = weight;
    g.stroke();
  }
  function fillStroke(fill, edge) {
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (edge) {
      g.strokeStyle = ink;
      g.lineWidth = edge;
      g.stroke();
    }
  }
  function poly(points, fill, edge = 0.55) {
    trace(points, true);
    fillStroke(fill, edge);
  }
  function oval(x, y, rx, ry, fill, edge = 0, angle = 0) {
    g.beginPath();
    g.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    fillStroke(fill, edge);
  }
  function at(x, y, scale, draw, slope = 0) {
    g.save();
    g.transform(scale, slope * scale, 0, scale, x, y);
    draw();
    g.restore();
  }
  function wash(y1, y2, stops) {
    const gradient = g.createLinearGradient(0, y1, 0, y2);
    for (const [y, color] of stops) gradient.addColorStop(y, color);
    return gradient;
  }
  function halo(x, y, radius, color) {
    const light = g.createRadialGradient(x, y, 0.01, x, y, radius);
    light.addColorStop(0, color + '95');
    light.addColorStop(1, color + '00');
    oval(x, y, radius, radius, light);
  }
  function lettering(words, x, y, size, color, vertical = false) {
    g.save();
    g.font = 'bold ' + size + 'px "Noto Serif SC","Songti SC","STSong","SimSun",serif';
    g.fillStyle = color;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const spacing = size * 1.13;
    [...words].forEach((ch, i) => {
      const off = (i - (words.length - 1) / 2) * spacing;
      g.fillText(ch, x + (vertical ? 0 : off), y + (vertical ? off : 0));
    });
    g.restore();
  }
  function lantern(x, y, s) {
    at(x, y, s, () => {
      line([0, -11, 0, -6]);
      halo(0, 0, 10, '#ff7824');
      oval(0, 0, 5, 5.7, '#e7281e', 0.58);
      oval(-0.3, 0, 3, 5.44, '#f94818', 0.32);
      oval(-0.7, -0.3, 1.15, 4.75, '#ff8138');
      for (const v of [-6.3, 5.2]) rect(-2.4, v, 4.8, 1.3, '#eeb83c', 0.46);
      line([0, 6.4, 0, 9.6], '#ffac30', 0.74);
      line([-0.64, 8.5, -0.75, 11], '#b72222', 0.6);
      line([0.66, 8.5, 0.65, 11.1], '#b72222', 0.6);
    });
  }

  // The arm can be raised to a cup, resting on a table, swinging by a coat,
  // or reaching for a handlebar. The face and torso turn independently.
  function person(x, y, s, face = 1, pose = 'walk') {
    const sitting = pose === 'sit',
      cycling = pose === 'cycle',
      outside = pose === 'walk' || cycling;
    const coat = outside && winter;
    const skin = pick(complexions),
      dark = pick(hair),
      top = pick(coat ? coats : shirts);
    const legs = pick(['#263349', '#345979', '#293038', '#625457', '#354450', '#4e504b']);
    const tilt = cycling ? 3.7 : sitting ? r(-1.2, 3) : r(-0.9, 1.4);
    const stride = pose === 'walk' ? r(0.2, 4.4) : r(0.3, 1.6);
    const hip = sitting ? -8.5 : cycling ? -11 : -11.5;
    g.save();
    g.translate(x, y);
    g.scale(s * face, s);
    if (sitting) {
      line([-3.6, 0, -3.2, -7, 2.2, -7, 3.6, 0], ink, 0.83);
      poly([-5.4, -15, -4, -15, -3, -8, 3, -8, 3, -6.8, -4, -6.8], pick(pop));
    }
    for (const side of [-1, 1]) {
      const knee = sitting ? 5 + side : cycling ? 4 : side * (stride * 0.54 + 1);
      const foot = sitting ? 3.8 + side * 2.3 : cycling ? 3 + side * 2 : side * (stride + 0.9);
      const heel = cycling ? -3 + side * 2 : -0.76;
      const kneeh = sitting ? -7 : cycling ? -8 - side * 1.7 : -6.3;
      const leg = [side * 1.2, hip, knee, kneeh, foot, heel];
      line(leg, ink, 2.8);
      line(leg, legs, 1.97);
      oval(foot + 0.75, heel, 1.9, 0.72, ink);
    }
    if (!sitting && !cycling && r() < 0.13) poly([-2.8, hip, 2.6, hip, 4.3, -4, -4.8, -4], top, 0.5);
    g.translate(0, hip);
    const hem = coat ? 2 : 0.6;
    const breadth = coat ? 3.6 : 3;
    const back = r() < 0.19;
    const gesture = r();
    const handX = cycling ? 10 : sitting ? r(6.5, 9.5) : gesture < 0.22 ? 4.4 : r(-1.3, 5.7);
    const handY = cycling ? -4 : sitting ? (gesture < 0.18 ? -9 : -1.28) : gesture < 0.22 ? -8 : r(-2.2, 2.6);
    const sleeve = [tilt - 0.9, -7.6, tilt + r(-1.8, 1.6), -3.45, handX, handY];
    if (!back) line([tilt + 1.9, -7.9, tilt + 4, -4.8, handX + 1.8, handY - 0.36], ink, 1.75);
    poly(
      [
        -breadth,
        hem,
        -breadth + 0.14 * tilt,
        -4.5,
        tilt - 2.8,
        -8.2,
        tilt - 0.7,
        -9.8,
        tilt + 2,
        -9.1,
        tilt + breadth,
        -5.6,
        breadth - 0.2,
        hem,
      ],
      top,
      0.52,
    );
    if (coat && r() < 0.56) {
      const scarf = pick(pop);
      line([tilt - 2.5, -8.6, tilt + 2.2, -8, 1.85, -3], ink, 1.87);
      line([tilt - 2.5, -8.6, tilt + 2.2, -8, 1.85, -3], scarf, 1.29);
    } else if (r() < 0.24) {
      poly([tilt - 0.55, -9.35, tilt + 1.88, -8.8, tilt + 1, -6], ivory, 0.25);
      line([tilt + 1, -6, 1.3, -2], ink, 0.49);
    }
    g.save();
    g.translate(tilt + 0.66, -12.1);
    g.rotate(tilt * 0.09 + r(-0.12, 0.15));
    rect(-1.2, 1.14, 1.85, 1.67, skin, 0.28);
    poly(
      [
        -1.97, -1.1, -0.4, -2.53, 1.65, -1.76, 1.83, -0.32, 2.53, 0.41, 2, 0.66, 1.32, 2.02, 0.3, 2.46, -1.7,
        1.1,
      ],
      skin,
      0.4,
    );
    poly(
      [
        -2.34, -0.14, -2.2, -1.87, -0.48, -2.94, 1.43, -2.41, 2.13, -1.32, 0.45, -1.41, -0.68, 0.1, -1.33, 0.04,
        -1.15, 1.6, -2, 1.19,
      ],
      dark,
      0.32,
    );
    if (back) oval(-0.31, -0.08, 2.28, 2.4, dark);
    else oval(1.2, -0.3, 0.21, 0.23, ink);
    const cut = r();
    if (coat && cut < 0.32) {
      oval(-0.14, -1.86, 2.45, 1.56, pick(pop), 0.45);
      rect(-2.7, -1.75, 5.15, 1.1, top, 0.33);
    } else if (cut < 0.24) oval(-1.94, 1.56, 1.49, 2.91, dark, 0.18, 0.14);
    else if (cut < 0.39) oval(-2, -2.55, 1.46, 1.4, dark, 0.27);
    else if (cut < 0.5) line([-0.9, -0.6, 2.04, -0.59, 1.91, 0.18, 1, 0.19], ink, 0.31);
    g.restore();
    line(sleeve, ink, coat ? 2.84 : 2.28);
    line(sleeve, top, coat ? 1.94 : 1.43);
    oval(handX, handY, 1.03, 0.83, skin, 0.26);
    if (sitting && handY < -5) rect(handX - 0.8, handY - 1.5, 2.1, 1.61, ivory, 0.31);
    if (pose === 'walk' && r() < 0.26) {
      line([tilt + 1.63, -8.5, -2.97, 0.7], ink, 0.82);
      rect(-4.4, -1, 4.66, 4.68, pick(pop), 0.58);
    }
    g.restore();
  }

  function crowd(x, y, w, s, spacing = 7, pose = 'walk') {
    for (let u = x + 3 * s; u < x + w - 3 * s; u += r(0.72, 1.33) * spacing * s)
      person(u, y - r(0, 2) * s, s * r(0.8, 1.05), pick([-1, 1]), pose);
  }
  function bicycle(x, y, s, direction, rider = true) {
    g.save();
    g.translate(x, y);
    g.scale(s * direction, s);
    for (const u of [-8.2, 8.2]) {
      oval(u, -4.9, 4.62, 4.62, null, 0.96);
      line([u - 2.78, -7.69, u + 2.7, -2.2], ink, 0.24);
      line([u + 2.3, -8.45, u - 2.3, -1.3], ink, 0.24);
      oval(u, -4.9, 0.66, 0.66, ink);
    }
    const frame = [-8.2, -4.9, -2, -10, 1, -4.85, 5.64, -10.22, 8.2, -4.9, 5.23, -12.5, 7.33, -13];
    line(frame, ink, 1.45);
    line(frame, pick(['#edb51f', '#42b7bb', '#e8803c']), 0.79);
    line([-8.2, -4.9, 1, -4.85, -2, -10, -3.8, -10.55, -1, -10.55], ink, 0.8);
    poly([6.3, -13.94, 12, -14.53, 11, -10.6, 7.4, -10.25], '#53636b', 0.64);
    if (rider) person(-1.9, 0.23, 0.97, 1, 'cycle');
    g.restore();
  }
  function rail(x, y, w, height, pitch = 7) {
    line([x, y - height, x + w, y - height], ink, 0.86);
    line([x, y - height * 0.67, x + w, y - height * 0.67], '#36343b', 0.47);
    for (let u = 0; u <= w; u += pitch) line([x + u, y - height, x + u, y], ink, 0.58);
  }
  function pot(x, y, s) {
    for (let j = 0; j < 13; j++) {
      const dx = r(-0.35, 0.35) * s,
        dy = -r(0.37, 0.93) * s;
      line([x, y - s * 0.2, x + dx, y + dy], '#263b35', 0.49);
      oval(
        x + dx,
        y + dy,
        s * 0.077,
        s * 0.22,
        pick(['#153d35', '#426d45', '#66914c', '#457552']),
        0.28,
        (dx * 2.4) / s,
      );
    }
    poly(
      [x - s * 0.19, y - s * 0.29, x + s * 0.19, y - s * 0.29, x + s * 0.13, y, x - s * 0.13, y],
      '#c87347',
      0.57,
    );
  }
  function books(x, y, w, h) {
    rect(x, y - h, w, h, '#744337', 0.63);
    for (let i = 0; i < 3; i++) {
      const shelf = y - (h * i) / 3 - 0.94;
      for (let u = x + 1; u < x + w - 1.7; u += r(1.2, 2.2)) {
        const bh = r(0.11, 0.29) * h;
        rect(u, shelf - bh, 1.42, bh, pick([...pop, ivory, '#99433c', '#e0c287']), 0.17);
        if (r() < 0.3) rect(u, shelf - bh + 0.88, 1.4, 0.5, ivory);
      }
      rect(x, shelf, w, 0.77, '#5b473a');
    }
  }
  function scroll(x, y, w, h) {
    rect(x, y, w, h, ivory, 0.43);
    const color = pick(['#295976', '#849fa3', '#63564c', '#46745f']);
    g.save();
    g.beginPath();
    g.rect(x + 0.4, y + 0.4, w - 0.8, h - 0.8);
    g.clip();
    const motif = Math.floor(8 * w + h) % 4;
    if (motif === 0) {
      line(
        [x + w * 0.2, y + h, x + w * 0.4, y + h * 0.59, x + w * 0.34, y + h * 0.24, x + w * 0.57, y + h * 0.1],
        color,
        0.66,
      );
      for (let j = 0; j < 5; j++) {
        const u = x + w * (0.23 + 0.11 * j),
          v = y + h * (0.52 + 0.19 * Math.sin(j * 2));
        line([x + w * 0.36, y + h * 0.64, u, v], color, 0.37);
        oval(u, v, 1.1, 1.3, '#d43a37');
      }
    } else if (motif === 1 && w > 6) {
      rect(x + 1, y + 1, w - 2, h - 2, '#a42227');
      lettering('福', x + w * 0.5, y + h * 0.52, Math.min(w * 0.81, h * 0.72), ivory);
    } else {
      const cy = y + h * (motif === 2 ? 0.22 : 0.42);
      oval(x + w * 0.68, cy, w * 0.163, w * 0.163, '#d94c2d');
      poly(
        [
          x,
          y + h * 0.7,
          x + w * 0.3,
          y + h * 0.38,
          x + w * 0.5,
          y + h * 0.58,
          x + w * 0.75,
          y + h * 0.49,
          x + w,
          y + h * 0.65,
          x + w,
          y + h * 0.71,
          x,
          y + h * 0.71,
        ],
        color + '87',
        0,
      );
      poly(
        [
          x + 0.65,
          y + h * 0.79,
          x + w * 0.31,
          y + h * 0.59,
          x + w * 0.57,
          y + h * 0.72,
          x + w * 0.74,
          y + h * 0.54,
          x + w - 0.65,
          y + h * 0.62,
          x + w - 0.65,
          y + h * 0.83,
          x + 0.65,
          y + h * 0.83,
        ],
        color,
        0,
      );
    }
    rect(x + 1.43, y + h - 1.85, 0.87, 0.91, '#d5241b');
    g.restore();
  }
  function table(x, y, w, use) {
    at(x, y, 1, () => {
      if (r() < 0.68) person(w * r(0.28, 0.72), -2.6, r(0.53, 0.67), pick([-1, 1]), 'sit');
      person(2, 0, r(0.66, 0.82), 1, 'sit');
      if (r() < 0.91) person(w - 2, -0.62, r(0.66, 0.82), -1, 'sit');
      const top = pick(['#bd8251', '#e5c68e', '#d0d6bd', '#deb17d']);
      line([4, -7.3, 3.5, 0], ink, 0.85);
      line([w - 4, -7.3, w - 3.5, 0], ink, 0.85);
      poly([3, -7, 4, -8.7, w - 1.55, -8.7, w - 2.6, -7, w - 2.6, -6.1, 3, -6.1], top, 0.56);
      const center = w * 0.5;
      if (use === 'office' || use === 'books') {
        poly([center - 3, -8, center - 3.6, -12.7, center + 2, -12.7, center + 2.63, -8], '#6895a3', 0.51);
        rect(center - 2.86, -8.15, 6, 0.56, ivory);
        rect(center - 1.04, -10.8, 1, 0.72, ivory);
        for (let i = 0; i < 3; i++) rect(3.75, -8.5 - i * 0.54, 3.68, 0.58, pick(pop), 0.16);
      } else {
        for (let u = 5; u < w - 4; u += 4.2) {
          oval(u, -7.93, 2.15, 0.72, ivory, 0.4);
          oval(u, -8.19, 1.4, 0.58, pick(pop));
        }
        if (use === 'hotpot') {
          poly([center - 3.6, -11, center + 3.6, -11, center + 2.5, -8.3, center - 2.6, -8.3], '#cb7a30', 0.49);
          oval(center, -11, 3.85, 0.97, '#ebbb56', 0.43);
          poly(
            [center - 1.42, -11, center - 0.74, -15, center + 0.74, -15, center + 1.42, -11],
            '#a95c28',
            0.52,
          );
          line([center - 1, -14.9, center + 1, -14.9], ink, 0.69);
          for (const dx of [-1.84, 0.96]) {
            g.beginPath();
            g.moveTo(center + dx, -14.8);
            g.bezierCurveTo(center + dx - 1.9, -18, center + dx + 3.81, -20, center + dx, -23);
            g.strokeStyle = '#fff5d2b0';
            g.lineWidth = 0.78;
            g.stroke();
          }
        } else if (use === 'dumplings') {
          for (let j = 0; j < 2; j++) rect(center - 3, -10.24 - j * 1.4, 6, 1.4, '#dca854', 0.35);
          oval(center, -11.64, 3, 0.74, '#f3d9a3', 0.35);
        } else {
          oval(center, -10, 1.76, 1.5, '#9e5236', 0.43);
          line([center - 1, -10, center - 3, -11.1], ink, 0.54);
        }
      }
      rect(w - 6, -10.14, 1.5, 2.2, ivory, 0.26);
      if (r() < 0.38) {
        line([center - 2.6, 0, center - 2, -4, center + 2, -4, center + 2.6, 0], ink, 0.67);
        poly([center - 3, -7.9, center + 2.6, -8, center + 2.36, -3.5, center - 2.68, -3.1], pick(pop), 0.54);
      }
    });
  }
  function fittings(w, h, use, wall) {
    const bay = w * r(0.13, 0.29);
    rect(0, -h, w, h, wall);
    rect(0, -h, bay, h, pick(['#2b5471', '#e49732', '#87aeb0', '#b95b3f', '#ebc27f', '#415269']), 0.5);
    rect(bay, -h, 1.7, h, '#694636', 0.41);
    rect(0, -5, w, 5, '#aa8765');
    if (use === 'books' || r() < 0.27) {
      books(w * 0.38, -3, w * 0.55, h * 0.79);
      scroll(2, -h + 3, Math.max(5, bay - 3), h * 0.44);
    } else if (use === 'office') {
      rect(bay + 4, -h * 0.81, w * 0.53, h * 0.42, '#a6c0c4', 0.68);
      for (let u = bay + 6; u < bay + w * 0.52; u += 5.6) {
        rect(u, -h * 0.72, 4.2, h * 0.31, pick(['#547b96', '#dae0bd', '#68a0a6', '#f4dc96']), 0.31);
        line([u, -h * 0.81, u, -h * 0.39], ink, 0.53);
      }
      line([bay + 4, -h * 0.63, bay + 4 + w * 0.53, -h * 0.63]);
      rect(w * 0.32, -h * 0.39, w * 0.56, 1.2, ivory, 0.44);
    } else if (use === 'dumplings' || use === 'hotpot') {
      const x = bay + 3;
      rect(x, -h + 3, w - x - 3, 10, '#815137', 0.6);
      for (let u = x + 1; u < w - 8; u += 5.3) {
        rect(u, -h + 4, 4.7, 7.9, pick(['#f3d8a3', '#ffedcd', '#edcc87']), 0.25);
        rect(u + 1, -h + 4.87, 2.35, 0.7, '#b23b24');
        for (let z = 0; z < 3; z++) rect(u + 1, -h + 6.8 + z * 1.34, 2.8, 0.49, ink);
      }
      rect(0, -h * 0.43, w, 7, pick(pop), 0.48);
      rect(0, -h * 0.46, w, 1.45, ivory, 0.52);
      for (let u = 2; u < w - 4; u += r(3.6, 6.8)) {
        const bottleH = r(2.3, 4.46);
        rect(u, -h * 0.46 - bottleH, 1.76, bottleH, pick(pop), 0.34);
        rect(u + 0.45, -h * 0.46 - bottleH - 1, 0.9, 1, ink);
      }
    } else if (r() < 0.5) {
      const radius = Math.min(h * 0.33, w * 0.24);
      const cx = w * 0.64,
        cy = -h * 0.58;
      oval(cx, cy, radius, radius, '#79523c', 0.73);
      oval(cx, cy, radius - 1.45, radius - 1.45, pick(['#d7e1c2', '#7498a0', '#f8d676']), 0.45);
      for (const i of [-0.43, 0, 0.43]) {
        const k = Math.sqrt(1 - i * i) * radius * 0.91;
        line([cx + i * radius, cy - k, cx + i * radius, cy + k], '#4f3029', 0.59);
        line([cx - k, cy + i * radius, cx + k, cy + i * radius], '#4f3029', 0.59);
      }
    } else {
      scroll(bay + 3, -h + 4, w * 0.22, h * 0.53);
      const door = w * 0.65;
      rect(door, -h * 0.86, w * 0.28, h * 0.8, pick(['#7f4b3d', '#87918a', '#477587', '#c57945']), 0.6);
      rect(door + 1.7, -h * 0.78, w * 0.2, h * 0.3, '#e9c794', 0.42);
      rect(door + w * 0.19, -h * 0.34, 1, 0.94, ink);
    }
    rect(0, -h, w, 1.5, '#32233d51');
    if (r() < 0.21 && use !== 'office') {
      lantern(bay * 0.63, -h + 7.4, 0.67);
    } else if (r() < 0.63) {
      const lampX = r(0.34, 0.86) * w,
        y = -h + r(3, 7);
      line([lampX, -h, lampX, y]);
      poly([lampX - 3.3, y + 2.4, lampX - 1, y, lampX + 1, y, lampX + 3.3, y + 2.4], pick(pop), 0.46);
      oval(lampX, y + 2.5, 2, 0.63, ivory);
      halo(lampX, y + 2.8, 9, '#ffe697');
    } else rect(w * 0.28, -h + 1.5, w * 0.47, 1.5, '#fff6cd', 0.31);
  }

  // One bay of an inhabited facade. Perspective is applied to the bay as
  // a whole so the tables, ceiling lights and window frames agree.
  function interior(w, h, use, wall, busy = true) {
    g.save();
    g.beginPath();
    g.rect(0, -h, w, h);
    g.clip();
    fittings(w, h, use, wall);
    if (busy) {
      const depth = r(6.8, 11);
      crowd(0, -depth, w, r(0.44, 0.64), r(7, 11), 'stand');
      rect(0, -depth - 4.1, w, 1.4, '#b78a52', 0.55);
      for (let u = 2; u < w - 4; u += r(5, 12)) {
        rect(u, -depth - 7.25, 3.94, 2.94, pick([ivory, '#8aa7af', '#95573c', '#28637b']), 0.5);
        rect(u + 1.6, -depth - 4.65, 0.65, 1.12, ink);
      }
    }
    const count = Math.max(1, Math.round(w / r(19, 26))),
      span = w / count;
    for (let i = 0; i < count; i++) {
      if (r() < 0.8) table(i * span + 1, -0.74, span - 2, use);
      else crowd(i * span, -0.25, span, 0.86, 7.85, 'stand');
    }
    if (r() < 0.16) pot(w - 4, -1, r(9, 16));
    rect(0, -h, 1.23, h, '#464357', 0.47);
    rect(w - 1, -h, 1, h, '#192a34', 0.3);
    const shadows = g.createLinearGradient(0, 0, w, 0);
    shadows.addColorStop(0, '#281e3880');
    shadows.addColorStop(0.13, '#26193100');
    shadows.addColorStop(0.85, '#26193100');
    shadows.addColorStop(1, '#281a3346');
    rect(0, -h, w, h, shadows);
    g.restore();
  }

  // A glazed strip can turn a rounded corner or follow a level street.
  // Each room sits on a chord. The continuous rails follow the actual curve.
  function strip(left, right, base, height, uses, walls, options = {}) {
    const { post = 11, shadow, railHeight = 0, busy = 0.72, scale = 1 } = options;
    const points = [];
    for (let x = left; x < right; x += 3) points.push(x, base(x));
    points.push(right, base(right));
    const top = points.map((v, i) => (i % 2 ? v - height : v));
    const reverse = [];
    for (let i = points.length - 2; i >= 0; i -= 2) reverse.push(points[i], points[i + 1]);
    const glass = top.concat(reverse);
    poly(glass, ink, 0.66);
    g.save();
    trace(glass, true);
    g.clip();
    let x = left;
    while (x < right - 0.1) {
      let w = r(35, 70) * scale;
      if (right - x - w < 27 * scale) w = right - x;
      const slope = (base(x + w) - base(x)) / w;
      at(
        x,
        base(x),
        scale,
        () => interior(w / scale, height / scale, pick(uses), pick(walls), r() < busy),
        slope,
      );
      x += w;
    }
    if (shadow) poly(glass, shadow, 0);
    for (let u = left; u < right; u += post) {
      const h = base(u);
      rect(u, h - height, 0.72, height, '#16202d');
      if (r() < 0.3) {
        rect(u + 0.76, h - height, 0.67, height, '#f5e1ba67');
        poly([u + 1, h - height, u + post * 0.69, h - height, u + 1.2, h], '#9fdcfa19', 0);
      }
    }
    if (railHeight) {
      for (let u = left; u < right; u += 6) line([u, base(u) - railHeight, u, base(u)]);
      for (const offset of [railHeight, railHeight * 0.63])
        line(
          points.map((v, i) => (i % 2 ? v - offset : v)),
          ink,
          0.69,
        );
    }
    g.restore();
    line(top, ink, 1.1);
    line(points, ink, 0.95);
  }
  function band(x1, x2, base, h, color, lip) {
    const points = [];
    for (let x = x1; x < x2; x += 3) points.push(x, base(x));
    points.push(x2, base(x2));
    const bottom = [];
    for (let i = points.length - 2; i >= 0; i -= 2) bottom.push(points[i], points[i + 1] + h);
    poly(points.concat(bottom), color, 0.85);
    for (const [offset, stroke, weight] of [
      [1.1, lip, 0.83],
      [h * 0.69, ink, 0.56],
      [h - 1.4, ink, 1.02],
    ])
      line(
        points.map((v, i) => (i % 2 ? v + offset : v)),
        stroke,
        weight,
      );
  }
  function street(x, y, w, slope, scale, shops, fascia) {
    at(
      x,
      y,
      scale,
      () => {
        let start = 0;
        const width = w / scale;
        for (const [name, use, color, ratio] of shops) {
          const span = width * ratio;
          at(start, 0, 1, () => {
            rect(0, -57, span, 57, fascia, 0.83);
            strip(2, span - 2, () => -2, 39, [use], ['#ffc748', '#ffda86', '#ece0bb', '#f6b555'], { post: 14 });
            rect(1, -56, span - 2, 13.5, color, 0.76);
            rect(2, -55, span - 4, 0.69, '#fff2af81');
            lettering(name, span / 2, -49, Math.min(9.8, ((span - 8) / name.length) * 0.77), ivory);
            rect(0, -43, span, 1.6, ink);
            if (r() < 0.53) lantern(span - 6, -34, 0.72);
          });
          start += span;
        }
        crowd(0, 2, width, 0.99, 9.8);
      },
      slope,
    );
  }
  return {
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
  };
}
