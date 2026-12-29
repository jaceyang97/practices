/**
 * Title: Tribute to Piero Dorazio: Dazzling II
 * 1982. Oil on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1690);
  describe("Dazzling II, after Piero Dorazio.");
  noLoop();
}

// Tall ribbons of several colours pass under a closer screen of magenta
// strokes. Their thickness changes irregularly down the canvas.
const warpStops=[
  [0,'#241846'],[.13,'#292859'],[.25,'#13776f'],[.33,'#38a18f'],
  [.385,'#bad5b4'],[.44,'#dcac48'],[.53,'#b63d23'],[.65,'#92294b'],
  [.78,'#23476f'],[.89,'#278281'],[.96,'#63ab83'],[1,'#dabc50'],
];
const lowerStops=[
  [0,'#382043'],[.13,'#632540'],[.23,'#b43226'],[.31,'#88883c'],
  [.39,'#82c2b4'],[.46,'#236779'],[.56,'#32345f'],[.72,'#272f59'],
  [.89,'#3a355c'],[1,'#702553'],
];
function pigment(stops,u) {
  const pos=constrain(u,0,1);
  const i=stops.findIndex(stop=>stop[0]>=pos);
  if(i<=0)return color(stops[0][1]);
  const [a,ink]=stops[i-1],[b,next]=stops[i];
  return lerpColor(color(ink),color(next),(pos-a)/(b-a));
}
function draw() {
  background('#faf9f7');
  const ctx=drawingContext;
  ctx.shadowColor='rgba(18,15,24,.30)';ctx.shadowBlur=15;ctx.shadowOffsetX=-4;ctx.shadowOffsetY=8;
  noStroke();fill('#90356e');rect(33,36,1222,1626);
  ctx.shadowColor='transparent';
  ctx.save();ctx.beginPath();ctx.rect(35,37,1218,1622);ctx.clip();
  for(let x=34;x<1254;) {
    const u=(x-35)/1218, jitter=random(-.027,.027), w=random(4.5,11);
    const gradient=ctx.createLinearGradient(x,37,x,1660);
    const upper=pigment(warpStops,u+jitter);
    const lower=pigment(lowerStops,u+jitter);
    const change=constrain(.63+.20*sin(7*u)-.31*Math.exp(-((u-.58)**2)/.022),.18,.88);
    gradient.addColorStop(0,upper.toString());
    gradient.addColorStop(change-.09,upper.toString());
    gradient.addColorStop(change+.10,lower.toString());
    gradient.addColorStop(1,lower.toString());
    ctx.fillStyle=gradient;
    ctx.beginPath();
    const knots=[];
    for(let y=30;y<1690;y+=16) {
      const drift=2.7*sin(y/62+x*.21)+2.1*(noise(x/13,y/36)-.5);
      knots.push([x+drift,y]);
    }
    knots.forEach(([px,py],j)=>j?ctx.lineTo(px,py):ctx.moveTo(px,py));
    for(let j=knots.length-1;j>=0;j--)ctx.lineTo(knots[j][0]+w+2,knots[j][1]);
    ctx.closePath();ctx.fill();
    x+=w;
  }
  // Bright, intermittently exposed undercolour runs between the darker strokes.
  for(let j=0;j<85;j++) {
    const right=j%4===0, lower=j%3===0;
    const x=right?random(1120,1250):random(345,657);
    const yy=lower?random(1020,1350):random(-160,270);
    const length=random(180,690), phase=random(12);
    const ink=random(['#63acb1','#93bfba','#e8bb45','#df8b3a','#78a042','#386f83']);
    fill(ink);beginShape();
    const points=[];
    for(let d=0;d<length;d+=12) {
      const xx=x+2.5*sin(phase+d/49)+d*.006;
      points.push([xx,yy+d,1.8*sin(PI*d/length)+.35]);
    }
    points.forEach(([xx,y,w])=>vertex(xx-w,y));
    for(let i=points.length-1;i>=0;i--)vertex(points[i][0]+points[i][2],points[i][1]);
    endShape(CLOSE);
  }
  for(let k=0,x=35;x<1255;k++,x+=random(5.3,7.6)) {
    const phase=random(20), points=[];
    for(let y=32;y<=1668;y+=9) {
      const centre=x+2.7*sin(y/155+phase)+4.1*(noise(k+.2,y/22)-.5);
      const swell=.95+5.9*noise(k*1.7,y/27)+1.2*sin(y/9+phase);
      points.push([centre,swell]);
    }
    fill(random(['#953571','#9b3979','#a73a76','#8c3677','#9b427e']));
    beginShape();
    points.forEach(([cx,w],j)=>vertex(cx-w*.5,32+9*j));
    for(let j=points.length-1;j>=0;j--)vertex(points[j][0]+points[j][1]*.5,32+9*j);
    endShape(CLOSE);
  }
  ctx.restore();
  paperGrain(4);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
