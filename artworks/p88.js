/**
 * Title: Tribute to El Lissitzky: Proun 1 C
 * After the supplied reference, 1919.
 */

function setup() {
  pixelDensity(1);
  createCanvas(960, 954);
  describe("Proun 1 C, after El Lissitzky, 1919.");
  noLoop();
}

function draw() {
  background('#e2dfd2');
  noStroke();
  // Rear plane and the low cream shelf.
  paintPlane('#252627', 282,148, 669,147, 669,322, 283,322);
  paintPlane('#615b4f', 255,391, 416,391, 416,414, 278,414);
  paintPlane('#d7cfc0', 255,321, 416,321, 416,392, 255,391);

  // The central slab has two visible returns. The narrow fin occludes both.
  paintPlane('#554f42', 415,483, 625,483, 658,519, 452,520);
  paintPlane('#47463e', 624,202, 658,236, 658,519, 624,484);
  paintPlane('#b0a795', 415,202, 625,202, 625,484, 415,484);
  paintPlane('#292722', 603,272, 610,272, 610,526, 688,601, 686,606, 603,529);
  paintPlane('#929089', 610,286, 689,354, 687,601, 610,525);
  paintPlane('#343a48', 664,416, 691,416, 690,452, 665,452);
  paintPlane('#4a4840', 694,177, 708,189, 708,435, 693,423);
  paintPlane('#b4ac9f', 658,419, 694,419, 708,435, 665,426);
  paintPlane('#e8e4da', 658,177, 694,177, 693,420, 659,420);

  // Peripheral marks and the cropped construction entering from below.
  fill('#282824');
  circle(38,355,15);
  stroke('#393831');
  strokeWeight(1.6);
  line(0,341,36,341);
  line(833,441,890,441);
  strokeWeight(0.9);
  noFill();
  beginShape();
  for (const [x,y] of [[875,444],[875,504],[908,504],[908,872],[958,922]]) vertex(x,y);
  endShape();
  line(908,767,931,789);
  line(931,789,931,895);
  stroke('#333749');
  strokeWeight(2);
  line(833,473,875,473);
  line(833,492,875,492);
  noStroke();
  paintPlane('#aaa69a', 157,837, 255,837, 255,954, 158,954);
  paintPlane('#676558', 255,837, 277,859, 279,954, 255,954);
  paintPlane('#47483f', 247,876, 405,877, 405,954, 247,954);
  paintPlane('#727064', 405,877, 415,888, 415,954, 405,954);
  paintPlane('#c9c2b2', 416,922, 450,921, 456,929, 456,954, 415,954);

  // Fine, broken vertical checking follows the ground of the panel.
  strokeWeight(0.7);
  for (let i = 0; i < 4500; i++) {
    const x = random(width), y = random(height);
    stroke(73, 62, 48, random(6, 27));
    noFill();
    bezier(x,y, x+2,y+9, x-2,y+17, x+random(-2,2),y+random(19,39));
  }
  surface(10, 13);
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
