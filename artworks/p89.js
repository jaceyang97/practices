/**
 * Title: Tribute to Lyubov Popova: Painterly Architectonic
 * After the supplied reference, 1917. Oil on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(960, 777);
  describe("Painterly Architectonic, after Lyubov Popova, 1917.");
  noLoop();
}

function draw() {
  background('#bfb39e');
  noStroke();
  paintPlane('#9d1f15', 611,110, 744,9, 960,94, 960,148, 738,90);
  paintPlane('#b97980', 145,58, 960,181, 960,477, 783,777, 653,777, 23,626);
  fill('#353632');
  beginShape();
  vertex(427,-4); vertex(546,-4); vertex(784,56); vertex(944,643);
  bezierVertex(768,565, 389,682, 244,765);
  endShape(CLOSE);
  paintPlane('#0e0e0c', 476,23, 571,48, 219,660, 142,627);
  paintPlane('#af3214', 88,0, 918,371, 584,778, 477,778);
  paintPlane('#d5d1c9', 571,333, 820,231, 872,547, 645,477);

  // Sparse hairline craquelure is most legible on the pale forward plane.
  noFill();
  strokeWeight(0.65);
  for (let i = 0; i < 1700; i++) {
    let x = random(width), y = random(height), angle = random(TWO_PI);
    stroke(62,43,33,random(5,18));
    beginShape();
    vertex(x,y);
    for (let j = 0; j < 4; j++) {
      angle += random(-0.6,0.6);
      x += 5*cos(angle); y += 5*sin(angle);
      vertex(x,y);
    }
    endShape();
  }
  surface(6, 13);
}

function paintPlane(ink, ...points) {
  fill(ink);
  beginShape();
  for (let i = 0; i < points.length; i += 2) vertex(points[i], points[i + 1]);
  endShape(CLOSE);
}

// A low-frequency pigment field underneath finer, uncorrelated surface grain.
function surface(grain, pigment) {
  loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = 4 * (x + y * width);
      const variation = random(-grain, grain) + pigment * (noise(x / 44, y / 40) - 0.5);
      for (let c = 0; c < 3; c++) pixels[offset + c] += variation;
    }
  }
  updatePixels();
}
