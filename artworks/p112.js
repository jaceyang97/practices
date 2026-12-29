/**
 * Title: Tribute to Julio Le Parc: Ondes 156 no. 8
 * 1972. Acrylic on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1290);
  describe("Ondes 156 no. 8, after Julio Le Parc.");
  noLoop();
}

const spectrum=["#29153a","#5d1626","#9f0a1d","#cd0102","#e30f02","#fe4a00","#fd9301","#efd63e","#a0b53e","#398640","#02553b","#023435","#022348","#120f52"];

// Alternate edges are out of phase, so adjacent waves trade width.
function boundary(index,y) {
  const phase=index%2 ? 1.30 : .24;
  return 310+46*index+.0025*y+23.7*sin(TWO_PI*y/397+phase);
}

function draw() {
  background('#f1ece7');
  noStroke();
  spectrum.forEach((ink,i)=>{
    fill(ink);
    beginShape();
    for (let y=-4;y<=height+6;y+=4) vertex(boundary(i,y)-.4,y);
    for (let y=height+4;y>=-4;y-=4) vertex(boundary(i+1,y)+.3,y);
    endShape(CLOSE);
  });
  paperGrain(1.8);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
