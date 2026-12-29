/**
 * Title: Tribute to Tomás Maldonado: Desde un sector (From a Sector)
 * After the supplied reference, 1953. Oil on canvas.
 */

function setup() {
  pixelDensity(1);
  createCanvas(965, 967);
  describe("Desde un sector (From a Sector), after Tomás Maldonado, 1953.");
  noLoop();
}

function draw() {
  background('#f7f4ef');
  noStroke();
  // The left fields stop short of the axis, leaving a tapering white interval.
  paintPlane('#f0eae2', 0,0, 526,0, 498,474, 0,474);
  paintPlane('#d6dbce', 0,478, 460,514, 500,967, 0,967);
  paintPlane('#202022', 526,0, 571,0, 563,407, 523,450);
  paintPlane('#558cca', 523,450, 563,407, 562,502, 523,502);
  paintPlane('#355f98', 631,0, 965,0, 965,967, 500,967, 557,536, 562,502);

  // Small facets carry the diagonal from the axis into the blue sector.
  paintPlane('#242222', 460,514, 497,476, 523,502, 488,540);
  paintPlane('#693730', 488,540, 523,502, 557,536, 522,571);
  paintPlane('#89a9cd', 562,502, 596,501, 596,535, 557,536);
  paintPlane('#c58875', 596,501, 631,500, 655,533, 596,535);
  paintPlane('#ede9df', 655,533, 691,532, 675,558);
  paintPlane('#141619', 675,558, 691,532, 715,548, 699,574);
  paintPlane('#7d9fc7', 675,558, 699,574, 682,600, 657,584);
  surface(3, 7);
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
