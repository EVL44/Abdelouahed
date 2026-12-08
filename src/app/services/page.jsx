"use client";
import { BsArrowUpRight } from "react-icons/bs";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/lib/data";

function Services() {
  return (
    <section className="container mx-auto pt-10 xl:pt-16">
      <SectionHeading
        label="services"
        title={<>What I can <span className="text-gradient">build</span> for you</>}
        description="Embedded-first, with the software around it: firmware, connected devices, perception and the dashboards to monitor them."
        className="mb-14"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.6, duration: 0.4, ease: "easeIn" } }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {services.map((service) => (
          <div
            key={service.num}
            className="group relative flex flex-col gap-5 p-8 rounded-2xl border border-surface/10 bg-subtle-background/60 hover:border-accent/60 transition-all duration-300 overflow-hidden"
          >
            <div className="flex justify-between items-center">
              <div className="text-5xl font-extrabold text-outline text-transparent group-hover:text-accent transition-all duration-500">
                {service.num}
              </div>
              <Link
                href="/contact"
                aria-label={`Contact about ${service.title}`}
                className="w-12 h-12 rounded-full border border-accent/50 text-accent group-hover:bg-accent group-hover:text-stone-950 transition-all duration-500 flex justify-center items-center group-hover:rotate-45"
              >
                <BsArrowUpRight className="text-xl" />
              </Link>
            </div>
            <h2 className="text-2xl xl:text-3xl font-bold leading-tight group-hover:text-accent transition-colors">
              {service.title}
            </h2>
            <p className="text-surface/65">{service.description}</p>
            <div className="flex flex-wrap gap-2 mt-auto">
              {service.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded-md border border-surface/10 text-surface/70">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default Services;
