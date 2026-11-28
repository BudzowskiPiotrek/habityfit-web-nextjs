import { ButtonLink } from "@/shared/components";
import type { VideoLinks } from "../../types/videos.types";

export function VideoHeroActions({ links }: { links: VideoLinks }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end">
      <ButtonLink
        href={links.youtube}
        target="_blank"
        rel="noreferrer"
        variant="secondary"
      >
        Entrar al canal
      </ButtonLink>

      <ButtonLink href={links.github} target="_blank" rel="noreferrer">
        Ver código fuente
      </ButtonLink>
    </div>
  );
}
