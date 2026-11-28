"use client";

import { useCallback, useEffect, useState } from "react";
import { getVideosContent } from "../api/videos.api";
import type { VideosContent } from "../types/videos.types";

interface VideosState {
  status: "loading" | "success" | "error";
  content: VideosContent | null;
  error: string | null;
}

const initialState: VideosState = {
  status: "loading",
  content: null,
  error: null,
};

export function useVideos(section: number) {
  const [state, setState] = useState<VideosState>(initialState);
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const content = await getVideosContent(section);
        if (!active) return;

        setState({ status: "success", content, error: null });
      } catch (error) {
        if (!active) return;

        setState({
          status: "error",
          content: null,
          error:
            error instanceof Error
              ? error.message
              : "No se pudieron cargar los vídeos",
        });
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [section, requestId]);

  const reload = useCallback(() => {
    setState(initialState);
    setRequestId((id) => id + 1);
  }, []);

  return {
    content: state.content,
    error: state.error,
    loading: state.status === "loading",
    reload,
  };
}
