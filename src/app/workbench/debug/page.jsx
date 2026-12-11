const cases = [
  ["Attitude freezes while the aircraft banks", "command    +08°   +16°   +24°\nreceived   +08°   +08°   +08°\nsample ID    41     41     41", "The command changes, but the sample ID stays fixed. An unchanged angle alone could indicate level flight. A repeating sample ID points to stale data.", "Show a stale status and hold the last valid attitude until a fresh sample arrives."],
  ["The camera runs smoothly but the display lags", "capture     12 ms/frame\ninference   49 ms/frame\nqueue        1 → 4 → 7 frames", "Frames arrive faster than inference can consume them. Growing queue depth explains the delay even when the display keeps updating.", "For a live display, bound the queue and process the newest frame. Compare end-to-end latency after the change."]
];
export default function DebugLog() {
  return <><h1>Debug log</h1><p>Illustrative bench cases with synthetic traces. Open a symptom to inspect the evidence and a suggested fix.</p>
    {cases.map(([title,trace,reading,fix]) => <details className="bench-panel" key={title}><summary>{title}</summary><pre>{trace}</pre><h2>Reading the trace</h2><p>{reading}</p><h2>Suggested fix</h2><p>{fix}</p></details>)}</>;
}
