import { createFileRoute } from "@tanstack/react-router";
import { SubpageLayout } from "../components/SubpageLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "About — CAM'ON" }],
  }),
  component: About,
});

function About() {
  return (
    <SubpageLayout>
      <section style={{ padding: "120px 50px 80px", maxWidth: 860 }}>
        <div
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 12,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
            marginBottom: 16,
          }}
        >
          Introduction
        </div>
        <h1
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 72,
            lineHeight: "100%",
            letterSpacing: "-2px",
            margin: "0 0 40px",
          }}
        >
          CAM ON Company Limited
        </h1>
        <p
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 19,
            lineHeight: "160%",
            color: "rgba(255,255,255,0.75)",
            maxWidth: 720,
          }}
        >
          CAM ON, established in 2023, is a dynamic small-scale production company
          that began as a local fashion brand in 2019 (DEADEND VIETNAM). We
          specialize in design and producing custom clothing and fashion items
          for young, innovative brands and independent designers.
        </p>
        <p
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 19,
            lineHeight: "160%",
            color: "rgba(255,255,255,0.75)",
            maxWidth: 720,
            marginTop: 24,
          }}
        >
          Our mission is to empower emerging designers and creatives with easy,
          accessible manufacturing solutions, fostering creativity and industry
          transformation.
        </p>

        <div
          className="flex"
          style={{
            gap: 48,
            marginTop: 72,
            paddingTop: 40,
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div>
            <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 40 }}>2019</div>
            <div style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
              Started as DEADEND VIETNAM
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 40 }}>2023</div>
            <div style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
              Established as CAM ON Co., Ltd.
            </div>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
