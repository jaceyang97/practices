/**
 * Title: Tribute to Bridget Riley: Shift
 * 1963. Emulsion on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1080, 1080);
  describe("Shift, after Bridget Riley.");
  noLoop();
}

// Each column is a forty-step score. A hex digit locates the downward
// point along the next baseline, from its left edge (0) to its right (F).
const columns=[
  'FCA86431027BFDDDCBBAA9987776554433211000',
  'FCA8753210358ACFEDCCBAA98876655433211000',
  'FCA9865421024689BDFDCCBBA987765443221000',
  'FCA976542200234679ABDFDCBA99876543321100',
  'FDBA87653210012356789ACDEDBB987764422100',
  'FDCB9875432100C23456789ABCDECB9876432100',
  'FDCB9876543210011234567899BBCDEB97643100',
  'FECBA98765432100112334567899ABCDDFA86310',
  'FEDCBA98754332100112334556789AABCDDEF720',
  'FFDCBA9876543321001123344567889ABCCCEEF5',
];
function station(col,row) {
  const u=col/10, v=row/40;
  return [lerp(74+951*u,89+925*u,v),
    lerp(81-5*u,999+17*u,v)+1.65*sin(u*PI)*sin(v*TWO_PI)];
}
function draw() {
  background('#ede0d0');
  noStroke();
  columns.forEach((score,col)=>{
    for(let r=0;r<40;r++) {
      const [x1,y1]=station(col,r), [x2,y2]=station(col+1,r);
      const t=parseInt(score[r],16)/15;
      const [tipX,tipY]=station(col+t,r+1);
      fill(32+noise(col*.4,r*.3)*5,27,23);
      triangle(x1+1.3,y1,x2-4,y2,tipX,tipY+.5);
    }
  });
  paperGrain(3.2);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
