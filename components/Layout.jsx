// Design and images
// Libraries
// Components
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useRouter } from "next/router";
import CookieConsent from "./CookieConsent";
// Outside data

/////////////////////////////

export default function Layout({ children }) {
  const router = useRouter();
  const hideLayout =
    router.pathname === "/privacy-policy" ||
    router.pathname === "/terms-and-conditions" ||
    router.pathname === "/cookie-policy";
  // /home-2 renders its own 2026 navbar and footer
  const isHome2 = router.pathname === "/home-2";

  return (
    <div className="bg-slate-900 ">
      <CookieConsent />
      {!hideLayout && !isHome2 && <Navbar />}
      {children}
      {!isHome2 && <Footer />}
    </div>
  );
}
