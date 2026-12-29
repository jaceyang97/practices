/**
 * Title: Tribute to Helen Lundeberg: Untitled (May Planet)
 * 1969. Acrylic on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(750, 753);
  describe("Untitled (May Planet), after Helen Lundeberg.");
  noLoop();
}

// Sixteen radial measurements per boundary retain the shifts in centre
// and the flattened crowns of the individual hand-painted bands.
const bands=[
  ['#efd08d', [255, 257, 257, 254, 250, 246, 242, 237, 235, 232, 233, 237, 240, 245, 250, 252]],
  ['#f0b62e', [244, 225, 210, 203, 200, 204, 211, 215, 222, 228, 229, 207, 191, 191, 211, 233]],
  ['#ee9e50', [202, 189, 170, 157, 154, 161, 175, 192, 204, 193, 172, 153, 149, 160, 183, 201]],
  ['#de8477', [163, 140, 116, 105, 105, 118, 135, 144, 139, 128, 119, 108, 105, 113, 134, 162]],
  ['#df5008', [144, 123, 104, 90, 87, 95, 109, 123, 125, 114, 98, 84, 80, 85, 106, 136]],
  ['#cd3c04', [131, 110, 89, 78, 76, 86, 105, 118, 116, 104, 87, 74, 71, 77, 96, 123]],
  ['#c51d03', [124, 103, 80, 70, 69, 77, 94, 114, 112, 94, 76, 67, 66, 72, 90, 116]],
  ['#a10503', [100, 85, 70, 63, 63, 71, 84, 94, 93, 82, 69, 60, 58, 63, 76, 95]],
  ['#961f2a', [89, 80, 67, 60, 59, 64, 72, 81, 83, 75, 64, 56, 54, 56, 66, 82]],
  ['#7f3d40', [69, 63, 54, 48, 45, 49, 56, 63, 65, 63, 55, 46, 43, 43, 51, 63]],
];

function draw() {
  background('#f2ead6');
  noStroke();
  for (const [tone,radii] of bands) {
    fill(tone);
    beginShape();
    for (let j=-1;j<=radii.length+1;j++) {
      const k=(j+radii.length)%radii.length;
      const angle=TWO_PI*k/radii.length;
      curveVertex(366+cos(angle)*radii[k],373+sin(angle)*radii[k]);
    }
    endShape(CLOSE);
  }
  paperGrain(2.6);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let channel = 0; channel < 3; channel++) pixels[i + channel] += grain;
  }
  updatePixels();
}
