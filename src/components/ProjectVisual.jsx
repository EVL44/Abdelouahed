"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";

export default function ProjectVisual({ project }) {
  const [selected, setSelected] = useState(0);
  const image = project.gallery?.[selected];
  if (image) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-surface/20 bg-subtle-background/50">
        <a href={image.src} target="_blank" rel="noreferrer" aria-label={`Open ${image.caption} at full size`}
          className="group relative block aspect-[4/3] bg-grid">
          <Image src={image.src} alt={image.caption} fill priority sizes="(min-width: 1024px) 50vw, 95vw" className="object-contain p-3" />
          <span className="absolute right-3 top-3 rounded-full bg-stone-950 p-2 text-white group-hover:text-orange-400"><Expand size={16} /></span>
        </a>
        <figcaption className="flex flex-wrap gap-2 border-t border-surface/15 p-3">
          {project.gallery.map((picture, i) => <button key={picture.src} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}
            className="min-h-11 rounded-full px-3 py-2 text-sm border border-surface/20 aria-pressed:bg-accent aria-pressed:text-stone-950">{picture.caption}</button>)}
        </figcaption>
      </figure>
    );
  }

  return null;
}
