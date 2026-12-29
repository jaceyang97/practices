/**
 * Title: Tribute to Diana Lange: Hommage à Long-Lost Drawing
 * 2014. Digital drawing (Processing).
 */

function setup() {
  pixelDensity(1);
  createCanvas(800, 800);
  describe("Hommage à Long-Lost Drawing, after Diana Lange.");
  noLoop();
}

// Heights of the ridges at successive stations across the sheet. Narrow
// strips split and rejoin, and the hatching changes slope across each ridge.
const ridges=[
  [28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],
  [76,61,71,103,86,81,62,78,79,84,72,94,108,84,76,79,77],
  [161,175,161,181,166,184,166,178,185,176,174,183,187,199,174,168,186],
  [181,172,158,195,205,180,166,179,186,177,193,177,207,213,179,167,187],
  [263,254,232,241,239,224,218,213,231,249,256,260,266,250,239,247,221],
  [301,283,302,299,282,300,278,306,292,306,304,285,299,303,300,277,302],
  [303,283,312,329,306,303,278,312,294,312,300,304,282,314,301,276,310],
  [388,378,369,398,395,398,388,374,367,385,390,383,393,391,385,386,384],
  [423,428,422,395,388,405,389,381,376,386,406,415,416,428,404,403,386],
  [464,460,434,422,434,412,402,398,417,445,454,453,468,447,435,442,418],
  [578,567,560,568,565,561,550,551,555,569,572,579,583,574,569,565,566],
  [604,603,582,577,581,578,566,564,556,568,587,596,603,600,596,589,582],
  [646,647,645,630,626,614,615,621,622,603,598,595,599,606,596,594,607],
  [710,701,687,679,687,681,672,667,665,697,695,709,702,688,685,689,668],
  [759,764,754,752,770,769,768,770,759,771,749,751,763,762,756,759,767],
  Array(17).fill(773),
];
const hatchStyles=[
  [5.1,-.03,.50,95],[4.2,.06,.64,108],[4.15,.18,.76,85],[3.35,-.09,1.1,47],
  [3.25,-.16,.85,93],[4.0,.16,.84,108],[4.12,.16,1.02,52],[4.0,.09,.6,125],
  [5.1,0,.83,79],[3.62,-.12,1.34,40],[4.3,.13,.6,123],[3.9,.17,1.04,59],
  [4.7,-.19,1.12,66],[5.35,-.035,.74,116],[4.8,.17,.85,87],
];
function ridge(index,x) {
  const u=constrain((x-28)*16/740,0,15.9999), i=floor(u), f=u-i;
  const row=ridges[index], a=row[max(0,i-1)], b=row[i], c=row[i+1], d=row[min(16,i+2)];
  const ripple=(index===0 || index===ridges.length-1) ? 0 : 4.4*(noise(x/18,index*.7)-.5);
  return ripple+.5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f*f*f);
}
function draw() {
  background('#efe9dc');
  const ctx=drawingContext;
  hatchStyles.forEach(([spacing,slope,weight,tone],band)=>{
    ctx.save();ctx.beginPath();
    for(let x=28;x<=768;x+=2) {
      const y=ridge(band,x)+1.15;
      if(x===28)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    for(let x=768;x>=28;x-=2)ctx.lineTo(x,max(ridge(band,x)+1,ridge(band+1,x)-1.15));
    ctx.closePath();ctx.clip();
    stroke(tone);strokeWeight(weight);
    for(let x=-150;x<945;x+=spacing*random(.89,1.11)) {
      const tilt=slope+.0017*sin(x/23+band);
      strokeWeight(weight*random(.76,1.22));
      line(x,0,x-tilt*height,height);
    }
    ctx.restore();
  });
  paperGrain(1.5);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
