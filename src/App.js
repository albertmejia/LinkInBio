import React, { Suspense, lazy, useEffect, useRef } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from "react-router-dom";
import Loader from "./components/Loader";
import SharedHeader from "./components/SharedHeader";
import HomeCSS from "./css/Home.module.css";
const Home = lazy(() => import("./pages/Home"));
const Downloads = lazy(() => import("./pages/Downloads"));
const DownloadDetail = lazy(() => import("./pages/DownloadDetail"));
const Mixes = lazy(() => import("./pages/Mixes"));
const ConfirmEmail = lazy(() => import("./pages/ConfirmEmail"));
const Confirmed = lazy(() => import("./pages/Confirmed"));
const Updates = lazy(() => import("./pages/Updates"));

function FreeformRedirect() {
  useEffect(() => {
    const redirectTimeout = window.setTimeout(() => {
      window.location.replace("https://release.landr.com/059442223164");
    }, 1000);

    return () => window.clearTimeout(redirectTimeout);
  }, []);

  return <p role="status">Loading streaming links...</p>;
}

function RouteChangeTracker() {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: location.pathname + location.search,
      });
    }

    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }, [location]);

  return null;
}

function App() {
  return (
    <div className="App" style={{ width: "100%", maxWidth: "31.25rem" }}>
      <Router>
        <RouteChangeTracker />
        <div className={HomeCSS.page}>
          <div className={HomeCSS.column}>
            <SharedHeader />
            <Suspense fallback={<Loader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/downloads" element={<Downloads />} />
                <Route path="/downloads/:slug" element={<DownloadDetail />} />
                <Route path="/mixes" element={<Mixes />} />
                <Route path="/confirm-email" element={<ConfirmEmail />} />
                <Route path="/confirmed" element={<Confirmed />} />
                <Route path="/updates" element={<Updates />} />
                <Route path="/freeform" element={<FreeformRedirect />} />
                <Route path="/free-downloads" element={<Navigate to="/downloads" replace />} />
              </Routes>
            </Suspense>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
