/**
 * Title: Tribute to Victor Vasarely: CTA 102 II
 * 1966. Screenprint, from the portfolio CTA 102.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1280);
  describe("CTA 102 II, after Victor Vasarely.");
  noLoop();
}

const inkSteps=['#110f0c','#181310','#241a17','#331d1d','#491b1e',
  '#711b20','#8b1c1c','#9e2019','#c32719','#d6301c'];

function draw() {
  background('#164b39');
  const pitch=63.5;
  for (let row=0;row<20;row++) {
    for (let col=0;col<20;col++) {
      const ring=min(row,col,19-row,19-col);
      const x=4+pitch*col, y=2+pitch*row;
      stroke('#102c26');
      strokeWeight(1.2);
      fill(21+ring,70+ring*.8,52+ring*.4);
      rect(x,y,pitch,pitch);
      push();
      translate(x+pitch/2,y+pitch/2);
      rotate(([3,4,7,8].includes(ring) ? -1 : 1)*PI/4);
      noStroke();
      fill(inkSteps[ring]);
      ellipse(0,0,60,49.5);
      pop();
    }
  }
  paperGrain(2.4);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
