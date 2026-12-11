import { Activity, AudioWaveform, Bell, BookOpen, Boxes, Camera, ChartColumn, Cpu,
  Droplets, Eye, FileCode2, Filter, Gauge, Image as Picture, Layers, Monitor, Radio,
  Satellite, ScanFace, Smartphone, Wallet, Waves } from "lucide-react";

const diagrams = {
  evilchess: ["From game to puzzle", [
    [FileCode2, "Import", "PGN or online game"], [Cpu, "Analyse", "Stockfish review"],
    [Layers, "Train", "Puzzles from your mistakes"]
  ]],
  "autonomous-drone": ["Flight telemetry", [
    [Satellite, "Position", "GPS receiver"], [Cpu, "Flight controller", "Pixhawk · ArduPilot"],
    [Radio, "Telemetry link", "MAVLink"], [Monitor, "Ground station", "Flight logs"]
  ]],
  "smart-retail": ["On-device recognition", [
    [Camera, "Capture", "Camera frames"], [Picture, "Preprocess", "OpenCV"],
    [Boxes, "Recognise", "YOLOv8 · Raspberry Pi 5"], [Monitor, "Display", "Tkinter"]
  ]],
  "pro-vision": ["Driver monitoring pipeline", [
    [Camera, "Capture", "Onboard camera"], [ScanFace, "Isolate", "Region of interest"],
    [Layers, "Enhance", "CLAHE contrast"], [Eye, "Monitor", "Fatigue detection"]
  ]],
  "optiirrig": ["Irrigation control loop", [
    [Droplets, "Measure", "Soil moisture"], [Cpu, "Process", "ESP32 firmware"],
    [Gauge, "Actuate", "Pump control"]
  ]],
  "iise-image-analyzer": ["Image analysis methods", [
    [ChartColumn, "Intensity", "Histogram analysis"], [Layers, "Segmentation", "Otsu threshold"],
    [Picture, "Edges", "Sobel gradient"]
  ]],
  filtrum: ["Filter evaluation", [
    [AudioWaveform, "Input", "Noisy audio"], [Filter, "Filter", "FIR · IIR · NLMS"],
    [Activity, "Evaluate", "Signal-to-noise ratio"]
  ]],
  leakd: ["Expense tracking features", [
    [Wallet, "Spending", "Everyday expenses"], [Smartphone, "Subscriptions", "Recurring charges"],
    [Bell, "Reminders", "Upcoming payments"]
  ]],
  "class-management": ["Repository map", [
    [BookOpen, "Documentation", "README.md"], [FileCode2, "C source", "main.c"]
  ]]
};

export default function ProjectDiagram({ slug }) {
  const [title, nodes] = diagrams[slug];
  const sequential = !["class-management", "leakd", "iise-image-analyzer"].includes(slug);
  return (
    <figure className="rounded-2xl border border-slate-700 bg-[#12232c] p-5 text-slate-100 sm:p-8">
      <figcaption className="mb-6 flex items-center gap-3 text-lg font-bold">
        <Waves className="text-orange-300" aria-hidden="true" />{title}
      </figcaption>
      <ol className="grid gap-4 lg:flex">
        {nodes.map(([Icon, name, detail], index) => (
          <li key={name} className="relative min-w-0 flex-1 rounded-xl border border-[#46616a] bg-[#1b343f] p-4">
            <Icon size={30} strokeWidth={1.5} className="mb-4 text-orange-300" aria-hidden="true" />
            <strong className="block">{name}</strong>
            <span className="text-sm text-slate-300">{detail}</span>
            {sequential && index < nodes.length - 1 && <span aria-hidden="true" className="absolute -bottom-5 left-5 text-orange-300 lg:bottom-auto lg:left-auto lg:-right-4 lg:top-1/2"><span className="lg:hidden">↓</span><span className="hidden lg:inline">→</span></span>}
          </li>
        ))}
      </ol>
    </figure>
  );
}
