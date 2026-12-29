/**
 * Title: Tribute to Beth Ganz: Bathymetric I
 * 2013. Brush and ink on kozo shi.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1600, 1265);
  describe("Bathymetric I, after Beth Ganz.");
  noLoop();
}

// A deformed depth field folds the contour lines together. Three scales of
// displacement let long calm sweeps break into small peninsulas and islands.
function depthAt(x,y) {
  const u=x/width;
  const ridge=365-332*Math.exp(-((u-.26)**2)/.013)
    +252*Math.exp(-((u-.65)**2)/.005)-112*Math.exp(-((u-.90)**2)/.034);
  const warpX=x+100*(noise(x/245+6,y/260+2)-.5);
  const warpY=y+85*Math.sin(x/170+y/154)+55*(noise(x/64,y/81+11)-.5);
  const fold=noise(warpX/96,warpY/102+21)-.5;
  const curl=noise(warpX/28+fold*4,warpY/39-fold*4)-.5;
  const crest=exp(-((u-.265)**2)/.012);
  const relief=(170+130*crest)*fold+(90+95*crest)*curl;
  return y-ridge+relief+105*Math.sin(warpY/75+warpX/161+fold*3)
    +54*Math.sin(warpX/94-warpY/115+fold*4)+20*(noise(x/9,y/10)-.5);
}

function draw() {
  noiseSeed(2013);
  background('#eeeade');
  const step=2.8, cols=ceil(width/step)+1, rows=ceil(height/step)+1;
  const depth=new Float32Array(cols*rows);
  for (let j=0;j<rows;j++) {
    for (let i=0;i<cols;i++) depth[j*cols+i]=depthAt(i*step,j*step);
  }
  const ctx=drawingContext, inks=['#132843','#315d81','#7896a3','#22537d','#142338'];
  // Interpolate each crossing on its cell edge. A saddle pairs its edges
  // according to the average depth, so neighbouring isolines stay continuous.
  for (let level=0;level<69;level++) {
    const target=level*23-25;
    ctx.beginPath();
    for (let j=0;j<rows-1;j++) {
      for (let i=0;i<cols-1;i++) {
        const k=j*cols+i;
        const a=depth[k], b=depth[k+1], c=depth[k+cols+1], d=depth[k+cols];
        if (target<Math.min(a,b,c,d) || target>=Math.max(a,b,c,d)) continue;
        const x=i*step,y=j*step, hits=[];
        if ((a>target)!==(b>target)) hits.push([x+step*(target-a)/(b-a),y]);
        if ((b>target)!==(c>target)) hits.push([x+step,y+step*(target-b)/(c-b)]);
        if ((d>target)!==(c>target)) hits.push([x+step*(target-d)/(c-d),y+step]);
        if ((a>target)!==(d>target)) hits.push([x,y+step*(target-a)/(d-a)]);
        if (hits.length===4 && (((a+b+c+d)/4>target)!==(a>target))) hits.push(hits.shift());
        for (let h=0;h<hits.length;h+=2) {
          ctx.moveTo(...hits[h]); ctx.lineTo(...hits[h+1]);
        }
      }
    }
    ctx.lineWidth=[1.48,.92,.80,1.65,1.2][level%5];
    ctx.lineCap='round';
    ctx.strokeStyle=inks[level%inks.length];
    ctx.stroke();
  }
  paperGrain(2.7);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
