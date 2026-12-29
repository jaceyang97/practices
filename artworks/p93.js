/**
 * Title: Tribute to Mark Barrow: RGB Drawing 3
 * 2012. Colored pencil on paper.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1200, 1440);
  describe("RGB Drawing 3, after Mark Barrow.");
  noLoop();
}

// A thirteen-by-thirteen repeat supplies the hand-coloured marks on the grid.
const repeatRows = [
  'BR.R.G.B.RG..', '.GB.G.B.RG.BR', 'R.G.R.G.B.RGB', 'GB.B.R.G.BR..',
  'BR.R.G.B.RG..', 'G.B.G.B.R.GBR', '.RG.R.G.BR.GB', 'GB.B.R.G.BR..',
  '..RR.G.BR..GB', 'BR..G.B..RG..', '..RG...BR..GB', 'BR..G.B..RG..', '..GG.B.RG..BR',
];
const pigments = {R:[232,63,68], G:[50,174,83], B:[66,88,166]};

function pressure(u,v) {
  const seam = lerp(.716,.485,u);
  if (v < seam) {
    const inside = u > .298*(1-v/.716) && u < .298+.702*v/.485;
    return inside ? .19 : .91;
  }
  const left = (v-.716)*.718/.284;
  const right = 1-(v-.485)*.282/.515;
  return u > left && u < right ? .91 : .19;
}

function draw() {
  background('#f1efeb');
  const pitch = 9.9;
  stroke('#d8d7cf');
  strokeWeight(.45);
  for (let x=4; x<width; x+=pitch) line(x,4,x,height-4);
  for (let y=4; y<height; y+=pitch) line(4,y,width-4,y);
  noStroke();
  for (let row=0; row<144; row++) {
    for (let col=0; col<120; col++) {
      const u=col/119, v=row/143;
      const pattern=repeatRows[row%13];
      const key=pattern[(col + (v>.52 ? 3*floor(row/13) : 0))%13];
      if (key === '.') continue;
      const ink=pigments[key], alpha=pressure(u,v)*random(.85,1);
      const x=9+col*pitch+random(-.55,.55), y=9+row*pitch+random(-.55,.55);
      const radius=random(3.1,4.05);
      fill(...ink,160*alpha);
      ellipse(x,y,radius*2,radius*1.92);
      fill(...ink,220*alpha);
      for (let k=0;k<36;k++) {
        const a=random(TWO_PI), r=radius*sqrt(random());
        circle(x+cos(a)*r,y+sin(a)*r,random(.45,1.15));
      }
    }
  }
  paperGrain(4);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
