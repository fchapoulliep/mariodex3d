import "./css/App.css";

import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MarioDex from "./components/MarioDex";

/** Offline, or a new deploy replaced the file since the site was opened: a full load fixes both. */
const LoadFailed = () => (
  <div>
    This page could not be loaded. <a href={window.location.href}>Try again</a>
  </div>
);

// The character pages carry three.js, most of the code of the site: the home page
// shows without waiting for it.
const loadLayout = () => import("./components/MarioLayout");
const MarioLayout = lazy(() => loadLayout().catch(() => ({ default: LoadFailed })));

function App() {
  // Fetched ahead once the page is up, so that opening a card does not wait
  useEffect(() => {
    loadLayout().catch(() => undefined);
  }, []);

  return (
    // Real paths (/mariodex3d/12) rather than a hash: GitHub Pages serves one
    // HTML file per character, written at build time (see vite.config.ts).
    <Router basename={import.meta.env.BASE_URL}>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<MarioDex />} />
          <Route path="/:marioId" element={<MarioLayout />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
