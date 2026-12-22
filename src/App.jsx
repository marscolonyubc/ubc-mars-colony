import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "normalize.css/normalize.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./fonts.css";
import NavBar from "./components/NavBar";
import { imageUrl } from "./content";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Papers = lazy(() => import("./pages/Papers"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const Sponsors = lazy(() => import("./pages/Sponsors"));

function LoadingScreen() {
  return (
    <div className="route-loading" role="status">
      <div className="route-loader" aria-hidden="true">
        <img src={imageUrl("site/logo-lander-white.png")} alt="" width="487" height="563" />
      </div>
      <span className="visually-hidden">Loading page...</span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <NavBar />
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/papers" element={<Papers />} />

            {/* Old addresses that may still be linked from elsewhere */}
            <Route path="/news" element={<Navigate to="/papers" replace />} />
            <Route path="/UBC-Mars-Colony-at-Careers-in-Space" element={<Navigate to="/" replace />} />

            {/* One page per file in content/text/projects/ */}
            <Route path="/:slug" element={<ProjectPage />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}
