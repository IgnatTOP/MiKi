type IconName = "search" | "user" | "heart" | "bag" | "close" | "arrow" | "ig" | "tg" | "wa";

interface IconProps {
  name: IconName;
  size?: number;
}

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Icon({ name, size = 18 }: IconProps) {
  const s = size;
  switch (name) {
    case "search":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="6.5" {...strokeProps} />
          <path d="M16 16l4 4" {...strokeProps} />
        </svg>
      );
    case "user":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <circle cx="12" cy="9" r="3.5" {...strokeProps} />
          <path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" {...strokeProps} />
        </svg>
      );
    case "heart":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <path d="M12 19s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 9c0 5.5-7 10-7 10z" {...strokeProps} />
        </svg>
      );
    case "bag":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <path d="M6 8h12l-1 12H7L6 8z" {...strokeProps} />
          <path d="M9 8c0-2 1.3-4 3-4s3 2 3 4" {...strokeProps} />
        </svg>
      );
    case "close":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6L6 18" {...strokeProps} />
        </svg>
      );
    case "arrow":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6" {...strokeProps} />
        </svg>
      );
    case "ig":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <rect x="4" y="4" width="16" height="16" rx="4" {...strokeProps} />
          <circle cx="12" cy="12" r="3.5" {...strokeProps} />
          <circle cx="17" cy="7" r="0.8" fill="currentColor" />
        </svg>
      );
    case "tg":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <path d="M3 11l17-6-3 14-5-4-3 3v-4l8-7-10 5-4-1z" {...strokeProps} />
        </svg>
      );
    case "wa":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24">
          <path d="M5 19l1.4-4A7 7 0 1 1 9 19l-4 0z" {...strokeProps} />
        </svg>
      );
  }
}
