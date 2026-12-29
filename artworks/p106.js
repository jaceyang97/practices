/**
 * Title: Tribute to Vera Molnár: 16 couleurs roses
 * 1996. Collage of coloured paper on cardboard.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1400, 1388);
  describe("16 couleurs roses, after Vera Molnár.");
  noLoop();
}

const papers=[
  '#d8acb6', '#af0447', '#d2625d', '#d07387',
  '#dd7e9b', '#d89583', '#b65d4d', '#8f7886',
  '#bd99bd', '#d5b9aa', '#c8b2a3', '#caa28d',
  '#e16086', '#d094b4', '#cc3b6b', '#dba6af',
];

function swatch(x,y,w,h,index) {
  const corners=[[x,y],[x+w,y+random(-2,2)],[x+w+random(-2,2),y+h],[x+random(-3,3),y+h]];
  beginShape();
  for (let side=0;side<4;side++) {
    const [ax,ay]=corners[side], [bx,by]=corners[(side+1)%4];
    for (let k=0;k<100;k++) {
      const t=k/100;
      const tear=(noise(k*.12,index+side*3)-.5)*6+random(-.9,.9);
      vertex(lerp(ax,bx,t)+(ay-by)/h*tear,lerp(ay,by,t)+(bx-ax)/w*tear);
    }
  }
  endShape(CLOSE);
}

function draw() {
  background('#413a37');
  noStroke();
  const ctx=drawingContext;
  for (let i=0;i<16;i++) {
    const col=i%4, row=floor(i/4);
    const x=round(33+339*col+(col-1.5)*row*1.3+random(-3,3));
    const y=29+339*row+random(-3,3);
    ctx.shadowColor='rgba(20,16,17,.33)';
    ctx.shadowOffsetX=1.5;
    ctx.shadowOffsetY=1.9;
    ctx.shadowBlur=2;
    fill(papers[i]);
    swatch(x,y,318+random(-2,3),318+random(-2,3),i);
  }
  ctx.shadowColor='transparent';
  paperGrain(8.5);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
