"use client";
import { useState } from "react";
const parts = [
  ["Soil probe", "Sensor input", "The probe provides the soil-moisture measurement. Probe placement affects how representative a reading is of the plant’s root zone."],
  ["ESP32", "Embedded controller", "The ESP32 runs the C/C++ firmware for sensing and pump control. It connects the physical irrigation system to the remote application."],
  ["Pump", "Actuator", "The pump turns a control decision into water flow. A command describes the intended state. Observing flow confirms the physical result."],
  ["FastAPI", "Remote backend", "The backend collects sensor data and supports remote control. This branch carries commands and readings between the application and the node."]
];
export default function Hardware() {
  const [selected, select] = useState(1);
  return <><h1>Inside the hardware</h1><p>Explore the OptiIrrig system diagram. Select a component to see its job in the irrigation loop.</p>
    <div className="bench-panel bg-grid"><h2>OptiIrrig signal path</h2><div className="bench-flow">{parts.slice(0,3).map(([name], i) => <div className="flex items-center gap-2" key={name}>{i > 0 && <span aria-hidden="true">→</span>}<button aria-pressed={selected === i} onClick={() => select(i)}>{name}</button></div>)}</div>
    <div className="bench-flow">ESP32 ↔ <button aria-pressed={selected === 3} onClick={() => select(3)}>FastAPI</button></div></div>
    <section aria-live="polite"><small>{parts[selected][1]}</small><h2>{parts[selected][0]}</h2><p>{parts[selected][2]}</p></section></>;
}
