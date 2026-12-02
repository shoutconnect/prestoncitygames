// Preview of the 2026 homepage redesign, live at /home-2 only.
// Navbar, footer, font and animations are scoped here so the rest of the site is unchanged.
// Libraries
import Head from "next/head";
import { Inter } from "next/font/google";
// Components
import Navbar2026 from "@/components/2026 Components/2026_Navbar";
import Hero2026 from "@/components/2026 Components/2026_Hero";
import ThankYouWinners2026 from "@/components/2026 Components/2026_ThankYouWinners";
import AboutUs2026 from "@/components/2026 Components/2026_AboutUs";
import Gallery2026 from "@/components/2026 Components/2026_Gallery";
import Footer2026 from "@/components/2026 Components/2026_Footer";

const inter = Inter({ subsets: ["latin"] });

/////////////////////////////

export default function Home2() {
  return (
    <>
      <Head>
        <title>Preston City Games | Sporting festival in Preston, UK</title>
        <meta
          name="description"
          content="Preston City Games is a fun, one day sporting festival that pits teams of businesses and charities against each other in a tournament of rounders, football, netball and golf."
        />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <style jsx global>{`
        @keyframes heroFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
      <div className={`${inter.className} bg-white relative overflow-x-hidden`}>
        <Navbar2026 />
        <main>
          <Hero2026 />
          <ThankYouWinners2026 />
          <AboutUs2026 />
          <Gallery2026 />
        </main>
        <Footer2026 />
      </div>
    </>
  );
}
