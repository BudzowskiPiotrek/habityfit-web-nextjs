import { http } from "@/shared/lib/http";
import { ApiResponseDto } from "@/shared/types/api.types";
import type { VideosContent } from "../types/videos.types";

interface VideoLinksDto {
  github: string;
  youtube: string;
}

interface VideoHeroDto {
  eyebrow: string;
  title: string;
  description: string;
  links: VideoLinksDto;
}

interface VideoItemDto {
  id: string;
  title: string;
  description: string;
  duration: string;
  publishedAt: string;
}

interface VideosContentDto {
  hero: VideoHeroDto;
  videos: VideoItemDto[];
}

export async function getVideosContent(
  section: number,
): Promise<VideosContent> {
  const response = await http<ApiResponseDto<VideosContentDto>>(
    `/api/page/videos/${section}`,
    { cache: "no-store" },
  );

  if (response.withError || !response.result) {
    throw new Error(response.message || "No se pudieron cargar los vídeos");
  }

  const { hero, videos } = response.result;

  return {
    hero: {
      eyebrow: hero.eyebrow,
      title: hero.title,
      description: hero.description,
      links: {
        github: hero.links.github,
        youtube: hero.links.youtube,
      },
    },
    videos: videos.map((video) => ({
      id: video.id,
      title: video.title,
      description: video.description,
      duration: video.duration,
      publishedAt: video.publishedAt.slice(0, 10),
    })),
  };
}
