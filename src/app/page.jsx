import Link from "next/link";
import Social from "@/components/Social";
import Stats from "@/components/Stats";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import { Cpu, Car, Plane, ScanEye } from "lucide-react";
import { profile, focusAreas, projects, skillGroups } from "@/lib/data";

const focusIcons = { embedded: Cpu, automotive: Car, drone: Plane, vision: ScanEye };

const protocols = ["UART", "I2C", "SPI", "CAN", "MAVLink", "MQTT"];

export default function Home() {
  const featured = projects.slice(0, 3);
  const coreSkills = skillGroups.filter((g) => g.primary);

  return (
    <div className="flex flex-col gap-24 xl:gap-32">
      {/* ---------------- HERO ---------------- */}
      <section className="relative">
        <div className="absolute inset-0 bg-grid mask-fade pointer-events-none" />
        <div className="container mx-auto relative pt-10 xl:pt-16">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-14">
            <div className="xl:w-[58%] text-center xl:text-left order-2 xl:order-none">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-500 text-xs mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {profile.availability}
              </div>

              <p className="text-surface/60 mb-2">Hello, I&apos;m</p>
              <h1 className="text-4xl sm:text-5xl xl:text-7xl font-extrabold leading-[1.05] mb-5">
                {profile.firstName}
                <br />
                <span className="text-gradient">{profile.lastName}</span>
              </h1>

              <p className="text-xl xl:text-2xl font-semibold mb-2 caret">{profile.role}</p>
              <p className="text-surface/60 mb-6">{profile.tagline}</p>

              <p className="text-surface/75 max-w-xl mx-auto xl:mx-0 mb-8">
                I write C/C++ firmware, wire up sensors and buses, and run real-time
                computer vision on edge hardware: from ESP32 nodes and Pixhawk drones
                to ADAS driver-monitoring systems.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center xl:justify-start mb-8">
                <a
                  href={profile.cv}
                  target="_blank"
                  className="flex items-center gap-2 bg-accent text-stone-950 font-bold rounded-full px-7 py-3 hover:shadow-2xl hover:shadow-accent/40 hover:scale-105 active:scale-95 transition-all"
                >
                  <FiDownload /> Download CV
                </a>
                <Link
                  href="/projects"
                  className="flex items-center gap-2 border border-surface/20 rounded-full px-7 py-3 font-bold hover:border-accent hover:text-accent transition-all group"
                >
                  View projects
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <Social
                containerStyles="flex gap-3 justify-center xl:justify-start"
                iconStyles="w-10 h-10 border border-surface/20 rounded-lg flex justify-center items-center text-surface/70 hover:border-accent hover:text-accent hover:-translate-y-1 transition-all duration-300"
              />
            </div>

            {/* Portrait as an IC package */}
            <div className="order-1 xl:order-none flex flex-col items-center gap-6">
              <div className="relative chip-pins">
                <div className="relative chip-pins-x">
                  <div className="relative w-60 h-60 sm:w-72 sm:h-72 xl:w-[340px] xl:h-[340px] p-3 rounded-2xl bg-stone-900 border border-accent/50 glow-accent">
                    <div className="absolute top-3 left-3 z-10 w-3 h-3 rounded-full bg-stone-950 border border-accent/60" />
                    <img
                      src="/Me-WOBG.png"
                      alt={profile.name}
                      className="w-full h-full rounded-xl object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                    <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.3em] px-2 py-0.5 rounded bg-stone-950/80 text-accent border border-accent/40">
                      EVL-44 · REV 2027
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-2 max-w-[340px] mt-4">
                {protocols.map((p) => (
                  <span key={p} className="text-[11px] px-2 py-0.5 rounded border border-surface/15 text-surface/60">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stats />

      {/* ---------------- FOCUS AREAS ---------------- */}
      <section className="container mx-auto">
        <SectionHeading
          label="what I do"
          title={<>Hardware that <span className="text-gradient">thinks</span>.</>}
          description="My work sits where software meets the physical world: firmware, communication buses, sensors and real-time perception."
          className="mb-12"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {focusAreas.map((f) => {
            const Icon = focusIcons[f.key];
            return (
              <div
                key={f.key}
                className="group p-6 rounded-2xl border border-surface/10 bg-subtle-background/60 hover:border-accent/60 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent mb-5 group-hover:bg-accent group-hover:text-stone-950 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-surface/65">{f.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- FEATURED PROJECTS ---------------- */}
      <section className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            label="featured work"
            title="Selected projects"
            description="Drones, driver assistance and edge AI, built and tested on real hardware."
          />
          <Link href="/projects" className="flex items-center gap-2 text-accent font-bold group whitespace-nowrap">
            All projects <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} compact />
          ))}
        </div>
      </section>

      {/* ---------------- CORE STACK ---------------- */}
      <section className="container mx-auto">
        <SectionHeading label="core stack" title="Embedded toolbox" className="mb-10" />
        <div className="grid lg:grid-cols-3 gap-5">
          {coreSkills.map((g) => (
            <div key={g.title} className="rounded-2xl border border-surface/10 p-6">
              <h3 className="text-accent font-bold mb-4">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="text-sm px-3 py-1 rounded-lg bg-subtle-background border border-surface/10">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl border border-accent/40 p-10 xl:p-16 text-center">
          <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-accent/20 blur-3xl pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl xl:text-5xl font-extrabold mb-4">
              Looking for a <span className="text-gradient">PFE intern</span> for 2027?
            </h2>
            <p className="text-surface/70 max-w-xl mx-auto mb-8">
              I&apos;m looking for an end-of-studies internship in embedded systems,
              automotive software or ADAS. Let&apos;s talk.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-stone-950 font-bold rounded-full px-8 py-3 hover:shadow-2xl hover:shadow-accent/40 hover:scale-105 transition-all"
            >
              Get in touch <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
