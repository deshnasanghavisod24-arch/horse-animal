function setup() {
  createCanvas(800, 600);
  noLoop();
}

function draw() {
  background(245);

  // pastel palette (not too light)
  let colors = [
    color(173, 216, 230), // pastel blue
    color(255, 182, 193), // pastel pink
    color(144, 238, 144), // pastel green
    color(255, 218, 128), // pastel yellow
    color(200, 162, 200), // pastel purple
    color(255, 179, 128)  // pastel orange
  ];

  strokeWeight(2);

  // --- Circles ---
  fill(colors[0]);
  stroke(darker(colors[0]));
  ellipse(150, 150, 150, 150); // big circle

  fill(colors[1]);
  stroke(darker(colors[1]));
  ellipse(650, 120, 70, 70);   // small circle

  // --- Triangles ---
  fill(colors[2]);
  stroke(darker(colors[2]));
  triangle(100, 500, 200, 300, 300, 500); // big triangle

  fill(colors[4]);
  stroke(darker(colors[4]));
  triangle(400, 250, 430, 200, 460, 250); // small triangle 1

  fill(colors[5]);
  stroke(darker(colors[5]));
  triangle(500, 350, 530, 300, 560, 350); // small triangle 2

  // --- Hexagons ---
  fill(colors[3]);
  stroke(darker(colors[3]));
  drawPolygon(600, 300, 60, 6); // hexagon 1

  fill(colors[4]);
  stroke(darker(colors[4]));
  drawPolygon(300, 400, 50, 6); // hexagon 2

  // --- Rectangle ---
  fill(colors[1]);
  stroke(darker(colors[1]));
  rect(450, 450, 200, 80, 12); // rectangle with rounded corners
}

// helper: draw regular polygon
function drawPolygon(x, y, radius, npoints) {
  let angle = TWO_PI / npoints;
  beginShape();
  for (let a = 0; a < TWO_PI; a += angle) {
    let sx = x + cos(a) * radius;
    let sy = y + sin(a) * radius;
    vertex(sx, sy);
  }
  endShape(CLOSE);
}

// helper: make stroke slightly darker than fill
function darker(c) {
  return color(
    red(c) * 0.7,
    green(c) * 0.7,
    blue(c) * 0.7
  );
}
