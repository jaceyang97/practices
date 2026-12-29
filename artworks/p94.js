/**
 * Title: Tribute to Carlos Cruz-Diez: Physichromie No. 668
 * 1973. Acrylic on wood and plastic.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1202, 1106);
  describe("Physichromie No. 668, after Carlos Cruz-Diez.");
  noLoop();
}

// A narrow face, the shadow of its fin and a sliver of exposed ground
// share each pitch. The square interrupts the register halfway through a fin.
function slats(left, top, right, bottom, inset) {
  const pitch=12.82, ctx=drawingContext;
  ctx.save();
  ctx.beginPath();
  ctx.rect(left,top,right-left,bottom-top);
  ctx.clip();
  for (let x=left-pitch; x<right+pitch; x+=pitch) {
    const pos=x+(inset ? 4.5 : 0)+random(-.18,.18);
    const face=inset ? '#f4c267' : lerpColor(color('#eccb85'),color('#e2a84c'),constrain(x/width,0,1)).toString();
    const grad=ctx.createLinearGradient(pos,0,pos+pitch,0);
    for (const [stop,ink] of [[0,inset?'#401c0e':'#362236'],[.16,inset?'#423843':'#40304e'],
      [.24,inset?'#dbd6ce':'#948b8a'],[.32,inset?'#f4eada':'#d9cdb1'],[.48,'#e9d29d'],
      [.60,face],[.82,inset?'#edaf48':face],[.94,inset?'#bd884b':'#a58465'],[1,'#5e4546']]) {
      grad.addColorStop(stop,ink);
    }
    ctx.fillStyle=grad;
    ctx.fillRect(pos,top,pitch+1,bottom-top);
  }
  ctx.restore();
}

function draw() {
  background('#cfb382');
  slats(5,0,width-6,height,false);
  slats(308,260,894,841,true);
  const ctx=drawingContext;
  const shadow=ctx.createLinearGradient(0,0,0,17);
  shadow.addColorStop(0,'rgba(0,0,0,.76)');
  shadow.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=shadow;
  ctx.fillRect(0,0,width,17);
  noStroke();
  fill('#302a25');
  rect(0,0,5,height);
  rect(width-6,0,6,height);
  paperGrain(6);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
