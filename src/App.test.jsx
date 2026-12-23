// These tests read the content files, so changing text, people or photos never breaks them.
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import about from "../content/text/about.yaml";
import papersPage from "../content/text/papers.yaml";
import team from "../content/text/team.yaml";
import contentPlugin from "../vite-content-plugin.mjs";
import App from "./App";
import { imagesInFolder, projects, systemProjects } from "./content";
import About from "./pages/About";
import Papers from "./pages/Papers";
import ProjectPage from "./pages/ProjectPage";
import Projects from "./pages/Projects";
import Sponsors from "./pages/Sponsors";

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    disconnect() {}
  });
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function expectEveryImageToHaveAnAddress(container) {
  for (const image of container.querySelectorAll("img")) expect(image.getAttribute("src")).toBeTruthy();
}

test("home page shows the title and the chosen projects, without animation on phones", () => {
  const { container } = render(<App />);

  expect(screen.getByRole("heading", { name: "UBC MARS COLONY", level: 1 })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Papers" })).toHaveAttribute("href", "/papers");
  expect(container.querySelector(".static-hero picture source")).toHaveAttribute("srcset");
  expect(container.querySelector("canvas")).toBeNull();
  expect(container.querySelector(".photo-slideshow")).toBeNull();
  expect(container.querySelectorAll(".project-tile")).toHaveLength(
    projects.filter((project) => project.show_on_home !== false).length,
  );
  expectEveryImageToHaveAnAddress(container);
});

test("about page lists captains, then team leads, then the FAQ", () => {
  const { container } = render(<About />);
  const [captains, leads] = screen.getAllByRole("region");

  for (const { name } of team.captains) expect(within(captains).getByRole("heading", { name })).toBeInTheDocument();
  for (const { subteam, members } of team.team_leads) {
    const group = within(leads).getByRole("heading", { name: subteam, level: 4 }).parentElement;
    for (const { name } of members) expect(within(group).getByRole("heading", { name })).toBeInTheDocument();
  }
  for (const { question } of about.faq) expect(screen.getByText(question)).toBeInTheDocument();
  expectEveryImageToHaveAnAddress(container);
});

test("papers open up and every paper has a PDF to download", () => {
  const { container } = render(<Papers />);

  for (const { name, papers } of papersPage.conferences) {
    const conference = screen.getByText(name).closest("details");
    expect(conference).not.toHaveAttribute("open");
    fireEvent.click(screen.getByText(name));
    expect(conference).toHaveAttribute("open");

    const downloads = within(conference).getAllByRole("link", { name: "Download full paper (PDF)" });
    expect(downloads.map((link) => link.getAttribute("download"))).toEqual(papers.map(({ pdf }) => pdf));
    for (const link of downloads) expect(link).toHaveAttribute("href", expect.stringContaining(".pdf"));
  }
  expectEveryImageToHaveAnAddress(container);
});

test("sponsors page links the guide and shows every logo", () => {
  const { container } = render(<Sponsors />);

  expect(screen.getByRole("link", { name: "Sponsorship guide (PDF)" })).toHaveAttribute(
    "href",
    expect.stringContaining(".pdf"),
  );
  expect(container.querySelectorAll(".sponsors-slide:first-child img")).toHaveLength(imagesInFolder("sponsors").length);
});

test("projects page links to every project, and the fuel plant picture links to each of its parts", () => {
  const { container } = render(<Projects />);

  for (const { slug } of projects) {
    expect(container.querySelector(`main a[href="/${slug}"]`)).not.toBeNull();
  }
  expect(container.querySelectorAll(".plant-label")).toHaveLength(systemProjects.length);
  expect(container.querySelectorAll(".system-step")).toHaveLength(systemProjects.length);
  expectEveryImageToHaveAnAddress(container);
});

test.each(projects.map((project) => [project.slug, project]))("project page: %s", (slug, project) => {
  const { container } = render(
    <MemoryRouter initialEntries={[`/${slug}`]}>
      <Routes>
        <Route path="/:slug" element={<ProjectPage />} />
      </Routes>
    </MemoryRouter>,
  );

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent((project.page_title ?? project.title).trim().replace(/\s+/g, " "));
  expect(screen.queryAllByRole("tab")).toHaveLength(project.details?.length ?? 0);
  expect(container.querySelectorAll(".project-timeline > li")).toHaveLength(project.timeline?.length ?? 0);
  expect(container.querySelector(".project-hero").style.backgroundImage).not.toContain("undefined");
  expect(container.querySelector(".project-back")).toHaveAttribute("href", "/projects");
  expect(container.querySelectorAll(".project-more .project-tile")).toHaveLength(projects.length - 1);
  expect(container.querySelector(".project-plant") !== null).toBe(systemProjects.some((item) => item.slug === slug));
  expectEveryImageToHaveAnAddress(container);
});

test("typos and missing files in the content folder give a readable error", () => {
  const plugin = contentPlugin(`${process.cwd()}/content`);
  const load = (text) =>
    plugin.transform.call(
      { error: (message) => { throw new Error(message); } },
      text,
      `${process.cwd()}/content/text/example.yaml`,
    );

  expect(load("photo: about/team-photo.webp").code).toContain("team-photo");
  expect(() => load("photo: about/Team-Photo.webp")).toThrow(/doesn't exist:\s+content\/images\/about\/Team-Photo\.webp/);
  expect(() => load("pdf: missing.pdf")).toThrow("content/pdfs/missing.pdf");
  expect(() => load("title: IAC 2026: Antalya")).toThrow("Typo in content/text/example.yaml");
});
