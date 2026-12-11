import Link from "next/link";
import { Cpu, Car, Wifi, ScanEye, Plane } from "lucide-react";

const categoryIcon = {
  Embedded: Plane,
  ADAS: Car,
  IoT: Wifi,
  Vision: ScanEye,
};

function ProjectCard({ project, index = 0, compact = false }) {
  const Icon = categoryIcon[project.category] || Cpu;

  return (
    <Link href={`/projects/${project.slug}`} aria-label={`View ${project.title}`} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent group relative flex flex-col h-full rounded-2xl border border-surface/10 bg-subtle-background/60 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-2xl hover:shadow-accent/10">
      {/* Spec-sheet header */}
      <div className="relative h-36 bg-grid border-b border-surface/10 overflow-hidden">
        <div className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-accent/10 to-transparent scanline opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-4 left-4 flex items-center gap-2 text-xs">
          <span className="px-2 py-0.5 rounded-md bg-accent/15 text-accent border border-accent/30">
            {project.category}
          </span>
          {project.status === "ongoing" && (
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-emerald-500/40 text-emerald-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              In progress
            </span>
          )}
        </div>
        <span className="absolute top-4 right-4 text-xs text-surface/40">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="absolute bottom-4 left-4">
          <div className="text-3xl font-extrabold text-gradient">{project.metric.value}</div>
          <div className="text-xs text-surface/60">{project.metric.label}</div>
        </div>
        <Icon
          strokeWidth={1.2}
          className="absolute -bottom-4 -right-4 w-28 h-28 text-surface/10 group-hover:text-accent/30 group-hover:rotate-6 transition-all duration-500"
        />
      </div>

      <div className="flex flex-col gap-3 p-6 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-surface/60">{project.subtitle}</p>
          </div>
          <span className="text-xs text-surface/50 whitespace-nowrap pt-1">{project.date}</span>
        </div>

        {compact ? (
          <p className="text-sm text-surface/70">{project.description}</p>
        ) : (
          <ul className="flex flex-col gap-2 text-sm text-surface/75">
            {project.bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="text-accent mt-[2px]">▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mt-auto pt-3">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 rounded-md border border-surface/10 text-surface/70"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
