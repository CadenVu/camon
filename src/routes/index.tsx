import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { StarLogo } from "../components/StarLogo";
import { ContactIconButton, CHAT_ICON_PATH, PHONE_ICON_PATH, ZALO_URL, WHATSAPP_URL } from "../components/ContactIconButton";

export const Route = createFileRoute("/")({
  component: Index,
});

// Build the sequential list of product images.
const PERSON_IMAGES: string[] = (() => {
  const out: string[] = [];
  for (let i = 1; i <= 44; i++) {
    out.push(`/person/person${i}.png`);
  }
  return out; // 44 images
})();

// ---------- SMALL HEART ----------
const SMALL_HEART_ROWS = [6, 11, 13, 13, 13, 11, 9, 7, 5, 3, 1];
const SMALL_CELL = 5.067;
const SMALL_GAP = 1;
const SMALL_ROW1_NOTCH = 19.201;
const SMALL_HEART_W = 13 * SMALL_CELL + 12 * SMALL_GAP;
const SMALL_HEART_H = 11 * SMALL_CELL + 10 * SMALL_GAP;
// Placed inside the notch of the big heart row 3 (between big cards 3 and 4).
const SMALL_HEART_LEFT = 322.139;
const SMALL_HEART_TOP = 278.397;

// Images already present at initial reveal
const SMALL_IMAGES: Record<string, string> = {
  "0-0": "/person_small/person1.png",
  "0-2": "/person_small/person2.png",
  "0-3": "/person_small/person3.png",
  "0-4": "/person_small/person4.png",
  "1-4": "/person_small/person6.png",
  "1-7": "/person_small/person7.png",
  "2-1": "/person_small/person10.png",
  "2-3": "/person_small/person11.png",
  "2-6": "/person_small/person13.png",
  "2-10": "/person_small/person15.png",
  "3-5": "/person_small/person17.png",
  "3-8": "/person_small/person19.png",
  "3-12": "/person_small/person21.png",
  "4-0": "/person_small/person22.png",
  "4-1": "/person_small/person14.png",
  "4-2": "/person_small/person24.png",
  "4-5": "/person_small/person27.png",
  "4-6": "/person_small/person28.png",
  "4-8": "/person_small/person29.png",
  "4-10": "/person_small/person30.png",
  "5-1": "/person_small/person32.png",
  "5-3": "/person_small/person33.png",
  "5-6": "/person_small/person35.png",
  "5-8": "/person_small/person36.png",
  "6-1": "/person_small/person39.png",
  "6-4": "/person_small/person40.png",
  "6-5": "/person_small/person41.png",
  "6-7": "/person_small/person42.png",
  "7-1": "/person_small/person43.png",
  "7-3": "/person_small/person44.png",
  "7-5": "/person_small/person45.png",
  "8-3": "/person_small/person47.png",
  "10-0": "/person_small/person50.png",
};

// Additional images that appear as the heart expands on scroll
const SMALL_IMAGES_EXPAND: Record<string, string> = {
  "1-2": "/person_small/person5.png",
  "1-9": "/person_small/person8.png",
  "1-10": "/person_small/person9.png",
  "2-4": "/person_small/person12.png",
  "2-8": "/person_small/person14.png",
  "3-3": "/person_small/person16.png",
  "3-7": "/person_small/person18.png",
  "3-10": "/person_small/person20.png",
  "4-3": "/person_small/person25.png",
  "4-4": "/person_small/person26.png",
  "4-12": "/person_small/person31.png",
  "5-4": "/person_small/person34.png",
  "5-10": "/person_small/person37.png",
  "6-0": "/person_small/person38.png",
  "8-1": "/person_small/person46.png",
  "9-0": "/person_small/person48.png",
  "9-2": "/person_small/person49.png",
};

type SmallCell = { r: number; c: number; x: number; y: number; img?: string; cheb: number; snake: number };

function buildSmallHeart(): SmallCell[] {
  const cells: SmallCell[] = [];
  SMALL_HEART_ROWS.forEach((count, r) => {
    let rowW = count * SMALL_CELL + (count - 1) * SMALL_GAP;
    if (r === 0) rowW += SMALL_ROW1_NOTCH - SMALL_GAP;
    const startX = (SMALL_HEART_W - rowW) / 2;
    const y = r * (SMALL_CELL + SMALL_GAP);
    let x = startX;
    for (let c = 0; c < count; c++) {
      const cheb = Math.max(Math.abs(r - 4), Math.abs(c - 6));
      cells.push({ r, c, x, y, img: SMALL_IMAGES[`${r}-${c}`], cheb, snake: 0 });
      const gap = r === 0 && c === 2 ? SMALL_ROW1_NOTCH : SMALL_GAP;
      x += SMALL_CELL + gap;
    }
  });
  // Serpentine snake ordering for image reveal
  let snakeIdx = 0;
  SMALL_HEART_ROWS.forEach((count, r) => {
    const order = r % 2 === 0
      ? Array.from({ length: count }, (_, i) => i)
      : Array.from({ length: count }, (_, i) => count - 1 - i);
    for (const c of order) {
      const cell = cells.find((k) => k.r === r && k.c === c)!;
      if (cell.img) cell.snake = snakeIdx++;
    }
  });
  return cells;
}

const SMALL_CUBE_START = 3.6;
const SMALL_CUBE_STEP = 0.05;
const SMALL_IMG_START = 4.3;
const SMALL_IMG_STEP = 0.03;

type RowDef = {
  size: number;
  width?: number;
  count: number;
  gaps?: Record<number, number>;
};

const H_GAP = 10;
const V_GAP = 10;

// Row counts updated: 4,6,6,7,8,6,4,2,1 = 44
const ROWS: RowDef[] = [
  { size: 126.962, count: 4, gaps: { 1: 124.43 } },
  { size: 126.962, width: 112.025, count: 6 },
  { size: 74.684, count: 6, gaps: { 2: 90 } },
  { size: 59.747, count: 7 },
  { size: 37.342, count: 8 },
  { size: 37.342, count: 6 },
  { size: 37.342, count: 4 },
  { size: 37.342, count: 2 },
  { size: 37.342, count: 1 },
];

type Cell = {
  id: number;
  row: number;
  col: number;
  rowCount: number;
  x: number;
  y: number;
  w: number;
  h: number;
  scatterX: number;
  scatterY: number;
  scatterR: number;
  img: string;
};

function buildCells(): { cells: Cell[]; heartWidth: number; heartHeight: number } {
  const rowWidths = ROWS.map((row) => {
    const w = row.width ?? row.size;
    let total = row.count * w;
    for (let i = 0; i < row.count - 1; i++) {
      total += row.gaps?.[i] ?? H_GAP;
    }
    return total;
  });
  const heartWidth = Math.max(...rowWidths);

  let y = 0;
  let id = 0;
  const cells: Cell[] = [];
  for (let r = 0; r < ROWS.length; r++) {
    const row = ROWS[r];
    const w = row.width ?? row.size;
    const h = row.size;
    const rowW = rowWidths[r];
    let x = (heartWidth - rowW) / 2;
    for (let c = 0; c < row.count; c++) {
      const seed = (r * 131 + c * 17 + 7) * 9301;
      const rand = (n: number) => {
        const v = Math.sin(seed + n) * 43758.5453;
        return v - Math.floor(v);
      };
      const angle = rand(1) * Math.PI * 2;
      const dist = 420 + rand(2) * 400;
      const img = PERSON_IMAGES[id % PERSON_IMAGES.length];
      cells.push({
        id,
        row: r,
        col: c,
        rowCount: row.count,
        x,
        y,
        w,
        h,
        scatterX: Math.cos(angle) * dist,
        scatterY: Math.sin(angle) * dist * 0.7,
        scatterR: (rand(3) - 0.5) * 60,
        img,
      });
      id++;
      x += w + (row.gaps?.[c] ?? H_GAP);
    }
    y += h + V_GAP;
  }
  const heartHeight = y - V_GAP;
  return { cells, heartWidth, heartHeight };
}

// Letter-by-letter animated text
function AnimatedLetters({
  text,
  baseDelay,
  step = 0.05,
  duration = 0.5,
  animationName = "letterIn",
  className,
  style,
  italicIndex,
}: {
  text: string;
  baseDelay: number;
  step?: number;
  duration?: number;
  animationName?: string;
  className?: string;
  style?: React.CSSProperties;
  italicIndex?: number;
}) {
  return (
    <span className={className} style={style}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            opacity: 0,
            fontStyle: italicIndex === i ? "italic" : undefined,
            animation: `${animationName} ${duration}s cubic-bezier(0.22,1,0.36,1) forwards`,
            animationDelay: `${baseDelay + i * step}s`,
            whiteSpace: "pre",
          }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

function AnimatedWords({
  text,
  baseDelay,
  step = 0.08,
  duration = 0.7,
  animationName = "wordIn",
  className,
  style,
}: {
  text: string;
  baseDelay: number;
  step?: number;
  duration?: number;
  animationName?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const words = text.split(" ");
  return (
    <span className={className} style={style}>
      {words.map((w, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            opacity: 0,
            animation: `${animationName} ${duration}s cubic-bezier(0.22,1,0.36,1) forwards`,
            animationDelay: `${baseDelay + i * step}s`,
            marginRight: "0.28em",
          }}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

// "Our Clients" logo strip — extracted from the CAM'ON company profile deck.
const CLIENT_LOGOS: Array<{ name: string; src: string }> = [
  { name: "HYLO", src: "/clients/hylo.png" },
  { name: "4Ps", src: "/clients/4ps.png" },
  { name: "OHQUAO", src: "/clients/ohquao.png" },
  { name: "Lôcô Art Market", src: "/clients/locoart-market.png" },
  { name: "Godmother.", src: "/clients/godmother.png" },
  { name: "behalf", src: "/clients/behalf.png" },
  { name: "THE BROS", src: "/clients/bros.png" },
  { name: "M.A.U Collective", src: "/clients/mau-collective.png" },
  { name: "International School HCMC", src: "/clients/international-school.png" },
  { name: "Edelweiss", src: "/clients/edelweiss.png" },
  { name: "Strongbow", src: "/clients/strongbow.png" },
  { name: "Y", src: "/clients/y-mark.png" },
  { name: "Paradise", src: "/clients/paradise.png" },
  { name: "Trendt Vision", src: "/clients/trendt-vision.png" },
  { name: "Boiler Room", src: "/clients/boiler-room.png" },
  { name: "aeie studios", src: "/clients/aeie-studios.png" },
];

function ClientLogoMarquee({ opacity, blurred }: { opacity: number; blurred: boolean }) {
  const track = [...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return (
    <div
      className="absolute left-0 right-0 z-20 pointer-events-none"
      style={{
        bottom: 40,
        opacity,
        filter: blurred ? "blur(14px)" : undefined,
        transition: "opacity 0.2s linear, filter 0.35s ease",
      }}
    >
      <div
        style={{
          textAlign: "center",
          fontFamily: "'Inter Tight', sans-serif",
          fontSize: 12,
          fontWeight: 500,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.35)",
          marginBottom: 16,
        }}
      >
        Our Clients
      </div>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 64,
            width: "max-content",
            animation: "marqueeScroll 48s linear infinite",
          }}
        >
          {track.map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.name}
              draggable={false}
              style={{ height: 40, width: "auto", display: "block", flexShrink: 0 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const SMALL_CELL_EXPANDED = 11.267;

// Pool of small person images used for the scroll-driven cycling animation.
const SMALL_POOL: string[] = Array.from(
  { length: 50 },
  (_, i) => `/person_small/person${i + 1}.png`,
);

// Crossfades between image src changes with a fade-out + fade-in transition.
function CrossfadeImg({ src, alt, style }: { src: string; alt: string; style?: React.CSSProperties }) {
  const [current, setCurrent] = useState(src);
  const [previous, setPrevious] = useState<string | null>(null);
  const [showCurrent, setShowCurrent] = useState(true);

  useEffect(() => {
    if (src === current) return;
    setPrevious(current);
    setCurrent(src);
    setShowCurrent(false);
    const t = setTimeout(() => setShowCurrent(true), 30);
    return () => clearTimeout(t);
  }, [src, current]);

  useEffect(() => {
    if (!showCurrent || !previous) return;
    const t = setTimeout(() => setPrevious(null), 650);
    return () => clearTimeout(t);
  }, [showCurrent, previous]);

  return (
    <>
      {previous && (
        <img
          src={previous}
          alt={alt}
          draggable={false}
          style={{
            ...style,
            opacity: showCurrent ? 0 : 1,
            transition: "opacity 0.6s ease",
            zIndex: 1,
          }}
        />
      )}
      <img
        src={current}
        alt={alt}
        draggable={false}
        style={{
          ...style,
          opacity: showCurrent ? 1 : 0,
          transition: "opacity 0.6s ease",
          zIndex: 2,
        }}
      />
    </>
  );
}

function SmallHeart({ progress, cycleIndex }: { progress: number; cycleIndex: number }) {
  const cells = useMemo(() => buildSmallHeart(), []);
  const p = Math.min(1, Math.max(0, progress));
  // Scale from 1 -> (11.267/5.067) as scroll progresses
  const targetScale = SMALL_CELL_EXPANDED / SMALL_CELL;
  const scale = 1 + (targetScale - 1) * p;
  // New images fade in during expansion (0.15 -> 0.85 progress window)
  const expandOpacity = Math.min(1, Math.max(0, (p - 0.15) / 0.55));
  // Background color transitions from #FFF to #D9D9D9
  const bgLerp = Math.round(255 - (255 - 217) * p);
  const cubeBg = `rgb(${bgLerp}, ${bgLerp}, ${bgLerp})`;

  // Scroll-triggered image cycling: each cell's index is offset by its snake
  // position so cells swap sequentially one after another, looping forever.
  const step = Math.floor(cycleIndex);

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: SMALL_HEART_LEFT,
        top: SMALL_HEART_TOP,
        width: SMALL_HEART_W,
        height: SMALL_HEART_H,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        zIndex: 5,
      }}
    >
      {cells.map((cell, i) => {
        const expandImg = SMALL_IMAGES_EXPAND[`${cell.r}-${cell.c}`];
        const hasBase = !!cell.img;
        const cycleIdx = Math.floor(step + cell.snake) % SMALL_POOL.length;
        const cycleSrc = SMALL_POOL[cycleIdx];
        return (
          <div
            key={i}
            className="absolute"
            style={{
              left: cell.x,
              top: cell.y,
              width: SMALL_CELL,
              height: SMALL_CELL,
              background: cubeBg,
              opacity: 0,
              transform: "scale(0)",
              animation: `smallCubeIn 0.5s cubic-bezier(0.22,1,0.36,1) forwards`,
              animationDelay: `${SMALL_CUBE_START + cell.cheb * SMALL_CUBE_STEP}s`,
              overflow: "hidden",
            }}
          >
            {hasBase && (
              <img
                src={cell.img}
                alt=""
                draggable={false}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0,
                  transform: "scale(0.3)",
                  animation: `smallImgIn 0.45s cubic-bezier(0.22,1,0.36,1) forwards`,
                  animationDelay: `${SMALL_IMG_START + cell.snake * SMALL_IMG_STEP}s`,
                }}
              />
            )}
            {hasBase && p > 0.02 && (
              <CrossfadeImg
                src={cycleSrc}
                alt=""
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            )}
            {expandImg && (
              <img
                src={expandImg}
                alt=""
                draggable={false}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: expandOpacity,
                  transition: "opacity 0.15s linear",
                  zIndex: 2,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// Distances
const HEADER_TOP = 40;
const BOTTOM_BLOCK_TOP = 730.223;

// Final destination positions for specific cards during the large-heart dispersal.
// Values are relative to the section (viewport). Percent strings supported.
type Val = number | string;
type Target = { left?: Val; right?: Val; top?: Val; bottom?: Val; w?: number; h?: number; transform?: string };
const TARGETS: Record<string, Target> = {
  "person1.png": { left: -454, top: -184 },
  "person5.png": { left: -610, top: 60 },
  "person2.png": { left: 200, top: -40 },
  "person3.png": { right: "15%", top: "-1%" },
  "person4.png": { transform: "translate(1062.98px, 30.3861px)" },
  "person9.png": { transform: "translate(380.1075px, 72.2317px)" },
  "person14.png": { left: "-72%", top: "20%" },
  "person12.png": { left: "-80%", top: 273 },
  "person6.png": { left: "-5%", top: "10%" },
  "person23.png": { left: "7%", top: "25%" },
  "person13.png": { left: "25%", top: 273 },
  "person42.png": { left: "-20%", top: "45%", w: 48, h: 48 },
  "person18.png": { left: "-37%", top: "73.5%" },
  "person7.png": { left: "-20%", bottom: "-33.5%" },
  "person33.png": { left: "-6%", bottom: "-15%", w: 48, h: 48 },
  "person40.png": { right: "-30%", top: "-22%", w: 48, h: 48 },
  "person31.png": { right: "-85%", top: "-21%", w: 48, h: 48 },
  "person24.png": { transform: "translate(1167.91px, 50.8415px)" },
  "person37.png": { right: "-20%", top: "35%", w: 47, h: 47 },
  "person28.png": { right: "-60%", top: "50%", w: 48, h: 48 },
  "person10.png": { right: "-45%", bottom: "10%" },
  "person17.png": { right: "-32%", bottom: "5%" },
  "person16.png": { right: "-70%", bottom: "0%", w: 95, h: 95 },
  "person34.png": { left: "15%", bottom: "5%", w: 48, h: 48 },
  "person22.png": { right: "-11%", bottom: "-30%", w: 75, h: 75 },
  "person43.png": { left: "50%", bottom: "-20%", w: 48, h: 48 },
  "person41.png": { left: "60%", bottom: "-8%", w: 48, h: 48 },
  "person29.png": { right: "5%", bottom: "5%", w: 48, h: 48 },
  "person30.png": { right: "12%", bottom: "40%", w: 48, h: 48 },
  "person32.png": { right: "-40%", bottom: "-33%", w: 48, h: 48 },
  "person35.png": { transform: "translate(469.397px, 438.178px)" },
};

type Product = { name: string; tags: string[] };
const PRODUCTS: Record<string, Product> = {
  "person1.png": { name: "\"ĐỒNG ĐỘI\" by BACKALLEYBOYZ", tags: ["Top", "Cap", "Trucker"] },
  "person2.png": { name: "Paradise® WET23 - Parabam", tags: ["Top", "Cap"] },
  "person3.png": { name: "TIMESEEKER - WASH JACKET WHITE", tags: ["Top", "Jacket"] },
  "person4.png": { name: "Paradise®Wet25 - Fire Feather", tags: ["Bag", "Coin Croissant"] },
  "person5.png": { name: "VINACHILL MILITARY CAP by BACKALLEYBOYZ", tags: ["Top", "Cap", "Military"] },
  "person6.png": { name: "Paradise® WET24 - Sickö", tags: ["Bottom", "Long Pant"] },
  "person7.png": { name: "TIMESEEKER LONG SLEEVE BLACK", tags: ["Top", "T-Shirt", "LongSleeves"] },
  "person8.png": { name: "TIMESEEKER GREY", tags: ["Bottom", "Short Pant"] },
  "person9.png": { name: "DEADEND 𝗥𝗘𝗜𝗠𝗔𝗚𝗜𝗡𝗘", tags: ["Top", "Grenade Vest"] },
  "person10.png": { name: "Agustin by Max -JLO", tags: ["Top", "Hoodie"] },
  "person11.png": { name: "Paradise® Dry25 - Sicko Love", tags: ["Bottom", "Sock"] },
  "person12.png": { name: "BACKALLEYBOYZ THE CYCLE", tags: ["Top", "Bandana"] },
  "person13.png": { name: "Paradise®Dry25 - “Techno Pimp”", tags: ["Bag", "Tote"] },
  "person14.png": { name: "Paradise® Wet23 - Happy x2", tags: ["Top", "Cap", "Snapback"] },
  "person15.png": { name: "Paradise® Tet24", tags: ["Top", "Cap"] },
  "person16.png": { name: "Paradise® WET24 - Unity Jacket", tags: ["Top", "Jacket"] },
  "person17.png": { name: "DEADEND Patchwork Fatigue", tags: ["Bottom", "Long Pant"] },
  "person18.png": { name: "SMC HOOKER WHITE", tags: ["Top", "T-Shirt", "LongSleeves"] },
  "person19.png": { name: "TIMESEEKER BROWN", tags: ["Bottom", "Short Pant"] },
  "person20.png": { name: "Paradise® WET24 - Unity Zip hoodie", tags: ["Top", "Hoodie"] },
  "person21.png": { name: "VỚ - Paradise® Wet23 - Sickö Crew", tags: ["Bottom", "Sock"] },
  "person22.png": { name: "Paradise® WET24 - “Viet Tribe\"", tags: ["Top", "Bandana"] },
  "person23.png": { name: "SIPPLY - “Hit me with your best shot”", tags: ["Bag", "Tote"] },
  "person24.png": { name: "Paradise® Wet23", tags: ["Top", "Cap"] },
  "person25.png": { name: "TIMESEEKER - WASH JACKET RED", tags: ["Top", "Jacket"] },
  "person26.png": { name: "TIMESEEKER LONG SLEEVE BROWN", tags: ["Top", "T-Shirt", "LongSleeves"] },
  "person27.png": { name: "Agustin by Max - Daisies", tags: ["Top", "Hoodie"] },
  "person28.png": { name: "SMC - COTTON BANDANA GREEN", tags: ["Top", "Bandana"] },
  "person29.png": { name: "𝗦𝗶𝗽𝗽𝗹𝘆 - 𝗖𝗼𝗼𝗹 𝗕𝗲𝗮𝗻𝘀 𝗖𝗹𝘂𝗯", tags: ["Bag", "Tote"] },
  "person30.png": { name: "Paradise® WET23 - Unity Jacket", tags: ["Top", "Jacket"] },
  "person31.png": { name: "Paradise® Wet24 - “Vina Yachtcore” Collection", tags: ["Top", "T-Shirt", "LongSleeves"] },
  "person32.png": { name: "SMC - SILK BANDANA YELLOW", tags: ["Top", "Bandana"] },
  "person33.png": { name: "HAYFEST", tags: ["Bag", "Tote"] },
  "person34.png": { name: "Hoà Bình - DEADEND", tags: ["Top", "Jacket"] },
  "person35.png": { name: "DEADEND Girl Souvenir", tags: ["Top", "Bandana"] },
  "person36.png": { name: "DEADEND \"Bánh Chưng\"", tags: ["Bag", "Tote"] },
  "person37.png": { name: "Paradise® WET24 - Viet Dragon Worldwide Crew", tags: ["Top", "Jacket"] },
  "person38.png": { name: "DEADEND Girl Souvenir", tags: ["Top", "Bandana"] },
  "person39.png": { name: "Paradise® WET23 - Radio Jacket", tags: ["Top", "Jacket"] },
  "person40.png": { name: "SMC - SILK BANDANA RED", tags: ["Top", "Bandana"] },
  "person41.png": { name: "DEADEND Girl Souvenir", tags: ["Top", "Jacket"] },
  "person42.png": { name: "DEADEND \"HOÀ BÌNH\" QUEEN", tags: ["Top", "Bandana"] },
  "person43.png": { name: "TIMESEEKER - WASH JACKET BLACK", tags: ["Top", "Jacket"] },
  "person44.png": { name: "DEADEND 𝗧𝗜𝗚𝗘𝗥 𝗪𝗢𝗥𝗞 𝗝𝗔𝗖𝗞𝗘𝗧", tags: ["Top", "Jacket"] },
};

function parseTranslate(str: string): { x: number; y: number } {
  const m = str.match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/);
  if (!m) return { x: 0, y: 0 };
  return { x: parseFloat(m[1]), y: parseFloat(m[2]) };
}

function parseVal(v: Val, base: number): number {
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.endsWith("%")) return (parseFloat(v) / 100) * base;
  return parseFloat(String(v));
}

const MODAL_W = 481;
const MODAL_H = 638.716;

function Index() {
  const { cells, heartWidth, heartHeight } = useMemo(() => buildCells(), []);
  const [progress, setProgress] = useState(0);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [sliderIndex, setSliderIndex] = useState<number | null>(null);
  const [startRect, setStartRect] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [animateOpen, setAnimateOpen] = useState(false);
  const [vp, setVp] = useState(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 1338,
    h: typeof window !== "undefined" ? window.innerHeight : 829,
  }));
  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  useEffect(() => {
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, []);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  // ---- Mouse parallax ----
  const parallaxRefs = useRef<Map<number, HTMLDivElement | null>>(new Map());
  const setParallaxRef = useCallback((id: number) => (el: HTMLDivElement | null) => {
    parallaxRefs.current.set(id, el);
  }, []);
  // Per-cell multiplier: smaller area => bigger offset (5–35px), plus organic jitter.
  const parallaxConfig = useMemo(() => {
    const areas = cells.map((c) => c.w * c.h);
    const minA = Math.min(...areas);
    const maxA = Math.max(...areas);
    const map = new Map<number, { mx: number; my: number }>();
    cells.forEach((c) => {
      const a = c.w * c.h;
      const t = (a - minA) / (maxA - minA || 1); // 0 small .. 1 large
      const base = 35 - t * 30; // 35 → 5
      // deterministic pseudo-random jitter per cell
      const h = Math.sin(c.id * 12.9898) * 43758.5453;
      const r1 = h - Math.floor(h);
      const r2 = (Math.sin(c.id * 78.233) * 43758.5453);
      const jx = 0.75 + (r1) * 0.5; // 0.75–1.25
      const jy = 0.75 + (r2 - Math.floor(r2)) * 0.5;
      map.set(c.id, { mx: base * jx, my: base * jy });
    });
    return map;
  }, [cells]);

  useEffect(() => {
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;
    let active = true;

    const onMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;  // -1..1
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => { target.x = 0; target.y = 0; };

    const tick = () => {
      const parallaxOn = progressRef.current >= 1;
      const tx = parallaxOn ? target.x : 0;
      const ty = parallaxOn ? target.y : 0;
      current.x += (tx - current.x) * 0.08;
      current.y += (ty - current.y) * 0.08;
      parallaxRefs.current.forEach((el, id) => {
        if (!el) return;
        const cfg = parallaxConfig.get(id);
        if (!cfg) return;
        el.style.transform = `translate3d(${(-current.x * cfg.mx).toFixed(2)}px, ${(-current.y * cfg.my).toFixed(2)}px, 0)`;
      });
      if (active) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [parallaxConfig]);

  // Cells that remain visible on screen after dispersal (have TARGETS entry)
  const visibleCells = useMemo(
    () => cells.filter((c) => TARGETS[c.img.split("/").pop() || ""]),
    [cells]
  );

  // Fixed heart top position (previously derived). Keep similar spacing.
  const HEART_TOP = 130;

  useEffect(() => {
    let accum = 0;
    const MAX = 600;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (sliderIndex !== null) return;
      accum = Math.min(MAX, Math.max(0, accum + e.deltaY));
      setProgress(accum / MAX);
    };

    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (sliderIndex !== null) return;
      const y = e.touches[0].clientY;
      const dy = touchY - y;
      touchY = y;
      accum = Math.min(MAX, Math.max(0, accum + dy * 2));
      setProgress(accum / MAX);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [sliderIndex]);

  // Start continuous image cycling in the small heart once the user begins scrolling.
  const intervalRef = useRef<number | null>(null);
  useEffect(() => {
    if (progress <= 0 || intervalRef.current) return;
    intervalRef.current = window.setInterval(() => {
      setCycleIndex((i) => i + 1);
    }, 1200);
    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [progress]);

  const scattered = progress > 0.6;
  const textOpacity = Math.max(0, 1 - progress * 1.8);

  const openSlider = useCallback(
    (id: number, el: HTMLElement) => {
      if (progress < 0.95) return;
      const idx = visibleCells.findIndex((c) => c.id === id);
      if (idx < 0) return;
      const r = el.getBoundingClientRect();
      setStartRect({ x: r.left, y: r.top, w: r.width, h: r.height });
      setSliderIndex(idx);
      setAnimateOpen(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimateOpen(true)));
    },
    [progress, visibleCells]
  );

  const closeSlider = useCallback(() => {
    setAnimateOpen(false);
    setSliderIndex(null);
  }, []);
  const nextSlide = useCallback(
    () => setSliderIndex((i) => (i === null ? 0 : (i + 1) % visibleCells.length)),
    [visibleCells.length]
  );
  const prevSlide = useCallback(
    () => setSliderIndex((i) => (i === null ? 0 : (i - 1 + visibleCells.length) % visibleCells.length)),
    [visibleCells.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (sliderIndex === null) return;
      if (e.key === "Escape") closeSlider();
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sliderIndex, closeSlider, nextSlide, prevSlide]);

  // Precompute per-row start delays for heart serpentine reveal
  const HEART_BASE_DELAY = 0.6;
  const ROW_STEP = 0.18;
  const CELL_STEP = 0.05;

  const [menuOpen, setMenuOpen] = useState(false);
  const [linesLoaded, setLinesLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLinesLoaded(true), 1500);
    return () => clearTimeout(t);
  }, []);


  return (
    <section
      className="relative w-screen h-screen overflow-hidden select-none"
      style={{ background: "#0E0E0E" }}
    >
      <style>{`
        @keyframes logoDraw { to { stroke-dashoffset: 0; } }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes lineGrow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes letterIn {
          from { opacity: 0; filter: blur(6px); transform: translateX(8px); }
          to { opacity: 1; filter: blur(0); transform: translateX(0); }
        }
        @keyframes wordIn {
          from { opacity: 0; color: rgba(255,255,255,0.15); transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes wordInDim {
          from { opacity: 0; filter: brightness(0.3); transform: translateY(18px); }
          to { opacity: 1; filter: brightness(1); transform: translateY(0); }
        }
        @keyframes cellReveal {
          from { opacity: 0; filter: blur(8px); transform: translateY(30px); }
          to { opacity: 1; filter: blur(0); transform: translateY(0); }
        }
        @keyframes smallCubeIn {
          from { opacity: 0; transform: scale(0); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes smallImgIn {
          from { opacity: 0; transform: scale(0.3); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes imgFadeIn {
          from { opacity: 0; transform: scale(0.75); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes modalFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pillPop {
          from { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
          to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes tagIn {
          from { opacity: 0; filter: blur(6px); transform: translateY(10px); }
          to { opacity: 1; filter: blur(0); transform: translateY(0); }
        }
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .modal-img-wrap::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          top: 62%;
          background: linear-gradient(rgba(0, 0, 0, 0) 0%, rgb(0 0 0 / 87%) 45%, rgb(0 0 0) 100%);
          pointer-events: none;
          z-index: 2;
          border-radius: 0 0 16px 16px;
        }
      `}</style>


      {/* Decorative frame overlay */}
      <img
        src="https://qclay.design/lovable/pictura/frame.svg"
        alt=""
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: 0,
          left: "55%",
          transform: "translateX(-50%)",
          zIndex: 1,
          filter: sliderIndex !== null ? "blur(14px)" : undefined,
          transition: "filter 0.35s ease",
        }}
      />

      {/* Header */}
      <header
        className="absolute left-0 right-0 z-30"
        style={{ top: HEADER_TOP, paddingLeft: 50, paddingRight: 50, height: 40 }}
      >
        {/* Burger button — two lines toggle open/close */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="absolute flex flex-col items-center justify-center cursor-pointer"
          style={{
            left: 50,
            top: "50%",
            transform: "translateY(-50%)",
            width: 78,
            height: 24,
            background: "transparent",
            border: 0,
            padding: 0,
            gap: 5,
          }}
        >
          <span
            style={{
              width: 78,
              height: 1,
              background: "#FFF",
              transformOrigin: "left center",
              transform: linesLoaded ? (menuOpen ? "scaleX(0.53)" : "scaleX(1)") : "scaleX(0)",
              animation: linesLoaded ? undefined : "lineGrow 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
              animationDelay: "0.05s",
              transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1)",
            }}
          />
          <span
            style={{
              width: 78,
              height: 1,
              background: "#FFF",
              transformOrigin: "left center",
              transform: linesLoaded ? (menuOpen ? "scaleX(0.53)" : "scaleX(1)") : "scaleX(0)",
              animation: linesLoaded ? undefined : "lineGrow 0.9s cubic-bezier(0.22,1,0.36,1) forwards",
              animationDelay: "0.5s",
              transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1)",
            }}
          />


        </button>


        {/* Logo — absolutely centered relative to viewport, independent of button width */}
        <div
          className="absolute flex items-center"
          style={{ gap: 18, left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
        >
          <StarLogo />
          <AnimatedLetters
            text="CAM'ON"
            baseDelay={0.9}
            step={0.07}
            duration={0.6}
            animationName="letterIn"
            italicIndex={5}
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: 28,
              fontWeight: 400,
              lineHeight: "normal",
              letterSpacing: "-0.84px",
              color: "#FCFCFC",
            }}
          />
        </div>

        {/* Contact buttons (right) */}
        <div
          className="absolute flex items-center"
          style={{ right: 50, top: "50%", transform: "translateY(-50%)", gap: 10 }}
        >
          <ContactIconButton
            href={ZALO_URL}
            label="Chat on Zalo"
            bg="#0068FF"
            iconPath={CHAT_ICON_PATH}
            baseDelay={1.4}
          />
          <ContactIconButton
            href={WHATSAPP_URL}
            label="Chat on WhatsApp"
            bg="#25D366"
            iconPath={PHONE_ICON_PATH}
            baseDelay={1.5}
          />
        </div>
      </header>

      {/* Sidebar menu */}
      <div
        className="fixed inset-0 z-40"
        style={{
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            opacity: menuOpen ? 1 : 0,
            transition: "opacity 0.35s ease",
          }}
        />
        <aside
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            width: 340,
            background: "#141414",
            borderRight: "1px solid rgba(255,255,255,0.08)",
            padding: "40px 40px 40px 50px",
            display: "flex",
            flexDirection: "column",
            transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
            transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
            boxShadow: menuOpen ? "8px 0 40px rgba(0,0,0,0.5)" : "none",
          }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: 60 }}>
            <div className="flex items-center" style={{ gap: 14 }}>
              <StarLogo />
              <span
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 24,
                  letterSpacing: "-0.72px",
                  color: "#FCFCFC",
                }}
              >
                CAM'O<em>N</em>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              style={{
                width: 32,
                height: 32,
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.15)",
                background: "transparent",
                color: "#FFF",
                cursor: "pointer",
                fontSize: 16,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>

          <nav className="flex flex-col" style={{ gap: 4 }}>
            {[
              { label: "About us", to: "/about" },
              { label: "Services", to: "/services" },
              { label: "Projects", to: "/projects" },
              { label: "Contacts", to: "/contacts" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: "#FCFCFC",
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 36,
                  lineHeight: 1.15,
                  letterSpacing: "-1px",
                  padding: "6px 0",
                  textDecoration: "none",
                  transition: "opacity 0.25s ease, transform 0.25s ease",
                  opacity: 0.85,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateX(6px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateX(0)"; }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div style={{ marginTop: "auto", color: "rgba(255,255,255,0.4)", fontFamily: "'Inter Tight', sans-serif", fontSize: 13 }}>
            © 2026 CAM'ON
          </div>
        </aside>
      </div>


      {/* Heart / scattered images */}
      <div
        className="absolute z-10"
        style={{
          top: HEART_TOP,
          left: "50%",
          transform: "translateX(-50%)",
          width: heartWidth,
          height: heartHeight,
          filter: sliderIndex !== null ? "blur(14px)" : undefined,
          transition: "filter 0.35s ease",
        }}
      >
        {cells.map((cell) => {
          const p = Math.min(1, progress);
          // Serpentine: even rows LTR, odd rows RTL
          const orderIdx = cell.row % 2 === 0 ? cell.col : cell.rowCount - 1 - cell.col;
          const revealDelay = HEART_BASE_DELAY + cell.row * ROW_STEP + orderIdx * CELL_STEP;

          // Initial viewport position of this cell
          const heartOriginX = (vp.w - heartWidth) / 2;
          const heartOriginY = HEART_TOP;
          const initX = heartOriginX + cell.x;
          const initY = heartOriginY + cell.y;

          const filename = cell.img.split("/").pop() || "";
          const target = TARGETS[filename];

          let finalX: number, finalY: number, finalW: number, finalH: number;
          let useTransform = false;
          if (target?.transform) {
            useTransform = true;
            const t = parseTranslate(target.transform);
            finalX = cell.x + (t.x - cell.x) * p;
            finalY = cell.y + (t.y - cell.y) * p;
            finalW = cell.w;
            finalH = cell.h;
          } else if (target) {
            finalW = target.w ?? cell.w;
            finalH = target.h ?? cell.h;
            // Coordinates are relative to the heart container (heartWidth x heartHeight)
            let relFinalX: number, relFinalY: number;
            if (target.left != null) relFinalX = parseVal(target.left, heartWidth);
            else if (target.right != null) relFinalX = heartWidth - parseVal(target.right, heartWidth) - finalW;
            else relFinalX = cell.x;
            if (target.top != null) relFinalY = parseVal(target.top, heartHeight);
            else if (target.bottom != null) relFinalY = heartHeight - parseVal(target.bottom, heartHeight) - finalH;
            else relFinalY = cell.y;
            finalX = heartOriginX + relFinalX;
            finalY = heartOriginY + relFinalY;
          } else {
            // Non-targeted: fly straight off-screen along scatter vector
            const dx = cell.scatterX;
            const dy = cell.scatterY;
            const len = Math.hypot(dx, dy) || 1;
            const reach = vp.w + vp.h;
            finalX = initX + (dx / len) * reach;
            finalY = initY + (dy / len) * reach;
            finalW = cell.w;
            finalH = cell.h;
          }

          const curX = useTransform ? finalX : initX + (finalX - initX) * p;
          const curY = useTransform ? finalY : initY + (finalY - initY) * p;
          const curW = cell.w + (finalW - cell.w) * p;
          const curH = cell.h + (finalH - cell.h) * p;

          // Position the wrapper relative to the heart container (subtract heart origin)
          const relX = useTransform ? curX : curX - heartOriginX;
          const relY = useTransform ? curY : curY - heartOriginY;

          return (
            <div
              key={cell.id}
              className="absolute"
              style={{
                left: 0,
                top: 0,
                width: curW,
                height: curH,
                transform: `translate(${relX}px, ${relY}px)`,
                transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1), width 0.25s cubic-bezier(0.22,1,0.36,1), height 0.25s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <div
                ref={setParallaxRef(cell.id)}
                className="absolute inset-0"
                style={{ willChange: "transform", transform: "translate3d(0,0,0)" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    opacity: 0,
                    animation: `cellReveal 0.8s cubic-bezier(0.22,1,0.36,1) forwards`,
                    animationDelay: `${revealDelay}s`,
                  }}
                >
                  <button
                    onClick={(e) => openSlider(cell.id, e.currentTarget)}
                    className="absolute inset-0 overflow-hidden"
                    style={{
                      cursor: scattered ? "pointer" : "default",
                      background: "#111",
                      border: 0,
                      padding: 0,
                    }}
                  >
                    <img
                      src={cell.img}
                      alt=""
                      draggable={false}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: filename === "person9.png" ? "fill" : "cover",
                        display: "block",
                      }}
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Small pixel heart inside the notch */}
        <SmallHeart progress={progress} cycleIndex={cycleIndex} />
      </div>

      {/* Client logo marquee — anchored to bottom of viewport */}
      <ClientLogoMarquee opacity={textOpacity} blurred={sliderIndex !== null} />

      {/* Card modal — expands from clicked card to centered size */}
      {sliderIndex !== null && startRect && (() => {
        const cell = visibleCells[sliderIndex];
        const targetX = (vp.w - MODAL_W) / 2;
        const targetY = (vp.h - MODAL_H) / 2;
        const x = animateOpen ? targetX : startRect.x;
        const y = animateOpen ? targetY : startRect.y;
        const w = animateOpen ? MODAL_W : startRect.w;
        const h = animateOpen ? MODAL_H : startRect.h;

        // Content appears once card has finished expanding
        const CONTENT_BASE = 0.55;
        const product = PRODUCTS[cell.img.split("/").pop() || ""];
        const title = product?.name ?? "";
        const tags = product?.tags ?? [];

        return (
          <div
            className="fixed inset-0 z-40"
            onClick={closeSlider}
            style={{ cursor: "pointer" }}
          >
            {/* Card */}
            <div
              className="absolute rounded-2xl"
              onClick={closeSlider}
              style={{
                left: 0,
                top: 0,
                width: w,
                height: h,
                transform: `translate(${x}px, ${y}px)`,
                transition:
                  "transform 0.55s cubic-bezier(0.22,1,0.36,1), width 0.55s cubic-bezier(0.22,1,0.36,1), height 0.55s cubic-bezier(0.22,1,0.36,1)",
                background: "#111",
                boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
                cursor: "pointer",
                overflow: "visible",
              }}
            >
              {/* Image cross-fade layer */}
              <div className="modal-img-wrap" style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 16 }}>
                <img
                  key={cell.img}
                  src={cell.img}
                  alt=""
                  draggable={false}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    opacity: 0,
                    animation: "imgFadeIn 0.55s ease-out forwards",
                  }}
                />
              </div>

              {/* Bottom content: title row + tags row */}
              {animateOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 34,
                    zIndex: 10,
                    pointerEvents: "none",
                  }}
                >
                  {/* Title row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 28,
                      paddingRight: 20,
                    }}
                  >
                    <h3
                      style={{
                        color: "#FFF",
                        fontFamily: "'Playfair Display', serif",
                        fontSize: 44,
                        fontWeight: 400,
                        lineHeight: "normal",
                        letterSpacing: "-1.32px",
                        margin: 0,
                      }}
                    >
                      <AnimatedWords
                        text={title}
                        baseDelay={CONTENT_BASE + 0.25}
                        step={0.09}
                        duration={0.7}
                        animationName="wordInDim"
                      />
                    </h3>
                    <img
                      src="https://qclay.design/lovable/pictura/icons/tick-circle.svg"
                      alt=""
                      style={{
                        width: 24,
                        height: 24,
                        marginLeft: 8,
                        opacity: 0,
                        animation: "modalFade 0.4s ease-out forwards",
                        animationDelay: `${CONTENT_BASE + 1.1}s`,
                      }}
                    />
                  </div>

                  {/* Tags row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 28,
                      paddingRight: 20,
                      marginTop: 15,
                      gap: 10,
                    }}
                  >
                    {tags.map((t, i) => (
                      <div
                        key={t}
                        style={{
                          display: "flex",
                          padding: "6px 12px",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 10,
                          borderRadius: 28,
                          border: "0.5px solid rgba(218, 218, 218, 0.30)",
                          color: "#FFF",
                          textAlign: "center",
                          fontFamily: "'Inter Tight', sans-serif",
                          fontSize: 12,
                          fontWeight: 400,
                          lineHeight: "120%",
                          letterSpacing: "-0.36px",
                          opacity: 0,
                          animation: "tagIn 0.6s cubic-bezier(0.22,1,0.36,1) forwards",
                          animationDelay: `${CONTENT_BASE + 0.75 + i * 0.08}s`,
                        }}
                      >
                        {t}
                      </div>
                    ))}
                    <img
                      src="https://qclay.design/lovable/pictura/icons/btn_bottom.svg"
                      alt=""
                      style={{
                        width: 40,
                        height: 40,
                        marginLeft: "auto",
                        opacity: 0,
                        animation: "modalFade 0.4s ease-out forwards",
                        animationDelay: `${CONTENT_BASE + 1.25}s`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Keyboard hint 95px below card */}
            {animateOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: targetY + MODAL_H + 95,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 8,
                  opacity: 0,
                  animation: "modalFade 0.5s ease-out forwards",
                  animationDelay: `${CONTENT_BASE + 1.3}s`,
                  color: "rgba(255,255,255,0.50)",
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: 16,
                  fontWeight: 400,
                  lineHeight: "120%",
                  letterSpacing: "-0.48px",
                }}
              >
                <span>Press</span>
                <button
                  onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                  aria-label="Previous"
                  style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}
                >
                  <img src="https://qclay.design/lovable/pictura/icons/btn_left.svg" alt="Prev" style={{ width: 27, height: 27, display: "block" }} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                  aria-label="Next"
                  style={{ background: "none", border: 0, padding: 0, cursor: "pointer", marginLeft: -2 }}
                >
                  <img src="https://qclay.design/lovable/pictura/icons/btn_right.svg" alt="Next" style={{ width: 27, height: 27, display: "block" }} />
                </button>
                <span>on the keyboard to scroll</span>
              </div>
            )}
          </div>
        );
      })()}
    </section>
  );
}
