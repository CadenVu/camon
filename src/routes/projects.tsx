import { createFileRoute } from "@tanstack/react-router";
import { SubpageLayout } from "../components/SubpageLayout";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [{ title: "Projects — CAM'ON" }],
  }),
  component: Projects,
});

const PROJECTS: Array<{
  number: string;
  title: string;
  year: string;
  client: string;
  field: string;
  body: string;
  link?: { label: string; href: string };
  image: string;
}> = [
  {
    number: "01",
    title: "HAY Glamping Music Festival",
    year: "2023",
    client: "TheBROS Entertainment",
    field: "Product Strategy, Product Design, Manufacture, Distribution",
    body: "HAY FEST is the first multi-experience international music and arts festival in Vietnam, organized by TheBROS Entertainment. With a lineup of well-known international artists and top Vietnamese stars, HAY FEST strived to elevate the program to international festival standards — including an exclusive merchandise collection for the event. We contributed by advising on suitable product formats, designing, producing, and distributing the merchandise at the event.",
    link: { label: "hayfest.vn", href: "https://hayfest.vn" },
    image: "/projects/hayfest.jpg",
  },
  {
    number: "02",
    title: "Edelweiss Vietnam",
    year: "2022",
    client: "Edelweiss Vietnam",
    field: "Product Design, Manufacture",
    body: "Edelweiss is a beer brand under the Heineken Vietnam group, introduced to the Vietnamese market in 2022. Aiming to attract young and upper-class customers, they came to us with a need to create a uniform for their PB & PG that is dynamic, trendy, and not as revealing as the traditional motif.",
    image: "/projects/edelweiss.jpg",
  },
  {
    number: "03",
    title: "LÔCÔ Art Market",
    year: "since 2022 & ongoing",
    client: "LÔCÔ Art Market",
    field: "Product Consultation & Design, Merchs Manufacture, Distribution",
    body: "LÔCÔ — or LÔCÔ ART MARKET — is an art fair model that combines arts & crafts vendors, public exhibitions, and cultural exchange activities. LÔCÔ typically occurs 3 times a year, each event revolving around its own theme. LÔCÔ started its first event in 2020 and has been growing consistently for 4 years. They started making their own merch line in 2022, and we're honored to be the exclusive merchandise partner for LÔCÔ, collaborating with them to create unique merchandise collections since its inception.",
    link: { label: "locoartmarket.webflow.io", href: "https://locoartmarket.webflow.io" },
    image: "/projects/locoartmarket.jpg",
  },
  {
    number: "04",
    title: "YEUTHEWORLD",
    year: "2024",
    client: "YEUTHEWORLD",
    field: "Product Consultation, Pattern Design, Manufacture, Photoshoot",
    body: "YEUTHEWORLD is a rising fashion brand based in Germany. Founded by a young Vietnamese-German designer who grew up in Germany, the brand's founder started as a fashion YouTuber and eventually came up with the idea of launching his own brand, documenting the journey through vlogs. We supported him by advising on processes to create a complete product — the small project exceeded expectations, and he now pursues it as a full-time career.",
    image: "/projects/yeutheworld.jpg",
  },
];

function Projects() {
  return (
    <SubpageLayout>
      <section style={{ padding: "120px 50px 40px" }}>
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
          Selected work
        </div>
        <h1
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 72,
            lineHeight: "100%",
            letterSpacing: "-2px",
            margin: 0,
          }}
        >
          Projects
        </h1>
      </section>

      <section style={{ padding: "0 50px 80px" }}>
        {PROJECTS.map((p, i) => (
          <div
            key={p.number}
            className="grid"
            style={{
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
              gap: 56,
              alignItems: "center",
              padding: "56px 0",
              borderTop: i === 0 ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div style={{ order: i % 2 === 1 ? 2 : 1 }}>
              <img
                src={p.image}
                alt={p.title}
                style={{
                  width: "100%",
                  height: 420,
                  objectFit: "cover",
                  borderRadius: 12,
                  display: "block",
                }}
              />
            </div>
            <div style={{ order: i % 2 === 1 ? 1 : 2 }}>
              <div
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 96,
                  lineHeight: 1,
                  color: "rgba(255,255,255,0.12)",
                  marginBottom: -8,
                }}
              >
                {p.number}
              </div>
              <h2
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 40,
                  lineHeight: "108%",
                  margin: "0 0 16px",
                }}
              >
                {p.title}
              </h2>
              <div
                style={{
                  display: "flex",
                  gap: 32,
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 20,
                }}
              >
                <div>
                  <div style={{ textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 11, marginBottom: 4 }}>Year</div>
                  <div style={{ color: "#FCFCFC" }}>{p.year}</div>
                </div>
                <div>
                  <div style={{ textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 11, marginBottom: 4 }}>Client</div>
                  <div style={{ color: "#FCFCFC" }}>{p.client}</div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: 12,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 16,
                }}
              >
                {p.field}
              </div>
              <p
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: 15,
                  lineHeight: "160%",
                  color: "rgba(255,255,255,0.75)",
                  margin: 0,
                }}
              >
                {p.body}
              </p>
              {p.link && (
                <a
                  href={p.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    marginTop: 16,
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: 14,
                    color: "#FCFCFC",
                    textDecoration: "underline",
                  }}
                >
                  {p.link.label}
                </a>
              )}
            </div>
          </div>
        ))}
      </section>
    </SubpageLayout>
  );
}
