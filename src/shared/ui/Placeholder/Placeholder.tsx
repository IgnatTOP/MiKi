import type { CSSProperties } from "react";

interface PlaceholderProps {
  tag?: string;
  tone?: "light" | "dark";
  aspect?: string;
  style?: CSSProperties;
  src?: string;
  alt?: string;
  className?: string;
}

export function Placeholder({ tag = "model", tone = "light", aspect, style, src, alt = "", className = "" }: PlaceholderProps) {
  const mergedStyle: CSSProperties = { aspectRatio: aspect, ...style };
  if (src) {
    return (
      <div className={`ph has-img ${tone === "dark" ? "dark" : ""} ${className}`.trim()} style={mergedStyle}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt || tag} />
      </div>
    );
  }
  return (
    <div className={`ph ${tone === "dark" ? "dark" : ""} ${className}`.trim()} style={mergedStyle}>
      <span className="ph-tag">{tag}</span>
    </div>
  );
}
