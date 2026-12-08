"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FaEnvelope, FaPhoneAlt, FaMapMarkedAlt } from "react-icons/fa";
import SectionHeading from "@/components/SectionHeading";
import { profile, services } from "@/lib/data";

const info = [
  { icon: <FaPhoneAlt />, title: "Phone", description: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: <FaEnvelope />, title: "Email", description: profile.email, href: `mailto:${profile.email}` },
  { icon: <FaMapMarkedAlt />, title: "Location", description: profile.location },
];

const emptyForm = { firstName: "", lastName: "", email: "", phoneNumber: "", service: "", message: "" };

function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, service: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("sent");
        setFormData(emptyForm);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.6, duration: 0.4, ease: "easeIn" } }}
      className="container mx-auto pt-10 xl:pt-16"
    >
      <SectionHeading
        label="contact"
        title={<>Let&apos;s <span className="text-gradient">work together</span></>}
        description="Internship offer, embedded project or just a question: send a message or reach me directly."
        className="mb-12"
      />
      <div className="grid xl:grid-cols-[1.4fr_1fr] gap-8">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 p-8 xl:p-10 rounded-2xl border border-surface/10 bg-subtle-background/60"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input name="firstName" type="text" placeholder="First name" value={formData.firstName} onChange={handleChange} required />
            <Input name="lastName" type="text" placeholder="Last name" value={formData.lastName} onChange={handleChange} required />
            <Input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            <Input name="phoneNumber" type="tel" placeholder="Phone number" value={formData.phoneNumber} onChange={handleChange} />
          </div>

          <Select onValueChange={handleSelectChange} value={formData.service} required>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="What is it about?" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Subject</SelectLabel>
                <SelectItem value="PFE Internship">PFE Internship (2027)</SelectItem>
                {services.map((s) => (
                  <SelectItem key={s.num} value={s.title}>
                    {s.title}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Textarea
            name="message"
            className="h-[200px]"
            placeholder="Write your message here."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-accent text-stone-950 font-bold rounded-full px-8 py-3 hover:shadow-2xl hover:shadow-accent/40 hover:scale-105 active:scale-95 transition-all disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            {status === "sent" && <p className="text-sm text-emerald-500">Message sent. I&apos;ll get back to you soon.</p>}
            {status === "error" && (
              <p className="text-sm text-red-500">
                Couldn&apos;t send it. Please email me at {profile.email}.
              </p>
            )}
          </div>
        </form>

        <div className="flex flex-col gap-5">
          {info.map((item) => {
            const inner = (
              <>
                <div className="w-14 h-14 shrink-0 rounded-xl bg-accent/10 border border-accent/30 text-accent flex items-center justify-center text-lg group-hover:bg-accent group-hover:text-stone-950 transition-all">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-surface/50">{item.title}</p>
                  <p className="font-semibold break-all">{item.description}</p>
                </div>
              </>
            );
            const cls = "group flex items-center gap-5 p-5 rounded-2xl border border-surface/10 hover:border-accent/60 transition-all";
            return item.href ? (
              <a key={item.title} href={item.href} className={cls}>
                {inner}
              </a>
            ) : (
              <div key={item.title} className={cls}>
                {inner}
              </div>
            );
          })}
          <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/5">
            <div className="flex items-center gap-2 text-emerald-500 font-bold mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available
            </div>
            <p className="text-sm text-surface/70">
              {profile.availability}: embedded systems, automotive software or ADAS.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;
