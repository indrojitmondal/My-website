import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import HireMe from "../Home/HireMe";

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "AI & Automation",
    "Networking & Security",
    "Web & Systems",
  ];

  const services = [
    {
      id: "ai-workflows",
      category: "AI & Automation",
      icon: "fa-solid fa-brain",
      title: "Applied AI & LLM Integration",
      tagline: "Practical intelligence embedded into real workflows",
      description:
        "Design and integrate retrieval-augmented pipelines, assistants, and automated triage tools that reduce manual effort while keeping outputs grounded and auditable.",
      deliverables: [
        "RAG & knowledge-base architecture",
        "Prompt & evaluation workflows",
        "API integration with existing apps",
      ],
      engagement: "Project or Advisory",
      accent: "from-primary/15 to-secondary/10",
    },
    {
      id: "network-design",
      category: "Networking & Security",
      icon: "fa-solid fa-network-wired",
      title: "Network Architecture & Troubleshooting",
      tagline: "Predictable routing, segmentation, and uptime",
      description:
        "Plan, audit, and diagnose IP addressing, VLANs, routing policies, DNS/DHCP behavior, and latency bottlenecks for campus, lab, or cloud-connected environments.",
      deliverables: [
        "Subnetting & topology blueprints",
        "Packet-level root-cause analysis",
        "Redundancy & failover reviews",
      ],
      engagement: "Audit or Build",
      accent: "from-secondary/15 to-accent/10",
    },
    {
      id: "security-hardening",
      category: "Networking & Security",
      icon: "fa-solid fa-shield-halved",
      title: "Perimeter & Access Hardening",
      tagline: "Defense-in-depth without slowing teams down",
      description:
        "Harden edge services, firewall rules, TLS/VPN access paths, and authentication boundaries to shrink exposure across internal tools and public endpoints.",
      deliverables: [
        "Firewall & least-privilege review",
        "Auth, token & CORS hygiene",
        "Incident readiness checklist",
      ],
      engagement: "Security Review",
      accent: "from-accent/15 to-primary/10",
    },
    {
      id: "fullstack-web",
      category: "Web & Systems",
      icon: "fa-solid fa-layer-group",
      title: "Full-Stack Web Applications",
      tagline: "Responsive interfaces backed by clean APIs",
      description:
        "Build maintainable React and Node.js applications with structured state, REST APIs, database modeling, and deployment-ready configuration.",
      deliverables: [
        "React & Tailwind/DaisyUI frontends",
        "Node.js / Express & MongoDB APIs",
        "Performance & mobile responsiveness",
      ],
      engagement: "End-to-End Build",
      accent: "from-primary/15 to-accent/10",
    },
    {
      id: "automation-ops",
      category: "AI & Automation",
      icon: "fa-solid fa-gears",
      title: "Workflow & Telemetry Automation",
      tagline: "Scripts, webhooks, and repeatable pipelines",
      description:
        "Automate repetitive reporting, log collection, health checks, and CI/CD steps so engineering teams catch regressions before users do.",
      deliverables: [
        "Scheduled jobs & webhook bridges",
        "Git-based deployment workflows",
        "Alerting & documentation",
      ],
      engagement: "Sprint Based",
      accent: "from-secondary/15 to-primary/10",
    },
    {
      id: "mentorship-ict",
      category: "Web & Systems",
      icon: "fa-solid fa-chalkboard-user",
      title: "Technical Training & Code Reviews",
      tagline: "Clear CS, networking, and coding guidance",
      description:
        "Structured walkthroughs, architecture reviews, and hands-on ICT/CS mentoring covering algorithms, web fundamentals, and practical system design.",
      deliverables: [
        "PR & architecture critiques",
        "Custom workshop outlines",
        "Problem-solving roadmaps",
      ],
      engagement: "Sessions or Retainer",
      accent: "from-accent/15 to-secondary/10",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Scope & Constraints",
      text: "Clarify goals, traffic profiles, security boundaries, and existing stack before writing code or changing configs.",
    },
    {
      step: "02",
      title: "Architecture Draft",
      text: "Map data flows, failure modes, and milestones so every trade-off is visible upfront.",
    },
    {
      step: "03",
      title: "Iterative Delivery",
      text: "Ship working increments with verification, edge-case testing, and clear commit history.",
    },
    {
      step: "04",
      title: "Handover & Docs",
      text: "Provide runbooks, environment notes, and clean handover so your team owns the system.",
    },
  ];

  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return services;
    return services.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const buildMailtoLink = (serviceTitle) => {
    const subject = encodeURIComponent(`Inquiry: ${serviceTitle}`);
    const body = encodeURIComponent(
      `Hi Indrojit,\n\nI would like to discuss "${serviceTitle}".\n\nProject summary:\nTimeline:\n`
    );
    return `mailto:indro.cse.bu@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen overflow-hidden bg-base-100 text-base-content">
      <Helmet>
        <title>Services | Indrojit Mondal — AI &amp; Network Engineer</title>
        <meta
          name="description"
          content="Services by Indrojit Mondal: Applied AI integration, computer networking, security hardening, full-stack web engineering, and technical mentoring."
        />
        <link rel="canonical" href="https://indrojit.vercel.app/services" />
      </Helmet>

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative">
        <div
          className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-secondary/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-11/12 max-w-7xl py-16 text-center md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">
            Capabilities
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
            Engineering{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Services
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 opacity-75">
            Practical support across applied AI workflows, network reliability,
            and full-stack web systems—built for clarity, maintainability, and
            real-world constraints.
          </p>

          {/* Filter Tabs */}
          <div
            className="mt-10 flex flex-wrap justify-center gap-2.5"
            role="tablist"
            aria-label="Service categories"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`btn btn-sm rounded-full px-5 transition duration-200 md:btn-md ${
                    isActive
                      ? "btn-primary shadow-md shadow-primary/25"
                      : "btn-outline border-base-300 hover:border-primary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          SERVICES GRID
      ====================================================== */}
      <section className="mx-auto w-11/12 max-w-7xl pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-3xl border border-base-300 bg-base-200/35 p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${service.accent} text-xl text-primary ring-1 ring-primary/15`}
                  >
                    <i className={service.icon} aria-hidden="true" />
                  </div>
                  <span className="badge badge-outline badge-sm border-base-300 py-3 font-medium opacity-80">
                    {service.engagement}
                  </span>
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  {service.category}
                </p>
                <h2 className="mt-1.5 text-2xl font-bold">{service.title}</h2>
                <p className="mt-1 text-sm font-medium opacity-60">
                  {service.tagline}
                </p>

                <p className="mt-4 text-sm leading-7 opacity-80">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-base-300/80 pt-5 text-sm">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <i
                        className="fa-solid fa-check mt-1 text-xs text-primary"
                        aria-hidden="true"
                      />
                      <span className="opacity-80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <a
                  href={buildMailtoLink(service.title)}
                  className="btn btn-outline btn-sm w-full rounded-xl border-base-300 transition group-hover:btn-primary md:btn-md"
                >
                  Request Scope
                  <i
                    className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          HOW WE WORK
      ====================================================== */}
      <section className="border-y border-base-300/70 bg-base-200/40 py-24">
        <div className="mx-auto w-11/12 max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              Process
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">
              How engagements run
            </h2>
            <p className="mx-auto mt-4 max-w-2xl opacity-65">
              A straightforward four-step workflow designed to keep scope,
              risk, and communication predictable.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map(({ step, title, text }) => (
              <div
                key={step}
                className="rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm"
              >
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-3xl font-black text-transparent">
                  {step}
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 opacity-70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA BANNER
      ====================================================== */}
      <section className="mx-auto w-11/12 max-w-7xl py-20">
        <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-r from-primary/15 via-secondary/10 to-accent/15 p-8 text-center md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Custom engagements
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Need a tailored setup or technical second opinion?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl opacity-75">
            Share your current architecture, bottleneck, or target outcome and
            we can map out a practical next step.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:indro.cse.bu@gmail.com?subject=Project%20Consultation"
              className="btn btn-primary rounded-xl px-7 shadow-lg shadow-primary/25"
            >
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              Start a Conversation
            </a>
            <a
              href="https://wa.me/8801966796110"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline rounded-xl px-7"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <HireMe />
    </div>
  );
};

export default Services;