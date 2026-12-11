const project = {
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
  stages: ["Image", "Histogram", "Threshold or gradient", "Processed image"],
  engineeringNote: "Otsu segmentation separates intensity classes. Sobel highlights local changes in intensity. Comparing their outputs on one input shows why an object mask and an edge map answer different questions.",
  repository: "https://github.com/EVL44/IISE-Image-Analyzer-Pro",
  files: ["tree/main/source", "tree/main/distrib", "blob/main/README.md"],
};

export default project;
