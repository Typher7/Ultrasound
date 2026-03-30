let serial;
let latestData = 100; // distance in cm

let openAmount = 0;
let velocity = 0;
let targetOpen = 0;

let k = 0.05;
let damping = 0.9;

function setup() {
  createCanvas(windowWidth, windowHeight);
  setupSerial();
}

function draw() {
  background(30);

  // Close = small distance (something in front of door), Open = far
  let sensorTarget = map(latestData, 150, 1, 0, 1);
  sensorTarget = constrain(sensorTarget, 0, 1);

  // Smooth target
  targetOpen = lerp(targetOpen, sensorTarget, 0.1);

  // Spring physics
  let displacement = targetOpen - openAmount;
  let acceleration = k * displacement;
  velocity += acceleration;
  velocity *= damping;
  openAmount += velocity;
  openAmount = constrain(openAmount, 0, 1);

  // LED color: green when object is CLOSE, red when FAR
  let ledColor;
  if (latestData < 30) {
    ledColor = color(0, 200, 80);
  } else {
    ledColor = color(220, 50, 50);
  }

  drawDoor(openAmount, ledColor);
}

function drawDoor(openAmount, ledColor) {
  let doorW  = 160;
  let doorH  = 280;
  let hinge  = width / 2 - doorW / 2;
  let doorY  = height / 2 - doorH / 2;

  // shrink width to simulate door swinging open
  let visibleW = lerp(doorW, 15, openAmount);

  // door frame
  stroke(180);
  strokeWeight(6);
  noFill();
  rect(hinge - 10, doorY - 10, doorW + 20, doorH + 20);

  // door slab
  fill(180, 120, 60);
  stroke(120, 80, 40);
  strokeWeight(2);
  rect(hinge, doorY, visibleW, doorH);

  // doorknob
  if (openAmount < 0.8) {
    fill(220, 180, 50);
    noStroke();
    ellipse(hinge + visibleW * 0.82, doorY + doorH * 0.55, 14, 14);
  }

  // LED lights on the door frame
  noStroke();
  fill(ledColor);
  ellipse(hinge - 30, doorY + 40, 18, 18);
  ellipse(hinge - 30, doorY + 80, 18, 18);

  // label
  fill(255);
  noStroke();
  textAlign(CENTER);
  textSize(20);
  text(openAmount > 0.5 ? 'OPEN' : 'CLOSED', width / 2, doorY + doorH + 50);

  // distance readout
  textSize(16);
  textAlign(LEFT);
  text('Distance (cm): ' + nf(latestData, 1, 2), 20, 30);
}

function setupSerial() {
  serial = new p5.SerialPort();
  serial.list();
  serial.open('COM4'); // change to your port
  serial.on('data', gotData);
  serial.on('error', err => console.error('Serial error:', err));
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