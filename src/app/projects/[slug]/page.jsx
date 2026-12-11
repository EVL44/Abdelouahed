import ProjectArtwork from "@/components/ProjectArtwork";
import ProjectDiagram from "@/components/ProjectDiagram";
import ProjectVisual from "@/components/ProjectVisual";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }) {
  const project = await getProject(params);
  return { title: project.title + " · Abdelouahed ID-BOUBRIK", description: project.description };
}

export default async function ProjectPage({ params }) {
  const project = await getProject(params);
  return (
    <article className="container mx-auto py-10 space-y-10">
      <Link href="/projects" className="text-accent underline">← All projects</Link>
      <header className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]"><div className="max-w-3xl">
        <p className="text-sm text-surface/70">{[project.category, project.date].filter(Boolean).join(" · ")}</p>
        <h1 className="text-4xl md:text-6xl tracking-tight leading-tight font-bold my-4">{project.title}</h1>
        <p className="text-lg text-surface/75">{project.description}</p>
      <div className="mt-6 border-l-2 border-accent pl-4"><strong className="block text-3xl">{project.metric.value}</strong><span className="text-sm text-surface/70">{project.metric.label}</span></div></div><div className="order-first lg:order-last"><ProjectArtwork slug={project.slug} /></div></header>
      {project.gallery && <section className="mx-auto max-w-4xl"><ProjectVisual key={project.slug} project={project} /></section>}
      <ProjectDiagram slug={project.slug} />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] border-t border-surface/20 pt-8"><section className="space-y-4">
        <h2 className="text-xl font-bold mb-3">{project.subtitle}</h2>
        <ul className="list-disc pl-5 space-y-2">{project.bullets.map(item => <li key={item}>{item}</li>)}</ul>
        <ul className="flex flex-wrap gap-2">{project.tech.map(t => <li className="rounded-full border border-surface/20 px-3 py-1 text-sm" key={t}>{t}</li>)}</ul>
      {project.stages && <div className="border-l-2 border-accent pl-4">
        <h2 className="text-xl font-bold">System design</h2>
        
        <p>{project.engineeringNote}</p></div>}</section>
      {project.repository && <section className="rounded-2xl bg-subtle-background/60 border border-surface/15 p-6 self-start">
        <h2 className="text-xl font-bold">Project files</h2>
        <ul className="my-3 space-y-1">{project.files.map(path => (
          <li key={path}><a className="block border-b border-surface/10 py-2 hover:text-accent" href={project.repository + "/" + path}>{path.split("/").slice(2).join("/")}{path.startsWith("tree/") ? "/" : ""}</a></li>
        ))}</ul>
        <a className="text-accent underline" href={project.repository}>Browse repository on GitHub ↗</a>
      </section>}
    </div></article>
  );
}
