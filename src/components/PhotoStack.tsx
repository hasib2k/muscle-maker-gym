"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { gym, plans, taka } from "@/content/gym";
import { Icon, type IconName } from "./icons";
import { E, LogoMark, pad } from "./parts";

/* First impression: the photo on the intro card and the one behind the headline. */
export const INTRO_PHOTO = { src: "/gym/lifters.jpg", pos: "45% 35%" };
export const HERO_BG = "/gym/cardio-room.jpg";

/* The two photo cards that fan out from behind the intro card. */
export const FAN = [
  { src: "/gym/chest-press.jpg", pos: "50% 50%", chip: "Plate-loaded & selectorized machines", icon: "dumbbell" },
  { src: "/gym/cardio-room.jpg", pos: "70% 50%", chip: "Cardio zone by the windows", icon: "heart" },
] as const;

/* One card per hero chapter, all real photos from the gym. */
export const STACK = [
  { word: "Strength", src: "/gym/chest-press.jpg", pos: "50% 45%", chip: "Plate-loaded & selectorized machines", icon: "dumbbell" },
  { word: "Cardio", src: "/gym/cardio-room.jpg", pos: "72% 50%", chip: "Treadmills by the window", icon: "heart" },
  { word: "Coaching", src: "/gym/cardio-floor.jpg", pos: "50% 40%", chip: "Certified trainers on the floor", icon: "user" },
  { word: "Classes", src: "/gym/yellow-hall.jpg", pos: "50% 50%", chip: "Zumba · Aerobics · Cycling", icon: "music" },
  { word: "Equipment", src: "/gym/dumbbells.jpg", pos: "35% 50%", chip: "Full dumbbell racks", icon: "grid" },
  { word: "Community", src: "", pos: "", chip: `Rated ${gym.rating} on Google`, icon: "users" },
] as const;

const SEED = [-4, 3, -2.5, 4, -3.5, 2.5, -3];

/* The stack of cards in the centre of the hero. `active` is -1 for the
   intro (logo card), then 0..5 for the chapters. */
export function PhotoStack({ active, className = "" }: { active: number; className?: string }) {
  const a = active + 1; // position in the deck, 0 = intro card
  const box = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(my, { stiffness: 120, damping: 18 });
  const ry = useSpring(mx, { stiffness: 120, damping: 18 });

  return (
    <div
      ref={box}
      className={`relative aspect-[3/4] [perspective:1400px] ${className}`}
      role="img"
      aria-label={active < 0 ? "Muscle Maker Gym badge" : `${STACK[active].word}: ${STACK[active].chip}`}
      onPointerMove={(e) => {
        const r = box.current!.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        my.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: rx, rotateY: ry }}>
        {[null, ...STACK].map((c, j) => {
          const d = a - j; // >0 under the active card, 0 active, <0 still to come
          const under = d > 0;
          const future = d < 0;
          return (
            <motion.div
              key={j}
              className="absolute inset-0 overflow-hidden rounded-[30px] bg-[#111] shadow-[0_40px_100px_-20px_rgba(0,0,0,.9)] ring-1 ring-white/10"
              style={{ zIndex: j, transformOrigin: "50% 100%" }}
              initial={false}
              animate={
                future
                  ? { y: "115%", x: 0, rotate: 10, scale: 1, opacity: 1, clipPath: "inset(30% 0% 0% 0% round 30px)" }
                  : under
                    ? { y: -Math.min(d, 3) * 30, x: SEED[j % SEED.length] * 4 * Math.min(d, 2), rotate: SEED[j % SEED.length] * 1.3 * Math.min(d, 2), scale: 1 - Math.min(d, 3) * 0.06, opacity: d > 3 ? 0 : 1 - d * 0.18, clipPath: "inset(0% 0% 0% 0% round 30px)" }
                    : { y: 0, x: 0, rotate: 0, scale: 1, opacity: 1, clipPath: "inset(0% 0% 0% 0% round 30px)" }
              }
              transition={{ duration: 0.95, ease: E }}
            >
              {j === 0 ? <IntroCard /> : c && c.src ? <PhotoCard c={c} i={j - 1} on={d === 0} /> : <RatingCard on={d === 0} />}
              {/* darken cards that sit underneath */}
              <motion.i aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" initial={false} animate={{ opacity: under ? 0.45 : 0 }} transition={{ duration: 0.6 }} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

function Corner({ i, icon }: { i: number; icon: IconName }) {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
      <span className="display rounded-full bg-black/55 px-3 py-1.5 text-[12px] text-white backdrop-blur-md">
        {pad(i + 1)} / {pad(STACK.length)}
      </span>
      <span className="grid size-10 place-items-center rounded-[12px] bg-[var(--lime)] text-black">
        <Icon name={icon} size={18} />
      </span>
    </div>
  );
}

function Chip({ text, on }: { text: string; on: boolean }) {
  return (
    <motion.span
      className="absolute bottom-4 left-4 z-10 max-w-[calc(100%-32px)] rounded-full bg-[var(--lime)] px-4 py-2.5 text-[13px] leading-tight font-bold text-black"
      initial={false}
      animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.6, delay: on ? 0.45 : 0, ease: E }}
    >
      {text}
    </motion.span>
  );
}

function PhotoCard({ c, i, on }: { c: (typeof STACK)[number]; i: number; on: boolean }) {
  return (
    <>
      {/* the photo settles from a zoom, then keeps drifting slowly while on top */}
      <motion.div className="absolute inset-0" initial={false} animate={{ scale: on ? 1 : 1.25 }} transition={{ duration: 1.4, ease: E }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.src} alt="" className={`size-full object-cover ${on ? "[animation:kenburns_9s_ease-in-out_infinite_alternate]" : ""}`} style={{ objectPosition: c.pos }} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/40" />
      {/* a lime scan line sweeps across as the card lands */}
      <motion.i
        aria-hidden="true"
        className="absolute inset-x-0 h-[2px] bg-[var(--lime)] shadow-[0_0_24px_4px_rgba(231,255,86,.6)]"
        initial={false}
        animate={on ? { top: ["0%", "100%"], opacity: [0, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 1.1, ease: "easeInOut", delay: 0.15 }}
      />
      <Corner i={i} icon={c.icon} />
      <Chip text={c.chip} on={on} />
    </>
  );
}

export function IntroCard() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={INTRO_PHOTO.src} alt="" style={{ objectPosition: INTRO_PHOTO.pos }} className="absolute inset-0 size-full object-cover [animation:kenburns_9s_ease-in-out_infinite_alternate]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/45" />
      {/* badge and rating */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 @max-[240px]:p-2.5">
        <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 1.1, type: "spring", stiffness: 220, damping: 16 }}
          className="grid size-14 @max-[240px]:size-9 place-items-center rounded-full bg-black/40 p-1 ring-1 ring-white/20 backdrop-blur-md">
          <LogoMark className="size-full" />
        </motion.span>
        <motion.span initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.6, ease: E }}
          className="flex items-center gap-1.5 rounded-full bg-[var(--lime)] px-3.5 py-2 text-[13px] font-extrabold whitespace-nowrap @max-[240px]:px-2.5 @max-[240px]:py-1 @max-[240px]:text-[10px] text-black">
          <Icon name="star" size={13} /> {gym.rating} · {gym.reviews.toLocaleString("en-US")} reviews
        </motion.span>
      </div>
      {/* name and the two facts people ask first */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 @max-[240px]:gap-2 @max-[240px]:p-3">
        <div>
          <p className="display text-[clamp(22px,3vh,30px)] @max-[240px]:text-[15px] leading-none text-white">Muscle Maker Gym</p>
          <p className="mt-2 text-[12px] font-semibold tracking-[0.1em] @max-[240px]:mt-1 @max-[240px]:text-[9px] text-white/70 uppercase">Middle Badda · Fully AC · Since 2021</p>
        </div>
        <div className="flex flex-wrap gap-2 @max-[240px]:hidden">
          {[`${taka(plans[0].price)} / month`, `Ladies ${gym.ladies.from.replace(":00", "")}–${gym.ladies.to.replace(":00", "")}`, `Open ${gym.hours.open.replace(":00", "")}–${gym.hours.close.replace(":00", "")}`].map((t, i) => (
            <motion.span key={t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 + i * 0.1, duration: 0.5, ease: E }}
              className="rounded-full bg-white/12 px-3 py-1.5 text-[12px] font-bold text-white ring-1 ring-white/15 backdrop-blur-md">{t}</motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}

function RatingCard({ on }: { on: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0b0b0b] p-6 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_45%,rgba(231,255,86,.22),transparent_70%)]" />
      <Corner i={STACK.length - 1} icon="users" />
      <LogoMark className="relative w-[34%]" />
      <p className="display relative text-[clamp(64px,9svh,96px)] leading-none text-[var(--lime)]">{gym.rating}</p>
      <p className="relative flex gap-1.5 text-[var(--lime)]">
        {Array.from({ length: 5 }, (_, k) => (
          <motion.span key={k} initial={false} animate={on ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -45 }} transition={{ delay: on ? 0.35 + k * 0.08 : 0, type: "spring", stiffness: 380, damping: 14 }}>
            <Icon name="star" size={22} />
          </motion.span>
        ))}
      </p>
      <p className="relative text-[14px] font-semibold text-white/70">{gym.reviews.toLocaleString("en-US")} reviews on Google Maps</p>
      <Chip text={`Open daily ${gym.hours.open} – ${gym.hours.close}`} on={on} />
    </div>
  );
}
