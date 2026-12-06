import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import "normalize.css/normalize.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { GlobalStyle } from "./styles";
import Navbar from "./components/Nav Bar/NavBar";
import Home from "./components/Home Page/Home";
import "./styles.css";

const Projects = lazy(() => import("./components/Projects/Projects"));
const About = lazy(() => import("./components/About Us/About"));
const Sponserships = lazy(() => import("./components/Sponsorships/Sponserships"));
const News = lazy(() => import("./components/News/News"));
const SabatierPage = lazy(() => import("./components/Projects/Sub Projects/SabatierPage"));
const FarmingPage = lazy(() => import("./components/Projects/Sub Projects/FarmingPage"));
const AirlockPage = lazy(() => import("./components/Projects/Sub Projects/AirlockPage"));
const HeliosPage = lazy(() => import("./components/Projects/Sub Projects/HeliosPage"));
const MarsChamber = lazy(() => import("./components/Projects/Sub Projects/MarsChamber"));
const Article001 = lazy(() => import("./components/News/Articles/Article001"));

const theme = {
  light: {
    mainColor: "black",
    backgroundColor: "white",
  },
};

function App() {
  return (
    <Router>
      <div className="App">
        <ThemeProvider theme={theme.light}>
          <GlobalStyle />
          <Navbar currentTheme="light" />
          <Suspense fallback={<div className="route-loading" role="status">Loading page...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/about" element={<About />} />

              <Route path="/sponsors" element={<Sponserships />} />
              <Route path="/sabatier" element={<SabatierPage />} />
              <Route path="/farming" element={<FarmingPage />} />
              <Route path="/airlock" element={<AirlockPage />} />
              <Route path="/helios" element={<HeliosPage />} />
              <Route path="/chamber" element={<MarsChamber />} />

              <Route path="/news" element={<News />} />
              <Route path="/UBC-Mars-Colony-at-Careers-in-Space" element={<Article001 />} />
            </Routes>
          </Suspense>
        </ThemeProvider>
      </div>
    </Router>
  );
}

export default App;
