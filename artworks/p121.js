/**
 * Title: Tribute to Enzo Mari: Variation No. 719
 * 1963.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1187, 1215);
  describe("Variation No. 719, after Enzo Mari.");
  noLoop();
}

// The white square is registered to the bottom-right corner of every
// compartment; the digit specifies its side length in sixths of a module.
const lengths=[
  '654325432143222',
  '123412345234563',
  '232521216321254',
  '345632345412345',
  '456543456523456',
  '345654565432223',
  '432143212345654',
  '565234543232345',
  '654325654121236',
  '543216543212345',
  '234561234522234',
  '543256543656545',
  '656145452543436',
  '543234321432125',
  '432123212321234',
];

function draw() {
  background('#51483b');
  noStroke();
  const w=width/15, h=height/15;
  lengths.forEach((row,r)=>{
    for (let c=0;c<row.length;c++) {
      const x=c*w+1.6, y=r*h+1.5;
      const cellW=w-3.3, cellH=h-3.2;
      const tone=noise(c*.28,r*.42)*7;
      fill(24+tone,23+tone,21+tone);
      rect(x,y,cellW,cellH);
      const size=Number(row[c])/6;
      fill(200+tone,199+tone,185+tone);
      rect(x+cellW*(1-size),y+cellH*(1-size),cellW*size,cellH*size);
    }
  });
  paperGrain(4.2);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
