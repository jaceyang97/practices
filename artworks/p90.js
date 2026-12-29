/**
 * Title: Tribute to Richard Landis: Program Drawing to Determine the Alignment of Full Tones
 * After the supplied reference, 1967. Color pencil on paper.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1021, 1024);
  describe("Program Drawing to Determine the Alignment of Full Tones, after Richard Landis, 1967.");
  noLoop();
}

const pencil = {
  K: '#282626', O: '#e3a331', Y: '#edd64b',
  B: '#195fa5', R: '#ab5139', P: '#d0d2d0',
};

// Each band has two pencils. Its neighbour switches which pencil faces up.
const warp = ['OK','PR','BY','OK','RP','BY','KO','RP','YB','KO','PR','YB'];
const weft = ['OK','BY','PR','OK','YB','PR','KO','YB','RP','KO','BY','RP'];

function bands(pairs, widths) {
  let start = 0;
  return Array.from({length: 37}, (_, i) => {
    const units = widths[i % widths.length];
    const band = {start, units, pair: pairs[i % pairs.length]};
    start += units * 12;
    return band;
  });
}

function hatch(x, y, w, h, vertical, color) {
  if (color === 'P') return;
  stroke(pencil[color]);
  const span = vertical ? w : h;
  for (let i = 6; i < span; i += 12) {
    const offset = i + random(-0.8, 0.8);
    strokeWeight(random(1.6, 2.7));
    if (vertical) line(x+offset,y+1, x+offset+random(-1,1),y+h-1);
    else line(x+1,y+offset, x+w-1,y+offset+random(-1,1));
  }
}

function draw() {
  background('#a7a59c');
  noStroke();
  fill('#ebe7d9');
  rect(24,24,968,981);
  push();
  applyMatrix(1, -0.001, -0.005, 1.008, 45, 42);
  fill(pencil.P);
  rect(0,0,900,900);
  const cols = bands(warp, [2,1,3,1,3,2,3,2,1]);
  const rows = bands(weft, [3,2,3,1,3,1,2,1,2]);
  rows.forEach((row, r) => {
    cols.forEach((col, c) => {
      const v = col.pair[(r+1)%2], h = row.pair[(c+1)%2];
      const x = col.start, y = row.start, w = 12*col.units, ht = 12*row.units;
      if (v === h) {
        noStroke();
        fill(pencil[v]);
        rect(x+0.5,y+0.5,w-1,ht-1);
      } else {
        hatch(x,y,w,ht,true,v);
        hatch(x,y,w,ht,false,h);
      }
    });
  });
  noStroke();
  for (const col of cols) {
    for (let k = 0; k < 2; k++) {
      fill(pencil[col.pair[k]]);
      rect(col.start,914+12*k,12*col.units,12);
    }
  }
  for (const row of rows) {
    for (let k = 0; k < 2; k++) {
      fill(pencil[row.pair[k]]);
      rect(906+12*k,row.start,12,12*row.units);
    }
  }
  pop();
  surface(9, 17);
}

// A low-frequency pigment field underneath finer, uncorrelated surface grain.
function surface(grain, pigment) {
  loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = 4 * (x + y * width);
      const variation = random(-grain, grain) + pigment * (noise(x / 44, y / 40) - 0.5);
      for (let c = 0; c < 3; c++) pixels[offset + c] += variation;
    }
  }
  updatePixels();
}
