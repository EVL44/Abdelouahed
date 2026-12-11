"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Workbench", path: "/workbench" },
  { name: "Resume", path: "/resume" },
  { name: "Contact", path: "/contact" },
];

function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-1 rounded-full border border-surface/10 bg-subtle-background/60 p-1">
      {links.map((link) => {
        const active = link.path === pathname || pathname.startsWith(link.path + "/");
        return (
          <Link
            href={link.path}
            key={link.path}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              active
                ? "bg-accent text-stone-950"
                : "text-surface/70 hover:text-accent"
            }`}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

export default Nav;
