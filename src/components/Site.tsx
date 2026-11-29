import { Loader, Nav, SmoothScroll } from "./Chrome";
import { GalleryProvider } from "./Gallery";
import { Hero } from "./Hero";
import { HeroPhone, type HeroVisual } from "./HeroPhone";
import { About, Bait, Cards, Columns, Faq, Floor, Footer, Journey, Ladies, Marquee1, Marquee2, Plans, Programs, Statement } from "./Sections";

/* The whole one-page site. Stacked panels slide over each other as you scroll. */
export function Site({ hero = "stack" }: { hero?: HeroVisual }) {
  return (
    <div className="relative">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[var(--lime)] focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <SmoothScroll />
      <Loader />
      <GalleryProvider>
        <Nav />
        <main id="main">
          {/* main page: short fan hero; /phone keeps the original phone version as a backup */}
          {hero === "phone" ? <HeroPhone visual="phone" /> : <Hero />}
          <Cards />
          <Marquee1 />
          <About />
          <Programs />
          <Plans />
          <Ladies />
          <Marquee2 />
          <Floor />
          <Bait />
          <Statement />
          <Columns />
          <Journey />
          <Faq />
        </main>
        <Footer />
      </GalleryProvider>
    </div>
  );
}
