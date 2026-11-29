"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { gallery, gym, plans, services, taka } from "@/content/gym";
import { Icon, type IconName } from "./icons";
import { E, Label, LogoMark, MarqueeBand, Panel, Rise, SplitWords, Tile, WhatsAppForm, pad, useMedia, useReduced } from "./parts";
import { useGallery } from "./Gallery";
import { NAV } from "./Chrome";

const ICONS: IconName[] = ["user", "dumbbell", "flame", "heart", "music", "leaf", "users"];

/* Photo with a slow zoom on hover and a parallax drift while scrolling. */
function Photo({ src, alt = "", className = "", pos = "center" }: { src: string; alt?: string; className?: string; pos?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <div ref={ref} className={`group relative overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} style={{ y, objectPosition: pos }} className="absolute inset-[-8%_0] h-[116%] w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
    </div>
  );
}

/* ---------- 1. two image cards ---------- */
export function Cards() {
  const cards = [
    { title: "Certified trainers", body: "Coaches on the floor who correct your form, build your plan and keep you coming back.", cta: "See the programs", href: "#programs", img: "/gym/lifters.jpg", pos: "50% 30%" },
    { title: "Open 7 AM to 11 PM", body: "Train before work, after class or late at night, in a fully air-conditioned hall. Sixteen hours a day in Middle Badda.", cta: "Plan your visit", href: "#visit", img: "/gym/cardio-room.jpg", pos: "50% 50%" },
  ];
  return (
    <Panel tone="dark" className="px-4 pt-6 pb-20 md:px-6 md:pb-24" label="Highlights">
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((c, i) => (
          <Rise key={c.title} delay={i * 0.08} className="flex flex-col gap-5">
            <Photo src={c.img} pos={c.pos} className="aspect-[16/9] rounded-[28px] bg-[var(--card)]" />
            <h2 className="display text-[clamp(24px,2.4vw,38px)]">{c.title}</h2>
            <p className="max-w-[36em] text-[16px] text-[var(--muted)]">{c.body}</p>
            <a href={c.href} className="pill pill-lime w-full">{c.cta}</a>
          </Rise>
        ))}
      </div>
    </Panel>
  );
}

export const Marquee1 = () => <MarqueeBand words={["No excuses", "Fully AC", "Badda's iron house", "Since 2021"]} />;
export const Marquee2 = () => <MarqueeBand reverse words={["Middle Badda", "Fully air-conditioned", "7 AM – 11 PM", "Rated 4.9"]} />;

/* ---------- 2. about ---------- */
export function About() {
  return (
    <Panel tone="dark" id="about" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="About">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <Label icon="sparkle">About</Label>
        <p className="text-[clamp(22px,2.5vw,40px)] leading-[1.15] font-extrabold tracking-[-0.01em] text-white/90 uppercase">
          <SplitWords text={`Established in ${gym.since}, Muscle Maker Gym is Badda's fully air-conditioned home for serious training: certified trainers, top-notch equipment and a community that shows up, at a membership price that makes sense.`} />
        </p>
      </div>
      <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <Label icon="whatsapp">Talk to the front desk</Label>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="grid grid-cols-3 gap-3">
            {[[String(gym.rating), "Google rating"], ["1,350", "Reviews"], ["AC", "Fully air-conditioned"]].map(([n, l], i) => (
              <Rise key={l} delay={i * 0.06} className="rounded-[22px] bg-[var(--card)] p-4">
                <p className="display text-[clamp(26px,2.4vw,40px)] text-[var(--lime)]">{n}</p>
                <p className="mt-2 text-[12px] font-semibold text-[var(--muted)] uppercase">{l}</p>
              </Rise>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-[16px] leading-[1.7] text-[var(--muted)]">
              Ask about monthly plans, personal training or a first visit. Type your name and we will open WhatsApp with the message ready to send.
            </p>
            <WhatsAppForm placeholder="Your name" cta="Ask on WhatsApp" message={(n) => `Hi Muscle Maker Gym! ${n ? `I'm ${n}. ` : ""}I'd like to know about membership.`} />
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* ---------- 3. programs: stacked accordion cards ---------- */
export function Programs() {
  return (
    <Panel tone="paper" id="programs" className="px-3 pt-14 pb-20 md:px-6 md:pt-16 md:pb-24" label="Programs">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 px-2">
        <h2 className="display text-[clamp(40px,6vw,96px)]"><SplitWords text="Programs" /></h2>
        <p className="max-w-[28em] text-[16px] text-[var(--muted-paper)]">Personal training, group fitness, weight management, cardio and nutrition guidance, all under one roof.</p>
      </div>
      <div className="acc flex flex-col gap-3">
        {services.map((f, i) => (
          <details key={f.title} name="program" open={i === 0} className="group rounded-[28px] bg-white text-[var(--on-paper)] transition-colors hover:bg-[#fbfbfb]">
            <summary className="flex items-center gap-4 p-4 md:gap-6 md:p-5">
              <Tile icon={ICONS[i]} className="size-12 transition-transform duration-500 group-open:rotate-[-8deg] md:size-16" size={24} />
              <h3 className="display flex-1 text-[clamp(20px,3.6vw,56px)]">{f.title}</h3>
              <span className="display text-[clamp(24px,3.6vw,56px)] text-black/10">{pad(i + 1)}</span>
            </summary>
            <div className="grid gap-6 px-4 pb-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10 md:px-5 md:pb-5">
              <div className="flex flex-col gap-5">
                <p className="flex items-center gap-2.5 border-b border-black/10 pb-4 text-[13px] font-semibold tracking-[0.04em] text-[var(--muted-paper)] uppercase">
                  <Icon name="bolt" size={14} className="text-black" /> {f.tag}
                </p>
                <p className="text-[16px] leading-[1.7]">{f.body}</p>
                <ul className="flex flex-col gap-2.5">
                  {f.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-[15px] font-medium">
                      <span className="grid size-6 place-items-center rounded-[7px] bg-[var(--lime)]"><Icon name="check" size={13} strokeWidth={3} /></span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a href={gym.whatsappHref} target="_blank" rel="noopener" className="pill pill-dark mt-auto justify-between">
                  Ask about {f.title.toLowerCase()}
                  <span className="grid size-7 place-items-center rounded-full bg-[var(--lime)] text-black"><Icon name="arrowUR" size={14} /></span>
                </a>
              </div>
              <div className="relative min-h-[260px] overflow-hidden rounded-[24px] bg-black md:min-h-[360px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.image} alt="" className="absolute inset-0 size-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="50" y1="0" x2="50" y2="100" stroke="#e7ff56" strokeOpacity=".5" strokeWidth="1" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="display absolute bottom-4 left-4 rounded-full bg-[var(--lime)] px-4 py-2 text-[12px] text-black">{f.tag}</span>
              </div>
            </div>
          </details>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- membership plans (from the gym's own info message) ---------- */
export function Plans() {
  return (
    <Panel tone="paper2" id="plans" className="px-3 pt-14 pb-20 md:px-6 md:pt-16 md:pb-24" label="Membership plans">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 px-2">
        <div className="flex flex-col gap-4">
          <Label tone="paper" icon="flame">Membership</Label>
          <h2 className="display text-[clamp(40px,6vw,96px)]"><SplitWords text="Plans" /></h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Fully air-conditioned", "Certified trainers", "Open 7 AM – 11 PM", "Ladies only hour"].map((t) => (
            <span key={t} className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-bold">
              <span className="grid size-5 place-items-center rounded-full bg-[var(--lime)]"><Icon name="check" size={11} strokeWidth={3.4} /></span>{t}
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto grid max-w-[980px] gap-3 md:grid-cols-2">
        {plans.map((p, i) => {
          const save = plans[0].price * p.months - p.price;
          return (
            <motion.div key={p.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: i * 0.08, ease: E }}
              className={`relative flex flex-col gap-8 overflow-hidden rounded-[28px] p-7 transition-transform duration-500 hover:-translate-y-1.5 md:p-9 ${p.best ? "bg-black text-white" : "bg-white"}`}>
              {p.best && <div aria-hidden="true" className="absolute -top-16 -right-16 size-56 rounded-full bg-[var(--lime)] opacity-25 blur-[70px]" />}
              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <p className="display text-[clamp(28px,2.6vw,40px)]">{p.name}</p>
                  <p className={`mt-1 text-[14px] font-semibold ${p.best ? "text-white/60" : "text-[var(--muted-paper)]"}`}>{p.tag}</p>
                </div>
                <span className={`grid size-14 shrink-0 place-items-center rounded-[16px] ${p.best ? "bg-[var(--lime)] text-black" : "bg-black text-[var(--lime)]"}`}><Icon name={p.best ? "star" : "dumbbell"} size={22} /></span>
              </div>
              <div className="relative flex flex-col gap-2">
                <span className={`display text-[clamp(52px,5vw,80px)] leading-none ${p.best ? "text-[var(--lime)]" : ""}`}>{taka(p.price)}</span>
                <span className={`text-[14px] font-medium ${p.best ? "text-white/60" : "text-[var(--muted-paper)]"}`}>
                  {p.months === 1 ? "per month" : `for ${p.months} months · save ${taka(save)} vs monthly`}
                </span>
              </div>
              <a href={`${gym.whatsappHref}?text=${encodeURIComponent(`Hi Muscle Maker Gym! I'd like the ${p.name} plan (${taka(p.price)}).`)}`} target="_blank" rel="noopener"
                className={`pill relative ${p.best ? "pill-lime" : "pill-dark"}`}>
                <Icon name="whatsapp" size={16} /> Book this plan
              </a>
            </motion.div>
          );
        })}
      </div>
      <p className="mt-6 px-2 text-center text-[13px] text-[var(--muted-paper)]">Prices from the gym&apos;s own info message. Message the front desk on WhatsApp to confirm before you join.</p>
    </Panel>
  );
}

/* ---------- ladies only hour: a clock that draws the women-only window ---------- */

function LadiesClock() {
  // 2:00 is 60 degrees past twelve on a 12-hour dial, 5:00 is 150 degrees
  const R = 120;
  const pt = (deg: number, r = R) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [150 + Math.cos(a) * r, 150 + Math.sin(a) * r];
  };
  const [x1, y1] = pt(60);
  const [x2, y2] = pt(150);
  const arc = `M ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2}`;
  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-[420px]" aria-hidden="true">
      <circle cx="150" cy="150" r="146" fill="#111" stroke="rgba(255,255,255,.08)" />
      {Array.from({ length: 60 }, (_, i) => {
        const big = i % 5 === 0;
        const [ax, ay] = pt(i * 6, 136);
        const [bx, by] = pt(i * 6, big ? 124 : 130);
        return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={big ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.18)"} strokeWidth={big ? 2.5 : 1} strokeLinecap="round" />;
      })}
      <circle cx="150" cy="150" r={R} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="18" />
      <motion.path d={arc} fill="none" stroke="#e7ff56" strokeWidth="18" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1.6, ease: E, delay: 0.2 }} />
      {/* hands: each group holds an invisible circle centred on the pivot, so it rotates about the dial centre */}
      <g transform="translate(150 150)">
        <motion.g initial={{ rotate: 60 }} whileInView={{ rotate: [60, 150, 60] }} viewport={{ amount: 0.5 }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}>
          <circle r="104" fill="transparent" />
          <line x1="0" y1="0" x2="0" y2="-72" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </motion.g>
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 6.6, ease: "linear", repeat: Infinity }}>
          <circle r="104" fill="transparent" />
          <line x1="0" y1="0" x2="0" y2="-102" stroke="#e7ff56" strokeWidth="3" strokeLinecap="round" />
        </motion.g>
      </g>
      <circle cx="150" cy="150" r="9" fill="#e7ff56" />
      <circle cx="150" cy="150" r="3.5" fill="#111" />
    </svg>
  );
}

export function Ladies() {
  const l = gym.ladies;
  return (
    <Panel tone="dark" id="ladies" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-28" label="Ladies only hour">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-8">
          <Label icon="heart">Ladies only hour</Label>
          <h2 className="display text-[clamp(52px,9vw,150px)]">
            <span className="block text-white"><SplitWords text="Ladies" /></span>
            <span className="block text-[var(--lime)]"><SplitWords text="Welcome" delay={0.1} /></span>
          </h2>
          <p className="max-w-[34em] text-[17px] leading-[1.75] text-[var(--muted)]">
            Muscle Maker sets aside a ladies only hour every afternoon. Train on the same fully air-conditioned floor and top-notch equipment, at a time just for women.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[[`${l.from}`, "Starts"], [`${l.to}`, "Ends"], ["Fully AC", "Floor"]].map(([n, t], i) => (
              <Rise key={t} delay={i * 0.06} className={`rounded-[22px] p-5 ${i === 2 ? "bg-white/[.04] ring-1 ring-white/10" : "bg-[var(--card)]"}`}>
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[var(--muted)] uppercase">{t}</p>
                <p className={`display mt-2 text-[clamp(24px,2.2vw,34px)] ${i === 2 ? "text-white/70" : "text-[var(--lime)]"}`}>{n}</p>
              </Rise>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={`${gym.whatsappHref}?text=${encodeURIComponent("Hi Muscle Maker Gym! I'd like to know about the ladies only hour and membership.")}`} target="_blank" rel="noopener" className="pill pill-lime"><Icon name="whatsapp" size={16} /> Ask about ladies hour</a>
            <a href={gym.phoneHref} className="pill bg-[var(--card)] hover:bg-[var(--card-2)]"><Icon name="phone" size={16} /> Call</a>
          </div>
        </div>
        <Rise className="flex flex-col items-center gap-6 rounded-[32px] bg-[#0b0b0b] p-6 ring-1 ring-white/10 md:p-10">
          <div className="relative w-full max-w-[420px]">
            <LadiesClock />
            <div className="pointer-events-none absolute inset-x-0 bottom-[16%] text-center">
              <p className="text-[11px] font-bold tracking-[0.14em] text-white/50 uppercase">Ladies only</p>
            </div>
          </div>
          <p className="text-center text-[14px] text-[var(--muted)]">Ladies only hour · {l.from} – {l.to}</p>
        </Rise>
      </div>
    </Panel>
  );
}

/* ---------- 4. the floor: two information blocks ---------- */
export function Floor() {
  const equip = [
    "Commercial treadmills along the window row",
    "Ellipticals and upright bikes",
    "Selectorized strength machines",
    "Plate-loaded hammer-style machines",
    "Cable towers and pull-up stations",
    "Full rubber dumbbell racks",
  ];
  return (
    <Panel tone="paper2" id="floor" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="The floor">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 className="display text-[clamp(30px,3.6vw,56px)]"><SplitWords text="Top-notch equipment" /></h2>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Photo src="/gym/machine-row.jpg" className="aspect-[4/5] rounded-[28px] bg-black" />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-[16px] leading-[1.75] text-[var(--muted-paper)]">
            Yellow walls, a black ceiling grid and a long row of windows over Progoti Soroni. The second-floor hall is split into a strength floor and a cardio zone, so you can lift heavy and run in the same visit.
          </p>
          <div className="grid grid-cols-2 border-y border-black/10">
            {[[String(gym.rating), "Average Google rating"], [gym.reviews.toLocaleString("en-US"), "Member reviews"]].map(([n, l], i) => (
              <div key={l} className={`flex flex-col gap-2 py-6 ${i ? "border-l border-black/10 pl-6" : "pr-6"}`}>
                <span className="display text-[clamp(36px,3.4vw,56px)] leading-none">{n}</span>
                <span className="text-[13px] font-medium text-[var(--muted-paper)]">{l}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-5 rounded-[24px] bg-[var(--paper)] p-6">
            <p className="text-[15px] font-semibold">See every corner before you come in: eleven photos from the gym floor.</p>
            <GalleryButton />
          </div>
        </div>
      </div>
      <div className="mt-20 grid gap-10 border-t border-black/10 pt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 className="display text-[clamp(30px,3.6vw,56px)]"><SplitWords text="What's on the floor" /></h2>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Photo src="/gym/chest-press.jpg" className="aspect-[4/5] rounded-[28px] bg-black" />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-[16px] leading-[1.75] text-[var(--muted-paper)]">Everything you need for strength, size and conditioning, maintained and laid out so you are not waiting around.</p>
          <ul className="flex flex-col">
            {equip.map((pt, i) => (
              <motion.li key={pt} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.6, ease: E }}
                className="grid grid-cols-[36px_minmax(0,1fr)] items-center gap-4 border-b border-black/10 py-4 text-[15px] font-medium">
                <span className="grid size-8 place-items-center rounded-[9px] bg-black text-[var(--lime)]"><Icon name={i < 2 ? "heart" : "dumbbell"} size={15} /></span>
                {pt}
              </motion.li>
            ))}
          </ul>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["7:00 AM", "Doors open"], ["11:00 PM", "Last lights off"]].map(([n, l], i) => (
              <div key={n} className={`flex flex-col gap-2 rounded-[24px] p-6 ${i ? "bg-[var(--paper)]" : "bg-[var(--lime)]"}`}>
                <span className="display text-[clamp(26px,2.2vw,36px)] leading-none">{n}</span>
                <span className="text-[13px] font-semibold opacity-70">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function GalleryButton({ dark = true }: { dark?: boolean }) {
  const open = useGallery();
  return (
    <button type="button" onClick={() => open(0)} className={`pill ${dark ? "pill-dark" : "pill-lime"} justify-between`}>
      Open the gallery
      <span className="grid size-7 place-items-center rounded-full bg-[var(--lime)] text-black"><Icon name="grid" size={13} /></span>
    </button>
  );
}

/* ---------- 5. lime call-to-action band ---------- */
export function Bait() {
  const open = useGallery();
  const run = Array.from({ length: 6 }, () => "Ask about membership");
  return (
    <Panel tone="lime" className="pt-10 pb-20 md:pb-24" label="Ask about membership">
      <div aria-hidden="true" className="overflow-hidden">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => <span key={k} className="display shrink-0 pr-[0.3em] text-[clamp(48px,7.5vw,120px)]">{run.join(" / ")} /</span>)}
        </div>
      </div>
      <div className="mt-10 grid gap-4 px-4 md:px-6 lg:grid-cols-2">
        <Rise className="flex flex-col gap-4">
          <button type="button" onClick={() => open(0)} aria-label="Open the gym gallery" className="group relative aspect-[16/9] overflow-hidden rounded-[28px] bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gym/cardio-floor.jpg" alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-20 place-items-center rounded-full bg-[var(--lime)] text-black shadow-[0_10px_40px_rgba(0,0,0,.4)] transition-transform duration-500 group-hover:scale-110">
                <Icon name="grid" size={26} />
              </span>
            </span>
          </button>
          <WhatsAppForm dark={false} placeholder="Your name" cta="Send on WhatsApp" message={(n) => `Hi! ${n ? `I'm ${n}. ` : ""}What are the current monthly membership prices?`} />
        </Rise>
        <Rise delay={0.08} className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4 px-2 py-3">
            <span className="flex items-center gap-3 text-[clamp(18px,1.8vw,26px)] font-extrabold uppercase"><Icon name="grid" size={20} /> The gallery</span>
            <button type="button" onClick={() => open(0)} className="flex items-center gap-3 text-[14px] font-bold">
              {gallery.length} photos <span className="grid size-10 place-items-center rounded-full bg-black text-[var(--lime)]"><Icon name="arrowUR" size={14} /></span>
            </button>
          </div>
          <div className="flex flex-col gap-3 rounded-[28px] bg-black p-5 text-white md:p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="display text-[clamp(22px,2.2vw,34px)]">Call the front desk</p>
              <Tile icon="phone" className="size-12" />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {[[gym.phone, gym.phoneHref], [gym.phone2, gym.phone2Href]].map(([p, h]) => (
                <a key={p} href={h} className="flex items-center justify-between rounded-[18px] bg-white/[.06] px-4 py-4 text-[15px] font-bold transition-colors hover:bg-white/10">
                  {p}<Icon name="phone" size={16} className="text-[var(--lime)]" />
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-3 rounded-[28px] bg-black p-5 text-white md:p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="display text-[clamp(22px,2.2vw,34px)]">On offer</p>
              <Tile icon="dumbbell" className="size-12" />
            </div>
            <div className="flex flex-wrap gap-2">
              {["Aerobics", "Cycling", "Nutrition consulting", "Personal training", "Youth classes", "Zumba", "Bodybuilding", "Weight loss"].map((o) => (
                <span key={o} className="rounded-full bg-white/[.08] px-4 py-2 text-[13px] font-semibold">{o}</span>
              ))}
            </div>
          </div>
        </Rise>
      </div>
    </Panel>
  );
}

/* ---------- 6. statement + join form ---------- */
const GOALS = ["Build muscle", "Lose weight", "Get fit", "Personal training", "Zumba / aerobics", "Youth classes", "Ladies only hour"];
const TIMES = ["Morning", "Afternoon", "Evening", "Night"];

function JoinForm() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState<string[]>([]);
  const [time, setTime] = useState("");
  const toggle = (g: string) => setGoal((o) => (o.includes(g) ? o.filter((x) => x !== g) : [...o, g]));
  const send = () => {
    const msg = `Hi Muscle Maker Gym! ${name ? `I'm ${name}. ` : ""}My goal: ${goal.join(", ") || "getting started"}. I'd like to come in the ${time.toLowerCase() || "evening"}. What are the membership options?`;
    window.open(`${gym.whatsappHref}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };
  const steps = ["Goal", "Time", "Name"];
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex gap-3">
        {steps.map((s, i) => (
          <button key={s} type="button" onClick={() => setStep(i)} className="flex flex-1 flex-col gap-2 text-left">
            <span className={`text-[12px] font-bold uppercase ${i <= step ? "text-white" : "text-white/40"}`}>{pad(i + 1)} {s}</span>
            <span className="h-[2px] overflow-hidden rounded-full bg-white/15">
              <motion.i className="block h-full bg-[var(--lime)]" animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5, ease: E }} />
            </span>
          </button>
        ))}
      </div>
      <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: E }} className="flex min-h-[170px] flex-col gap-4">
        {step === 0 && (
          <>
            <p className="display text-[22px]">What is your goal?</p>
            <div className="flex flex-wrap gap-2">
              {GOALS.map((g) => (
                <button key={g} type="button" onClick={() => toggle(g)} aria-pressed={goal.includes(g)}
                  className={`rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors ${goal.includes(g) ? "bg-[var(--lime)] text-black" : "bg-white/[.07] hover:bg-white/[.12]"}`}>{g}</button>
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <p className="display text-[22px]">When would you train?</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TIMES.map((t) => (
                <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t}
                  className={`rounded-[18px] px-4 py-4 text-[14px] font-bold transition-colors ${time === t ? "bg-[var(--lime)] text-black" : "bg-white/[.07] hover:bg-white/[.12]"}`}>{t}</button>
              ))}
            </div>
            <p className="text-[13px] text-[var(--muted)]">Open every day from {gym.hours.open} to {gym.hours.close}.</p>
          </>
        )}
        {step === 2 && (
          <>
            <p className="display text-[22px]">Your name</p>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" aria-label="Your name"
              className="h-14 rounded-full bg-white/[.07] px-6 text-[16px] outline-none focus:shadow-[0_0_0_2px_var(--lime)]" />
            <p className="text-[13px] text-[var(--muted)]">We open WhatsApp with your message ready. Nothing is stored on this site.</p>
          </>
        )}
      </motion.div>
      <div className="flex gap-2">
        {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="pill bg-white/[.07]">Back</button>}
        {step < 2 ? (
          <button type="button" onClick={() => setStep(step + 1)} className="pill pill-lime flex-1">Next</button>
        ) : (
          <button type="button" onClick={send} className="pill pill-lime flex-1"><Icon name="whatsapp" size={18} /> Send on WhatsApp</button>
        )}
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <Panel tone="dark" id="join" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="Join">
      <h2 className="display text-[clamp(42px,8.6vw,160px)] text-[var(--lime)]">
        <span className="block"><SplitWords text="Join the" /></span>
        <span className="flex flex-wrap items-center gap-x-[0.25em]">
          <motion.span initial={{ scale: 0.3, opacity: 0, rotate: -40 }} whileInView={{ scale: 1, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }}
            className="inline-grid size-[0.8em] place-items-center rounded-[22%] bg-[var(--card)]"><LogoMark className="h-[78%] w-auto" /></motion.span>
          <SplitWords text="Muscle Maker" delay={0.1} />
        </span>
        <span className="block"><SplitWords text="Family" delay={0.2} /></span>
      </h2>
      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-6">
          <p className="max-w-[30em] text-[17px] leading-[1.75] text-[var(--muted)]">
            Three quick taps and your message is ready for the front desk. Tell us your goal and when you want to train, and the team will reply with plans and prices.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={gym.phoneHref} className="pill pill-lime"><Icon name="phone" size={16} /> {gym.phone}</a>
            <a href={gym.facebook} target="_blank" rel="noopener" className="pill bg-[var(--card)] hover:bg-[var(--card-2)]"><Icon name="facebook" size={16} /> Facebook</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[var(--card)]"><JoinForm /></div>
      </div>
    </Panel>
  );
}

/* ---------- 7. columns that slide sideways and over each other ---------- */
const COL_W = [0.3, 0.46, 0.34, 0.4]; // share of the viewport width
const STAGGER = 52;

function Column({ title, n, children, innerRef, z }: { title: string; n: number; children: React.ReactNode; innerRef?: (el: HTMLDivElement | null) => void; z: number }) {
  return (
    <div ref={innerRef} style={{ zIndex: z }}
      className="flex w-full shrink-0 flex-col gap-6 bg-white lg:absolute lg:inset-y-0 lg:left-0 lg:border-l lg:border-black/10 lg:px-10 lg:py-14 lg:shadow-[-30px_0_40px_-30px_rgba(0,0,0,.18)] lg:will-change-transform">
      <p className="flex items-center justify-between gap-4 text-[clamp(22px,1.9vw,30px)] leading-none font-extrabold uppercase">
        <span className="truncate">{title}</span>
        <span className="text-[13px] font-semibold text-[var(--muted-paper)]">{pad(n)}</span>
      </p>
      {children}
    </div>
  );
}

export function Columns() {
  const ref = useRef<HTMLElement>(null);
  const cols = useRef<(HTMLDivElement | null)[]>([]);
  const wide = useMedia("(min-width: 1024px)");
  const reduce = useReduced();
  const pin = wide && !reduce;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const layout = (t: number) => {
    if (!pin) return;
    const vw = window.innerWidth;
    const widths = COL_W.map((f) => f * vw);
    const lefts = widths.map((_, i) => 40 + widths.slice(0, i).reduce((a, b) => a + b, 0));
    const last = widths.length - 1;
    const smax = Math.max(0, lefts[last] + widths[last] - vw);
    const s = smax * Math.min(1, Math.max(0, (t - 0.06) / 0.88));
    cols.current.forEach((el, i) => {
      if (!el) return;
      el.style.width = `${widths[i] + 1}px`;
      el.style.transform = `translate3d(${Math.max(i * STAGGER, lefts[i] - s)}px,0,0)`;
    });
  };
  useMotionValueEvent(p, "change", layout);
  useEffect(() => {
    if (!pin) {
      cols.current.forEach((el) => el && ((el.style.transform = ""), (el.style.width = "")));
      return;
    }
    layout(p.get());
    const on = () => layout(p.get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  const set = (i: number) => (el: HTMLDivElement | null) => { cols.current[i] = el; };
  const list = services.slice(0, 4);
  const stats: [string, string][] = [
    ["1,350", "member reviews on Google Maps"],
    [gym.since, "the month the doors first opened"],
    ["16 hours", `open every day, ${gym.hours.open} to ${gym.hours.close}`],
    [taka(plans[0].price), "a month for membership"],
    ["2nd floor", `${gym.address}, ${gym.area}`],
  ];

  return (
    <section ref={ref} id="visit" aria-label="Visit Muscle Maker Gym" className={`panel relative -mt-11 bg-white text-[var(--on-paper)] max-md:-mt-6 ${pin ? "h-[400svh]" : ""}`}>
      <div className={pin ? "sticky top-0 h-svh overflow-hidden border-y border-black/10" : "flex flex-col gap-16 px-5 py-20"}>
        <Column title="Programs" n={1} innerRef={set(0)} z={1}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">The four most asked-about ways to train at Muscle Maker.</p>
          <div className="flex flex-col gap-3">
            {list.map((s, i) => (
              <a key={s.title} href="#programs" className="group flex items-center gap-4 rounded-[22px] bg-[#f1f1f1] p-3 pr-5 transition-colors hover:bg-[#e9e9e9]">
                <span className={`relative size-[92px] shrink-0 overflow-hidden rounded-[14px] ${i % 2 ? "bg-black" : "bg-[var(--lime)]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt="" className={`size-full object-cover transition-transform duration-700 group-hover:scale-110 ${i % 2 ? "opacity-80" : "mix-blend-multiply"}`} />
                </span>
                <span className="flex min-w-0 flex-col gap-2">
                  <span className="text-[clamp(18px,1.5vw,24px)] font-bold">{s.title}</span>
                  <span className="border-t border-black/10 pt-2 text-[13px] text-[var(--muted-paper)]">{s.points[0]}</span>
                </span>
              </a>
            ))}
          </div>
        </Column>

        <Column title="By the numbers" n={2} innerRef={set(1)} z={2}>
          <p className="max-w-[40em] text-[15px] leading-[1.6]">Five years in Middle Badda and one of the best-rated gyms in the area. The numbers come straight from the gym&apos;s Google Maps listing.</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col justify-between gap-6 rounded-[22px] bg-black p-6 text-white">
              <span className="text-[clamp(30px,2.6vw,42px)] leading-none font-bold text-[var(--lime)]">{gym.rating} / 5</span>
              <span className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-[14px] text-white/60">
                Google rating
                <a href={gym.maps} target="_blank" rel="noopener" className="rounded-full bg-[var(--lime)] px-4 py-2 text-[14px] font-bold text-black">Reviews</a>
              </span>
            </div>
            {stats.map(([n, l]) => (
              <div key={l} className="flex flex-col justify-between gap-6 rounded-[22px] bg-[#f1f1f1] p-6">
                <span className="text-[clamp(26px,2.4vw,40px)] leading-none font-bold">{n}</span>
                <span className="border-t border-black/10 pt-4 text-[14px] text-[var(--muted-paper)]">{l}</span>
              </div>
            ))}
          </div>
          <p className="text-[14px] leading-[1.6]">
            Rating and reviews from <a href={gym.maps} target="_blank" rel="noopener" className="underline underline-offset-2">Google Maps</a>.<br />* Hours as listed on Google. Call ahead on public holidays.
          </p>
        </Column>

        <Column title="Book a visit" n={3} innerRef={set(2)} z={3}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">Want to see the floor first? Message the front desk and drop in at a time that suits you.</p>
          <div className="flex flex-1 flex-col gap-6 overflow-hidden rounded-[28px] bg-black p-7 text-white">
            <p className="display text-[clamp(26px,2.2vw,36px)]">Visit</p>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => <span key={i} className={`h-[2px] rounded-full ${i ? "bg-white/20" : "bg-white"}`} />)}
            </div>
            <p className="text-[15px] font-semibold">Send a message to continue</p>
            <a href={gym.whatsappHref} target="_blank" rel="noopener" className="pill pill-lime w-full"><Icon name="whatsapp" size={18} /> Message on WhatsApp</a>
            <Photo src="/gym/yellow-hall.jpg" className="mt-auto min-h-[180px] flex-1 rounded-[22px] bg-[#222]" />
          </div>
        </Column>

        <Column title="Find us" n={4} innerRef={set(3)} z={4}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">{gym.address}, {gym.area}. {gym.landmark}.</p>
          <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[28px] bg-[#e9e9e9]">
            <iframe title="Muscle Maker Gym on Google Maps" src={gym.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 grayscale-[.85] contrast-[1.05]" />
          </div>
          <Photo src="/gym/location.jpg" className="aspect-[21/9] rounded-[22px] bg-black" />
          <div className="grid grid-cols-2 gap-2">
            <a href={gym.maps} target="_blank" rel="noopener" className="pill pill-dark"><Icon name="map" size={16} /> Directions</a>
            <a href={gym.phoneHref} className="pill pill-lime"><Icon name="phone" size={16} /> Call</a>
          </div>
        </Column>
      </div>
    </section>
  );
}

/* ---------- 8. timeline: your first 12 weeks ---------- */
export function Journey() {
  const weeks = [
    { w: "Week 01", t: "Orientation", b: "Meet your trainer, learn the floor and the machines, and set a goal you can measure. Your first plan is built around where you are today.", img: "/gym/cable-tower.jpg" },
    { w: "Week 04", t: "Building the base", b: "Technique is locked in and the habit is formed. Weights go up week by week, cardio gets easier, and nutrition guidance starts to show.", img: "/gym/dumbbells.jpg" },
    { w: "Week 08", t: "Progressive overload", b: "Heavier sets, smarter splits and a plan adjusted to how your body is responding. This is where most members see the change in the mirror.", img: "/gym/lifters.jpg" },
    { w: "Week 12", t: "The new you", b: "A full re-check against your starting point, then a new goal. Stronger, fitter, and part of a community that keeps you coming back.", img: "/gym/ceiling.jpg" },
  ];
  return (
    <Panel tone="paper" className="px-5 pt-16 pb-24 md:px-10 md:pt-20" label="Your first 12 weeks">
      <Label tone="paper" icon="target">Your first 12 weeks</Label>
      <div className="acc mt-6">
        {weeks.map((c, i) => (
          <details key={c.w} name="journey" open={i === 0} className="border-b border-black/10">
            <summary className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,0.6fr)_minmax(0,1.3fr)_auto] md:py-7">
              <span className="display text-[clamp(32px,4.6vw,72px)]">{c.w}</span>
              <span className="display hidden text-[clamp(32px,4.6vw,72px)] text-black/10 md:block">{pad(i + 1)}</span>
              <span className="hidden text-[clamp(16px,1.4vw,22px)] font-extrabold uppercase md:block">{c.t}</span>
              <span className="plus grid size-10 place-items-center rounded-full border border-black/15 transition-transform duration-300"><Icon name="plus" size={16} /></span>
            </summary>
            <div className="grid gap-6 pb-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.3fr)_auto] md:pb-10">
              <span className="hidden md:block" />
              <div className="flex flex-col gap-5">
                <p className="text-[15px] font-extrabold uppercase md:hidden">{c.t}</p>
                <p className="text-[16px] leading-[1.7] text-[var(--muted-paper)]">{c.b}</p>
                <a href="#join" className="pill pill-dark self-start"><Icon name="arrow" size={14} /> Start week 01</a>
              </div>
              <div className="relative hidden h-[130px] w-[210px] overflow-hidden rounded-[20px] bg-[var(--lime)] p-2 md:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" className="size-full rounded-[14px] object-cover" />
              </div>
            </div>
          </details>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- 9. FAQ ---------- */
export function Faq() {
  const items = [
    { q: "What are your opening hours?", a: `Muscle Maker Gym is open from ${gym.hours.open} to ${gym.hours.close}. The ladies only hour is ${gym.ladies.from} to ${gym.ladies.to}. Hours can change on public holidays, so message the front desk if you are unsure.` },
    { q: "Is there a time for women?", a: `Yes. There is a ladies only hour every afternoon from ${gym.ladies.from} to ${gym.ladies.to}, on the same fully air-conditioned floor.` },
    { q: "Is the gym air-conditioned?", a: "Yes. Muscle Maker is a fully air-conditioned gym." },
    { q: "Where exactly is the gym?", a: `${gym.address}, ${gym.area}, on the ${gym.landmark.replace(/^East/, "east")}. Tap Directions in the Find us section to open Google Maps.` },
    { q: "How much is a membership?", a: `The monthly fee is ${taka(1500)}, or ${taka(4000)} for 3 months. Message the front desk on WhatsApp to confirm the current rates.` },
    { q: "I have never trained before. Is that okay?", a: "Yes. Certified trainers are on the floor to show you the machines, teach safe technique and build a plan that starts where you are." },
    { q: "Do you offer personal training?", a: "Yes. One-to-one personal training is available alongside group fitness classes, weight management training and cardio programming." },
    { q: "Can you help with my diet?", a: "Nutrition guidance and consulting are part of what the gym offers, built around your goal, whether that is gaining muscle or losing weight." },
    { q: "When is it least busy?", a: "Visitors mention it can get busy at certain times. Ask the front desk for the quieter hours that fit your schedule." },
  ];
  return (
    <Panel tone="dark" id="faq" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-28" label="Questions">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col gap-8">
          <h2 className="display text-[clamp(90px,15vw,230px)] text-white"><SplitWords text="FAQ" /></h2>
          <div className="flex flex-col gap-5 rounded-[28px] bg-[var(--card)] p-6 lg:max-w-[420px]">
            <p className="text-[15px] font-bold">Still have a question?</p>
            <a href={gym.phoneHref} className="pill pill-lime"><Icon name="phone" size={16} /> Call the front desk</a>
          </div>
        </div>
        <div className="acc">
          {items.map((it) => (
            <details key={it.q} name="faq" className="border-b border-white/10">
              <summary className="flex items-center justify-between gap-6 py-5 text-[clamp(16px,1.5vw,21px)] font-extrabold uppercase transition-colors hover:text-[var(--lime)]">
                {it.q}
                <span className="plus grid size-8 shrink-0 place-items-center transition-transform duration-300"><Icon name="plus" size={18} /></span>
              </summary>
              <p className="max-w-[44em] pb-6 text-[16px] leading-[1.7] text-[var(--muted)]">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* ---------- 10. footer ---------- */
export function Footer() {
  return (
    <footer className="panel relative -mt-11 bg-[var(--ink)] px-5 pt-12 pb-8 max-md:-mt-6 md:px-10">
      <motion.svg viewBox="0 0 1000 118" className="block h-auto w-full" aria-label="Muscle Maker Gym" role="img"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: E }}>
        <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="#e7ff56" style={{ fontFamily: "var(--font-head)", fontSize: 132 }}>MUSCLE MAKER</text>
      </motion.svg>
      <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap content-start items-start gap-2">
            {[...NAV, { href: "#join", label: "Join" }].map((l) => (
              <a key={l.href} href={l.href} className="rounded-full bg-[var(--card)] px-5 py-3 text-[14px] font-bold transition-colors hover:bg-[var(--lime)] hover:text-black">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <LogoMark className="h-14" />
            <div>
              <p className="display text-[16px]">{gym.name}</p>
              <p className="text-[14px] text-[var(--muted)]">{gym.nameBn} · {gym.address}, {gym.area}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-[28px] bg-[#141414] p-6">
          <p className="text-[15px] font-bold">Follow us and say hello</p>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "Facebook", h: gym.facebook, i: "facebook" as IconName },
              { l: "Google Maps", h: gym.maps, i: "map" as IconName },
              { l: "WhatsApp", h: gym.whatsappHref, i: "whatsapp" as IconName },
              { l: gym.phone, h: gym.phoneHref, i: "phone" as IconName },
            ].map((s) => (
              <a key={s.l} href={s.h} target={s.h.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex items-center gap-2 rounded-full bg-[var(--card)] px-5 py-2.5 text-[14px] font-semibold transition-colors hover:bg-[var(--card-2)]">
                <Icon name={s.i} size={16} className="text-[var(--lime)]" />{s.l}
              </a>
            ))}
          </div>
          <p className="text-[13px] text-[var(--muted)]">Open daily {gym.hours.open} – {gym.hours.close}</p>
        </div>
      </div>
      <div className="mt-8 flex flex-col justify-between gap-2 text-[12px] text-[var(--faint)] md:flex-row">
        <span>© {new Date().getFullYear()} {gym.name}. All rights reserved.</span>
        <span>Middle Badda, Dhaka 1212</span>
      </div>
    </footer>
  );
}
