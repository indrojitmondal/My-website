import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

import Banner from "./Banner";
import TechnologiesIWorkWith from "./TechnologiesIworkWith";
import WhatIWorkOn from "./WhatIWorkOn";
import MyRecentProjects from "./MyRecentProjects";
import HireMe from "./HireMe";
import Sliders from "./Sliders";
import Loader from "./Loader";

const Home = () => {
  const [loading, setLoading] = useState(() => {
    return !sessionStorage.getItem("portfolioVisited");
  });

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("portfolioVisited", "true");
    }, 1500);

    return () => clearTimeout(timer);
  }, [loading]);

  const pillars = [
    {
      icon: "fa-solid fa-brain",
      title: "AI Engineering",
      description:
        "Designing practical machine learning pipelines, LLM integrations, and automated intelligent workflows.",
      badge: "Applied AI",
    },
    {
      icon: "fa-solid fa-network-wired",
      title: "Network Engineering",
      description:
        "Architecting resilient TCP/IP infrastructures, routing policies, and secure low-latency connectivity.",
      badge: "Infrastructure",
    },
    {
      icon: "fa-solid fa-layer-group",
      title: "Full-Stack Systems",
      description:
        "Building responsive React frontends backed by scalable Node.js APIs and clean database architectures.",
      badge: "MERN & Web",
    },
  ];

  if (loading) {
    return <Loader />;
  }

  return (
    <main className="min-h-screen overflow-hidden bg-base-100 text-base-content">
      <Helmet>
        <title>Indrojit Mondal | AI Engineer &amp; Network Engineer</title>
        <meta
          name="description"
          content="Portfolio of Indrojit Mondal — AI Engineer, Network Engineer, and Computer Science graduate specializing in intelligent systems, resilient networks, and full-stack development."
        />
        <meta
          name="keywords"
          content="Indrojit Mondal, AI Engineer, Network Engineer, Machine Learning, Computer Networking, Full-Stack Developer, Bangladesh"
        />
        <meta name="author" content="Indrojit Mondal" />
        <meta
          property="og:title"
          content="Indrojit Mondal | AI Engineer & Network Engineer"
        />
        <meta
          property="og:description"
          content="Building intelligent systems, resilient network infrastructures, and scalable web applications."
        />
        <link rel="canonical" href="https://indrojit.vercel.app/" />
      </Helmet>

      {/* Hero Banner */}
      <Banner />

      {/* Core Engineering Pillars */}
      <section className="relative z-10 mx-auto w-11/12 max-w-7xl py-16 md:py-20">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">
              Core Focus
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
              Engineering Across Intelligence &amp; Connectivity
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/about"
              className="btn btn-outline btn-sm rounded-xl border-base-300 hover:border-primary md:btn-md"
            >
              About Me
            </Link>
            <Link
              to="/services"
              className="btn btn-primary btn-sm rounded-xl shadow-md shadow-primary/20 md:btn-md"
            >
              Explore Services
              <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon, title, description, badge }) => (
            <div
              key={title}
              className="group rounded-3xl border border-base-300 bg-base-200/40 p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-secondary/15 text-xl text-primary transition duration-300 group-hover:scale-110">
                  <i className={icon} aria-hidden="true" />
                </div>
                <span className="badge badge-outline badge-sm border-base-300 font-semibold opacity-75">
                  {badge}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-2.5 text-sm leading-7 opacity-70">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Optional Sections (kept ready to uncomment anytime) */}
      {/* <Sliders /> */}
      {/* <TechnologiesIWorkWith /> */}

      {/* What I Work On */}
      <WhatIWorkOn />

      {/* Recent Projects */}
      <MyRecentProjects />

      {/* Hire Me CTA */}
      <HireMe />
    </main>
  );
};

export default Home;