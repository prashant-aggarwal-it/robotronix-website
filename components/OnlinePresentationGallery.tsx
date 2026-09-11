"use client";

import Image from "next/image";
import { KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import type { HomePresentationVideo } from "@/data/homeVideos";
import { Play, X } from "./Icons";

type Props = {
  videos: HomePresentationVideo[];
  limit?: number;
};

function getThumbnail(youtubeId: string) {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

function PresentationCard({
  video,
  onPlay,
}: {
  video: HomePresentationVideo;
  onPlay: (video: HomePresentationVideo) => void;
}) {
  return (
    <button
      type="button"
      className="online-card-v622"
      onClick={() => onPlay(video)}
      aria-label={`Play ${video.title}`}
    >
      <div className="online-card-v622__thumb">
        <Image
          src={getThumbnail(video.youtubeId)}
          alt=""
          fill
          sizes="(max-width: 820px) 100vw, 33vw"
          unoptimized
        />
        <div className="online-card-v622__scrim" aria-hidden="true" />
        <span className="online-card-v622__play" aria-hidden="true"><Play size={20} /></span>
      </div>
      <div className="online-card-v622__footer">
        <span className="online-card-v622__footer-category">{video.category}</span>
        <strong>{video.title}</strong>
        <span className="online-card-v622__footer-note">Student project presentation</span>
        <span className="online-card-v622__footer-link">Watch presentation <span aria-hidden="true">→</span></span>
      </div>
    </button>
  );
}

export function OnlinePresentationGallery({ videos, limit = 3 }: Props) {
  const [selectedVideo, setSelectedVideo] = useState<HomePresentationVideo | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const homepageVideos = videos.slice(0, limit);

  const closeVideo = useCallback(() => {
    setSelectedVideo(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  function openVideo(video: HomePresentationVideo) {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedVideo(video);
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), iframe, a[href], [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable?.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  useEffect(() => {
    if (!selectedVideo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") closeVideo();
    }

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedVideo, closeVideo]);

  if (!homepageVideos.length) return null;

  return (
    <>
      <div className="online-gallery-v622">
        {homepageVideos.map((video) => (
          <PresentationCard key={video.youtubeId} video={video} onPlay={openVideo} />
        ))}
      </div>

      {selectedVideo ? (
        <div
          className="online-modal-v620"
          role="dialog"
          aria-modal="true"
          aria-labelledby="online-video-dialog-title"
        >
          <button
            type="button"
            className="online-modal-v620__backdrop"
            aria-label="Close video"
            onClick={closeVideo}
          />
          <div
            ref={panelRef}
            className="online-modal-v620__panel"
            onKeyDown={handleDialogKeyDown}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="online-modal-v620__close"
              aria-label="Close video"
              onClick={closeVideo}
            >
              <X size={20} />
            </button>
            <div className="online-modal-v620__frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="online-modal-v620__copy">
              <span>{selectedVideo.category}</span>
              <strong id="online-video-dialog-title">{selectedVideo.title}</strong>
              {selectedVideo.note ? <p>{selectedVideo.note}</p> : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
