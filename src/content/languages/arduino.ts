import type { LanguageContent } from "@/types/content";

export const arduinoContent: LanguageContent = {
  slug: "arduino",
  name: "Arduino",
  shortName: "ARD",
  category: "others",
  difficulty: "Beginner",
  estimatedMinutes: 55,
  badgeColor: "#0d9488",
  tagline: "Hands-on microcontroller programming for sensors, LEDs, and hardware.",
  summary:
    "Arduino sketches use simplified C/C++ with two core functions — setup() and loop() — making it easy to read sensors, drive LEDs, control motors, and communicate over serial ports on affordable microcontroller boards.",
  uses: [
    "Weather stations, soil monitors, and indoor sensor nodes",
    "LED indicators, button panels, and interactive prototypes",
    "Simple robotics, servo control, and hobby automation",
    "Learning electronics fundamentals (voltage, PWM, pull-up resistors)",
    "Quick hardware proof-of-concepts before custom PCBs",
  ],
  theory: [
    {
      title: "1. setup() and loop()",
      content:
        "setup() runs exactly once after power-up or reset to configure pin modes and serial communication. loop() then repeats continuously forever, reading inputs and updating outputs.",
      keyPoints: [
        "Set pinMode(pin, INPUT_PULLUP) for simple button wiring without external resistors.",
        "Always check voltage limits (5V vs 3.3V) before connecting sensors.",
        "Use current-limiting resistors (e.g. 220–330 Ω) in series with LEDs.",
      ],
    },
    {
      title: "2. Non-Blocking Timing with millis()",
      content:
        "delay() freezes the entire microcontroller so buttons feel unresponsive. Comparing millis() - lastTick >= interval lets you blink LEDs, read sensors, and react to buttons smoothly at the same time.",
      keyPoints: [
        "Store timestamps in unsigned long variables so subtraction handles rollover cleanly.",
        "Debounce mechanical button presses over 20–50 ms.",
        "Print diagnostics carefully using Serial.begin(9600) or 115200.",
      ],
    },
    {
      title: "3. Digital, Analog & PWM Signals",
      content:
        "Digital pins read/write HIGH or LOW. Analog input pins convert voltage levels into integers (commonly 0–1023). PWM pins simulate variable brightness or speed using analogWrite(pin, 0–255).",
      keyPoints: [
        "Only pins marked PWM support hardware analogWrite().",
        "Keep interrupt service routines tiny and mark shared flags volatile.",
        "Never drive heavy motors directly from GPIO pins — use drivers.",
      ],
    },
  ],
  codeExamples: [
    {
      title: "Non-Blocking LED Blink with millis()",
      language: "cpp",
      code: `const int LED_PIN = 13;
const unsigned long INTERVAL_MS = 500;

unsigned long previousMillis = 0;
int ledState = LOW;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  if (now - previousMillis >= INTERVAL_MS) {
    previousMillis = now;
    ledState = (ledState == LOW) ? HIGH : LOW;
    digitalWrite(LED_PIN, ledState);
    Serial.println(ledState == HIGH ? "LED ON" : "LED OFF");
  }
}`,
      explanation:
        "Because subtraction uses unsigned long, timing remains reliable even after millis() overflows ~49 days later, and loop() stays responsive.",
      output: "Blinks LED every 500ms and logs state without blocking button checks.",
    },
    {
      title: "Reading a Button with INPUT_PULLUP",
      language: "cpp",
      code: `const int BUTTON_PIN = 2;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  bool pressed = (digitalRead(BUTTON_PIN) == LOW);
  if (pressed) {
    Serial.println("Button pressed!");
    delay(150); // simple demo pause
  }
}`,
      explanation:
        "INPUT_PULLUP activates an internal resistor holding the pin HIGH until the button connects it to GND (LOW).",
      output: "Logs Button pressed! reliably when pressed to ground.",
    },
  ],
  cheatSheet: [
    { topic: "Pin setup", syntax: "pinMode(pin, OUTPUT | INPUT_PULLUP);", note: "Configure in setup()" },
    { topic: "Digital I/O", syntax: "digitalWrite(p, HIGH); digitalRead(p);", note: "Binary signals" },
    { topic: "Analog read", syntax: "int raw = analogRead(A0);", note: "0–1023 on 10-bit ADC" },
    { topic: "PWM output", syntax: "analogWrite(pin, 128);", note: "0–255 duty cycle" },
    { topic: "Non-blocking", syntax: "if (millis() - prev >= 500)", note: "Avoid delay() freezes" },
    { topic: "Serial debug", syntax: "Serial.begin(9600); Serial.println(val);", note: "Inspect live values" },
  ],
  quiz: [
    {
      question: "Why should millis() usually be preferred over delay() in multi-task sketches?",
      options: [
        "delay() uses too much flash memory",
        "delay() blocks the CPU, preventing buttons and sensors from responding during the wait",
        "millis() disables interrupts",
        "delay() only works in setup()",
      ],
      correctIndex: 1,
      explanation: "Checking elapsed millis() keeps loop() responsive to multiple inputs and timers concurrently.",
    },
    {
      question: "When using INPUT_PULLUP on a button wired to ground, what does digitalRead() return while pressed?",
      options: ["HIGH", "LOW", "1023", "-1"],
      correctIndex: 1,
      explanation: "The internal pull-up holds the pin HIGH at rest; pressing pulls it to GND (LOW).",
    },
    {
      question: "Which variable type should store millis() timestamps?",
      options: ["int", "float", "unsigned long", "char"],
      correctIndex: 2,
      explanation: "unsigned long holds 32-bit positive timestamps and handles rollover subtraction accurately.",
    },
    {
      question: "Why place a resistor in series with an LED?",
      options: [
        "To change LED color",
        "To limit current and protect both the LED and GPIO pin from damage",
        "To store energy",
        "To enable PWM",
      ],
      correctIndex: 1,
      explanation: "Without a current-limiting resistor, an LED draws excessive current and can burn out.",
    },
  ],
  interviewQuestions: [
    {
      question: "What is PWM (Pulse Width Modulation)?",
      answer: "PWM rapidly toggles a digital pin ON and OFF at a fixed frequency. Changing the duty cycle (fraction of time ON) controls average delivered power — ideal for dimming LEDs or varying motor speed.",
      level: "Beginner",
    },
    {
      question: "Explain switch bounce and how to debounce a button.",
      answer: "Mechanical contacts briefly chatter open and closed when pressed, creating false rapid edges. Software debouncing ignores state changes until the input stays stable for 20–50 ms.",
      level: "Intermediate",
    },
    {
      question: "Why mark variables modified inside an interrupt as volatile?",
      answer: "volatile prevents the compiler from caching the variable in a register so loop() always reads the updated value written by the ISR.",
      level: "Intermediate",
    },
    {
      question: "How do you avoid brownouts when powering motors or servos?",
      answer: "Supply high-current loads from a dedicated external power source with a shared ground and flyback diode/driver instead of drawing current through the board's voltage regulator.",
      level: "Advanced",
    },
  ],
  roadmap: [
    { step: 1, title: "Pins & Serial Monitor", description: "Learn setup/loop, LED circuits, resistors, and Serial prints.", topics: ["setup/loop", "pinMode", "Resistors", "Serial"] },
    { step: 2, title: "Buttons & Non-Blocking Time", description: "Use INPUT_PULLUP, debouncing, and millis() timers.", topics: ["INPUT_PULLUP", "Debounce", "millis()"] },
    { step: 3, title: "Analog Sensors & PWM", description: "Read light/temp sensors and fade LEDs smoothly.", topics: ["analogRead", "PWM", "map()"] },
    { step: 4, title: "I2C / SPI Modules", description: "Connect displays and accurate digital sensors.", topics: ["I2C", "SPI", "Libraries"] },
    { step: 5, title: "Power & Reliability", description: "Protect circuits, use watchdogs, and handle sleep modes.", topics: ["External power", "Interrupts", "volatile"] },
  ],
  projects: {
    beginner: [
      { title: "Dimmer Desk Indicator", description: "Fade an LED smoothly using a potentiometer, analogRead, map(), and PWM output.", skills: ["analogRead", "PWM", "map()"], estimatedTime: "3 hours" },
    ],
    intermediate: [
      { title: "Non-Blocking Traffic Signal", description: "Coordinate LED phases with a pedestrian button using millis() state machines and debouncing.", skills: ["State machine", "millis()", "Debounce"], estimatedTime: "6 hours" },
    ],
    advanced: [
      { title: "Environment Data Logger", description: "Sample temperature/light sensors on intervals, display rolling averages on I2C, and stream CSV over Serial.", skills: ["I2C", "Sensors", "Serial CSV"], estimatedTime: "12 hours" },
    ],
  },
};
