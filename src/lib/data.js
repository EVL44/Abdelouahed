// Single source of truth for portfolio content (mirrors the CV).

export const profile = {
  name: "Abdelouahed ID-BOUBRIK",
  firstName: "Abdelouahed",
  lastName: "ID-BOUBRIK",
  role: "Embedded Systems Engineer",
  tagline: "Automotive software · ADAS · IoT",
  availability: "Seeking a PFE 2027 internship",
  location: "Agadir, Morocco",
  phone: "+212 767 251 378",
  email: "abdelouahedidboubrik@gmail.com",
  linkedin: "https://www.linkedin.com/in/abdelouahed-id",
  github: "https://github.com/EVL44",
  cv: "https://drive.google.com/file/d/1b6kX_1bQ3tSl9zzrpOGTM1Q0NOE9BY26/view?usp=sharing",
  summary:
    "Final-year Master's student in Embedded Systems, focused on automotive software and ADAS. Hands-on experience in C/C++ and Python, serial and vehicle communication protocols (UART, I2C, CAN), real-time computer vision for driver assistance, and Model-Based Design with MATLAB/Simulink. Rigorous, used to testing, log analysis and clear documentation.",
};

export const stats = [
  { num: 5, suffix: "", text: "Embedded & vision projects" },
  { num: 3, suffix: "", text: "Internships completed" },
  { num: 30, suffix: "+", text: "FPS real-time ADAS pipeline" },
  { num: 35, suffix: "+", text: "Tools & technologies" },
];

export const focusAreas = [
  {
    key: "embedded",
    title: "Embedded Firmware",
    text: "C/C++ firmware on ESP32, Arduino and Raspberry Pi. Drivers and buses: UART, I2C, SPI, CAN.",
  },
  {
    key: "automotive",
    title: "Automotive & ADAS",
    text: "Driver monitoring, perception, CAN bus and Model-Based Design with MATLAB/Simulink.",
  },
  {
    key: "drone",
    title: "Flight Systems",
    text: "Pixhawk + ArduPilot integration, sensor calibration, GPS waypoint missions, MAVLink telemetry.",
  },
  {
    key: "vision",
    title: "Edge AI & Vision",
    text: "YOLOv8 and OpenCV running in real time on Raspberry Pi 4/5 at the edge.",
  },
];

export const projects = [
  {
    slug: "autonomous-drone",
    title: "Autonomous Drone",
    subtitle: "Team project · S500 quadcopter",
    category: "Embedded",
    date: "Ongoing",
    status: "ongoing",
    metric: { value: "GPS", label: "waypoint missions" },
    description:
      "Full integration of an S500 quadcopter around a Pixhawk flight controller, from wiring and calibration to autonomous missions.",
    bullets: [
      "Integrated Pixhawk flight controller, GPS, ESCs/motors, RC receiver and telemetry radio.",
      "ArduPilot calibration (IMU, compass, ESC) and autonomous GPS waypoint missions.",
      "Flight log and trace analysis to tune and validate behaviour.",
    ],
    tech: ["Pixhawk", "ArduPilot", "GPS", "C++", "MAVLink", "UART", "I2C"],
  },
  {
    slug: "smart-retail",
    title: "Smart Retail",
    subtitle: "Embedded object recognition",
    category: "Vision",
    date: "Nov. 2026",
    status: "done",
    metric: { value: "RPi 5", label: "on-device inference" },
    description:
      "Real-time perception pipeline that detects and recognises products directly on a Raspberry Pi 5.",
    bullets: [
      "Object detection and recognition with YOLOv8 running on the edge.",
      "OpenCV capture and pre-processing pipeline with a Tkinter operator UI.",
    ],
    tech: ["Raspberry Pi 5", "YOLOv8", "OpenCV", "Python", "Tkinter"],
  },
  {
    slug: "pro-vision",
    title: "Pro-Vision v2.0",
    subtitle: "ADAS driver drowsiness detection",
    category: "ADAS",
    date: "Apr. 2026",
    status: "done",
    metric: { value: ">30", label: "FPS driver monitoring" },
    description:
      "Driver monitoring system that tracks fatigue signs from an onboard camera and alerts in real time.",
    bullets: [
      "Real-time driver monitoring at more than 30 FPS on a Raspberry Pi 4.",
      "ROI extraction and CLAHE contrast processing for robust detection in poor lighting.",
      "Streamlit dashboard for live monitoring and alerts.",
    ],
    tech: ["Python", "OpenCV", "Streamlit", "Raspberry Pi 4"],
  },
  {
    slug: "optiirrig",
    title: "OptiIrrig",
    subtitle: "Smart IoT irrigation",
    category: "IoT",
    date: "Apr. 2026",
    status: "done",
    metric: { value: "ESP32", label: "sensor node + cloud" },
    description:
      "IoT platform that measures soil moisture and drives irrigation pumps, with a cloud backend.",
    bullets: [
      "Soil-moisture sensing and pump control firmware on ESP32 (C/C++).",
      "FastAPI cloud backend for data collection and remote control.",
    ],
    tech: ["ESP32", "C/C++", "Python", "FastAPI"],
  },
  {
    slug: "iise-image-analyzer",
    title: "IISE Image Analyzer Pro",
    subtitle: "MATLAB image processing",
    category: "Vision",
    date: "Apr. 2026",
    status: "done",
    metric: { value: "MATLAB", label: "processing toolkit" },
    description:
      "Desktop image-processing application built in MATLAB for analysis and teaching.",
    bullets: [
      "Edge detection (Sobel), segmentation (Otsu) and histogram analysis.",
    ],
    tech: ["MATLAB", "Image processing", "Sobel", "Otsu"],
  },
];

export const projectCategories = ["All", "Embedded", "ADAS", "IoT", "Vision"];

export const experience = [
  {
    position: "Mobile & Web Developer Intern",
    company: "PayNow",
    location: "Agadir, Morocco",
    duration: "Jul. 2025 – Aug. 2025",
    bullets: [
      "Developed a cross-platform Flutter mobile application integrated with a REST API.",
      "Built a full-stack web platform (Next.js, MongoDB); reduced load times by 25% through caching.",
    ],
  },
  {
    position: "Web Developer Intern",
    company: "Vala Orange",
    location: "Agadir, Morocco",
    duration: "May 2024 – Jun. 2024",
    bullets: [
      "Designed a responsive web application (React.js, Tailwind CSS) with a complete UI/UX redesign.",
    ],
  },
  {
    position: "Web Developer & Technical Support Intern",
    company: "Sud Électronique et Informatique Groupe",
    location: "Agadir, Morocco",
    duration: "Jul. 2023 – Aug. 2023",
    bullets: [
      "WordPress website, SEO optimization, hardware support and database management.",
    ],
  },
];

export const education = [
  {
    degree: "Master's in Computer Engineering & Embedded Systems",
    institution: "Ibn Zohr University – IT Center of Excellence (Tamayouz)",
    duration: "Sep. 2025 – Jun. 2027",
    current: true,
  },
  {
    degree: "Bachelor's in Computer Engineering & Embedded Systems",
    institution: "Ibn Zohr University – IT Center of Excellence (Tamayouz)",
    duration: "Sep. 2024 – Jun. 2025",
  },
  {
    degree: "University Diploma of Technology in Computer Engineering",
    institution: "Ibn Zohr University – Higher School of Technology",
    duration: "Sep. 2022 – Jun. 2024",
  },
];

export const skillGroups = [
  {
    title: "Embedded & IoT",
    primary: true,
    items: ["ESP32", "Arduino", "Raspberry Pi 4/5", "Pixhawk", "UART", "I2C", "SPI", "CAN", "MAVLink", "MQTT"],
  },
  {
    title: "Automotive & MBD",
    primary: true,
    items: ["ADAS perception", "Driver monitoring", "CAN bus", "MATLAB", "Simulink", "Model-Based Design"],
  },
  {
    title: "Embedded Tools",
    primary: true,
    items: ["Arduino IDE", "MikroC", "Proteus 8", "Quartus", "KiCad", "ArduPilot", "Mission Planner"],
  },
  {
    title: "Languages",
    items: ["C", "C++", "Python", "MATLAB", "Java", "JavaScript", "TypeScript", "PHP", "SQL"],
  },
  {
    title: "AI & Vision",
    items: ["YOLOv8 (Ultralytics)", "OpenCV", "Scikit-Learn", "PySpark", "Jupyter"],
  },
  {
    title: "Web & Mobile",
    items: ["Next.js", "React.js", "Tailwind CSS", "Flutter", "Spring Boot", "Streamlit", "Tkinter"],
  },
  {
    title: "Data & DevOps",
    items: ["MongoDB", "Oracle DBA", "SQL Server", "Git / GitHub", "Docker", "Linux (WSL2)"],
  },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Fluent (professional)" },
  { name: "French", level: "Intermediate" },
];

export const services = [
  {
    num: "01",
    title: "Embedded Firmware",
    description:
      "Firmware in C/C++ for ESP32, Arduino and other MCUs: sensor drivers, actuator control and reliable serial communication over UART, I2C, SPI and CAN.",
    tags: ["C/C++", "ESP32", "UART · I2C · SPI · CAN"],
  },
  {
    num: "02",
    title: "Automotive & ADAS",
    description:
      "Driver-assistance features such as driver monitoring and perception, plus Model-Based Design in MATLAB/Simulink with attention to testing and documentation.",
    tags: ["ADAS", "Simulink", "CAN bus"],
  },
  {
    num: "03",
    title: "IoT Systems",
    description:
      "End-to-end connected devices: sensor nodes, MQTT messaging and a cloud backend (FastAPI, MongoDB) with dashboards to monitor and control them.",
    tags: ["ESP32", "MQTT", "FastAPI"],
  },
  {
    num: "04",
    title: "Edge AI & Computer Vision",
    description:
      "Real-time vision on Raspberry Pi: YOLOv8 object detection, OpenCV pipelines and performance tuning to hit frame-rate targets on constrained hardware.",
    tags: ["YOLOv8", "OpenCV", "Raspberry Pi"],
  },
  {
    num: "05",
    title: "Drones & Flight Control",
    description:
      "Pixhawk/ArduPilot integration, calibration, autonomous GPS missions and flight log analysis over MAVLink telemetry.",
    tags: ["Pixhawk", "ArduPilot", "MAVLink"],
  },
  {
    num: "06",
    title: "Web & Mobile",
    description:
      "Dashboards and companion apps for hardware: Next.js and React web platforms, Flutter mobile apps and REST APIs.",
    tags: ["Next.js", "Flutter", "REST"],
  },
];
