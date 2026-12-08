"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import SectionHeading from "@/components/SectionHeading";
import { profile, experience, education, skillGroups, languages } from "@/lib/data";

function Timeline({ items, render }) {
  return (
    <ol className="relative border-l border-surface/15 ml-2 flex flex-col gap-8">
      {items.map((item, i) => (
        <li key={i} className="pl-8 relative">
          <span
            className={`absolute -left-[7px] top-2 w-3 h-3 rounded-full border-2 border-accent ${
              i === 0 ? "bg-accent" : "bg-surface-foreground"
            }`}
          />
          {render(item)}
        </li>
      ))}
    </ol>
  );
}

const card = "rounded-2xl border border-surface/10 bg-subtle-background/60 p-6";

function Resume() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.6, duration: 0.4, ease: "easeIn" } }}
      className="container mx-auto pt-10 xl:pt-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <SectionHeading
          label="resume"
          title={<>Experience &amp; <span className="text-gradient">skills</span></>}
          description={profile.summary}
        />
        <a
          href={profile.cv}
          target="_blank"
          className="flex items-center gap-2 bg-accent text-stone-950 font-bold rounded-full px-6 py-3 hover:shadow-2xl hover:shadow-accent/40 hover:scale-105 transition-all whitespace-nowrap self-start lg:self-auto"
        >
          <FiDownload /> Download CV (PDF)
        </a>
      </div>

      <Tabs defaultValue="skills" className="flex flex-col xl:flex-row gap-10 xl:gap-14">
        <TabsList className="flex flex-row xl:flex-col w-full xl:max-w-[260px] gap-2 overflow-x-auto xl:self-start xl:sticky xl:top-28">
          {[
            ["skills", "Skills"],
            ["experience", "Experience"],
            ["education", "Education"],
            ["about", "About me"],
          ].map(([v, label]) => (
            <TabsTrigger
              key={v}
              value={v}
              className="justify-start text-surface border border-surface/10 data-[state=active]:border-accent data-[state=active]:text-stone-950"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="w-full">
          {/* SKILLS */}
          <TabsContent value="skills" className="mt-0">
            <div className="grid md:grid-cols-2 gap-5">
              {skillGroups.map((g) => (
                <div
                  key={g.title}
                  className={`${card} ${g.primary ? "border-accent/40" : ""}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`font-bold ${g.primary ? "text-accent" : ""}`}>{g.title}</h3>
                    {g.primary && (
                      <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-accent/15 text-accent">
                        core
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="text-sm px-3 py-1 rounded-lg border border-surface/10 bg-surface-foreground hover:border-accent hover:text-accent transition-colors"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* EXPERIENCE */}
          <TabsContent value="experience" className="mt-0">
            <Timeline
              items={experience}
              render={(e) => (
                <div className={card}>
                  <span className="text-sm text-accent">{e.duration}</span>
                  <h3 className="text-xl font-bold mt-1">{e.position}</h3>
                  <p className="text-surface/60 text-sm mb-3">
                    {e.company} · {e.location}
                  </p>
                  <ul className="flex flex-col gap-1.5 text-sm text-surface/75">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="text-accent">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            />
          </TabsContent>

          {/* EDUCATION */}
          <TabsContent value="education" className="mt-0">
            <Timeline
              items={education}
              render={(e) => (
                <div className={card}>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-accent">{e.duration}</span>
                    {e.current && (
                      <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500">
                        current
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mt-1">{e.degree}</h3>
                  <p className="text-surface/60 text-sm">{e.institution}</p>
                </div>
              )}
            />
          </TabsContent>

          {/* ABOUT */}
          <TabsContent value="about" className="mt-0">
            <div className="grid md:grid-cols-2 gap-5">
              <div className={card}>
                <h3 className="font-bold text-accent mb-4">Profile</h3>
                <dl className="flex flex-col gap-3 text-sm">
                  {[
                    ["Name", profile.name],
                    ["Role", profile.role],
                    ["Location", profile.location],
                    ["Phone", profile.phone],
                    ["Email", profile.email],
                    ["Status", profile.availability],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col sm:flex-row sm:gap-4">
                      <dt className="text-surface/50 sm:w-24 shrink-0">{k}</dt>
                      <dd className="break-all sm:break-normal">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={card}>
                <h3 className="font-bold text-accent mb-4">Languages</h3>
                <ul className="flex flex-col gap-4">
                  {languages.map((l, i) => (
                    <li key={l.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span>{l.name}</span>
                        <span className="text-surface/60">{l.level}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-surface/10 overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full"
                          style={{ width: ["100%", "85%", "60%"][i] }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </motion.section>
  );
}

export default Resume;
