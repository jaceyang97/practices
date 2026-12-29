/**
 * Title: Tribute to Emma Kunz: Work No. 057
 * Pencil and crayon on graph paper.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1149, 1121);
  describe("Work No. 057, after Emma Kunz.");
  noLoop();
}

function facet(ink, points) {
  fill(ink);
  stroke(93, 67, 52, 115);
  strokeWeight(0.8);
  beginShape();
  for (const [x, y] of points) vertex(x, y);
  endShape(CLOSE);
}

// One quarter of the construction, measured from its pin at the origin.
// Each family of lines shares a set of anchors on the folded outer envelope.
function quarter(lower) {
  const lead = lower ? '#468361aa' : '#eb862aa9';
  const pale = lower ? '#64977968' : '#ecab535e';
  noFill();
  strokeWeight(0.7);
  stroke(85,65,57,123);
  for (const rise of [104,137,150,161,172,207]) {
    line(0,0,311,-rise);
    line(311,-rise,0,-rise+68);
  }
  for (const h of [36,47,58,69,104]) {
    line(518,-35,0,-h);
    line(518,-35,0,h);
    line(518,35,0,-h);
  }
  for (const inset of [0,12,23,35,47,69]) {
    line(0,-inset,518,-35);
    line(0,-inset,518,35);
    line(0,-inset,311,-104);
  }
  for (const x of [0,103,135,157,171,207]) {
    line(103,0,x,-312);
    line(223,0,x,-312);
  }
  stroke('#b8775490');
  line(0,-312,207,-312);
  line(207,-312,311,-207);
  line(311,-207,311,0);
  line(311,-104,0,-35);
  line(0,0,311,0);

  // Two long crossing ribbons and the shorter returns flanking them.
  facet(lead, [[84,0],[96,0],[174,-312],[161,-312]]);
  facet(pale, [[103,0],[115,0],[151,-312],[139,-312]]);
  facet(pale, [[188,0],[201,0],[151,-312],[139,-312]]);
  facet(pale, [[211,0],[223,0],[174,-312],[162,-312]]);
  facet(lead, [[84,0],[96,0],[35,-520],[24,-495]]);
  facet(lead, [[103,0],[115,0],[35,-520],[30,-475]]);
  for (const [x,y] of [[103,-62],[52,-248],[52,-390]]) {
    const pigment = lower ? '#ec783db3' : '#db497267';
    facet(pigment, [[x,y-26],[x+5,y],[x,y+29],[x-5,y]]);
  }

  noFill();
  stroke('#c49018');
  strokeWeight(2.4);
  line(0,0,207,-312);
  line(207,-312,155,0);
  strokeWeight(1);
  line(207,-312,260,0);
  stroke(lower ? '#715768' : '#99534a');
  strokeWeight(1.7);
  line(0,-312,52,0);
  line(0,-312,0,0);

  // Faceted terminals of the vertical and horizontal axes.
  facet(lower ? '#405e9da8' : '#e87e50b0', [[0,-553],[35,-519],[0,-312]]);
  for (const level of [415,450,485,519]) {
    stroke(86,57,53,144);
    line(35,-519,0,-level);
    line(0,-level,35*(level-312)/207,-level);
  }
  for (const [left,right,ink] of [[311,415,'#74685e55'],[415,450,'#efb87782'],[450,484,'#766d635e'],[484,518,'#f5a958ae']]) {
    facet(ink, [[left,0],[right,0],[right,-(right-311)/6],[left,-(left-311)/6]]);
  }
  facet('#aa82b66e',[[485,0],[518,-35],[553,0]]);
  noFill();
  stroke('#854c37ac');
  for (const r of [10,19,28,38]) {
    line(0,-r,r,0);
    line(0,-r*.8,r*.8,-r*.8);
    line(r*.8,-r*.8,r*.8,0);
  }
}

function draw() {
  background('#ecdbc5');
  for (let i = 0; i < width; i += 5.75) {
    const major = round(i/5.75)%10 === 0;
    stroke(181,114,78,major ? 64 : 27);
    strokeWeight(major ? 0.8 : 0.35);
    line(i,0,i,height);
    line(0,i,width,i);
  }
  translate(570,557);
  for (const side of [-1,1]) {
    for (const lower of [false,true]) {
      push();
      scale(side,lower ? -1 : 1);
      quarter(lower);
      pop();
    }
  }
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
