import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import "normalize.css/normalize.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { GlobalStyle } from "./styles";
import Navbar from "./components/Nav Bar/NavBar";
import Home from "./components/Home Page/Home";
import "./styles.css";
import loaderLogo from "./images/Mars_Colony_Logo_White.png";

const Projects = lazy(() => import("./components/Projects/Projects"));
const About = lazy(() => import("./components/About Us/About"));
const Sponserships = lazy(() => import("./components/Sponsorships/Sponserships"));
const IacPapers = lazy(() => import("./components/Papers/IacPapers"));
const SabatierPage = lazy(() => import("./components/Projects/Sub Projects/SabatierPage"));
const PlantProjectPage = lazy(() => import("./components/Projects/Sub Projects/PlantProjectPage"));
const FarmingPage = lazy(() => import("./components/Projects/Sub Projects/FarmingPage"));
const AirlockPage = lazy(() => import("./components/Projects/Sub Projects/AirlockPage"));
const HeliosPage = lazy(() => import("./components/Projects/Sub Projects/HeliosPage"));
const MarsChamber = lazy(() => import("./components/Projects/Sub Projects/MarsChamber"));

const theme = {
  space: {
    mainColor: "#edf2fb",
    backgroundColor: "#040507",
  },
};

function App() {
  return (
    <Router>
      <div className="App">
        <ThemeProvider theme={theme.space}>
          <GlobalStyle />
          <Navbar />
          <Suspense
            fallback={
              <div className="route-loading" role="status">
                <div className="route-loader" aria-hidden="true">
                  <img src={loaderLogo} alt="" width="487" height="563" />
                </div>
                <span className="visually-hidden">Loading page...</span>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/about" element={<About />} />
              <Route path="/papers" element={<IacPapers />} />

              <Route path="/sponsors" element={<Sponserships />} />
              <Route path="/sabatier" element={<SabatierPage />} />
              <Route path="/resm" element={<PlantProjectPage id="resm" />} />
              <Route path="/mwe" element={<PlantProjectPage id="mwe" />} />
              <Route path="/farming" element={<FarmingPage />} />
              <Route path="/airlock" element={<AirlockPage />} />
              <Route path="/helios" element={<HeliosPage />} />
              <Route path="/chamber" element={<MarsChamber />} />

              <Route path="/news" element={<Navigate to="/papers" replace />} />
              <Route path="/UBC-Mars-Colony-at-Careers-in-Space" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </ThemeProvider>
      </div>
    </Router>
  );
}

export default App;
