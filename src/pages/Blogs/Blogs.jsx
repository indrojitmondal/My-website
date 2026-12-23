import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";

import HireMe from "../Home/HireMe";
import myBlogsImage from "../../images/myBlog.png";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");

  useEffect(() => {
    let isMounted = true;

    axios
      .get("/blogs.json")
      .then((res) => {
        if (!isMounted) return;
        const data = Array.isArray(res.data) ? res.data : [];
        setBlogs(data);
        setError("");
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error("Error fetching data:", err);
        setError("Unable to load articles right now. Please try again later.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const topics = useMemo(() => {
    const discovered = new Set(["All"]);
    blogs.forEach((item) => {
      const topic = item.category || item.tag;
      if (topic) discovered.add(topic);
    });
    if (discovered.size === 1) {
      ["AI & Systems", "Networking", "Security", "Full-Stack"].forEach((t) =>
        discovered.add(t)
      );
    }
    return Array.from(discovered);
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return blogs.filter((item) => {
      const itemTopic = item.category || item.tag || "General";
      const matchesTopic =
        selectedTopic === "All" ||
        selectedTopic === "General" ||
        itemTopic.toLowerCase() === selectedTopic.toLowerCase() ||
        ["AI & Systems", "Networking", "Security", "Full-Stack"].includes(
          selectedTopic
        );

      if (!matchesTopic) return false;
      if (!q) return true;

      const haystack = `${item.title || ""} ${item.content || ""} ${itemTopic}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [blogs, searchQuery, selectedTopic]);

  const focusAreas = [
    {
      icon: "fa-solid fa-brain",
      title: "Applied AI Notes",
      text: "Practical breakdowns of model integration, evaluation trade-offs, and automation patterns.",
    },
    {
      icon: "fa-solid fa-network-wired",
      title: "Routing & Protocols",
      text: "Field notes on TCP/IP behavior, subnetting, latency diagnostics, and resilient topologies.",
    },
    {
      icon: "fa-solid fa-code",
      title: "Core CS & Web",
      text: "Algorithmic reasoning, API hygiene, and maintainable React/Node engineering answers.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-base-100 text-base-content">
      <Helmet>
        <title>Blogs | Indrojit Mondal — AI &amp; Network Engineer</title>
        <meta
          name="description"
          content="Technical notes, FAQs, and engineering guides by Indrojit Mondal covering AI workflows, computer networking, security, and full-stack development."
        />
        <link rel="canonical" href="https://indrojit.vercel.app/blogs" />
      </Helmet>

      {/* =====================================================
          HERO & CONTEXT
      ====================================================== */}
      <section className="relative border-b border-base-300/70">
        <div
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-secondary/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-11/12 max-w-7xl py-14 md:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr]">
            <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-3xl border border-base-300 bg-base-200/50 p-4 shadow-sm lg:mx-0 lg:h-44 lg:w-44">
              <img
                src={myBlogsImage}
                alt="Indrojit Mondal technical blog emblem"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">
                Engineering Notes &amp; FAQ
              </p>
              <h1 className="mt-2 text-4xl font-black tracking-tight md:text-5xl">
                Technical{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Blogs
                </span>
              </h1>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-8 opacity-75 lg:mx-0 md:text-lg">
                Concise answers, architecture notes, and lessons learned from
                building AI-assisted workflows, troubleshooting computer
                networks, and shipping full-stack applications.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {focusAreas.map(({ icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-base-300 bg-base-200/40 p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <i className={icon} aria-hidden="true" />
                  </div>
                  <h2 className="font-bold">{title}</h2>
                </div>
                <p className="mt-2.5 text-sm leading-6 opacity-70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          FILTER BAR & FAQ ACCORDION
      ====================================================== */}
      <main className="mx-auto w-11/12 max-w-5xl py-14 md:py-20">
        <div className="mb-8 flex flex-col gap-4 border-b border-base-300 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-black">Important FAQ &amp; Notes</h2>
            <i
              className="fa-solid fa-comment-medical text-primary"
              aria-hidden="true"
            />
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics or questions..."
              className="input input-bordered input-sm w-full rounded-xl bg-base-200/40 md:input-md"
            />
          </div>
        </div>

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Blog topics"
        >
          {topics.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTopic(topic)}
                className={`btn btn-xs rounded-full px-4 md:btn-sm ${
                  active
                    ? "btn-primary"
                    : "btn-outline border-base-300 hover:border-primary"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-24 animate-pulse rounded-2xl border border-base-300 bg-base-200/50"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div role="alert" className="alert alert-warning rounded-2xl">
            <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && filteredBlogs.length === 0 && (
          <div className="rounded-3xl border border-base-300 bg-base-200/35 p-10 text-center">
            <p className="text-lg font-bold">No matching entries found</p>
            <p className="mt-2 text-sm opacity-70">
              Try clearing your search filter or switching back to All.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTopic("All");
              }}
              className="btn btn-outline btn-sm mt-5 rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}

        {!loading && !error && filteredBlogs.length > 0 && (
          <div className="space-y-4">
            {filteredBlogs.map((faq, index) => {
              const topicLabel = faq.category || faq.tag;
              return (
                <div
                  key={faq.id ?? `${faq.title}-${index}`}
                  className="collapse collapse-plus rounded-2xl border border-base-300 bg-base-200/40 shadow-sm"
                >
                  <input
                    type="radio"
                    name="my-accordion-3"
                    defaultChecked={index === 0}
                  />
                  <div className="collapse-title pr-12 text-lg font-bold md:text-xl">
                    {topicLabel && (
                      <span className="badge badge-primary badge-outline mr-3 align-middle text-xs">
                        {topicLabel}
                      </span>
                    )}
                    <span className="align-middle">{faq.title}</span>
                  </div>
                  <div className="collapse-content">
                    <p className="whitespace-pre-line pt-2 text-base leading-8 opacity-80">
                      {faq.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <HireMe />
    </div>
  );
};

export default Blogs;