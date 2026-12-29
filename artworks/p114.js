/**
 * Title: Tribute to Lothar Quinte: Quasar
 * 1973. Screenprint in 13 colours.
 */

function setup() {
  pixelDensity(1);
  createCanvas(1000, 1000);
  describe("Quasar, after Lothar Quinte.");
  noLoop();
}

// The thin rim plates have slightly displaced centres. The interior
// steps expand in width as their inks approach the black centre.
const plates=[
  [500,501,976,'#d4c52d'], [499,502,967,'#b59c2d'],
  [500,503.5,958,'#79bdc6'], [499,501,949,'#a0587e'],
  [500,501,927,'#475566'], [500,501,883,'#2a394a'],
  [500,501,837,'#252c3d'], [500,501,769,'#1c2330'],
  [500,500,679,'#111824'], [500,501,564,'#0b1018'],
  [500,500,426,'#05090f'], [500,500,253,'#020307'],
];

function draw() {
  background('#c2c7ca');
  noStroke();
  for (const [x,y,diameter,ink] of plates) {
    fill(ink);
    circle(x,y,diameter);
  }
  paperGrain(1.6);
}

function paperGrain(strength) {
  loadPixels();
  for (let i = 0; i < pixels.length; i += 4) {
    const grain = random(-strength, strength);
    for (let c = 0; c < 3; c++) pixels[i+c] += grain;
  }
  updatePixels();
}
