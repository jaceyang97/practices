/**
 * Title: Tribute to Leslie Roberts: TMI
 * 2016. Acrylic gouache, ink and graphite on gessoed panel.
 */

function setup() {
  pixelDensity(1);
  createCanvas(900, 1155);
  describe("TMI, after Leslie Roberts.");
  noLoop();
}

// The key pairs short letter groups with coloured signs. The upper chart
// groups letters into rows; its smaller companion compresses the same signs.
const keyColumns = [
 ['TMI','BLT','GOP','RYB','NYC','BQE','ATM','HMO','SSN'],
 ['TBA','SWF','GPA','TLC','DIY','MFA','KKK','RGB','BOT','NYT','ESL'],
 ['FYI','DHY','DWI','SOS','IUD','DUI','IRS','CIA','TBA','JFK','FDR'],
 ['UFO','LCD','BMI','BFA','NRA','LBJ','JPG','TIF','UPS','PDQ'],
 ['LIE','SAT','UTA','GEO','CBA','HBO','WTF','CCF','DOD','NYS','ECT'],
];
const colors=['#c62639','#acbb44','#71415a','#ef9028','#2e9eab','#265792',
  '#87b852','#8468a2','#e9567d','#e8bd31','#803c34','#9b92c2'];
const signs=['circle','slash','vee','horiz','cross','peak','corner','stem','angle','diamond'];
const alphabetRows=['AB','CD','EF','GH','IJ','KL','MN','OPQ','RS','TU','VW','XYZ'];
const keyEntries=keyColumns.flatMap((words,k)=>words.map((word,j)=>({
  word, ink:colors[(j*5+k*2)%colors.length], sign:signs[(j*3+k)%signs.length],
})));

function sign(entry,x,y,w,h,weight,orientation=0) {
  push();
  translate(x+w/2,y+h/2);
  scale(w,h);
  rotate(orientation*HALF_PI);
  stroke(entry.ink);
  strokeWeight(weight/min(w,h));
  strokeJoin(ROUND);
  strokeCap(ROUND);
  noFill();
  const paths={
    slash:[[-.48,.49],[.49,-.49]], vee:[[-.49,-.48],[0,.48],[.48,-.48]],
    peak:[[-.48,.48],[0,-.49],[.49,.48]], angle:[[-.48,-.49],[.47,0],[-.48,.49]],
    corner:[[-.48,-.49],[-.48,.47],[.48,.47]], stem:[[0,-.48],[0,.49]],
    diamond:[[0,-.48],[.48,0],[0,.49],[-.48,0],[0,-.48]],
    horiz:[[-.49,0],[.49,0]], cross:[[-.49,-.49],[.49,.49]],
  };
  if (entry.sign==='circle') {
    beginShape();
    for (let a=0;a<TWO_PI;a+=TWO_PI/27) {
      const r=random(.44,.49);
      vertex(cos(a)*r,sin(a)*r);
    }
    endShape(CLOSE);
  } else {
    beginShape();
    const pts=paths[entry.sign];
    for (let i=0;i<pts.length;i++) {
      const [px,py]=pts[i];
      if (i) vertex((px+pts[i-1][0])/2+random(-.055,.055),(py+pts[i-1][1])/2+random(-.055,.055));
      vertex(px,py);
    }
    endShape();
    if (entry.sign==='cross') line(-.48,.48,.48,-.48);
  }
  pop();
}

function chart(x,y,w,h,compact) {
  const cw=w/12, ch=h/12;
  for (const [row,letters] of alphabetRows.entries()) {
    smallLabel(letters,x-28,y+row*ch+12);
    if (!compact) smallLabel(letters,x+w+5,y+row*ch+12);
    for (let col=0;col<12;col++) {
      const xx=x+col*cw, yy=y+row*ch;
      noFill();
      stroke(105,103,102,64);
      strokeWeight(.55);
      rect(xx,yy,cw,ch);
      const ranked=keyEntries.filter(e=>[...letters].some(letter=>e.word.includes(letter)));
      const matches=ranked.length ? ranked : keyEntries;
      const offset=(col*7+row*11+floor(col/3))%matches.length;
      for (let k=0;k<6;k++) {
        const entry=matches[(k+offset)%matches.length];
        const bleed=compact ? 0.03 : random(-.035,.055);
        sign(entry,xx-cw*bleed/2+random(-1.1,1.1),yy-ch*bleed/2+random(-1.1,1.1),
          cw*(1+bleed),ch*(1+bleed),compact?2.5:random(3.7,5.5),(col+row+2*k)%4);
      }
    }
  }
  for (let i=0;i<3;i++) smallLabel(String(i+1),x+i*w/3+4,y-6);
}

function smallLabel(label,x,y) {
  noStroke();
  fill('#666263');
  textSize(10);
  textStyle(ITALIC);
  text(label,x,y);
}

function draw() {
  background('#d7d5d2');
  textFont('monospace');
  smallLabel('T M I',85,36);
  chart(83,84,738,740,false);
  for (let k=0;k<keyColumns.length;k++) {
    const x=103+86*k;
    smallLabel('1 2 3',x+22,877);
    for (let j=0;j<keyColumns[k].length;j++) {
      const entry=keyEntries[keyColumns.slice(0,k).reduce((n,c)=>n+c.length,0)+j];
      const y=884+j*16;
      sign(entry,x,y,15,13,2.7);
      smallLabel(entry.word.split('').join(' '),x+21,y+11);
    }
  }
  chart(529,882,292,209,true);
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
