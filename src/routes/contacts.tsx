import { createFileRoute } from "@tanstack/react-router";
import { SubpageLayout } from "../components/SubpageLayout";
import { ContactIconButton, CHAT_ICON_PATH, PHONE_ICON_PATH, ZALO_URL, WHATSAPP_URL } from "../components/ContactIconButton";

export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [{ title: "Contacts — CAM'ON" }],
  }),
  component: Contacts,
});

function Contacts() {
  return (
    <SubpageLayout>
      <section
        className="flex flex-col items-center justify-center text-center"
        style={{ padding: "160px 50px", minHeight: "70vh" }}
      >
        <h1
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 72,
            lineHeight: "100%",
            letterSpacing: "-2px",
            margin: "0 0 32px",
          }}
        >
          Contact Us
        </h1>
        <div
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 20,
            color: "rgba(255,255,255,0.8)",
            lineHeight: "160%",
          }}
        >
          <div>
            <a href="mailto:hello@cam-on.vn" style={{ color: "inherit", textDecoration: "none" }}>
              hello@cam-on.vn
            </a>
          </div>
          <div>
            <a href="tel:+84335194414" style={{ color: "inherit", textDecoration: "none" }}>
              +84 335 194 414
            </a>
          </div>
        </div>

        <div className="flex items-center" style={{ gap: 14, marginTop: 40 }}>
          <ContactIconButton href={ZALO_URL} label="Chat on Zalo" bg="#0068FF" iconPath={CHAT_ICON_PATH} size={52} />
          <ContactIconButton href={WHATSAPP_URL} label="Chat on WhatsApp" bg="#25D366" iconPath={PHONE_ICON_PATH} size={52} />
        </div>

        <div
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 500,
            fontSize: 14,
            color: "rgba(255,255,255,0.4)",
            marginTop: 64,
          }}
        >
          Thank you!
        </div>
      </section>
    </SubpageLayout>
  );
}
