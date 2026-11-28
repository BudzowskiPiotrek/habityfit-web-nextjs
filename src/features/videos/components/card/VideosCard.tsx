import type { VideoItem } from "../../types/videos.types";
import { VideosInfo } from "./VideosInfo";
import { VideosPlayer } from "./VideosPlayer";

export function VideosCard({ video }: { video: VideoItem }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white/60 p-3 dark:border-zinc-800 dark:bg-zinc-900/40 sm:flex-row sm:items-start sm:gap-5 sm:p-4">
      <div className="w-full sm:w-1/2">
        <VideosPlayer video={video} />
      </div>
      <VideosInfo video={video} />
    </article>
  );
}
