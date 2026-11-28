export interface VideoHero {
  eyebrow: string;
  title: string;
  description: string;
  links: VideoLinks;
}

export interface VideoLinks {
  github: string;
  youtube: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  publishedAt: string;
}

export interface VideosContent {
  hero: VideoHero;
  videos: VideoItem[];
}
