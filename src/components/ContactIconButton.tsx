// Generic phone / chat glyphs (not brand marks) — colored per-brand via background.
export const PHONE_ICON_PATH =
  "M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.05-.24c1.12.37 2.33.57 3.54.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.21.2 2.42.57 3.54a1 1 0 01-.25 1.05l-2.2 2.2z";
export const CHAT_ICON_PATH =
  "M12 3C6.48 3 2 6.94 2 11.5c0 2.61 1.53 4.94 3.9 6.46-.16.9-.62 2.13-1.9 3.34 0 0 2.44-.1 4.55-1.68A11.7 11.7 0 0012 20c5.52 0 10-3.94 10-8.5S17.52 3 12 3z";

export const ZALO_URL = "https://zalo.me/84335194414";
export const WHATSAPP_URL = "https://wa.me/84335194414";

export function ContactIconButton({
  href,
  label,
  bg,
  iconPath,
  baseDelay,
  size = 41,
}: {
  href: string;
  label: string;
  bg: string;
  iconPath: string;
  baseDelay?: number;
  size?: number;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: bg,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        transform: baseDelay != null ? "scale(0)" : undefined,
        animation: baseDelay != null ? "btnPop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards" : undefined,
        animationDelay: baseDelay != null ? `${baseDelay}s` : undefined,
        transition: "filter 0.3s ease",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.filter = "brightness(1.15)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.filter = "brightness(1)"; }}
    >
      <svg width={size * 0.49} height={size * 0.49} viewBox="0 0 24 24" fill="#FFF" xmlns="http://www.w3.org/2000/svg">
        <path d={iconPath} />
      </svg>
    </a>
  );
}
