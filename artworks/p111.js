/**
 * Title: Tribute to Sayed Haider Raza: Prakrti (Cosmogony)
 * 1999. Acrylic on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1281);
  describe("Prakrti (Cosmogony), after Sayed Haider Raza.");
  noLoop();
}

const paint={
  sun:'#efb613', yellow:'#f9cc25', ochre:'#c38340', orange:'#c8512c', red:'#b5192b',
  wine:'#751834', brown:'#733c31', blue:'#4679bd', cobalt:'#174391', sky:'#aac6dd',
  green:'#368c58', black:'#202124', cream:'#ecddae', white:'#e9e2d2',
};

function tileColor(key) { fill(paint[key] || key); }
function field(key) { tileColor(key); rect(0,0,100,100); }
function polygon(key,...coords) {
  tileColor(key); beginShape();
  for (let i=0;i<coords.length;i+=2) vertex(coords[i],coords[i+1]);
  endShape(CLOSE);
}
function disc(key,x,y,d) { tileColor(key); circle(x,y,d); }
function quarters(a,b,c,d) {
  polygon(a,0,0,100,0,50,50); polygon(b,100,0,100,100,50,50);
  polygon(c,100,100,0,100,50,50); polygon(d,0,100,0,0,50,50);
}
function bands(keys,heights) {
  let y=0;
  keys.forEach((key,i)=>{ tileColor(key);rect(0,y,100,heights[i]+.15);y+=heights[i]; });
}
function chevron(tip,keys,thickness) {
  let y=tip;
  keys.forEach((key,i)=>{
    const w=thickness[i];
    polygon(key,0,y-50,50,y,100,y-50,100,y-50+w,50,y+w,0,y-50+w);
    y+=w;
  });
}
function triangleLattice(cells) {
  cells.forEach((row,r)=>row.forEach(([a,b],c)=>{
    push(); translate(c*50,r*25);
    tileColor(a);rect(0,0,50,25);
    if (r%2) polygon(b,0,25,25,0,50,25);
    else polygon(b,0,0,25,25,50,0);
    pop();
  }));
}
function archFan() {
  field('cream');
  for (const side of [0,1]) {
    push(); if (side) {translate(100,0);scale(-1,1);}
    const colors=['yellow','sun','orange','cobalt','black',side?'green':'blue'];
    colors.forEach((ink,j)=>{
      const y=j*10.4;
      tileColor(ink);beginShape();vertex(0,y);
      bezierVertex(28,y+2,46,y+19,50,100);
      vertex(0,100);endShape(CLOSE);
    });
    pop();
  }
}
function elementWords() {
  const shades=['green','blue','wine','cobalt','black'];
  const words=['समीरा','गगन','पावक','जल','क्षिति'];
  field('sun');textAlign(CENTER,CENTER);textFont('Nirmala UI, sans-serif');textSize(15.5);
  shades.forEach((key,i)=>{
    tileColor(key);rect(0,i*20,100,18);
    fill(220,195,122,122);text(words[i],51,10+20*i);
  });
}
function tile(n) {
  switch(n) {
    case 0: field('sun');disc('orange',50,50,78);break;
    case 1: archFan();break;
    case 2: bands(['cream','yellow','orange','ochre','sun','orange','sun','ochre'],[13,12,17,8,8,21,11,10]);break;
    case 3: {
      const strips=['cream','#deba83','#dc9778','#b4b9a9','blue'];
      bands(strips,[20,20,20,20,20]);
      ['white','orange','red','cobalt','black'].forEach((k,i)=>disc(k,50,10+20*i,19));
      break;
    }
    case 4: quarters('cream','red','black','orange');break;
    case 5: elementWords();break;
    case 6: quarters('orange','red','green','cobalt');
      polygon('black',50,0,100,50,50,100,0,50);
      for(const [x,y,k] of [[10,7,'ochre'],[19,25,'orange'],[7,43,'blue'],[87,6,'#d78e81'],[69,13,'red']]) disc(k,x,y,7);
      break;
    case 7: quarters('yellow','black','black','cobalt');
      chevron(33,['green','cobalt','white','black','brown','cobalt','green'],[12,9,2,10,12,10,10]);
      disc('blue',51,15,27);break;
    case 8: field('cobalt');
      polygon('red',0,0,100,0,50,51);
      disc('black',0,50,99);disc('black',100,50,99);
      noFill();stroke('#e6b7a9');strokeWeight(.5);
      for(const t of [10,23]) {line(50-t,0,50,t);line(50,t,50+t,0);} noStroke();break;
    case 9: field('blue');
      for(let j=1;j<19;j++){tileColor(j===8||j===15?'green':j===14||j===18?'cobalt':'white');rect(0,j*5.5,100,j===8||j>=14?2.9:.65);} break;
    case 10: field('black');polygon('cobalt',50,50,100,0,100,100);
      chevron(25,['green','black','white','blue'],[6,8,1,10]);
      push();translate(0,100);scale(1,-1);chevron(20,['red','black','white','cobalt','green'],[4,7,1,8,9]);pop();break;
    case 11: case 13: {
      const blue=n===13;
      triangleLattice([[[blue?'blue':'black',blue?'red':'green'],['black',blue?'blue':'brown']],
        [['black',blue?'brown':'brown'],[blue?'wine':'cobalt','black']],
        [['black',blue?'wine':'blue'],['black','blue']],
        [['black',blue?'cobalt':'green'],['black',blue?'cobalt':'black']]]);
      if (blue) polygon('cobalt',0,100,50,50,100,50,50,100);
      else polygon('black',0,50,50,50,100,100,51,100);
      break;
    }
    case 12: quarters('white','sun','cobalt','red');disc('black',50,50,99);break;
    case 14: field('blue');polygon('cobalt',0,100,100,0,100,100);polygon('black',0,52,50,52,0,100);
      chevron(19,['yellow','sky','green','white','cobalt'],[2,10,8,1,10]);break;
    case 15: field('sky');['blue','sky','cobalt','black','blue'].forEach((k,i)=>disc(k,50,50,96-i*9));
      for(const y of [12,88])polygon('black',37,y-3,47,y-4,53,y,58,y-5,65,y-5,57,y+2,48,y+4);break;
    case 16: case 18: {
      const k=n===16?'cobalt':'brown', accent=n===16?'blue':'red';
      triangleLattice(Array.from({length:4},(_,r)=>[[r%2?'black':accent,k],[r%2?k:accent,'black']]));
      break;
    }
    case 17: field('#39252c');tileColor('cobalt');rect(0,50,100,50);
      polygon('black',0,51,100,51,50,100);
      disc('black',40,40,21);disc('cobalt',60,40,21);break;
    case 19: field('red');polygon('sun',0,0,11,0,0,48);
      fill('#30161d');textFont('Nirmala UI, sans-serif');textSize(20);text('प्रकृति',32,87);break;
    case 20: field('red');noFill();stroke('#f3c2a3');strokeWeight(.65);
      for(let i=3;i<39;i+=5.4)rect(i,i,100-2*i,100-2*i);noStroke();break;
    case 21: field('blue');polygon('red',0,0,100,0,50,50);polygon('black',0,0,100,100,0,100);break;
    case 22: field('black');break;
    case 23: field('red');tileColor('black');rect(25,0,50,100,25);break;
    case 24: field('blue');noFill();stroke('#d8dce1');strokeWeight(.65);
      for(let d=132;d>=34;d-=10.5)circle(50,50,d);noStroke();disc('cobalt',50,50,33);break;
  }
}

function draw() {
  background('#b44a23');
  noStroke();fill('#23458b');rect(8,633,1262,636);
  fill('#ac1c25');rect(10,9,1251,628);
  fill('#d3832c');rect(26,24,1221,1227);
  fill('#a7352b');rect(26,632,1220,620);
  const ctx=drawingContext;
  for(let row=0;row<5;row++) for(let col=0;col<5;col++) {
    push();translate(30+244*col+row*.9,29+244.1*row+col*.4);scale(2.414);
    ctx.beginPath();ctx.rect(0,0,100,100);ctx.clip();
    tile(row*5+col);
    // Short dry brush tracks pick up the tooth of each painted compartment.
    // Bristles leave groups of parallel scratches along one stroke, especially
    // visible in the heavy blues and blacks of the lower registers.
    for(let k=0;k<32;k++) {
      const x=random(100),y=random(100),len=random(1.5,11),dy=random(-2,2);
      const light=random()<.5?244:15;
      for(let f=0;f<6;f++) {
        stroke(light,random(9,29));strokeWeight(random(.14,.33));
        const offset=f*.27;
        line(x+random(-1,1),y+offset,x+len+random(-1,1),y+offset+dy);
      }
    }
    for(let j=0;j<220;j++) {
      stroke(random()<.5?250:25,random(8,25));strokeWeight(random(.12,.35));
      const x=random(100),y=random(100);
      line(x,y,x+random(2,16),y+random(-.65,.65));
    }
    noStroke();pop();
  }
  paperGrain(5);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
