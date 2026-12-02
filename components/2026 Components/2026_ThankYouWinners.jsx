// Design and images
// Libraries
import Image from "next/image";
import { FaTrophy } from "react-icons/fa";
// Components
// Outside data

/////////////////////////////

const winners = [
  { no: "01", sport: "Football", team: "FR Padel" },
  { no: "02", sport: "Netball", team: "Team Lancashire" },
  { no: "03", sport: "Rounders", team: "Northern Trust" },
  { no: "04", sport: "Boccia", team: "Team Lancashire" },
];

const mosaic = [
  {
    src: "/2026PCG/image00001.jpg",
    caption: "Celebrating on the day",
    className: "col-span-7 row-span-2",
  },
  {
    src: "/2026PCG/image00034.jpg",
    caption: "One of our winning teams",
    className: "col-span-5 row-span-2",
  },
  {
    src: "/2026PCG/image00077.jpg",
    caption: "Game in progress",
    className: "col-span-4",
  },
  {
    src: "/2026PCG/image00020.jpg",
    caption: "Teams giving it their all",
    className: "col-span-4",
  },
  {
    src: "/2026PCG/image00095.jpg",
    caption: "Preston City Games 2026",
    className: "col-span-4",
  },
];

export default function ThankYouWinners2026() {
  return (
    <section id="thank-you" className="relative bg-white margin-y">
      <div className="margin-x flex flex-col items-center gap-6 text-center">
        <h2
          data-aos="fade-up"
          className="text-5xl max-md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight max-w-3xl"
        >
          What a day, Preston — congratulations to our{" "}
          <span className="relative inline-block px-2 -rotate-1 bg-amber-300 rounded-lg">
            2026 champions
          </span>
        </h2>
        <p data-aos="fade-up" className="text-lg text-slate-600 max-w-2xl">
          Sunshine, team spirit and some seriously competitive sport — thank you
          to every business and charity that came out to play at Preston City
          Games 2026.
        </p>
      </div>

      <div className="margin-x mt-14">
        <div className="grid grid-cols-4 max-md:grid-cols-2 divide-x-2 max-md:divide-x-0 divide-y-0 max-md:divide-y-2 rounded-3xl border-2 border-slate-900 divide-slate-900 overflow-hidden">
          {winners.map((winner, index) => (
            <div
              key={winner.no}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="group flex flex-col items-center gap-3 px-6 py-10 max-sm:py-8 text-center hover:bg-amber-300 my-transition"
            >
              <span className="text-xs font-bold text-slate-300 group-hover:text-slate-700 my-transition">
                {winner.no}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 group-hover:bg-white my-transition">
                <FaTrophy className="text-amber-400 group-hover:text-slate-900 my-transition" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-700 my-transition">
                {winner.sport}
              </span>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 leading-tight">
                {winner.team}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="margin-x mt-20 max-sm:mt-14">
        <div className="grid grid-cols-12 auto-rows-[170px] max-sm:auto-rows-[130px] gap-3">
          {mosaic.map((photo, index) => (
            <div
              key={photo.src}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className={`${photo.className} group relative overflow-hidden rounded-2xl`}
            >
              <Image
                src={photo.src}
                alt="Preston City Games 2026"
                fill
                className="object-cover object-center group-hover:scale-110 my-transition"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 my-transition" />
              <p className="absolute bottom-3 left-4 right-4 text-sm font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 my-transition">
                {photo.caption}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="margin-x mt-16 text-center">
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A huge well done to every other team that took part too.{" "}
          <span className="font-semibold text-slate-900">
            Fancy joining in next year?{" "}
            <a
              href="mailto:info@shoutconnect.co.uk"
              className="text-amber-500 underline underline-offset-4 hover:text-amber-600 my-transition"
            >
              Get in touch
            </a>{" "}
            — we&apos;d love to hear from you.
          </span>
        </p>
      </div>
    </section>
  );
}
