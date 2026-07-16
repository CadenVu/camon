import { createFileRoute } from "@tanstack/react-router";
import { SubpageLayout } from "../components/SubpageLayout";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [{ title: "Services — CAM'ON" }],
  }),
  component: Services,
});

const SERVICES: Array<{ title: string; subtitle?: string; body: string }> = [
  {
    title: "Product Consultation",
    body: "We work closely with our clients to understand their unique needs and provide expert advice on suitable product formats. Based on their ideas, references, and budget, we offer them guidance in choosing the right materials, styles, and manufacturing techniques.",
  },
  {
    title: "Fashion Design",
    body: "We have a strong network of young local fashion designers. Based on the client's style and design requirements, we curate suitable designers and connect them with the client. Our role is to ensure the client's creative ideas are accurately conveyed and to facilitate a smooth, efficient workflow between the client and the designer, adhering to the timeline.",
  },
  {
    title: "Pattern Design",
    body: "For clients who already have a product design in the form of flat sketches or mock-ups, we have a team of experienced tailors who develop technical patterns and create production documents (tech pack) for them.",
  },
  {
    title: "Procurement",
    subtitle: "(sourcing)",
    body: "Understanding the limitations our clients face in accessing materials, we offer centralized procurement services. Our experienced purchasing team and diverse supplier network provide everything from basic single jersey fabrics to french terry, fleece, and various knit fabrics in different weights and color options. We also supply trims and accessories as per client requirements.",
  },
  {
    title: "Manufacture",
    subtitle: "(cut-n-sew, printing,..)",
    body: "We offer a precise and efficient full production process. Our factory is equipped with comprehensive machinery and a skilled workforce, specializing in high-quality clothing, fashion accessories, and event merchandise, adhering to strict quality standards. We manage to handle everything from raw materials to the final product.",
  },
  {
    title: "Quality Control",
    body: "Every garment leaving our factory undergoes a quality control (QC) process at our warehouse. We also implement additional internal QC checkpoints at each stage of production. For example, we inspect the durability and colorfastness of prints, fabric colorfastness, tear strength, weight, fabric twist, and shrinkage,...",
  },
];

function Services() {
  return (
    <SubpageLayout>
      <section style={{ padding: "120px 50px 80px" }}>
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
          What we do
        </div>
        <h1
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 72,
            lineHeight: "100%",
            letterSpacing: "-2px",
            margin: "0 0 56px",
          }}
        >
          Services
        </h1>

        <div>
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className="grid"
              style={{
                gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr)",
                gap: 40,
                padding: "40px 0",
                borderTop: i === 0 ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div>
                <h2
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontSize: 40,
                    lineHeight: "104%",
                    margin: 0,
                  }}
                >
                  {s.title}
                </h2>
                {s.subtitle && (
                  <div
                    style={{
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 500,
                      fontSize: 16,
                      color: "rgba(255,255,255,0.5)",
                      marginTop: 4,
                    }}
                  >
                    {s.subtitle}
                  </div>
                )}
              </div>
              <p
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: 16,
                  lineHeight: "160%",
                  color: "rgba(255,255,255,0.7)",
                  margin: 0,
                }}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </SubpageLayout>
  );
}
