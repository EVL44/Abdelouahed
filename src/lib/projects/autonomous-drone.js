const project = {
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
  stages: ["GPS", "Pixhawk / ArduPilot", "MAVLink telemetry", "Ground station"],
  engineeringNote: "A waypoint tells the controller where to go. Recorded telemetry gives the team a second view of what actually happened. The integration work includes sensor calibration and reviewing flight logs.",
};

export default project;
