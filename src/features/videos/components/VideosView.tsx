"use client";

import { ErrorState, LoadingState } from "@/shared/components";
import { useVideos } from "../hooks/useVideos";
import { VideosCard } from "./card/VideosCard";
import { VideoHero } from "./hero/VideoHero";

export function VideosView({ section }: { section: number }) {
  const { content, error, loading, reload } = useVideos(section);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16 sm:gap-14 sm:py-14 lg:px-8 2xl:max-w-7xl">
      {loading && <LoadingState message="Cargando vídeos…" />}

      {!loading && error && (
        <div className="flex min-h-[calc(100vh-8rem)] w-full items-center justify-center">
          <ErrorState
            title="No hemos podido conectar con el servidor, inténtalo de nuevo en unos segundos."
            onRetry={reload}
          />
        </div>
      )}

      {!loading && content && (
        <>
          <VideoHero hero={content.hero} />

          <section aria-label="Lista de vídeos" className="flex flex-col gap-4">
            {content.videos.map((video) => (
              <VideosCard key={video.id} video={video} />
            ))}
          </section>
        </>
      )}
    </main>
  );
}
