import Link from "next/link";
import { profile, projects, education } from "@/lib/data";
export default function Internship() {
  return <><h1>PFE internship · 2027</h1><p>{profile.name} · {profile.location}</p><p>{profile.summary}</p>
    <div className="bench-actions"><a href={profile.cv}>View my CV ↗</a><a href={"mailto:" + profile.email}>Email me</a><Link href="/contact">Contact form</Link></div>
    <section className="bench-panel"><h2>Placement focus</h2><p>{profile.availability} in embedded software, automotive perception or connected devices.</p><p>{education[0].degree} · {education[0].institution} · {education[0].duration}</p></section>
    <h2>Relevant engineering work</h2><div className="grid md:grid-cols-2 gap-x-5">{projects.filter(p => ["pro-vision","optiirrig"].includes(p.slug)).map(p => <article className="bench-panel" key={p.slug}><h2>{p.title}</h2><p>{p.bullets[0]}</p><Link className="underline" href={"/projects/" + p.slug}>Read the project deep dive →</Link></article>)}</div></>;
}
