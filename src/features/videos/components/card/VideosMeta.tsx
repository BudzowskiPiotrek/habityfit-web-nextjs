import { formatVideoDate } from "../../lib/videos.format";
import type { VideoItem } from "../../types/videos.types";

export function VideosMeta({ video }: { video: VideoItem }) {
  return (
    <p className="flex flex-wrap items-center justify-start gap-x-2 gap-y-1 text-right text-xs font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
      <span className="inline-flex items-center gap-1.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className="h-3.5 w-3.5"
        >
          <circle cx="12" cy="12" r="9" />
          <path
            d="M12 7.5V12l3 1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>{video.duration}</span>
      </span>
      <span aria-hidden="true">·</span>
      <span>{formatVideoDate(video.publishedAt)}</span>
    </p>
  );
}
