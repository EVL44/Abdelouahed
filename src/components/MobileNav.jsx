"use client";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiMenuFries } from "react-icons/ci";
import { links } from "./Nav";
import { profile } from "@/lib/data";

function MobileNav() {
  const pathname = usePathname();
  return (
    <Sheet>
      <SheetTrigger className="flex justify-center items-center" aria-label="Open menu">
        <CiMenuFries className="text-[32px] text-accent" />
      </SheetTrigger>
      <SheetContent className="bg-surface-foreground text-surface border-surface/10 flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-surface text-left">
            <Link href="/" className="font-extrabold text-xl">
              EVL<span className="text-accent">44</span>
            </Link>
          </SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-2 mt-10">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`px-4 py-3 rounded-lg text-lg transition-all ${
                pathname === link.path
                  ? "bg-accent text-stone-950 font-bold"
                  : "hover:bg-subtle-background hover:text-accent"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <a
          href={profile.cv}
          target="_blank"
          className="mt-auto text-center rounded-lg border border-accent text-accent py-3 font-bold hover:bg-accent hover:text-stone-950 transition-all"
        >
          Download CV
        </a>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNav;
