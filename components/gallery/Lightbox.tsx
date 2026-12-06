"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type WheelEvent as ReactWheelEvent,
} from "react";

import { Icon } from "@/components/icons";

import type { AlbumPhoto, LightboxLabels } from "./types";

const MAX_ZOOM = 4;
const DOUBLE_TAP_ZOOM = 2.5;
const SWIPE_THRESHOLD = 60;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

type Point = { x: number; y: number };

/** Visible aspect ratio (width / height), after the optional bottom crop. */
const ratioOf = (photo: AlbumPhoto) => photo.src.width / (photo.src.height - photo.cropBottom);

/** Responsive `sizes` for an image fitted inside the viewport. */
function viewerSizes(photo: AlbumPhoto, zoomed: boolean) {
  if (zoomed) return "200vw";
  const ratio = ratioOf(photo);
  return `(min-aspect-ratio: ${photo.src.width}/${photo.src.height - photo.cropBottom}) ${Math.ceil(ratio * 100)}vh, 100vw`;
}

export function Lightbox({
  photos,
  index,
  categoryLabel,
  labels,
  onIndexChange,
  onClose,
}: {
  photos: AlbumPhoto[];
  index: number;
  categoryLabel: (photo: AlbumPhoto) => string;
  labels: LightboxLabels;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [swipeX, setSwipeX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [direction, setDirection] = useState<0 | 1 | -1>(0);

  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef({ startDist: 0, startZoom: 1, startX: 0, startY: 0, moved: false, lastTap: 0 });

  const count = photos.length;
  const photo = photos[index];
  const prevPhoto = photos[(index - 1 + count) % count];
  const nextPhoto = photos[(index + 1) % count];

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSwipeX(0);
  }, []);

  const go = useCallback(
    (delta: 1 | -1) => {
      if (count < 2) return;
      setDirection(delta);
      resetView();
      onIndexChange((index + delta + count) % count);
    },
    [count, index, onIndexChange, resetView],
  );

  const setZoomLevel = useCallback((next: number) => {
    const z = clamp(next, 1, MAX_ZOOM);
    setZoom(z);
    if (z === 1) setPan({ x: 0, y: 0 });
  }, []);

  // Open as a modal (native focus trap + Esc), lock page scroll, restore focus on close.
  useEffect(() => {
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    if (dialog && !dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
      if (dialog?.open) dialog.close();
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, []);

  function onKeyDown(event: ReactKeyboardEvent) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "+" || event.key === "=") {
      setZoomLevel(zoom + 0.5);
    } else if (event.key === "-") {
      setZoomLevel(zoom - 0.5);
    }
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const g = gesture.current;
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      g.startDist = Math.hypot(a.x - b.x, a.y - b.y);
      g.startZoom = zoom;
      setSwipeX(0);
    } else {
      g.startX = event.clientX;
      g.startY = event.clientY;
      g.moved = false;
    }
    setDragging(true);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const map = pointers.current;
    const previous = map.get(event.pointerId);
    if (!previous) return;
    const current = { x: event.clientX, y: event.clientY };
    map.set(event.pointerId, current);
    const g = gesture.current;

    if (map.size === 2) {
      const [a, b] = [...map.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (g.startDist > 0) setZoomLevel((g.startZoom * dist) / g.startDist);
      g.moved = true;
      return;
    }

    const dx = current.x - g.startX;
    const dy = current.y - g.startY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) g.moved = true;

    if (zoom > 1) {
      setPan((p) => ({ x: p.x + current.x - previous.x, y: p.y + current.y - previous.y }));
    } else if (count > 1) {
      setSwipeX(dx);
    }
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const map = pointers.current;
    if (!map.has(event.pointerId)) return;
    map.delete(event.pointerId);
    if (map.size > 0) return;
    setDragging(false);

    const g = gesture.current;
    if (zoom === 1 && Math.abs(swipeX) > SWIPE_THRESHOLD) {
      go(swipeX < 0 ? 1 : -1);
      return;
    }
    setSwipeX(0);

    // Double tap / double click toggles zoom.
    if (!g.moved) {
      const now = event.timeStamp;
      if (now - g.lastTap < 300) {
        setZoomLevel(zoom > 1 ? 1 : DOUBLE_TAP_ZOOM);
        g.lastTap = 0;
      } else {
        g.lastTap = now;
      }
    }
  }

  function onWheel(event: ReactWheelEvent) {
    setZoomLevel(zoom * (1 - event.deltaY * 0.0015));
  }

  const animation =
    direction === 0 ? "animate-zoom-in" : direction > 0 ? "animate-slide-from-right" : "animate-slide-from-left";

  return (
    <dialog
      ref={dialogRef}
      aria-label={labels.label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={onKeyDown}
      className="on-dark fixed inset-0 m-0 open:flex h-dvh max-h-none w-full max-w-none animate-fade-in flex-col overflow-hidden bg-[#0b0b0b] p-0 text-white"
    >
      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-3 pt-[calc(env(safe-area-inset-top)+0.5rem)] pb-2 sm:px-5">
        <p className="text-xs font-bold tracking-[0.16em] text-white/80 tabular-nums" aria-live="polite">
          {index + 1} / {count}
          <span className="ml-3 hidden font-semibold text-brand sm:inline">{categoryLabel(photo)}</span>
        </p>
        <div className="flex items-center gap-1.5">
          <ToolbarButton label={labels.zoomOut} onClick={() => setZoomLevel(zoom - 0.75)} disabled={zoom <= 1}>
            <Icon name="zoomOut" size={20} />
          </ToolbarButton>
          <ToolbarButton label={labels.zoomIn} onClick={() => setZoomLevel(zoom + 0.75)} disabled={zoom >= MAX_ZOOM}>
            <Icon name="zoomIn" size={20} />
          </ToolbarButton>
          <ToolbarButton label={labels.close} onClick={onClose} autoFocus>
            <Icon name="close" size={22} />
          </ToolbarButton>
        </div>
      </div>

      {/* Stage */}
      <div
        className="relative min-h-0 flex-1 touch-none overflow-hidden select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
        style={{ cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in" }}
      >
        <div key={photo.id} className={`absolute inset-0 ${animation}`}>
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translate3d(${pan.x + swipeX}px, ${pan.y}px, 0) scale(${zoom})`,
              transition: dragging ? "none" : "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              opacity: zoom === 1 ? 1 - Math.min(Math.abs(swipeX) / 600, 0.4) : 1,
            }}
          >
            {/* Box with the photo's own proportions, fitted in the stage (like object-contain). */}
            <div className="absolute inset-0 grid place-items-center p-1 sm:p-4">
              <div className="relative grid h-full w-full place-items-center [container-type:size]">
                <div
                  className="relative"
                  style={{ aspectRatio: ratioOf(photo), width: `min(100cqw, calc(100cqh * ${ratioOf(photo)}))` }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={viewerSizes(photo, zoom > 1)}
                    placeholder="blur"
                    loading="eager"
                    draggable={false}
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preload neighbours so navigation feels instant. */}
        {count > 1 && (
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0">
            {[prevPhoto, nextPhoto].map((p) => (
              <Image key={`pre-${p.id}`} src={p.src} alt="" fill sizes={viewerSizes(p, false)} className="object-contain" />
            ))}
          </div>
        )}

        {count > 1 && (
          <>
            <NavButton side="left" label={labels.prev} onClick={() => go(-1)} />
            <NavButton side="right" label={labels.next} onClick={() => go(1)} />
          </>
        )}
      </div>

      {/* Caption */}
      <div className="relative z-10 px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+1rem)] text-center">
        <p className="text-sm font-semibold sm:text-base">{photo.caption}</p>
        <p className="mt-1 text-[0.7rem] text-white/70">{labels.hint}</p>
      </div>
    </dialog>
  );
}

function ToolbarButton({
  label,
  onClick,
  disabled,
  autoFocus,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  autoFocus?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      autoFocus={autoFocus}
      className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20 disabled:opacity-35"
    >
      {children}
    </button>
  );
}

function NavButton({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`absolute top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-brand hover:text-ink ${
        side === "left" ? "left-2 sm:left-5" : "right-2 sm:right-5"
      }`}
    >
      <Icon name={side === "left" ? "chevronLeft" : "chevronRight"} size={26} />
    </button>
  );
}
