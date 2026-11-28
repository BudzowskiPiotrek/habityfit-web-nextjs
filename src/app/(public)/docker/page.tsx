import type { Metadata } from "next";
import { VideosView } from "@/features/videos";

const VIDEOS_SECTION = 3;

export const metadata: Metadata = {
  title: "INFRAESTRUCTURA",
  description: "Lo que hay debajo del código",
};

export default function DockerPage() {
  return <VideosView section={VIDEOS_SECTION} />;
}
