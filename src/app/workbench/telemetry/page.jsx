"use client";
import { useState } from "react";

export default function Telemetry() {
  const [roll, setRoll] = useState(0);
  const [sample, setSample] = useState(0);
  const [offline, setOffline] = useState(false);
  function changeRoll(value) {
    setRoll(value);
    if (!offline) setSample(value);
  }
  function toggleLink() {
    if (offline) setSample(roll);
    setOffline(!offline);
  }
  return <><h1>Telemetry lab</h1><p>Bank the simulated aircraft, interrupt reception, then move it again. Compare the commanded angle with the last received attitude.</p>
    <div className="bench-panel grid md:grid-cols-2 gap-8">
      <div className="instrument"><strong>Attitude indicator</strong><div className="horizon" aria-hidden="true"><div className="horizon-plane" style={{transform:`rotate(${-sample}deg)`}} /></div>
        <output>Received roll {sample}°</output><div role="status">{offline ? "Signal lost · holding last sample" : "Signal live"}</div></div>
      <div className="self-center"><label htmlFor="roll">Commanded roll · {roll}°</label><input id="roll" type="range" min="-60" max="60" value={roll} onChange={e => changeRoll(Number(e.target.value))} />
      <div className="bench-flow"><button aria-pressed={offline} onClick={toggleLink}>Sensor dropout</button>
      <button onClick={() => {setOffline(false); setRoll(0); setSample(0);}}>Reset simulation</button></div></div>
    </div></>;
}
