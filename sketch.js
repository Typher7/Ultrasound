let serial;
let latestData = 0; // distance in cm

let radius = 100;
let velocity = 0;
let targetRadius = 150;

let k = 0.05;   // spring stiffness
let damping = 0.9;

function setup() {
  createCanvas(windowWidth, windowHeight);
  setupSerial();
}

function draw() {
  background(20);

  // Map distance to blob size (closer = bigger)
  let sensorTarget = map(latestData, 1, 200, 220, 80);
  sensorTarget = constrain(sensorTarget, 80, 220);

  // Smooth motion
  targetRadius = lerp(targetRadius, sensorTarget, 0.1);

  // Spring physics
  let displacement = targetRadius - radius;
  let acceleration = k * displacement;
  velocity += acceleration;
  velocity *= damping;
  radius += velocity;

  // Color based on distance
  let c = map(latestData, 1, 200, 255, 50);
  noStroke();
  fill(c, 150, 255 - c);
  circle(width / 2, height / 2, radius);

  // Display value
  fill(255);
  textSize(16);
  text('Distance (cm): ' + nf(latestData, 1, 2), 20, 30);
  text('Ultrasonic Blob', 20, 50);
}

function setupSerial() {
  serial = new p5.SerialPort();
  serial.list(); // show available ports
  serial.open('COM4'); // replace with your Arduino port
  serial.on('data', gotData);
}

function gotData() {
  let currentString = serial.readLine();
  if (!currentString) return;
  currentString = currentString.trim();
  if (!currentString) return;

  let num = Number(currentString);
  if (!isNaN(num)) {
    latestData = num;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}