// Design and images
// Libraries
import Image from "next/image";
import { useEffect, useState } from "react";
// Components
// Outside data

/////////////////////////////

const heroImages = [
  "/2026PCG/image00001.jpg",
  "/2026PCG/image00002.jpg",
  "/2026PCG/image00011.jpg",
  "/2026PCG/image00018.jpg",
  "/2026PCG/image00019.jpg",
  "/2026PCG/image00020.jpg",
  "/2026PCG/image00025.jpg",
  "/2026PCG/image00033.jpg",
  "/2026PCG/image00034.jpg",
  "/2026PCG/image00039.jpg",
  "/2026PCG/image00046.jpg",
  "/2026PCG/image00049.jpg",
  "/2026PCG/image00055.jpg",
  "/2026PCG/image00065.jpg",
  "/2026PCG/image00068.jpg",
  "/2026PCG/image00071.jpg",
  "/2026PCG/image00077.jpg",
  "/2026PCG/image00081.jpg",
  "/2026PCG/image00085.jpg",
  "/2026PCG/image00087.jpg",
  "/2026PCG/image00095.jpg",
  "/2026PCG/image00127.jpg",
  "/2026PCG/image00134.jpg",
];

const tickerItems = [
  "Football",
  "Netball",
  "Rounders",
  "Boccia",
  "Preston City Games 2026",
];

function TickerRow() {
  return (
    <div className="flex shrink-0 items-center">
      {[...tickerItems, ...tickerItems].map((item, index) => (
        <span
          key={index}
          className="flex items-center gap-6 px-6 text-sm font-bold uppercase tracking-[0.25em] text-white whitespace-nowrap"
        >
          {item}
          <span className="text-amber-400">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Hero2026() {
  // Picked on the client only, so the server render matches the first client render
  const [background, setBackground] = useState(null);

  useEffect(() => {
    setBackground(heroImages[Math.floor(Math.random() * heroImages.length)]);
  }, []);

  return (
    <section id="home" className="bg-white">
      <div className="px-3 md:px-6">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] h-[50vh] bg-slate-900">
          {background && (
            <Image
              src={background}
              alt=""
              fill
              priority
              className="object-cover animate-[heroFade_1.6s_ease-out]"
            />
          )}
          <div className="absolute inset-0 bg-slate-950/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/40" />

          <div className="relative z-10 h-full flex items-center justify-center px-6">
            <div data-aos="zoom-out" className="relative">
              <div className="relative z-40 h-[400px] w-[400px] max-sm:h-[300px] max-sm:w-[300px]">
                <Image
                  src="/imgs/Preston City Games Logo SVG.svg"
                  fill
                  alt="Preston City Games logo"
                  priority
                />
              </div>
              <div className="absolute z-30 h-32 w-32 max-sm:h-24 max-sm:w-24 bottom-20 left-0 bg-teal-400 rounded-full blur-2xl animate-pulse" />
              <div className="absolute z-20 h-56 w-56 max-sm:h-40 max-sm:w-40 bottom-0 left-0 bg-slate-700/80 rounded-full blur-3xl" />
              <div className="absolute z-30 h-32 w-32 max-sm:h-24 max-sm:w-24 top-20 right-4 bg-teal-400 rounded-full blur-2xl animate-pulse" />
              <div className="absolute z-20 h-56 w-56 max-sm:h-48 max-sm:w-48 top-0 right-0 bg-slate-700/80 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 py-3 mt-10 flex overflow-hidden">
        <div className="flex animate-[marquee_35s_linear_infinite] motion-reduce:animate-none">
          <TickerRow />
          <TickerRow />
        </div>
      </div>
    </section>
  );
}
