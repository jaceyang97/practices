/**
 * Title: Tribute to Carmen Herrera: Untitled (Orange and Black)
 * 1956. Acrylic on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1282);
  describe("Untitled (Orange and Black), after Carmen Herrera.");
  noLoop();
}

function draw() {
  background('#e96a24');
  noStroke();
  fill('#341d14');
  rect(5,6,1269,1270);
  fill('#211f20');
  rect(10,11,1259,1259);
  fill('#ed671c');
  // Each broad foot is on the perimeter. The four sharp ends meet
  // the neighbouring wedge at four different points inside the square.
  triangle(10,11,130,11,935,638);
  triangle(1189,11,1271,11,804,954);
  triangle(1269,1271,1153,1271,348,642);
  triangle(10,1272,89,1272,480,328);
  const shade=drawingContext.createLinearGradient(0,8,0,24);
  shade.addColorStop(0,'rgba(20,12,9,.68)');
  shade.addColorStop(1,'rgba(20,12,9,0)');
  drawingContext.fillStyle=shade;
  drawingContext.fillRect(8,8,1263,17);
  loadPixels();
  for (let y=0;y<height;y++) {
    const thread=1.05*cos(y*2.5);
    for (let x=0;x<width;x++) {
      const i=4*(width*y+x), grain=random(-3,3)+thread+.65*cos(x*2.1+y*.8);
      for (let c=0;c<3;c++) pixels[i+c]+=grain;
    }
  }
  updatePixels();
}
