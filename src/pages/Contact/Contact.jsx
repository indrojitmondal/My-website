import React, { useState } from "react";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "AI & Automation",
    message: "",
  });

  const topics = [
    "AI & Automation",
    "Network Architecture",
    "Security Review",
    "Full-Stack Web",
    "Mentorship / ICT",
    "General Inquiry",
  ];

  const channels = [
    {
      label: "Email",
      value: "indro.cse.bu@gmail.com",
      hint: "Best for scopes, specs, and detailed inquiries",
      icon: "fa-solid fa-envelope",
      href: "mailto:indro.cse.bu@gmail.com",
      external: false,
    },
    {
      label: "WhatsApp",
      value: "+880 1966-796110",
      hint: "Fast coordination and scheduling",
      icon: "fa-brands fa-whatsapp",
      href: "https://wa.me/8801966796110",
      external: true,
    },
    {
      label: "Google Meet",
      value: "Live Walkthrough",
      hint: "Architecture reviews and discovery calls",
      icon: "fa-solid fa-video",
      href: "https://meet.google.com/vzp-rcgn-mhe",
      external: true,
    },
  ];

  const socials = [
    {
      name: "GitHub",
      icon: "fa-brands fa-github",
      href: "https://github.com/indrojitmondal",
    },
    {
      name: "LinkedIn",
      icon: "fa-brands fa-linkedin",
      href: "https://www.linkedin.com/in/indrojit-mondal-8a36b315a/",
    },
    {
      name: "YouTube",
      icon: "fa-brands fa-youtube",
      href: "https://www.youtube.com/@indrojitmondal8996",
    },
    {
      name: "Facebook",
      icon: "fa-brands fa-facebook",
      href: "https://www.facebook.com/indrojitmondal001",
    },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("indro.cse.bu@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${formData.topic}] Inquiry from ${formData.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}`
    );

    setSubmitted(true);
    window.location.href = `mailto:indro.cse.bu@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen overflow-hidden bg-base-100 text-base-content">
      <Helmet>
        <title>Contact | Indrojit Mondal — AI &amp; Network Engineer</title>
        <meta
          name="description"
          content="Get in touch with Indrojit Mondal for AI engineering, network architecture, security reviews, full-stack systems, and technical mentoring."
        />
        <link rel="canonical" href="https://indrojit.vercel.app/contact" />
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
            Get in touch
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
            Start a{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Conversation
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 opacity-75">
            Have an AI workflow to ship, a network bottleneck to diagnose, or a
            system to build? Send a brief note with your goals and timeline.
          </p>
        </div>
      </section>

      {/* =====================================================
          MAIN GRID: CHANNELS + FORM
      ====================================================== */}
      <section className="mx-auto w-11/12 max-w-7xl pb-24">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          {/* Left column: Channels & Location */}
          <div className="space-y-6">
            <div className="space-y-4">
              {channels.map(({ label, value, hint, icon, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-start gap-4 rounded-3xl border border-base-300 bg-base-200/40 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-lg text-primary">
                    <i className={icon} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      {label}
                    </p>
                    <p className="mt-1 break-all text-lg font-bold">{value}</p>
                    <p className="mt-1 text-sm opacity-65">{hint}</p>
                  </div>
                  <i
                    className="fa-solid fa-arrow-up-right-from-square mt-1 text-xs opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            {/* Copy Email & Socials */}
            <div className="rounded-3xl border border-base-300 bg-base-200/40 p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">Direct Address</h2>
                  <p className="text-sm opacity-65">indro.cse.bu@gmail.com</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-outline btn-sm rounded-xl border-base-300 hover:border-primary"
                >
                  <i
                    className={
                      copiedEmail
                        ? "fa-solid fa-check text-emerald-500"
                        : "fa-regular fa-copy"
                    }
                    aria-hidden="true"
                  />
                  {copiedEmail ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="mt-6 border-t border-base-300/80 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-55">
                  Profiles
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {socials.map(({ name, icon, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={name}
                      aria-label={name}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-base-300 bg-base-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-content"
                    >
                      <i className={`${icon} text-lg`} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="rounded-3xl border border-base-300 bg-base-200/40 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                  <i className="fa-solid fa-location-dot" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold">Paikgacha, Khulna</h2>
                  <p className="text-xs opacity-60">
                    Bangladesh • UTC+6 (BST)
                  </p>
                </div>
              </div>
              <a
                href="https://maps.app.goo.gl/SoqjTH11UWKLgeRc6"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm mt-4 w-full justify-between rounded-xl border border-base-300 bg-base-100"
              >
                <span>Open in Google Maps</span>
                <i
                  className="fa-solid fa-arrow-up-right-from-square text-xs"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right column: Inquiry Form */}
          <div className="rounded-3xl border border-base-300 bg-base-200/35 p-7 shadow-sm md:p-10">
            <h2 className="text-2xl font-bold">Send a Message</h2>
            <p className="mt-1.5 text-sm opacity-65">
              Submitting opens your mail client pre-filled with your details so
              nothing gets lost.
            </p>

            {submitted && (
              <div
                role="status"
                className="alert alert-success mt-6 rounded-2xl text-sm"
              >
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                <span>
                  Draft prepared. If your mail client did not open, email{" "}
                  <strong className="underline">indro.cse.bu@gmail.com</strong>{" "}
                  directly.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="form-control">
                  <label htmlFor="contact-name" className="label">
                    <span className="label-text font-semibold">Your Name</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="input input-bordered w-full rounded-xl bg-base-100"
                  />
                </div>

                <div className="form-control">
                  <label htmlFor="contact-email" className="label">
                    <span className="label-text font-semibold">Email Address</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className="input input-bordered w-full rounded-xl bg-base-100"
                  />
                </div>
              </div>

              <div className="form-control">
                <span className="label">
                  <span className="label-text font-semibold">Topic</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => {
                    const selected = formData.topic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, topic }))
                        }
                        className={`btn btn-xs rounded-full px-3.5 md:btn-sm ${
                          selected
                            ? "btn-primary"
                            : "btn-outline border-base-300 bg-base-100"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-control">
                <label htmlFor="contact-message" className="label">
                  <span className="label-text font-semibold">
                    Project Details
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share context, current stack or topology, expected deliverables, and target timeline..."
                  className="textarea textarea-bordered w-full rounded-2xl bg-base-100 leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full rounded-xl shadow-lg shadow-primary/25 transition duration-300 hover:-translate-y-0.5"
              >
                <i className="fa-regular fa-paper-plane" aria-hidden="true" />
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;