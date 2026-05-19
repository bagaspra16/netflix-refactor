import React from "react";
import { Poster } from "../Poster";

/**
 * Legacy Figma-generated import shim. Delegates to the unified <Poster /> component
 * so dummy images always render either crisply or with a branded fallback.
 */
export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const { src, alt, className, style, title } = props;
  return (
    <Poster
      src={typeof src === "string" ? src : undefined}
      alt={typeof alt === "string" ? alt : undefined}
      title={typeof title === "string" ? title : undefined}
      className={className}
      style={style}
      aspect="auto"
    />
  );
}
