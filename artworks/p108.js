/**
 * Title: Tribute to Ellsworth Kelly: Orange Blue
 * 1957. Oil on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1702);
  describe("Orange Blue, after Ellsworth Kelly.");
  noLoop();
}

// The notches between the five lobes belong to one continuous silhouette.
// Short quadratic joins soften the bends but leave the pointed inlets intact.
const silhouette=[
  [608,26], [483,54], [396,85], [309,156], [310,266], [465,413], [474,443],
  [425,423], [375,383], [294,358], [259,362], [165,411], [126,551], [47,653],
  [39,737], [60,802], [67,890], [95,1020], [118,1068], [166,1120], [188,1122],
  [298,1048], [412,928], [587,888], [612,889], [514,932], [449,1030], [361,1108],
  [328,1179], [306,1329], [366,1385], [462,1503], [555,1552], [736,1669], [914,1497],
  [1003,1369], [1001,1317], [986,1286], [783,1104], [833,1106], [936,1176], [1041,1208],
  [1117,1242], [1152,1150], [1188,1093], [1238,869], [1182,725], [1140,655], [1115,641],
  [914,641], [868,677], [824,693], [782,746], [734,782], [745,743], [748,671],
  [764,601], [774,590], [829,571], [875,571], [922,629], [1047,603], [1081,586],
  [1148,517], [1186,458], [1144,363], [1117,330], [1060,340], [986,371], [1001,346],
  [1095,268], [1104,242], [1092,183], [1056,119], [1008,96], [805,57], [781,45],
];

function draw() {
  background('#fffefa');
  noStroke();
  fill('#205184');
  rect(24,22,1234,1657,10);
  const ctx=drawingContext, pts=silhouette;
  ctx.beginPath();
  for (let i=0;i<pts.length;i++) {
    const [x,y]=pts[i], prev=pts[(i+pts.length-1)%pts.length], next=pts[(i+1)%pts.length];
    const a=[lerp(x,prev[0],.16),lerp(y,prev[1],.16)];
    if (i===0) ctx.moveTo(...a);
    else ctx.lineTo(...a);
    ctx.quadraticCurveTo(x,y,lerp(x,next[0],.16),lerp(y,next[1],.16));
  }
  ctx.closePath();
  ctx.fillStyle='#cc711d';
  ctx.fill();
  loadPixels();
  for (let y=22;y<1679;y++) {
    for (let x=24;x<1258;x++) {
      const i=4*(y*width+x);
      const weave=1.5*cos(x*2+y*.7)*sin(y*1.7);
      const drag=6*(noise(x/55,y/15)-.5)+weave+random(-2.5,2.5);
      for (let c=0;c<3;c++) pixels[i+c]+=drag;
    }
  }
  updatePixels();
}
