const project = {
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
  stages: ["Soil probe", "ESP32", "Pump control"],
  engineeringNote: "The node brings sensing and actuation together. FastAPI provides a separate path for collecting readings and issuing remote commands. A useful test is to check the pump state independently of the last command shown in the dashboard.",
  gallery: [
    { src: "/projects/irrig-architecture.png", caption: "System architecture" },
    { src: "/projects/irrig-matrix.png", caption: "Model confusion matrix" }
  ],
  repository: "https://github.com/EVL44/optiIrrig",
  files: ["tree/main/edge-node", "blob/main/README.md"],
};

export default project;
