/**
 * Title: Tribute to Charles F. Blunt: The earth in space, from The Beauty of the Heavens
 * 1842. Hand-coloured lithograph.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 981);
  describe("The earth in space, from The Beauty of the Heavens, after Charles F. Blunt.");
  noLoop();
}

const stars=[
  [246,310],[319,273],[333,188],[425,174],[468,103],[554,118],[621,70],[698,115],
  [774,94],[829,163],[916,174],[942,254],[1010,291],[1003,357],[1060,416],[1029,486],
  [1066,554],[1012,614],[1026,683],[956,725],[944,803],[862,816],[825,887],[737,875],
  [680,928],[597,886],[513,916],[473,853],[376,847],[363,778],[272,745],[283,671],
  [212,611],[243,540],[201,460],[257,399],
];

function printedStar(x,y,r) {
  beginShape();
  const rotation=random(-.7,.7);
  for (let j=0;j<10;j++) {
    const a=j*PI/5+rotation, b=(j%2===0 ? r : r*.44)*random(.88,1.12);
    vertex(x+b*cos(a),y+b*sin(a));
  }
  endShape(CLOSE);
}

function globe() {
  const cx=636,cy=500,radius=150;
  loadPixels();
  for (let y=-radius;y<=radius;y++) {
    for (let x=-radius;x<=radius;x++) {
      const u=x/radius,v=y/radius, rr=u*u+v*v;
      if (rr>=1) continue;
      const z=sqrt(1-rr);
      const light=constrain(.39-.28*u-.56*v+.32*z,0,1);
      const coast=noise(u*5+10,v*5+30)+.17*noise(u*14+4,v*14+5);
      let ink=[223,196,101];
      const continent=((u+.18)/.27)**2+((v+.02)/.46)**2;
      const northernLand=((u+.27)/.25)**2+((v+.58)/.19)**2;
      if (continent<1.05+1.6*(coast-.55) || northernLand<1.03+2.4*(coast-.55) || (coast>.63 && u<.62 && v<.30)) {
        if (v<-.30 && u<0) ink=[170,109,59];
        else ink=(u<-.3 || u>.15) ? [194,162,88] : [155,163,96];
      }
      const density=constrain((light-.30)*1.7+max(0,rr-.91)*5,0,1);
      const tooth=noise(x/5+80,y/7+51);
      const print=random()+.22*(tooth-.5)<density;
      const i=4*((cy+y)*width+cx+x), grain=random(-12,12);
      for (let c=0;c<3;c++) pixels[i+c]=(print ? ink[c] : lerp(17,ink[c],.16))+grain;
      pixels[i+3]=255;
    }
  }
  updatePixels();
}

function draw() {
  background('#090909');
  stroke('#d8d0a1');
  strokeWeight(1.7);
  line(125,501,1123,506);
  line(207,276,1069,729);
  line(401,927,875,67);
  noStroke();
  fill('#e2cb76');
  stars.forEach(([x,y])=>printedStar(x,y,random(6.5,11)));
  globe();
  noFill();
  stroke('#d1c376');
  strokeWeight(.8);
  circle(636,500,300);
  noStroke();
  fill('#d6cfac');
  textFont('Georgia');
  textSize(23);
  textStyle(BOLD);
  for (const [letter,x,y] of [['A',440,486],['B',628,337],['C',806,489],['D',627,677],
    ['E',875,64],['G',381,953],['H',84,508],['H',1146,510],['I',165,393],['K',629,37],
    ['L',1086,401],['M',224,755],['N',612,925],['O',979,814]]) text(letter,x,y);
  paperGrain(7);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
