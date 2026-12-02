// Design and images
// Libraries
import Image from "next/image";
// Components
// Outside data

/////////////////////////////

const partners = [
  {
    name: "Shout Connect",
    href: "https://shoutconnect.uk/",
    logo: "/brands/Shout Connect Logo.svg",
  },
  {
    name: "University of Lancashire",
    href: "https://www.uclan.ac.uk/facilities/sports-arena",
    logo: "/brands/University of Lancashire.png",
  },
  {
    name: "Preston City Council",
    href: "https://www.preston.gov.uk/",
    logo: "/brands/Preston_City_Council.png",
  },
];

function InlinePhoto({ src }) {
  return (
    <span className="inline-block h-10 w-20 max-md:h-8 max-md:w-14 mx-1 align-middle overflow-hidden rounded-full border-2 border-white/20 hover:scale-110 my-transition">
      <Image
        src={src}
        alt="Preston City Games 2026"
        width={300}
        height={300}
        className="h-full w-full object-cover object-center"
      />
    </span>
  );
}

export default function AboutUs2026() {
  return (
    <section id="about" className="px-3 md:px-6 py-3 md:py-6 bg-white">
      <div className="rounded-[2rem] md:rounded-[2.5rem] bg-slate-900 overflow-hidden">
        <div className="margin-x margin-y flex flex-col items-center gap-8 text-center">
          <p
            data-aos="fade-up"
            className="text-4xl max-lg:text-3xl max-md:text-2xl font-extrabold tracking-tight text-white leading-snug max-w-4xl"
          >
            Preston City Games is a fun, one-day sporting festival where
            businesses <InlinePhoto src="/2026PCG/image00033.jpg" /> and
            charities <InlinePhoto src="/2026PCG/image00068.jpg" /> from across
            the city go head to head{" "}
            <InlinePhoto src="/2026PCG/image00046.jpg" /> in football, netball,
            rounders and boccia —{" "}
            <span className="text-amber-400">
              one day, four sports, plenty of friendly rivalry.
            </span>
          </p>

          <p data-aos="fade-up" className="text-lg text-slate-400 max-w-2xl">
            Originally launched as the UK Corporate Games in 2012, it&apos;s a
            brilliant excuse to get out of the office and compete — properly.
          </p>
        </div>

        <div
          data-aos="fade-up"
          className="border-t border-white/10 bg-white/[0.03]"
        >
          <div className="margin-x py-10 flex flex-col items-center gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Organised by the dream team of
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {partners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  className="flex items-center justify-center rounded-xl bg-white/95 hover:bg-white hover:scale-105 my-transition h-16 px-6"
                >
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width={1000}
                    height={1000}
                    className="h-9 w-auto object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
