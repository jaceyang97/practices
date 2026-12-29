/**
 * Title: Tribute to Frank Stella: Cross Pattern
 * 1960. Alkyd on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1280);
  describe("Cross Pattern, after Frank Stella.");
  noLoop();
}

// Equal-width painted bands turn through a right angle in each quadrant.
// The exposed sizing follows a slightly uneven edge over a continuous weave.
function draw() {
  const threadX=Array.from({length:width},(_,x)=>Math.cos(x*Math.PI*.51));
  const threadY=Array.from({length:height},(_,y)=>Math.cos(y*Math.PI*.59));
  loadPixels();
  for (let y=0;y<height;y++) {
    for (let x=0;x<width;x++) {
      const bendX=1.7*Math.sin(y/107+x/159)+1.15*Math.cos(y/55+x/210);
      const bendY=1.45*Math.sin(x/133+y/107)+.85*Math.cos(x/84);
      const fromX=Math.abs(x-640+bendX), fromY=Math.abs(y-640+bendY);
      const corner=Math.min(fromX,fromY);
      const distance=Math.abs(corner-80*Math.round(corner/80));
      const exposed=constrain(9.1-distance+random(-.75,.75),0,1);
      const weave=threadX[x]*threadY[y];
      const thread=weave*(7+16*exposed)+threadY[y]*2;
      const grain=random(-5,5)+thread;
      const i=4*(y*width+x);
      pixels[i]=27+174*exposed+grain;
      pixels[i+1]=57+106*exposed+grain;
      pixels[i+2]=65+55*exposed+grain;
      pixels[i+3]=255;
    }
  }
  updatePixels();
}
