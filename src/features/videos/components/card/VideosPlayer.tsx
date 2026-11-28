import type { VideoItem } from "../../types/videos.types";

export function VideosPlayer({ video }: { video: VideoItem }) {
  return (
    <div className="w-full overflow-hidden rounded-xl aspect-video border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}`}
        title={video.title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  );
}
