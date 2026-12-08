import Link from "next/link";
import Social from "./Social";
import { profile } from "@/lib/data";

function Footer() {
  return (
    <footer className="mt-24 border-t border-surface/10">
      <div className="container mx-auto py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
        <div className="text-center md:text-left">
          <p className="font-bold">
            {profile.name}
          </p>
          <p className="text-surface/60">
            {profile.role} · {profile.location}
          </p>
        </div>
        <Link
          href={`mailto:${profile.email}`}
          className="text-surface/70 hover:text-accent transition-colors"
        >
          {profile.email}
        </Link>
        <Social
          containerStyles="flex gap-3"
          iconStyles="w-9 h-9 border border-surface/20 rounded-lg flex justify-center items-center text-surface/70 hover:border-accent hover:text-accent transition-all duration-300"
        />
      </div>
    </footer>
  );
}

export default Footer;
