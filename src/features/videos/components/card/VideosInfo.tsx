import type { VideoItem } from "../../types/videos.types";
import { VideosMeta } from "./VideosMeta";

export function VideosInfo({ video }: { video: VideoItem }) {
  return (
    <div className="flex flex-1 flex-col gap-2">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        {video.title}
      </h2>

      <p className="text-justify text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {video.description}
      </p>
      <VideosMeta video={video} />
    </div>
  );
}
