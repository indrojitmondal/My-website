import React, { useEffect, useState } from "react";
import indrojitImage from "../../images/Me/rsz_image1.jpg";
import professionalCoder from "../../icon/Layer_1.png";
import reactImage from "../../icon/reactjs.png";
import realLifeImage from "../../images/1713456677748.jpeg";
import leetCodeImage from "../../images/leetcode.png";
import codeforcesImage from "../../images/codeforces.png";
import uvaImage from "../../images/uvaonline.jpeg";
import HireMe from "../Home/HireMe";
import { Helmet } from "react-helmet-async";
import Skills from "./Skills";

const About = () => {
  const [age, setAge] = useState("");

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

  const interests = [
    ["💻", "Web Development", "Modern, fast and responsive web applications."],
    ["⚙️", "Software Development", "Practical software for real-world problems."],
    ["📱", "Mobile Development", "Exploring useful mobile experiences."],
    ["🧪", "QA & Testing", "Reliable software through quality and testing."],
    ["☁️", "DevOps", "Deployment, automation and development workflows."],
    ["🔐", "Cybersecurity", "Learning secure systems and network protection."],
    ["🤖", "Machine Learning", "Exploring intelligent and AI-powered systems."],
    ["🌐", "IoT & Embedded", "Connected devices and embedded technologies."],
  ];

  const stats = [
    ["400+", "Problems Solved", "fa-solid fa-code"],
    ["CSE", "Graduate", "fa-solid fa-graduation-cap"],
    ["MERN", "Development", "fa-solid fa-layer-group"],
    [age ? age.split(" ")[0] : "...", "Years Old", "fa-solid fa-user"],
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

  return (
    <div className="min-h-screen overflow-hidden">
      <Helmet>
        <title>Indrojit Mondal | Software Engineer | Entrepreneur</title>
        <meta
          name="description"
          content="Indrojit Mondal — Software Engineer, Programmer and Entrepreneur."
        />
        <meta
          name="keywords"
          content="Indrojit Mondal, Software Engineer, React Developer, MERN Developer, Programmer Bangladesh"
        />
        <meta name="author" content="Indrojit Mondal" />
        <link rel="canonical" href="https://indrojit.vercel.app/about" />
      </Helmet>

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative">
        {/* Decorative background */}
        <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-32 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-3xl" />

        <div className="relative mx-auto w-11/12 max-w-7xl py-16 md:py-24 lg:py-28">
          <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_.85fr]">
            {/* Hero content */}
            <div>
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-base-100/70 px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                </span>
                Available for opportunities
              </div>

              <p className="font-bold uppercase tracking-[0.35em] text-primary">
                Hello, I&apos;m
              </p>

              <h1 className="mt-3 text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
                Indrojit{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Mondal
                </span>
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xl font-bold md:text-2xl">
                <span>Software Engineer</span>
                <span className="text-primary">•</span>
                <span>Entrepreneur</span>
              </div>

              <p className="mt-7 max-w-2xl text-lg leading-8 opacity-70">
                A passionate programmer and Computer Science graduate focused
                on building useful software, solving real-world problems and
                continuously learning modern technologies.
              </p>

              {/* CTA */}
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://docs.google.com/document/d/1hqWNarSvcF79h_sEN9XZyhvHr8jmTnX9z1vCtVR523A/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary rounded-xl px-7 shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <i className="fa-solid fa-file-lines" />
                  View Resume
                </a>

                <a
                  href="https://docs.google.com/document/d/18BPN4SbpqSpByy9FXLHJ5_IaZi3icNlqP3pkmSeOfjI/edit?tab=t.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline rounded-xl px-7 transition duration-300 hover:-translate-y-1"
                >
                  <i className="fa-solid fa-download" />
                  View CV
                </a>
              </div>

              {/* Social */}
              <div className="mt-9 flex flex-wrap gap-3">
                {[
                  [
                    "https://mail.google.com/mail/u/0/?view=cm&fs=1&to=indro.cse.bu@gmail.com",
                    "fa-solid fa-envelope",
                    "Email",
                  ],
                  [
                    "https://github.com/indrojitmondal",
                    "fa-brands fa-github",
                    "GitHub",
                  ],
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
                  [
                    "https://meet.google.com/vzp-rcgn-mhe",
                    "fas fa-video",
                    "Google Meet",
                  ],
                  [
                    "https://wa.me/8801966796110",
                    "fa-brands fa-whatsapp",
                    "WhatsApp",
                  ],
                ].map(([href, icon, title]) => (
                  <a
                    key={title}
                    href={href}
                    title={title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-base-300 bg-base-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary hover:shadow-lg"
                  >
                    <i className={`${icon} text-lg`} />
                  </a>
                ))}
              </div>
            </div>

            {/* Hero image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute inset-0 scale-75 rounded-full bg-primary/30 blur-3xl" />

                <div className="absolute -inset-6 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-primary/40" />

                <div className="absolute -inset-3 rounded-full border border-secondary/30" />

                <div className="relative rounded-full border-[10px] border-base-100 bg-base-100 p-1 shadow-2xl shadow-primary/20">
                  <img
                    src={indrojitImage}
                    alt="Indrojit Mondal"
                    className="h-72 w-72 rounded-full object-cover md:h-96 md:w-96"
                  />
                </div>

                {/* Floating cards */}
                <div className="absolute -bottom-6 -left-7 rounded-2xl border border-base-300 bg-base-100/90 p-4 shadow-xl backdrop-blur">
                  <p className="text-xs opacity-50">Based in</p>
                  <p className="mt-1 font-bold">📍 Bangladesh</p>
                </div>

                <div className="absolute -right-7 -top-5 rounded-2xl border border-base-300 bg-base-100/90 p-4 shadow-xl backdrop-blur">
                  <div className="text-2xl">👨‍💻</div>
                  <p className="mt-1 text-xs font-bold">Developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ====================================================== */}
      <section className="relative z-10 mx-auto -mt-2 w-11/12 max-w-7xl">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map(([value, label, icon]) => (
            <div
              key={label}
              className="group rounded-2xl border border-base-300 bg-base-100 p-5 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl md:p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <i className={icon} />
                </div>
                <span className="text-2xl font-black text-primary md:text-3xl">
                  {value}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium opacity-60">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          ABOUT ME
      ====================================================== */}
      <section className="mx-auto w-11/12 max-w-7xl py-24">
        <div className="mb-14 text-center">
          <p className="font-bold uppercase tracking-[0.3em] text-primary">
            Get to know me
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            About Me
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-secondary" />
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {/* Main card */}
          <div className="relative overflow-hidden rounded-3xl border border-base-300 bg-base-200/30 p-7 shadow-sm md:p-9 lg:col-span-2">
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />

            <div className="relative">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-xl text-primary">
                  <i className="fa-solid fa-user-tie" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold">Who I Am</h3>
                  <p className="text-sm opacity-50">A little about my journey</p>
                </div>
              </div>

              <p className="text-justify leading-8 opacity-70">
                This{" "}
                <span className="font-semibold text-primary">
                  is Indrojit Mondal
                </span>
                , a passionate{" "}
                <span className="font-semibold text-primary">
                  software engineer
                </span>{" "}
                dedicated to building innovative software. His SSC&apos;s
                institution is Lakshmikhola Collegiate School (LCS),
                Paikgacha, Khulna and HSC&apos;s institution is Paikgacha Govt
                College, Khulna. He received his Bachelor&apos;s degree in{" "}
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
                .
              </p>

              <p className="mt-5 text-justify leading-8 opacity-70">
                Now his mission is{" "}
                <span className="font-semibold text-primary">
                  Remote Software Engineer position.
                </span>{" "}
                With 6 months of experience in ReactJS and NodeJS, alongside
                solving 400+ problems and years of experience solving problems
                related to mathematics, algorithms and data structures, he
                brings a strong technical foundation and a creative mindset.
              </p>

              {/* Mini feature cards */}
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {[
                  [professionalCoder, "Professional Coder"],
                  [reactImage, "ReactJS"],
                  [realLifeImage, "Real Life Solutions"],
                ].map(([image, title]) => (
                  <div
                    key={title}
                    className="group rounded-2xl border border-base-300 bg-base-100 p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                  >
                    <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl bg-base-200">
                      <img
                        src={image}
                        title={title}
                        alt={title}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    <p className="mt-3 text-center text-sm font-semibold">
                      {title}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-7 leading-8 opacity-70">
                His areas of expertise include{" "}
                <span className="font-semibold text-primary">
                  ReactJS, NodeJS, and MongoDB
                </span>
                . In free time, he enjoys solving problems on LeetCode and
                Codeforces to enhance his skills.
              </p>
            </div>
          </div>

          {/* Quick info */}
          <div className="rounded-3xl border border-base-300 bg-base-200/30 p-7 shadow-sm md:p-9">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                <i className="fa-solid fa-circle-info" />
              </div>

              <div>
                <h3 className="text-2xl font-bold">Quick Info</h3>
                <p className="text-sm opacity-50">Personal details</p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <span className="text-xl">👤</span>
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-40">
                    Age
                  </p>
                  <p className="mt-1 font-semibold">{age || "Calculating..."}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-xl">📍</span>
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-40">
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
                <span className="text-xl">📧</span>
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-40">
                    Email
                  </p>
                  <p className="mt-1 break-all font-semibold">
                    indro.cse.bu@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-xl">💼</span>
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-40">
                    Profession
                  </p>
                  <p className="mt-1 font-semibold">Software Engineer</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-primary/10 p-5">
              <p className="text-sm leading-6 opacity-70">
                <span className="font-bold text-primary">My goal:</span>{" "}
                To continuously improve my skills and build software that
                creates meaningful value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WORKING INTERESTS
      ====================================================== */}
      <section className="relative bg-base-200/30 py-24">
        <div className="absolute left-0 top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

        <div className="relative mx-auto w-11/12 max-w-7xl">
          <div className="mb-14 text-center">
            <p className="font-bold uppercase tracking-[0.3em] text-primary">
              What I love
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Working Interests
            </h2>

            <p className="mx-auto mt-4 max-w-2xl opacity-60">
              Areas of technology that I enjoy exploring, learning and
              building with.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {interests.map(([icon, title, description]) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5 transition duration-300 group-hover:scale-150" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-3xl transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{title}</h3>

                  <p className="mt-2 text-sm leading-6 opacity-60">
                    {description}
                  </p>

                  <div className="mt-5 text-primary opacity-0 transition duration-300 group-hover:opacity-100">
                    <i className="fa-solid fa-arrow-right" />
                  </div>
                </div>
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
          <p className="font-bold uppercase tracking-[0.3em] text-primary">
            Problem Solving
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Coding Journey
          </h2>

          <p className="mx-auto mt-4 max-w-2xl opacity-60">
            I continuously practice algorithms, data structures and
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
              className="group relative overflow-hidden rounded-3xl border border-base-300 bg-base-200/30 p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-secondary opacity-0 transition duration-300 group-hover:opacity-100" />

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-base-100 shadow-sm">
                <img
                  src={image}
                  alt={title}
                  className="h-14 w-14 object-contain transition duration-300 group-hover:scale-110"
                />
              </div>

              <h3 className="mt-6 text-xl font-bold">{title}</h3>

              <p className="mt-2 text-sm opacity-60">{description}</p>

              <div className="mt-5 text-sm font-bold text-primary">
                Visit Profile{" "}
                <i className="fa-solid fa-arrow-up-right-from-square ml-1" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* =====================================================
          SKILLS
      ====================================================== */}
      <section className="relative bg-base-200/30 py-24">
        <div className="relative mx-auto w-11/12 max-w-7xl">
          <div className="mb-14 text-center">
            <p className="font-bold uppercase tracking-[0.3em] text-primary">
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
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000"
                    style={{ width: `${value}%` }}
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
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-primary/10 p-8 text-center md:p-12">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-secondary/10 blur-2xl" />

          <div className="relative">
            <p className="font-bold uppercase tracking-[0.25em] text-primary">
              Let&apos;s build something
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              Have an idea? Let&apos;s turn it into reality.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl opacity-60">
              I&apos;m always interested in learning, collaborating and
              creating meaningful software solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Existing HireMe section */}
      <HireMe />
    </div>
  );
};

export default About;