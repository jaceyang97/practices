/**
 * Title: Tribute to Antonio Asis: Rhythmic Squares
 * 1975. Acrylic on cardboard.
 */

function setup() {
  pixelDensity(1);
  createCanvas(960, 958);
  describe("Rhythmic Squares, after Antonio Asis.");
  noLoop();
}

// Only every other intersection receives a square from the ochre scale.
const accents=["#aba276","#2c2d29","#dbcea2","#6f6e58","#c6bd92","#8b8666","#e8ddb1","#4f524c"];
const rows=[
  '4745321656064',
  '6560647203217',
  '0656064720364',
  '6164720321255',
  '5216560646163',
  '6320656075602',
  '1036164626561',
  '2205212300646',
  '3726302746075',
  '5471230274626',
  '4646065612350',
  '7023212354742',
  '0602321435470',
];

function draw() {
  background('#838e97');
  noStroke();
  const dx=36.4, dy=36.15;
  for (let r=0;r<25;r++) {
    for (let c=0;c<25;c++) {
      const radial=constrain(Math.hypot((c-12)/15,(r-12)/15),0,1.22);
      const value=pow(radial,1.35);
      let ink=color(35+66*value,35+79*value,34+89*value);
      if (!(r%2 || c%2)) ink=color(accents[Number(rows[r/2][c/2])]);
      const offset=(r%2 ? -1.7 : 1.7)+(c%2 ? .8 : -.8);
      fill(red(ink)+offset,green(ink)+offset,blue(ink)+offset);
      const x=19+c*dx, y=23+r*dy+c*.13;
      quad(x,y,x+dx+.15,y+.13,x+dx+.15,y+dy+.28,x,y+dy+.15);
    }
  }
  paperGrain(3.8);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
