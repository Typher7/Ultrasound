// Ultrasonic Sensor (HC-SR04) Distance Reader

// Pin definitions
const int trigPin = 9;
const int echoPin = 8;

// Variables
long duration;
float distance;

void setup() {
  Serial.begin(9600);   // Start Serial Monitor
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  // Ensure trigger is LOW
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);

  // Send 10µs pulse to trigger
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  // Read echo pulse duration
  duration = pulseIn(echoPin, HIGH);

  // Convert to distance (cm)
  distance = duration * 0.034 / 2;

  // Print to Serial Monitor
  // Serial.print("Distance: ");
  Serial.println(distance);
  // Serial.println(" cm");

  delay(300); // small delay
}