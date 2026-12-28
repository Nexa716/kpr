import { textFor } from "@/lib/i18n";
import Image from "next/image";
import { PROJECTS } from "@/lib/projects";

export default function ProjectGallery({ lang }) {
  return PROJECTS.map((group) => (
    <div key={group.en} className="pgroup">
      <h2 className="pgroup-title reveal">{group[lang] ?? textFor(lang).groups[group.en]}</h2>
      <div className="pgrid grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-10">
        {group.items.map(([file, width, height, id, en]) => {
          const caption = lang === "id" ? id : (textFor(lang).captions?.[en] ?? en);
          return (
            <figure key={file} className="reveal">
              <div className="photo aspect-[4/5]">
                <Image src={`/images/${file}`} alt={`${caption} – CV. Karya Putra Ragil`} loading="lazy" width={width} height={height} sizes="(max-width: 1023px) 50vw, 33vw" />
              </div>
            </figure>
          );
        })}
      </div>
    </div>
  ));
}
