/**
 * Title: Tribute to Alexander Keith Johnston: Sun, from Atlas of Astronomy
 * 1869. Book illustration.
 */

function setup() {
  pixelDensity(1);
  createCanvas(900, 820);
  describe("Sun, from Atlas of Astronomy, after Alexander Keith Johnston.");
  noLoop();
}

// Print density tapers out from the warm centre. A ring of uneven rays
// modulates that density, leaving individual grains visible even in the halo.
function draw() {
  const rayCount=39;
  const reach=Array.from({length:rayCount},()=>random(.76,1.16));
  loadPixels();
  for (let y=0;y<height;y++) {
    for (let x=0;x<width;x++) {
      const dx=x-(width-1)/2, dy=y-(height-1)/2, radius=Math.hypot(dx,dy);
      const angle=Math.atan2(dy,dx), t=(angle+PI)*rayCount/TWO_PI;
      const phase=t+.30*sin(3*angle)+.14*sin(7*angle)+.10*sin(radius/88+angle*4);
      const ray=(.5+.5*cos(TWO_PI*phase))**1.35;
      const envelope=Math.exp(-((radius-236)**2)/(2*67**2));
      const beam=reach[(Math.round(phase)+rayCount)%rayCount];
      const radial=1/(1+Math.exp((radius-252)/44));
      const density=constrain(radial+envelope*(ray-.46)*beam*.48,0,1);
      const local=noise(x*.37,y*.37);
      const fleck=constrain(density+(random()-.5)*.72+(local-.5)*1.7,0,1);
      const roughness=2.8*sqrt(density*(1-density));
      const gold=constrain(density+(fleck-.5)*roughness,0,1);
      const grain=random(-7,7)+15*(noise(x/9,y/9)-.5);
      const i=4*(y*width+x);
      pixels[i]=85+gold*141+grain;
      pixels[i+1]=137+gold*59+grain;
      pixels[i+2]=149-gold*17+grain;
      pixels[i+3]=255;
    }
  }
  updatePixels();
}
