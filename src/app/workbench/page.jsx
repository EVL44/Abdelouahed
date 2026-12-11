import Link from "next/link";
import { projects } from "@/lib/data";

export default function DeepDives() {
  return <><h1>Project deep dives</h1><p>Follow the data through each build, from the first measurement to the output.</p>
    <nav className="bench-actions" aria-label="Jump to project">{projects.map(p => <a key={p.slug} href={"#" + p.slug}>{p.title}</a>)}</nav>
    {projects.map(p => <article id={p.slug} key={p.slug} className="bench-panel">
      <small>{p.category}{p.date && " · " + p.date}</small><h2>{p.title}</h2><p>{p.description}</p>
      {p.stages && <ol className="bench-flow" aria-label="Signal path">{p.stages.map(stage => <li className="bench-node" key={stage}>{stage}</li>)}</ol>}
      <Link className="underline" href={`/projects/${p.slug}`}>Open project →</Link></article>)}</>;
}
