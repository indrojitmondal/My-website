import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";

import indrojitImage from "../../images/Me/rsz_image1.jpg";
import professionalCoder from "../../icon/Layer_1.png";
import reactImage from "../../icon/reactjs.png";
import realLifeImage from "../../images/1713456677748.jpeg";
import leetCodeImage from "../../images/leetcode.png";
import codeforcesImage from "../../images/codeforces.png";
import uvaImage from "../../images/uvaonline.jpeg";

import Skills from "./Skills";
import HireMe from "../Home/HireMe";

const About = () => {
  const [age, setAge] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const skillsSectionRef = useRef(null);

  useEffect(() => {
    const today = new Date();
    const dob = new Date(1996, 9, 5);

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge(`${years} years ${months} months ${days} days`);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (skillsSectionRef.current) {
      observer.observe(skillsSectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("indro.cse.bu@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const interests = [
    [
      "🤖",
      "AI & Machine Learning",
      "Building intelligent models, LLM workflows, and automated systems.",
    ],
    [
      "📡",
      "Computer Networking",
      "Routing, switching, TCP/IP protocols, and resilient infrastructure.",
    ],
    [
      "🔐",
      "Network Security",
      "Designing secure architectures and protecting connected systems.",
    ],
    [
      "💻",
      "Web Development",
      "Modern, fast, and responsive full-stack web applications.",
    ],
    [
      "⚙️",
      "Software Engineering",
      "Scalable, maintainable software for real-world challenges.",
    ],
    [
      "☁️",
      "Cloud & DevOps",
      "Deployment pipelines, automation, and reliable server operations.",
    ],
    [
      "🌐",
      "IoT & Embedded",
      "Smart connected devices and real-time network telemetry.",
    ],
    [
      "🧪",
      "QA & System Testing",
      "Ensuring reliability through rigorous testing and validation.",
    ],
  ];

  const stats = [
    ["400+", "Problems Solved", "fa-solid fa-code"],
    ["CSE", "Graduate", "fa-solid fa-graduation-cap"],
    ["AI & Net", "Engineering", "fa-solid fa-network-wired"],
    [age ? age.split(" ")[0] : "...", "Years Old", "fa-solid fa-user"],
  ];

  const education = [
    {
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "University of Barishal",
      badge: "Degree",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Paikgacha Govt College, Khulna",
      badge: "College",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Lakshmikhola Collegiate School, Khulna",
      badge: "School",
    },
  ];

  const codingProfiles = [
    {
      image: leetCodeImage,
      title: "LeetCode",
      description: "Algorithms & Data Structures",
      link: "https://leetcode.com/u/user6457sK/",
    },
    {
      image: codeforcesImage,
      title: "Codeforces",
      description: "Competitive Programming",
      link: "https://codeforces.com/profile/Zerotoinfinity",
    },
    {
      image: uvaImage,
      title: "UVA Online Judge",
      description: "Programming Problem Solving",
      link: "https://uhunt.onlinejudge.org/id/774977",
    },
  ];

  const skills = [
    ["HTML / CSS", 90],
    ["ReactJS", 85],
    ["JavaScript", 80],
    ["NodeJS", 70],
    ["Problem Solving", 70],
    ["Responsive Design", 85],
    ["Git", 75],
    ["AI Adaptation", 70],
  ];

  const socials = [
    [
      "https://mail.google.com/mail/u/0/?view=cm&fs=1&to=indro.cse.bu@gmail.com",
      "fa-solid fa-envelope",
      "Email",
    ],
    ["https://github.com/indrojitmondal", "fa-brands fa-github", "GitHub"],
    [
      "https://www.linkedin.com/in/indrojit-mondal-8a36b315a/",
      "fa-brands fa-linkedin",
      "LinkedIn",
    ],
    [
      "https://www.youtube.com/@indrojitmondal8996",
      "fa-brands fa-youtube",
      "YouTube",
    ],
    [
      "https://www.facebook.com/indrojitmondal001",
      "fa-brands fa-facebook",
      "Facebook",
    ],
    ["https://meet.google.com/vzp-rcgn-mhe", "fas fa-video", "Google Meet"],
    ["https://wa.me/8801966796110", "fa-brands fa-whatsapp", "WhatsApp"],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-base-100 text-base-content">
      <Helmet>
        <title>About | Indrojit Mondal — AI &amp; Network Engineer</title>
        <meta
          name="description"
          content="Indrojit Mondal — AI Engineer, Network Engineer, and Computer Science graduate from the University of Barishal."
        />
        <meta
          name="keywords"
          content="Indrojit Mondal, AI Engineer, Network Engineer, Machine Learning, Computer Networking, React Developer, Bangladesh"
        />
        <meta name="author" content="Indrojit Mondal" />
        <link rel="canonical" href="https://indrojit.vercel.app/about" />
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
          className="pointer-events-none absolute -right-24 top-28 h-96 w-96 rounded-full bg-secondary/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-11/12 max-w-7xl py-16 md:py-24 lg:py-28">
          <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">
                Hello, I&apos;m
              </p>

              <h1 className="mt-3 text-5xl font-black leading-[1.03] tracking-tight md:text-7xl">
                Indrojit{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Mondal
                </span>
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xl font-bold md:text-2xl">
                <span>AI Engineer</span>
                <span className="text-primary">•</span>
                <span>Network Engineer</span>
              </div>

              <p className="mt-7 max-w-2xl text-lg leading-8 opacity-75">
                A Computer Science graduate specializing in AI Engineering and
                Network Engineering, dedicated to building intelligent systems,
                resilient network infrastructures, and scalable solutions for
                real-world challenges.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://docs.google.com/document/d/1hqWNarSvcF79h_sEN9XZyhvHr8jmTnX9z1vCtVR523A/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary rounded-xl px-7 shadow-lg shadow-primary/25 transition duration-300 hover:-translate-y-1"
                >
                  <i className="fa-solid fa-file-lines" aria-hidden="true" />
                  View Resume
                </a>

                <a
                  href="https://docs.google.com/document/d/18BPN4SbpqSpByy9FXLHJ5_IaZi3icNlqP3pkmSeOfjI/edit?tab=t.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline rounded-xl px-7 transition duration-300 hover:-translate-y-1"
                >
                  <i className="fa-solid fa-download" aria-hidden="true" />
                  View CV
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-ghost rounded-xl border border-base-300 px-5 transition duration-300 hover:-translate-y-1 hover:border-primary"
                >
                  <i
                    className={
                      copiedEmail
                        ? "fa-solid fa-check text-emerald-500"
                        : "fa-regular fa-copy"
                    }
                    aria-hidden="true"
                  />
                  {copiedEmail ? "Email Copied" : "Copy Email"}
                </button>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                {socials.map(([href, icon, title]) => (
                  <a
                    key={title}
                    href={href}
                    title={title}
                    aria-label={title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-base-300 bg-base-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-content hover:shadow-lg"
                  >
                    <i className={`${icon} text-lg`} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Clean Hero Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div
                  className="absolute inset-0 scale-75 rounded-full bg-gradient-to-tr from-primary/35 to-secondary/35 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="absolute -inset-6 animate-[spin_22s_linear_infinite] rounded-full border border-dashed border-primary/40"
                  aria-hidden="true"
                />
                <div
                  className="absolute -inset-3 rounded-full border border-secondary/30"
                  aria-hidden="true"
                />

                <div className="relative rounded-full border-[10px] border-base-100 bg-base-100 p-1 shadow-2xl shadow-primary/20">
                  <img
                    src={indrojitImage}
                    alt="Indrojit Mondal"
                    className="h-72 w-72 rounded-full object-cover md:h-96 md:w-96"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ====================================================== */}
      <section className="relative z-10 mx-auto w-11/12 max-w-7xl">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map(([value, label, icon]) => (
            <div
              key={label}
              className="group rounded-2xl border border-base-300 bg-base-100/90 p-5 shadow-lg backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl md:p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-secondary/15 text-primary">
                  <i className={icon} aria-hidden="true" />
                </div>
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-2xl font-black text-transparent md:text-3xl">
                  {value}
                </span>
              </div>
              <p className="mt-4 text-sm font-medium opacity-65">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          ABOUT ME & EDUCATION
      ====================================================== */}
      <section className="mx-auto w-11/12 max-w-7xl py-24">
        <div className="mb-14 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Get to know me
          </p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">About Me</h2>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-secondary" />
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-3xl border border-base-300 bg-base-200/40 p-7 shadow-sm md:p-9 lg:col-span-2">
            <div className="relative">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-xl text-primary">
                  <i className="fa-solid fa-user-tie" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Who I Am</h3>
                  <p className="text-sm opacity-55">
                    Engineering intelligence &amp; resilient connectivity
                  </p>
                </div>
              </div>

              <p className="leading-8 opacity-80">
                I am{" "}
                <span className="font-semibold text-primary">
                  Indrojit Mondal
                </span>
                , an{" "}
                <span className="font-semibold text-primary">AI Engineer</span>{" "}
                and{" "}
                <span className="font-semibold text-primary">
                  Network Engineer
                </span>{" "}
                passionate about designing intelligent systems and dependable
                network infrastructures. I earned my Bachelor&apos;s degree in{" "}
                <span className="font-semibold text-primary">
                  Computer Science and Engineering (CSE)
                </span>{" "}
                from the{" "}
                <a
                  target="_blank"
                  href="https://bu.ac.bd/"
                  className="font-semibold text-primary hover:underline"
                  rel="noopener noreferrer"
                >
                  University of Barishal
                </a>
                , building a strong foundation in algorithms, computer networks,
                and system architecture.
              </p>

              <p className="mt-5 leading-8 opacity-80">
                My work bridges{" "}
                <span className="font-semibold text-primary">
                  applied artificial intelligence, network engineering, and
                  modern full-stack development
                </span>
                . Backed by hands-on experience in ReactJS, NodeJS, and network
                protocols—alongside 400+ solved problems in algorithms and data
                structures—I focus on building smart, automated, and secure
                solutions for real-world challenges.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {[
                  [professionalCoder, "AI & Automation"],
                  [reactImage, "Full-Stack Systems"],
                  [realLifeImage, "Network & Real-World Solutions"],
                ].map(([image, title]) => (
                  <div
                    key={title}
                    className="group rounded-2xl border border-base-300 bg-base-100 p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                  >
                    <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl bg-base-200">
                      <img
                        src={image}
                        title={title}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 text-center text-sm font-semibold">
                      {title}
                    </p>
                  </div>
                ))}
              </div>

              {/* Education Strip */}
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {education.map(({ degree, institution, badge }) => (
                  <div
                    key={degree}
                    className="rounded-2xl border border-base-300 bg-base-100/90 p-4"
                  >
                    <span className="badge badge-primary badge-outline badge-sm">
                      {badge}
                    </span>
                    <p className="mt-2 text-sm font-bold leading-snug">
                      {degree}
                    </p>
                    <p className="mt-1 text-xs opacity-60">{institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="flex flex-col justify-between rounded-3xl border border-base-300 bg-base-200/40 p-7 shadow-sm md:p-9">
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
                  <i className="fa-solid fa-circle-info" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Quick Info</h3>
                  <p className="text-sm opacity-55">Personal details</p>
                </div>
              </div>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <span className="text-xl" aria-hidden="true">
                    👤
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider opacity-45">
                      Age
                    </p>
                    <p className="mt-1 font-semibold">
                      {age || "Calculating..."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-xl" aria-hidden="true">
                    📍
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider opacity-45">
                      Home
                    </p>
                    <a
                      href="https://maps.app.goo.gl/SoqjTH11UWKLgeRc6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-semibold hover:text-primary hover:underline"
                    >
                      Paikgacha, Khulna, Bangladesh
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-xl" aria-hidden="true">
                    📧
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider opacity-45">
                      Email
                    </p>
                    <p className="mt-1 break-all font-semibold">
                      indro.cse.bu@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-xl" aria-hidden="true">
                    💼
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider opacity-45">
                      Profession
                    </p>
                    <p className="mt-1 font-semibold">
                      AI &amp; Network Engineer
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/15 to-secondary/10 p-5">
              <p className="text-sm leading-6 opacity-80">
                <span className="font-bold text-primary">My goal:</span> To
                combine intelligent AI systems with resilient network
                infrastructure to solve impactful, real-world problems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WORKING INTERESTS
      ====================================================== */}
      <section className="relative bg-base-200/40 py-24">
        <div className="relative mx-auto w-11/12 max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              What I love
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Working Interests
            </h2>
            <p className="mx-auto mt-4 max-w-2xl opacity-65">
              Core domains in artificial intelligence, computer networking, and
              software engineering that I build and explore.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {interests.map(([icon, title, description]) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-3xl transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                  {icon}
                </div>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 opacity-65">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CODING JOURNEY
      ====================================================== */}
      <section className="mx-auto w-11/12 max-w-7xl py-24">
        <div className="mb-14 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            Problem Solving
          </p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Coding Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl opacity-65">
            I continuously practice algorithms, data structures, and
            competitive programming.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {codingProfiles.map(({ image, title, description, link }) => (
            <a
              key={title}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-3xl border border-base-300 bg-base-200/40 p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-secondary opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-base-100 shadow-sm">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="h-14 w-14 object-contain transition duration-300 group-hover:scale-110"
                />
              </div>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm opacity-65">{description}</p>
              <div className="mt-5 text-sm font-bold text-primary">
                Visit Profile{" "}
                <i
                  className="fa-solid fa-arrow-up-right-from-square ml-1"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* =====================================================
          SKILLS
      ====================================================== */}
      <section
        ref={skillsSectionRef}
        className="relative bg-base-200/40 py-24"
      >
        <div className="relative mx-auto w-11/12 max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
              My capabilities
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Technical Skills
            </h2>
          </div>

          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {skills.map(([name, value]) => (
              <div
                key={name}
                className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">{name}</h3>
                  <span className="font-black text-primary">{value}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-base-300">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-out"
                    style={{ width: skillsVisible ? `${value}%` : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Existing detailed Skills component */}
      <section className="mx-auto w-11/12 max-w-7xl py-20">
        <Skills />
      </section>

      {/* =====================================================
          FINAL CTA
      ====================================================== */}
      <section className="mx-auto w-11/12 max-w-7xl pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-r from-primary/15 via-secondary/10 to-accent/15 p-8 text-center md:p-12">
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Let&apos;s build something
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              Have an idea? Let&apos;s turn it into reality.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl opacity-70">
              I&apos;m always interested in learning, collaborating, and
              creating meaningful AI, networking, and software solutions.
            </p>
          </div>
        </div>
      </section>

      <HireMe />
    </div>
  );
};

export default About;