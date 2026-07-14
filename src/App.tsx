import { Suspense, lazy } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import Landing from "./pages/Landing";
import { useSmoothScroll } from "./lib/smoothScroll";

const Console = lazy(() => import("./pages/Console"));

export default function App() {
  useSmoothScroll();

  return (
    <HashRouter>
      <Preloader />
      <CustomCursor />
      <div className="min-h-screen bg-[#0F2E36] text-white flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route
              path="/console"
              element={
                <Suspense
                  fallback={
                    <div className="flex h-[60vh] items-center justify-center text-white/50">
                      Booting the trust engine&hellip;
                    </div>
                  }
                >
                  <Console />
                </Suspense>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
