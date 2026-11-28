import type { Metadata } from "next";
import { VideosView } from "@/features/videos";

const VIDEOS_SECTION = 2;

export const metadata: Metadata = {
  title: "BACKEND .NET",
  description: "API en producción, sus decisiones y errores",
};

export default function DotnetPage() {
  return <VideosView section={VIDEOS_SECTION} />;
}
