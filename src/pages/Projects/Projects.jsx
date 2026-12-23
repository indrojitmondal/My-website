import React, { useState } from "react";
import { Helmet } from "react-helmet-async";

import myProjectImage from "../../icon/Group 4.png";
import "../../css/styles.css";

import ALL from "./ALL";
import WebDevelopment from "./WebDevelopment";
import MobileAppDevelopment from "./MobileAppDevelopment";
import GameDevelopment from "./GameDevelopment";
import DataStructure from "./DataStructure";
import Algorithm from "./Algorithm";
import HireMe from "../Home/HireMe";

const TABS = [
  { id: "all", label: "All", icon: "fa-solid fa-border-all", Component: ALL },
  {
    id: "web",
    label: "Web Development",
    icon: "fa-solid fa-code",
    Component: WebDevelopment,
  },
  {
    id: "mobile",
    label: "Mobile App Development",
    icon: "fa-solid fa-mobile-screen-button",
    Component: MobileAppDevelopment,
  },
  {
    id: "game",
    label: "Game Development",
    icon: "fa-solid fa-gamepad",
    Component: GameDevelopment,
  },
  {
    id: "ds",
    label: "Data Structure",
    icon: "fa-solid fa-diagram-project",
    Component: DataStructure,
  },
  {
    id: "algorithm",
    label: "Algorithm",
    icon: "fa-solid fa-microchip",
    Component: Algorithm,
  },
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("all");

  const currentTab = TABS.find((tab) => tab.id === activeTab) || TABS[0];
  const ActiveComponent = currentTab.Component;

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-base-100 text-base-content">
      <Helmet>
        <title>Projects | Indrojit Mondal — AI &amp; Network Engineer</title>
        <meta
          name="description"
          content="Projects by Indrojit Mondal across web engineering, mobile apps, games, data structures, algorithms, and systems."
        />
        <link rel="canonical" href="https://indrojit.vercel.app/projects" />
      </Helmet>

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative border-b border-base-300/70 bg-projects">
        <div
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-secondary/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex w-11/12 max-w-7xl flex-col items-center gap-6 py-12 text-center md:flex-row md:justify-between md:py-16 md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">
              Portfolio Archive
            </p>
            <h1 className="mt-2 text-4xl font-black tracking-tight md:text-5xl">
              Existing{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 opacity-75 md:text-base">
              Selected builds spanning full-stack web systems, applications,
              interactive experiments, and algorithmic foundations.
            </p>
          </div>

          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-base-300 bg-base-100/90 p-3 shadow-md md:h-28 md:w-28">
            <img
              src={myProjectImage}
              alt="Indrojit Mondal projects emblem"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          STICKY CATEGORY FILTER BAR
      ====================================================== */}
      <div className="sticky top-[68px] z-40 border-b border-base-300/80 bg-base-100/90 backdrop-blur-md">
        <div className="mx-auto w-11/12 max-w-7xl py-3.5">
          <div
            className="flex flex-wrap items-center justify-center gap-2 md:justify-start"
            role="tablist"
            aria-label="Project categories"
          >
            {TABS.map(({ id, label, icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectTab(id)}
                  className={`btn btn-sm gap-2 rounded-full px-4 transition duration-200 ${
                    isActive
                      ? "btn-primary shadow-md shadow-primary/20"
                      : "btn-outline border-base-300 bg-base-100 hover:border-primary"
                  }`}
                >
                  <i className={`${icon} text-xs`} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================
          ACTIVE PROJECT LIST
      ====================================================== */}
      <section className="mx-auto w-11/12 max-w-7xl py-12 md:py-16">
        <ActiveComponent />
      </section>

      <HireMe />
    </div>
  );
};

export default Projects;