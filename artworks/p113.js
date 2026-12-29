/**
 * Title: Tribute to Kohei Sugiura: Cover for Graphic Design No. 6
 * 1962. Offset print (magazine cover).
 */

function setup() {
  pixelDensity(1);
  createCanvas(1097, 1090);
  describe("Cover for Graphic Design No. 6, after Kohei Sugiura.");
  noLoop();
}

const inks={b:'#106bc2', t:'#09517d', g:'#809091', k:'#30232a', p:'#402639', r:'#ee503b', m:'#87372c'};
// Position and height of each horizontal impression, in cover coordinates.
const bands=[
  [234,12,'b'],[298,22,'b'],[341,22,'g'],[363,33,'t'],[396,32,'g'],
  [428,32,'t'],[460,11,'b'],[471,21,'g'],[492,11,'t'],[503,11,'k'],
  [514,21,'b'],[535,10,'t'],[545,11,'g'],[556,11,'t'],[567,22,'p'],
  [589,10,'b'],[599,21,'t'],[620,11,'b'],[631,32,'p'],[663,11,'t'],
  [674,21,'b'],[695,32,'p'],[727,11,'k'],[748,11,'b'],[759,32,'p'],
  [791,21,'m'],[812,11,'b'],[823,21,'p'],[844,11,'r'],[855,21,'m'],
  [876,22,'k'],[898,21,'r'],[919,21,'m'],[940,11,'k'],[951,10,'m'],
  [961,21,'r'],[982,22,'m'],[1004,11,'g'],[1015,21,'m'],[1036,11,'r'],
  [1047,11,'m'],[1058,21,'g'],[1079,33,'m'],[1144,22,'r'],[1208,11,'r'],
];

function draw() {
  background('#f4f2e7');
  noStroke();
  const ctx=drawingContext;
  const widths=[8,15,22,29,36,121,29,23,15,8];
  const starts=[50,93,136,179,222,265,393,436,479,521];
  for (const [top,h,key] of bands) {
    fill(inks[key]);
    for (const offset of [0,512]) {
      starts.forEach((start,i)=>{
        const x=start+offset-top*.003, y=top-183+start*.003;
        quad(x,y,x+widths[i],y+.2,x+widths[i],y+h+.2,x,y+h);
      });
    }
  }
  // Warm ink-free edges of the sheet, including a narrow darkened spine.
  const edge=ctx.createLinearGradient(0,0,width,0);
  for (const [t,c] of [[0,'#b1a17b77'],[.035,'#d5c48a21'],[.08,'#ffffff00'],[.92,'#ffffff00'],[1,'#c7b27535']]) edge.addColorStop(t,c);
  ctx.fillStyle=edge; ctx.fillRect(0,0,width,height);
  paperGrain(4.5);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
