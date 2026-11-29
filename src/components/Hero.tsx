"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Icon, type IconName } from "./icons";
import { E, LogoMark, useMedia, useReduced } from "./parts";
import { gym } from "@/content/gym";
import { FAN, HERO_BG, IntroCard } from "./PhotoStack";
import { scrollToY } from "./Chrome";

/* Headline with tiles set between the words. */
function Headline({ className = "", animate = true }: { className?: string; animate?: boolean }) {
  const lines: (string | "tile" | "hex")[][] = [
    ["Making", "tile", "Badda"],
    ["Stronger"],
    ["Since 2021", "hex"],
  ];
  let k = 0;
  return (
    <h1 aria-label="Making Badda stronger since 2021" className={`display text-center split:text-left text-[var(--lime)] ${className}`}>
      {lines.map((ln, li) => (
        <span key={li} aria-hidden="true" className="flex flex-wrap items-center justify-center gap-x-[0.3em] split:justify-start">
          {ln.map((w) => {
            const d = 0.15 + k++ * 0.08;
            if (w === "tile")
              return (
                <motion.span key={w} initial={animate ? { scale: 0, rotate: -30 } : false} animate={{ scale: 1, rotate: 0 }} transition={{ delay: d + 0.3, type: "spring", stiffness: 260, damping: 16 }}
                  className="inline-grid size-[0.9em] place-items-center rounded-[22%] bg-[#1b1b1b]">
                  <LogoMark className="h-[78%] w-auto" />
                </motion.span>
              );
            if (w === "hex")
              return (
                <motion.span key={w} initial={animate ? { scale: 0, rotate: 60 } : false} animate={{ scale: 1, rotate: 0 }} transition={{ delay: d + 0.3, type: "spring", stiffness: 260, damping: 16 }}
                  className="hex inline-grid size-[0.8em] place-items-center bg-[#1b1b1b] text-[var(--lime)]">
                  <Icon name="dumbbell" size={40} className="h-[48%] w-auto" />
                </motion.span>
              );
            return (
              <span key={w} className="inline-block overflow-hidden py-[0.04em]">
                <motion.span className="inline-block" initial={animate ? { y: "110%" } : false} animate={{ y: 0 }} transition={{ delay: d, duration: 1, ease: E }}>
                  {w}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

/* A photo card that fans out from behind the intro card. */
function FanCard({ c }: { c: (typeof FAN)[number] }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[30px] bg-black shadow-[0_40px_100px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.src} alt="" style={{ objectPosition: c.pos }} className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/30" />
      <span className="absolute top-4 right-4 grid size-11 @max-[240px]:top-2.5 @max-[240px]:right-2.5 @max-[240px]:size-8 place-items-center rounded-[12px] bg-[var(--lime)] text-black">
        <Icon name={c.icon as IconName} size={18} />
      </span>
      <span className="absolute bottom-4 left-4 max-w-[calc(100%-32px)] @max-[240px]:bottom-2.5 @max-[240px]:left-2.5 @max-[240px]:px-2.5 @max-[240px]:py-1.5 @max-[240px]:text-[10px] rounded-full bg-[var(--lime)] px-4 py-2.5 text-[13px] leading-tight font-bold text-black">{c.chip}</span>
    </div>
  );
}

const CARD = "h-[min(62svh,560px,calc((100vw-56px)*4/3))] split:h-[min(560px,calc(100svh-120px))]";

/* ---------------------------------------------------------------
   Short pinned intro: the headline, then the photo card rises and the
   two cards behind it fan out left and right like a hand of cards.
---------------------------------------------------------------- */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const narrow = useMedia("(max-width: 767px)");
  // desktop: headline on the left, card on the right, then the card slides to the centre and fans out
  const wide = useMedia("(min-width: 1024px), (min-width: 640px) and (orientation: landscape)");
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const sp = useSpring(p, { stiffness: 140, damping: 30, mass: 0.4 });

  // 0 → 0.3: headline lifts away and the card settles in the centre
  const headOut = useTransform(sp, [0.02, 0.3], [0, 1]);
  const headOpacity = useTransform(headOut, [0, 1], [1, 0]);
  const headY = useTransform(headOut, [0, 1], ["0vh", "-28vh"]);
  const headX = useTransform(() => (wide ? `${-headOut.get() * 8}vw` : "0vw"));
  const headScale = useTransform(headOut, [0, 1], [1, 0.86]);
  const bgOpacity = useTransform(headOut, [0, 1], [1, 0.25]);
  // phones: start the card a fixed 14px under the headline, whatever the screen height
  const headBox = useRef<HTMLDivElement>(null);
  const cardBox = useRef<HTMLDivElement>(null);
  const startGap = useMotionValue(0);
  useLayoutEffect(() => {
    const fit = () => {
      const h = headBox.current, c = cardBox.current;
      if (h && c) startGap.set(h.offsetTop + h.offsetHeight + 14 - c.offsetTop);
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (headBox.current) ro.observe(headBox.current);
    window.addEventListener("resize", fit);
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, [startGap, reduce]);
  const cardY = useTransform(() => {
    const t = Math.min(1, Math.max(0, sp.get() / 0.3));
    return wide ? "0%" : narrow ? `${startGap.get() * (1 - t)}px` : `${46 * (1 - t)}%`;
  });
  const cardX = useTransform(() => {
    const t = Math.min(1, Math.max(0, sp.get() / 0.3));
    return wide ? `${22 * (1 - t)}vw` : "0vw";
  });
  const cardTilt = useTransform(sp, [0, 0.3], [14, 0]);
  // 0.25 → 0.85: the fan opens
  const fan = useTransform(sp, [0.25, 0.85], [0, 1]);
  const spread = narrow ? 64 : 104; // side card offset, % of card width
  const sideScale = narrow ? 0.64 : 0.9;
  const midScale = useTransform(fan, [0, 1], [1, narrow ? 0.74 : 0.94]);
  const glow = useTransform(sp, [0, 0.3, 1], [0.6, 1.15, 1.3]);
  const rays = useTransform(sp, [0, 0.3], [0.25, 1]);
  // "scroll down" cue: only on the first screen
  const scrollCue = useTransform(p, [0, 0.03], [1, 0]);
  const [cueOn, setCueOn] = useState(true);
  useMotionValueEvent(p, "change", (x) => setCueOn(x < 0.03));

  const toFanned = () => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (el.offsetHeight - window.innerHeight) * 0.9);
  };

  if (reduce) {
    return (
      <section id="top" className="relative bg-[var(--ink)] px-5 pt-36 pb-24">
        <Headline animate={false} className="text-[clamp(38px,7vw,100px)]" />
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <div className={`relative aspect-[3/4] ${CARD}`}><div className="absolute inset-0 overflow-hidden rounded-[30px]"><IntroCard /></div></div>
          {FAN.map((c) => <div key={c.src} className={`relative aspect-[3/4] ${CARD}`}><FanCard c={c} /></div>)}
        </div>
      </section>
    );
  }

  return (
    <section id="top" ref={ref} aria-label="Making Badda stronger since 2021" className="relative h-[240svh] bg-[var(--ink)]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* full-screen gym photo behind the headline */}
        <motion.div aria-hidden="true" style={{ opacity: bgOpacity }} className="absolute inset-0">
          <motion.img src={HERO_BG} alt="" initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 0.5 }} transition={{ duration: 2.2, ease: E }}
            className="size-full object-cover saturate-[.85]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black" />
        </motion.div>
        {/* light: glow and long diagonal rays meeting behind the cards */}
        <motion.div aria-hidden="true" style={{ scale: glow }} className="absolute top-[56%] left-1/2 size-[64vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--lime)] opacity-[0.16] blur-[130px]" />
        <motion.svg aria-hidden="true" style={{ opacity: rays }} className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {[[-5, 108, 50, 52, 0.35], [105, 104, 50, 52, 0.25], [-5, 20, 50, 52, 0.14], [105, 12, 50, 52, 0.18]].map(([x1, y1, x2, y2, o], i) => (
            <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--lime)" strokeOpacity={o} strokeWidth="1" vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.4 + i * 0.15, ease: E }} />
          ))}
        </motion.svg>

        {/* the hand of cards */}
        <motion.div ref={cardBox} style={{ x: cardX, y: cardY, rotateX: cardTilt, transformPerspective: 1200 }}
          className="absolute inset-x-0 top-[calc(50%-min(31svh,280px,calc((100vw-56px)*2/3))+4px)] z-10 flex justify-center split:top-[calc(50%-min(280px,calc(50svh-60px))+40px)]">
          <motion.div initial={{ y: 220, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.3, delay: 0.35, ease: E }}
            className={`relative aspect-[3/4] ${CARD}`}>
            {FAN.map((c, i) => <Side key={c.src} c={c} side={i === 0 ? -1 : 1} fan={fan} spread={spread} scale={sideScale} />)}
            <motion.div style={{ scale: midScale }} className="@container absolute inset-0 z-10 overflow-hidden rounded-[30px] shadow-[0_40px_100px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10">
              <IntroCard />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* headline, in front at the start */}
        <motion.div ref={headBox} style={{ opacity: headOpacity, x: headX, y: headY, scale: headScale }} className="pointer-events-none absolute inset-x-0 top-[15svh] z-20 px-3 md:top-[13svh] md:px-4 split:top-[calc(50%+40px)] split:right-auto split:left-[max(5vw,calc(50vw-640px))] split:w-[min(50vw,700px)] split:-translate-y-1/2 split:px-0">
          <Headline className="text-[clamp(36px,10.2vw,64px)] md:text-[clamp(38px,7vw,104px)] split:text-[clamp(26px,min(4.6vw,10svh),80px)]" />
          {/* desktop only: a line and two actions under the headline, filling the left column */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease: E }} className="mt-8 hidden flex-col gap-6 split:flex [@media(max-height:520px)]:mt-5">
            <p className="max-w-[30em] text-[17px] leading-[1.7] text-white/75 [@media(max-height:520px)]:hidden">A fully air-conditioned gym in Middle Badda, rated 4.9 by 1,350 members. Certified trainers, top-notch equipment and a ladies only hour every afternoon.</p>
            <div className="pointer-events-auto flex gap-3">
              <a href="#plans" className="pill bg-[var(--lime)] text-black hover:brightness-110">See the plans</a>
              <a href={gym.phoneHref} className="pill bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md hover:bg-white/15">
                <Icon name="phone" size={16} /> {gym.phone}
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        <motion.button type="button" onClick={toFanned} aria-label="Scroll down" tabIndex={cueOn ? 0 : -1}
          style={{ opacity: scrollCue, pointerEvents: cueOn ? "auto" : "none" }}
          className="absolute right-4 bottom-6 z-30 flex flex-col items-center gap-1.5 md:right-auto md:left-1/2 md:-translate-x-1/2 [@media(max-height:520px)]:hidden">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.6, ease: E }}
            className="rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md">Scroll</motion.span>
          <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.9, duration: 0.6, ease: E }}
            className="relative grid size-11 place-items-center rounded-full bg-[var(--lime)] text-black shadow-[0_8px_30px_rgba(0,0,0,.5)]">
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[var(--lime)] [animation:cue-ping_2s_ease-out_infinite]" />
            <motion.span className="relative" animate={{ y: [0, 4, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}>
              <Icon name="arrow" size={18} strokeWidth={2.6} className="rotate-90" />
            </motion.span>
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}

function Side({ c, side, fan, spread, scale }: { c: (typeof FAN)[number]; side: -1 | 1; fan: MotionValue<number>; spread: number; scale: number }) {
  const x = useTransform(fan, [0, 1], ["0%", `${side * spread}%`]);
  const y = useTransform(fan, [0, 1], ["0%", "7%"]);
  const rotate = useTransform(fan, [0, 1], [0, side * 9]);
  const s = useTransform(fan, [0, 1], [0.92, scale]);
  const opacity = useTransform(fan, [0, 0.15], [0, 1]);
  return (
    <motion.div style={{ x, y, rotate, scale: s, opacity, transformOrigin: "50% 90%" }} className="@container absolute inset-0">
      <FanCard c={c} />
    </motion.div>
  );
}
