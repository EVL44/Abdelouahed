const project = {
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
  stages: ["Onboard camera", "Region of interest", "CLAHE", "Driver monitor", "Streamlit"],
  engineeringNote: "A cropped region narrows the pixels to process. Local contrast enhancement helps preserve facial detail in poor lighting. The reported rate exceeds 30 FPS on a Pi 4. Frame rate measures throughput, while fatigue-detection accuracy needs a separate evaluation.",
  repository: "https://github.com/EVL44/Pro-Vision",
  files: ["blob/main/detection_engine.py", "blob/main/alert_system.py", "blob/main/app.py"],
};

export default project;
