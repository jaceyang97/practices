/**
 * Title: Tribute to Almir Mavignier: Red Squares on Black
 * 1967. Oil on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(972, 1920);
  describe("Red Squares on Black, after Almir Mavignier.");
  noLoop();
}

function paintDab(x,y,r) {
  // Palette-knife deposit: dark lip, irregular vermilion skin, flecks of light.
  fill('#773123');
  ellipse(x+.35,y+.55,r*2,r*2);
  fill(random(['#bc280d','#b9230e','#c72b0c','#c02110']));
  beginShape();
  for (let j=0;j<14;j++) {
    const a=j*TWO_PI/14, rr=r*random(.93,1.04);
    vertex(x+rr*cos(a),y+rr*sin(a));
  }
  endShape(CLOSE);
  for (let j=0;j<r*3;j++) {
    const a=random(TWO_PI), rr=sqrt(random())*r*.94;
    fill(random(['#e65024','#f08a54','#ffbb83','#7f1e17','#a4220c']));
    ellipse(x+cos(a)*rr,y+sin(a)*rr,random(.35,1.35),random(.4,1.25));
  }
}

function panel(top, ground) {
  noStroke();
  fill(ground);
  rect(15,top,942,930);
  for (let row=0;row<50;row++) {
    for (let col=0;col<50;col++) {
      const ring=max(abs(col-24.5),abs(row-24.5));
      const x=34+18.42*col+random(-.8,.8);
      const y=top+9.3+18.6*row+random(-.9,.9);
      if (ring<4.6) {
        fill(219,209,181,30);
        circle(x,y,random(1,2.8));
      } else {
        const radius=1.45+7.65*pow((ring-4.5)/20,.86);
        paintDab(x,y,radius*random(.96,1.05));
      }
    }
  }
}

function draw() {
  background('#faf9f7');
  push();
  translate(0,29);
  shearY(-.005);
  panel(0,'#2b2a2c');
  panel(930,'#409a8f');
  pop();
  paperGrain(8);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
