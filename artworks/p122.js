/**
 * Title: Tribute to Milton Glaser: The Overlook Press Publication
 * 1973.
 */

function setup() {
  pixelDensity(1);
  createCanvas(840, 924);
  describe("The Overlook Press Publication, after Milton Glaser.");
  noLoop();
}

function face(points,ink) {
  fill(ink);
  beginShape();
  for (const [x,y] of points) vertex(x,y);
  endShape(CLOSE);
}

// Extrude one three-step profile. The sign of the vertical displacement
// determines whether the treads or the underside is visible.
function stairs(x,base,w,h,dx,dy,mirror,darkTreads) {
  push();
  translate(x,base);
  scale(mirror,1);
  const profile=[[0,0],[0,-h],[w/3,-h],[w/3,-h*2/3],[w*2/3,-h*2/3],
    [w*2/3,-h/3],[w,-h/3],[w,0]];
  const back=profile.map(([px,py])=>[px+dx,py+dy]);
  stroke('#223656'); strokeWeight(.9); strokeJoin(ROUND);
  face(back,'#365697');
  for (let i=0;i<profile.length;i++) {
    const j=(i+1)%profile.length;
    const [ax,ay]=profile[i], [bx,by]=profile[j];
    if ((by-ay)*dx-(bx-ax)*dy<=0) continue;
    const horizontal=ay===by;
    const dark=horizontal && darkTreads;
    face([profile[i],profile[j],back[j],back[i]], dark ? '#101b34' : horizontal ? '#4669aa' : '#3b5f9f');
  }
  face(profile,'#4769ac');
  pop();
}

function draw() {
  background('#fffefd');
  const bases=[124,248,374,500,627,754,882];
  const depths=[27,21,2,-12,-19,-27,-37];
  const positions=[40,179,319,543,682,810];
  bases.forEach((base,r)=>{
    for (let c=0;c<6;c++) {
      const distance=min(c,5-c);
      stairs(positions[c]-r*.35,base,85,84,[41,27,8][distance],
        depths[r],c<3?1:-1,(r<2&&distance===0)||(r>=3&&r<=5&&distance>0));
    }
  });
  paperGrain(2);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
