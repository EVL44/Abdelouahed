const project = {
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
  stages: ["Camera", "OpenCV", "YOLOv8 on Pi 5", "Tkinter"],
  engineeringNote: "Inference happens on the device. Separating capture, preprocessing and inference makes it possible to time each stage when the operator display falls behind.",
};

export default project;
