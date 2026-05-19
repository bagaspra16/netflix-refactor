import { useState, useMemo, useEffect } from "react";
import { Film } from "lucide-react";
import { cn } from "./ui/utils";

type Aspect = "poster" | "video" | "square" | "auto";

const ASPECT_CLASS: Record<Aspect, string> = {
  poster: "aspect-[2/3]",
  video: "aspect-video",
  square: "aspect-square",
  auto: "",
};

const FALLBACK_GRADIENTS = [
  "from-red-600 via-rose-700 to-zinc-900",
  "from-purple-600 via-fuchsia-700 to-zinc-900",
  "from-blue-600 via-indigo-700 to-zinc-900",
  "from-emerald-600 via-teal-700 to-zinc-900",
  "from-orange-500 via-red-700 to-zinc-900",
  "from-pink-500 via-rose-700 to-zinc-900",
  "from-cyan-600 via-blue-700 to-zinc-900",
  "from-amber-500 via-orange-700 to-zinc-900",
];

// Deterministic hash → gradient picker so the same title always gets the same color.
function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// Ensure Unsplash URLs ask for an optimized payload — append once if missing.
function optimizeSrc(src: string): string {
  if (!src || !src.includes("images.unsplash.com")) return src;
  const url = new URL(src);
  if (!url.searchParams.has("q")) url.searchParams.set("q", "80");
  if (!url.searchParams.has("auto")) url.searchParams.set("auto", "format");
  if (!url.searchParams.has("fit")) url.searchParams.set("fit", "crop");
  return url.toString();
}

export type PosterProps = {
  src?: string;
  alt?: string;
  /** Used by the branded fallback when the image fails or is missing. */
  title?: string;
  className?: string;
  /** Sets aspect-ratio on the wrapper. Pass "auto" to inherit from parent sizing. */
  aspect?: Aspect;
  /** Disable lazy loading + decode hints for above-the-fold imagery. */
  priority?: boolean;
  /** Optional click handler on the wrapper (e.g. cards). */
  onClick?: () => void;
  /** Object-fit override; defaults to cover. */
  fit?: "cover" | "contain";
  /** Optional inline style forwarded to the wrapper (useful for width/height/border-radius). */
  style?: React.CSSProperties;
};

export function Poster({
  src,
  alt,
  title,
  className,
  aspect = "auto",
  priority = false,
  onClick,
  fit = "cover",
  style,
}: PosterProps) {
  const optimized = useMemo(() => (src ? optimizeSrc(src) : undefined), [src]);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  // Reset state if the src changes (e.g. PersonalizedMovieCard swaps poster on hover).
  useEffect(() => {
    setLoaded(false);
    setErrored(false);
  }, [optimized]);

  const showImage = optimized && !errored;
  const seedText = title || alt || optimized || "Netflix";
  const gradient = FALLBACK_GRADIENTS[hash(seedText) % FALLBACK_GRADIENTS.length];
  const initial = (title || alt || "N").trim().charAt(0).toUpperCase() || "N";

  return (
    <div
      onClick={onClick}
      style={style}
      className={cn(
        "relative overflow-hidden bg-zinc-900",
        ASPECT_CLASS[aspect],
        onClick && "cursor-pointer",
        className,
      )}
    >
      {/* Shimmer skeleton — visible until the real image fires onLoad, hidden on error so the
          branded fallback can take over. */}
      {!loaded && !errored && (
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-700 to-zinc-800 animate-pulse" />
      )}

      {showImage && (
        <img
          src={optimized}
          alt={alt || title || ""}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={cn(
            "absolute inset-0 w-full h-full transition-opacity duration-300",
            fit === "cover" ? "object-cover" : "object-contain",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
      )}

      {/* Branded fallback: deterministic gradient + initial + film icon + faint wordmark.
          Never a broken-image icon. */}
      {(errored || !optimized) && (
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br flex flex-col items-center justify-center text-white",
            gradient,
          )}
        >
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.6),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.5),transparent_50%)]" />
          <Film className="w-1/4 h-1/4 max-w-12 max-h-12 opacity-60 mb-1" strokeWidth={1.5} />
          <div className="text-3xl md:text-4xl font-bold drop-shadow-lg leading-none">
            {initial}
          </div>
          {title && (
            <div className="px-2 mt-1.5 text-[10px] md:text-xs uppercase tracking-wider opacity-80 text-center line-clamp-2 max-w-full">
              {title}
            </div>
          )}
          <div className="absolute bottom-1.5 right-2 text-[8px] tracking-[0.2em] text-red-500/80 font-bold">
            NETFLIX
          </div>
        </div>
      )}
    </div>
  );
}
