import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { StarLogo } from "./StarLogo";

const NAV_ITEMS: Array<{ label: string; to: string }> = [
  { label: "About us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contacts", to: "/contacts" },
];

export function SubpageLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ background: "#0E0E0E", color: "#FCFCFC", minHeight: "100vh" }}>
      <header
        className="flex items-center justify-between"
        style={{
          padding: "24px 50px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Link to="/" className="flex items-center" style={{ gap: 12, textDecoration: "none" }}>
          <StarLogo animate={false} />
          <span
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: 22,
              letterSpacing: "-0.66px",
              color: "#FCFCFC",
            }}
          >
            CAM'O<em>N</em>
          </span>
        </Link>
        <nav className="flex items-center" style={{ gap: 28 }}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: 14,
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
              }}
              activeProps={{ style: { color: "#FCFCFC" } }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
      <footer
        style={{
          padding: "40px 50px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.4)",
          fontFamily: "'Inter Tight', sans-serif",
          fontSize: 13,
        }}
      >
        © 2026 CAM'ON
      </footer>
    </div>
  );
}
