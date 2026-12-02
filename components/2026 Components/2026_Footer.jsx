// Design and images
import { RiFacebookCircleFill, RiLinkedinFill } from "react-icons/ri";
// Libraries
import Image from "next/image";
import Link from "next/link";
// Components
// Outside data

/////////////////////////////

const socials = [
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/company/prestoncitygames",
    icon: <RiLinkedinFill className="h-5 w-5" />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/prestoncitygames",
    icon: <RiFacebookCircleFill className="h-5 w-5" />,
  },
];

const legal = [
  { name: "Terms and Conditions", href: "/terms-and-conditions" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Cookie Policy", href: "/cookie-policy" },
];

export default function Footer2026() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 rounded-t-[2rem] md:rounded-t-[2.5rem]">
      <div className="margin-x py-14 flex flex-col items-center gap-8">
        <a href="#home" className="group">
          <Image
            src="/imgs/Preston City Games Logo SVG.svg"
            width={72}
            height={72}
            alt="Preston City Games logo"
            className="my-transition group-hover:scale-110"
          />
        </a>

        <div className="flex gap-5">
          {socials.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 hover:border-amber-400 hover:text-amber-400 my-transition"
            >
              <span className="sr-only">{item.name}</span>
              {item.icon}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
          {legal.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              target="_blank"
              className="hover:text-white my-transition"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          &copy; {year} Shout Connect, ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
