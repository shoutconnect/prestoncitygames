// Design and images
// Libraries
import Image from "next/image";
import Link from "next/link";
// Components
// Outside data

/////////////////////////////

const links = [
  { name: "Team Registration", href: "/registration" },
  { name: "FAQ & Info", href: "/players" },
  { name: "Player Registration", href: "/players" },
];

export default function Navbar2026() {
  return (
    <nav className="bg-white">
      <div className="px-6 mx-auto max-w-7xl lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/imgs/Preston City Games Logo SVG.svg"
            width={56}
            height={56}
            alt="Preston City Games logo"
            className="my-transition group-hover:scale-110"
            priority
          />
        </Link>

        <div className="flex items-center gap-8 max-md:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 my-transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="mailto:info@shoutconnect.co.uk"
          className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-400 hover:text-slate-900 my-transition"
        >
          Contact us
        </a>
      </div>
    </nav>
  );
}
