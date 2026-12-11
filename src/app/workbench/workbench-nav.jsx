"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  ["", "Project deep dives"], ["/telemetry", "Telemetry lab"], ["/debug", "Debug log"],
  ["/hardware", "Inside the hardware"], ["/pfe", "PFE internship"]
];

export default function WorkbenchNav() {
  const pathname = usePathname();
  return <nav aria-label="Engineering workbench" className="bench-nav">{sections.map(([path, label]) => {
    const href = "/workbench" + path;
    return <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>;
  })}</nav>;
}
