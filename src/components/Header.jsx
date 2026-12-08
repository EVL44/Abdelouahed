import Link from "next/link";
import Nav from "./Nav";
import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";

function Header() {
  return (
    <header className="sticky top-0 z-30 py-5 bg-surface-foreground/80 backdrop-blur-md border-b border-surface/5">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="font-extrabold text-xl group flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span>
            EVL<span className="text-accent group-hover:text-orange-400 transition-colors">44</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden xl:flex items-center gap-4">
          <Nav />
          <ThemeToggle />
          <Link
            href="/contact"
            className="px-5 py-2 rounded-full bg-accent text-stone-950 font-bold text-sm hover:shadow-lg hover:shadow-accent/40 hover:scale-105 transition-all"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile */}
        <div className="xl:hidden flex items-center gap-4">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

export default Header;
