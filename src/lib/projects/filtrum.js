const project = {
  "slug": "filtrum",
  "title": "FILTRUM",
  "subtitle": "Audio signal processing",
  "category": "DSP",
  "metric": {
    "value": "SNR",
    "label": "filter comparison"
  },
  "description": "An audio denoising study using MATLAB and Simulink.",
  "bullets": [
    "Compare FIR, Butterworth, notch and NLMS filters by signal-to-noise ratio.",
    "Inspect the effect of fixed-point quantization."
  ],
  "tech": [
    "MATLAB",
    "Simulink",
    "DSP"
  ],
  gallery: [
    { src: "/projects/filtrum-model.png", caption: "Simulink filter model" },
    { src: "/projects/filtrum-convergence.png", caption: "Adaptive filter convergence" }
  ],
  repository: "https://github.com/EVL44/FILTRUM",
  files: ["blob/main/filtrum.slx", "blob/main/phase4_lms.m", "blob/main/resultats_snr.csv"],
};

export default project;
