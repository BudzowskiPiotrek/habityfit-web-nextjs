import type { VideoHero } from "../../types/videos.types";
import { VideoHeroActions } from "./VideoHeroActions";

export function VideoHero({ hero }: { hero: VideoHero }) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-5">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
          {hero.eyebrow}
        </p>
        <h1 className="text-justify text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          {hero.title}
        </h1>
        <p className="text-justify max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
          {hero.description}
        </p>
      </div>

      <VideoHeroActions links={hero.links} />
    </header>
  );
}
