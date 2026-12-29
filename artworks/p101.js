/**
 * Title: Tribute to Julian Stanczak: Bounding
 * 1989. Acrylic on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1247);
  describe("Bounding, after Julian Stanczak.");
  noLoop();
}

const loops=[
  [[80,399],[312,74],[1046,73],[870,399]],
  [[255,500],[465,123],[1198,120],[1019,501]],
  [[80,198],[819,199],[1021,598],[258,598]],
  [[80,1124],[257,752],[1024,752],[816,1122]],
  [[232,1175],[409,851],[1200,849],[970,1174]],
  [[259,654],[1025,654],[1201,1049],[460,1048]],
];

// Each side changes hue along its own length, even at crossings.
const edgeColors=[
  [
    '#822250 #af2537 #da322e #e6544b #eb7d5a #ed9a64',
    '#f6965e #e24c3d #a21f2d #a0242d #e24224 #ec9661',
    '#ed9358 #ec7a51 #e04e3e #d12d27 #a8262c #8f1c45',
    '#8b1b44 #ca2e2b #f28961 #f38358 #bb2b2c #831c4e',
  ],
  [
    '#741e40 #92222d #e03730 #e85c56 #f5b760 #ee9f66',
    '#f89969 #e94f41 #a12231 #992326 #e8483e #ea905c',
    '#ec8f53 #eb754c #df4e3a #b4271f #a02128 #8c1a47',
    '#7b1a42 #be2e25 #ec8a60 #ed875c #bc2e2a #7c2042',
  ],
  [
    '#f1a362 #e79161 #f09764 #e7a565 #ee945d #f6a860',
    '#ef9262 #e06243 #f0a15b #f5be5a #e5744c #ef7d49',
    '#e98f5f #f19562 #ebaa60 #ee9c5a #f19b6a #ed9265',
    '#ea8569 #e8796e #f4c15c #ee9e66 #ea5650 #f09375',
  ],
  [
    '#eb8c63 #e8754d #e34c4e #cd2f26 #931c41 #7a1a47',
    '#7b1c34 #bc2a22 #e2875a #e6895a #be2c29 #7c1a36',
    '#7a1c34 #9f272d #cb2f33 #e85344 #f3ad55 #e9975b',
    '#ef955c #e54a38 #861d28 #7e1b1d #e9494e #e98f62',
  ],
  [
    '#f08e5e #e8794d #dd493e #cf3127 #b32938 #7f1a46',
    '#7a1b32 #b42b2a #eb8859 #ed8059 #b2271c #711926',
    '#741938 #831f29 #952224 #d54633 #cc6c46 #8e3b21',
    '#e8904e #df4635 #801a26 #7c1932 #e34649 #ed935a',
  ],
  [
    '#ef9f63 #f29f6e #df9c57 #f29960 #e9a15e #f5a25e',
    '#e66f48 #d37249 #f3b55d #852d17 #c1472c #953c1f',
    '#e49a5c #ef8759 #e19155 #ee995e #ec8b5b #efa663',
    '#e89560 #e04f40 #eb9c5c #f2bc5a #ec7c56 #e88262',
  ],
];

function paintedLoop(points,index) {
  const ctx=drawingContext;
  ctx.lineWidth=6.4;
  ctx.lineCap='round';
  points.forEach(([x,y],side)=>{
    const [xx,yy]=points[(side+1)%4];
    const gradient=ctx.createLinearGradient(x,y,xx,yy);
    const shades=edgeColors[index][side].split(' ');
    shades.forEach((ink,i)=>gradient.addColorStop(i/(shades.length-1),ink));
    ctx.strokeStyle=gradient;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(xx,yy);
    ctx.stroke();
  });
}

function draw() {
  background('#f3d6a2');
  const ctx=drawingContext;
  for (let x=3;x<width-4;x+=8.15) {
    const phase=x/width;
    const stripe=ctx.createLinearGradient(x,0,x+8.15,0);
    const ink=lerpColor(color('#502037'),color('#692b27'),phase).toString();
    for (const [stop,tone] of [[0,'#d7935a'],[.15,ink],[.60,ink],[.75,'#e39e62'],[.93,'#ffd493'],[1,'#e6aa70']]) stripe.addColorStop(stop,tone);
    ctx.fillStyle=stripe;
    ctx.fillRect(x,2,8.25,height-5);
  }
  loops.forEach(paintedLoop);
  paperGrain(3);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
