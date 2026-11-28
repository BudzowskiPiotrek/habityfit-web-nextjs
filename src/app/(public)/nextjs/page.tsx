import type { Metadata } from "next";
import { VideosView } from "@/features/videos";

const VIDEOS_SECTION = 1;

export const metadata: Metadata = {
  title: "DIARIO DE DESARROLLO",
  description: "Así se construyó esta web, paso a paso",
};

export default function NextJsPage() {
  return <VideosView section={VIDEOS_SECTION} />;
}
