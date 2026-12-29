/**
 * Title: Tribute to Wojciech Fangor: SM 33
 * 1974. Oil on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1280, 1282);
  describe("SM 33, after Wojciech Fangor.");
  noLoop();
}

// Inner and outer radii of the red, green and blue glazes at twelve angles.
// Each triple records the dark shoulder, midpoint and light shoulder of a fade.
const sections=[
  [[193,247,302,488,517,547], [184,236,282,417,474,530], [160,215,269,395,435,496]],
  [[203,261,316,486,515,550], [196,247,294,426,478,537], [174,230,280,402,442,507]],
  [[202,264,322,449,514,546], [197,252,296,425,489,537], [182,237,288,401,450,518]],
  [[194,242,299,432,490,532], [194,245,291,433,491,532], [190,263,298,423,484,539]],
  [[179,223,257,426,478,535], [192,238,282,447,492,543], [202,266,300,461,522,556]],
  [[163,199,230,408,468,534], [175,226,269,433,495,542], [189,256,285,459,524,554]],
  [[153,193,223,398,463,530], [167,219,265,426,486,538], [186,251,282,459,513,555]],
  [[157,193,237,397,463,530], [171,215,267,423,488,537], [183,247,286,456,517,554]],
  [[163,200,257,402,470,525], [174,212,263,420,482,528], [178,241,281,426,509,541]],
  [[172,219,283,409,495,535], [175,217,272,402,488,533], [167,218,272,388,474,539]],
  [[179,240,290,482,516,538], [178,228,279,407,477,520], [166,214,263,397,444,500]],
  [[191,248,295,486,519,543], [184,234,279,418,476,527], [167,210,264,400,439,496]],
];

function draw() {
  const sectorCount=720;
  const stops=Array.from({length:sectorCount},(_,i)=>{
    const t=i*sections.length/sectorCount, j=floor(t), f=t-j;
    const next=sections[(j+1)%sections.length];
    return sections[j].map((channel,c)=>channel.map((radius,k)=>lerp(radius,next[c][k],f)));
  });
  loadPixels();
  for (let y=0;y<height;y++) {
    for (let x=0;x<width;x++) {
      const dx=x-640, dy=y-654, radius=Math.hypot(dx,dy);
      const index=(Math.round(Math.atan2(dy,dx)*sectorCount/TWO_PI)+sectorCount)%sectorCount;
      const grain=random(-2.2,2.2);
      const offset=4*(y*width+x);
      for (let c=0;c<3;c++) {
        const [a,b,d,e,f,g]=stops[index][c];
        const rise=1/(1+Math.exp((b-radius)*4.8/(d-a)));
        const fade=1/(1+Math.exp((radius-f)*4.8/(g-e)));
        const base=[10,16,20][c], peak=[245,248,253][c];
        pixels[offset+c]=base+(peak-base)*rise*fade+grain;
      }
      pixels[offset+3]=255;
    }
  }
  updatePixels();
}
