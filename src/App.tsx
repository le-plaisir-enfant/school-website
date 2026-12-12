import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { Banner, Footer, Header, btn } from "@/components/site";
import { LangProvider } from "@/lib/i18n";
import About from "@/pages/About";
import Academics from "@/pages/Academics";
import Admissions from "@/pages/Admissions";
import Contact from "@/pages/Contact";
import Gallery from "@/pages/Gallery";
import Home from "@/pages/Home";
import News from "@/pages/News";
import Staff from "@/pages/Staff";

/** Start each page at the top, as a normal page load would. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <>
      <Banner title="Page not found" />
      <div className="px-5 py-24 text-center">
        <Link to="/" className={btn}>
          Home
        </Link>
      </div>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <ScrollToTop />
      <div className="relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/admissions/fees" element={<Admissions view="fees" />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/news" element={<News />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}
