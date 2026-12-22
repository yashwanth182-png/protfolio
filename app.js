import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import { jsPDF } from "jspdf";
import {
  ArrowDown, ArrowRight, ArrowUp, BrainCircuit, BriefcaseBusiness, Check,
  ChevronRight, Code2, Database, Download, Dumbbell, FileText, HeartPulse,
  Lightbulb, Mail, MapPin, Menu, MessageCircle, Monitor, PieChart, Send,
  Sparkles, Target, TrendingUp, Vote, X
} from "lucide-react";

// Replace this with your deployed Google Apps Script Web App URL.
// The URL is intentionally a placeholder until you deploy the script in apps-script/Code.gs.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyPEiE4o-XkO7zxqed40JDGQJUItmBmlStJxC7DkHQvCGXFFtnoTvXDdaATMnZEOVe8/exec";
const EMAIL = "yashwanthmicky630@gmail.com";
const h = React.createElement;
const MotionDiv = motion.div;
const MotionSection = motion.section;

const navigation = [
  ["About", "#about"], ["Education", "#education"], ["Skills", "#skills"],
  ["Projects", "#projects"], ["Contact", "#contact"]
];
const skills = ["Python", "SQL", "Power BI", "Machine Learning", "Data Analytics", "MySQL", "Data Visualization", "Artificial Intelligence"];
const skillGroups = [
  { title: "Programming", icon: Code2, items: ["Python", "HTML", "CSS"] },
  { title: "Database", icon: Database, items: ["SQL", "MySQL"] },
  { title: "Data & BI", icon: PieChart, items: ["Data Analytics", "Power BI", "Data Visualization"] },
  { title: "Emerging Tech", icon: BrainCircuit, items: ["Machine Learning", "Artificial Intelligence"] }
];
const services = [
  { title: "Data Analytics", text: "Explore datasets, uncover useful patterns, and turn information into clear insights.", icon: TrendingUp, colors: ["#7361e8", "#ba6cdc"] },
  { title: "Power BI Visualization", text: "Create thoughtful dashboards that make data easier to understand and explore.", icon: PieChart, colors: ["#e6a43e", "#ed7691"] },
  { title: "Python Programming", text: "Build practical scripts and applications with Python and a problem-solving mindset.", icon: Code2, colors: ["#438fc9", "#756ce5"] },
  { title: "SQL & MySQL", text: "Work with structured data, shape useful queries, and explore relational databases.", icon: Database, colors: ["#28a99f", "#62c49e"] },
  { title: "Machine Learning", text: "Learn and experiment with machine learning concepts and data-driven ideas.", icon: BrainCircuit, colors: ["#9a5bd5", "#e36caa"] },
  { title: "Website Development", text: "Design clean, accessible web experiences with responsive layouts and thoughtful details.", icon: Monitor, colors: ["#e17d68", "#e8ae60"] }
];
const projects = [
  {
    import React, { useState } from "react";

const PROJECTS = [
  {
    id: 1,
    title: "Gym Trainer",
    slogan: "MOVE WITH PURPOSE",
    description:
      "A fitness and gym trainer web application with trainer profiles, workout plans, exercise categories, diet plans, a BMI calculator, memberships, registration, and fitness progress tracking.",
    overview:
      "The Gym Trainer concept brings everyday fitness tools into one place: explore trainer profiles, browse workout and diet plans, check BMI, choose a membership, and keep track of fitness progress.",
    tags: [
      "Fitness",
      "Workout Plans",
      "BMI Calculator",
      "Progress Tracking",
    ],
    accent: "from-indigo-100 to-purple-100",
    badgeColor: "bg-indigo-600",
  },
  {
    id: 2,
    title: "Online Voting System",
    slogan: "ONE VOICE, ONE VOTE",
    description:
      "A web-based voting application with voter registration, candidate management, one-vote validation, live counting, result declaration, and an admin dashboard.",
    overview:
      "A streamlined digital election workflow featuring verified voter onboarding, tamper-resistant single-vote checks, real-time tallying, and transparent result publishing.",
    tags: ["Voting", "Validation", "Live Results", "Admin Dashboard"],
    accent: "from-teal-100 to-emerald-100",
    badgeColor: "bg-teal-600",
  },
  {
    id: 3,
    title: "Hospital Management System",
    slogan: "CARE CONNECTED",
    description:
      "A hospital management application for patient records, doctor and department management, appointment booking, billing, and an administrative dashboard.",
    overview:
      "Connects front-desk scheduling, department rosters, clinical histories, and billing into one unified workspace for staff and administrators.",
    tags: ["Billing", "Healthcare", "Appointments", "Patient Records"],
    accent: "from-rose-100 to-orange-100",
    badgeColor: "bg-rose-600",
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2.5 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
              YB
            </span>
            <span>Yashwanth B S</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-slate-600 md:flex">
            <a href="#about" className="hover:text-slate-900">
              About
            </a>
            <a href="#education" className="hover:text-slate-900">
              Education
            </a>
            <a href="#skills" className="hover:text-slate-900">
              Skills
            </a>
            <a href="#projects" className="font-medium text-slate-900">
              Projects
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Let&apos;s talk →
          </a>
        </div>
      </header>

      {/* Selected Projects Section */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 uppercase">
          — Selected Projects
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Ideas <span className="text-indigo-600">brought to life.</span>
        </h1>
        <p className="mt-3 max-w-xl text-base text-slate-600">
          Application concepts focused on useful features, clear workflows, and
          solving everyday problems.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`flex h-44 flex-col items-center justify-center bg-gradient-to-br ${project.accent} p-6 text-center`}
              >
                <span
                  className={`mb-2 inline-flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold text-white shadow ${project.badgeColor}`}
                >
                  {project.title
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.18em] text-slate-700 uppercase">
                  {project.slogan}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-semibold text-slate-900 group-hover:text-indigo-600">
                  {project.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Project Overview Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
                  — Project Overview
                </p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="rounded-lg px-2.5 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {selectedProject.overview}
            </p>ag

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
  {
    id: "voting", title: "Online Voting System",
    description: "A web-based voting application with voter registration, candidate management, one-vote validation, live counting, result declaration, and an admin dashboard.",
    tags: ["Voting", "Validation", "Live Results", "Admin Dashboard"],
    icon: Vote, art: "voting",
    details: "This voting system concept focuses on a straightforward, paperless election flow: voters register, cast one validated vote, and follow transparent vote counting and result declaration."
  },
  {
    id: "hospital", title: "Hospital Management System",
    description: "A hospital management application for patient records, doctor and department management, appointment booking, billing, and an administrative dashboard.",
    tags: ["Healthcare", "Appointments", "Patient Records", "Billing"],
    icon: HeartPulse, art: "hospital",
    details: "The hospital management concept organizes key administrative workflows, helping teams manage patient registration, appointments, doctor and department information, and billing in one application."
  },
  {
  id: "mobile",
  title: "Mobile Phone Market Analysis",
  description: "An analysis of mobile phone prices, specifications and ratings to find the best phones under ₹15,000.",
  tags: ["Data Analysis", "Price Comparison", "Ratings", "Data Visualization"],
  icon: PieChart,
  art: "mobile",
  details: "This project compares mobile phones by price, specifications and ratings to identify the best value options under ₹15,000."
},
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return h(MotionDiv, {
    className, initial: reduceMotion ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 },
    transition: { duration: reduceMotion ? 0 : 0.58, delay, ease: [0.2, 0.7, 0.2, 1] }
  }, children);
}

function ProjectArtwork({ kind }) {
  if (kind === "gym") return h("svg", { viewBox: "0 0 440 250", role: "img", "aria-label": "Illustration of gym equipment" },
    h("defs", null,
      h("linearGradient", { id: "gym-bg", x1: "0", x2: "1", y1: "0", y2: "1" },
        h("stop", { stopColor: "#e5d7ff" }), h("stop", { offset: "1", stopColor: "#ffd7eb" })
      ),
      h("linearGradient", { id: "gym-accent", x1: "0", x2: "1" },
        h("stop", { stopColor: "#7458e6" }), h("stop", { offset: "1", stopColor: "#df75b8" })
      )
    ),
    h("rect", { width: "440", height: "250", rx: "26", fill: "url(#gym-bg)" }),
    h("circle", { cx: "82", cy: "54", r: "41", fill: "#fff", opacity: ".4" }),
    h("circle", { cx: "367", cy: "210", r: "74", fill: "#fff", opacity: ".3" }),
    h("path", { d: "M0 204 Q92 166 171 201 T337 192 T440 182 V250 H0Z", fill: "#fff", opacity: ".4" }),
    h("rect", { x: "115", y: "112", width: "210", height: "13", rx: "7", fill: "#554d80", opacity: ".9" }),
    h("rect", { x: "106", y: "96", width: "18", height: "46", rx: "6", fill: "url(#gym-accent)" }),
    h("rect", { x: "91", y: "104", width: "16", height: "30", rx: "5", fill: "#8f6cdb" }),
    h("rect", { x: "317", y: "96", width: "18", height: "46", rx: "6", fill: "url(#gym-accent)" }),
    h("rect", { x: "333", y: "104", width: "16", height: "30", rx: "5", fill: "#8f6cdb" }),
    h("rect", { x: "182", y: "67", width: "76", height: "78", rx: "23", fill: "#fff", opacity: ".8" }),
    h("path", { d: "M201 107h38M220 88v38", stroke: "#d36eae", strokeWidth: "8", strokeLinecap: "round" }),
    h("text", { x: "220", y: "177", textAnchor: "middle", fill: "#6d5d9e", fontSize: "13", fontFamily: "sans-serif", fontWeight: "700" }, "MOVE WITH PURPOSE")
  );
  if (kind === "voting") return h("svg", { viewBox: "0 0 440 250", role: "img", "aria-label": "Illustration of a ballot box and verified vote" },
    h("defs", null,
      h("linearGradient", { id: "vote-bg", x1: "0", x2: "1", y1: "0", y2: "1" },
        h("stop", { stopColor: "#d6f1f0" }), h("stop", { offset: "1", stopColor: "#dce5ff" })
      ),
      h("linearGradient", { id: "vote-accent", x1: "0", x2: "1" },
        h("stop", { stopColor: "#44afa8" }), h("stop", { offset: "1", stopColor: "#6779df" })
      )
    ),
    h("rect", { width: "440", height: "250", rx: "26", fill: "url(#vote-bg)" }),
    h("circle", { cx: "65", cy: "200", r: "63", fill: "#fff", opacity: ".36" }),
    h("circle", { cx: "384", cy: "50", r: "47", fill: "#fff", opacity: ".45" }),
    h("rect", { x: "145", y: "88", width: "153", height: "106", rx: "19", fill: "#fff", opacity: ".82" }),
    h("path", { d: "M166 106h75M166 126h52M166 146h39", stroke: "#a9afc9", strokeWidth: "5", strokeLinecap: "round" }),
    h("circle", { cx: "268", cy: "123", r: "20", fill: "url(#vote-accent)" }),
    h("path", { d: "m258 123 7 7 13-15", fill: "none", stroke: "#fff", strokeWidth: "4", strokeLinecap: "round", strokeLinejoin: "round" }),
    h("path", { d: "m167 179 56-46 56 46", fill: "url(#vote-accent)" }),
    h("path", { d: "M171 180h104v31H171z", fill: "#5968ba" }),
    h("path", { d: "m204 156 19-16 20 16", fill: "none", stroke: "#f7fbff", strokeWidth: "6", strokeLinecap: "round", strokeLinejoin: "round" }),
    h("path", { d: "M0 222 Q104 183 192 219 T440 211 V250 H0Z", fill: "#fff", opacity: ".38" }),
    h("text", { x: "220", y: "235", textAnchor: "middle", fill: "#536c99", fontSize: "12", fontFamily: "sans-serif", fontWeight: "700" }, "ONE VOICE · ONE VOTE")
  );
  return h("svg", { viewBox: "0 0 440 250", role: "img", "aria-label": "Illustration of a modern healthcare dashboard" },
    h("defs", null,
      h("linearGradient", { id: "care-bg", x1: "0", x2: "1", y1: "0", y2: "1" },
        h("stop", { stopColor: "#ffe0e4" }), h("stop", { offset: "1", stopColor: "#f0ddff" })
      ),
      h("linearGradient", { id: "care-accent", x1: "0", x2: "1" },
        h("stop", { stopColor: "#ed7c87" }), h("stop", { offset: "1", stopColor: "#a668da" })
      )
    ),
    h("rect", { width: "440", height: "250", rx: "26", fill: "url(#care-bg)" }),
    h("circle", { cx: "370", cy: "51", r: "60", fill: "#fff", opacity: ".38" }),
    h("circle", { cx: "50", cy: "218", r: "60", fill: "#fff", opacity: ".32" }),
    h("rect", { x: "112", y: "57", width: "216", height: "145", rx: "19", fill: "#fff", opacity: ".86" }),
    h("rect", { x: "130", y: "74", width: "54", height: "110", rx: "11", fill: "#f9e9ef" }),
    h("circle", { cx: "157", cy: "100", r: "12", fill: "url(#care-accent)" }),
    h("path", { d: "M140 129h34M140 142h28M140 155h35", stroke: "#d5b7ca", strokeWidth: "5", strokeLinecap: "round" }),
    h("rect", { x: "196", y: "76", width: "111", height: "38", rx: "11", fill: "#f9f4fc" }),
    h("path", { d: "M211 95h26M211 103h48", stroke: "#c5b7d4", strokeWidth: "4", strokeLinecap: "round" }),
    h("rect", { x: "196", y: "124", width: "49", height: "60", rx: "11", fill: "#f8eff8" }),
    h("rect", { x: "257", y: "124", width: "50", height: "60", rx: "11", fill: "#fbeff1" }),
    h("path", { d: "M220 145v20m-10-10h20", stroke: "#ce789b", strokeWidth: "6", strokeLinecap: "round" }),
    h("path", { d: "M270 158h7l5-12 7 22 5-10h7", fill: "none", stroke: "#a66bd0", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }),
    h("text", { x: "220", y: "228", textAnchor: "middle", fill: "#91667e", fontSize: "12", fontFamily: "sans-serif", fontWeight: "700" }, "CARE, CONNECTED")
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ loading: false, message: "", kind: "" });
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (event) => { if (event.key === "Escape") setActiveProject(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  function handleProjectMove(event) {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const rotateY = ((x / bounds.width) - 0.5) * 7;
    const rotateX = (0.5 - (y / bounds.height)) * 6;
    card.style.setProperty("--pointer-x", `${x}px`);
    card.style.setProperty("--pointer-y", `${y}px`);
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
  }

  function handleProjectLeave(event) {
    event.currentTarget.style.transform = "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE") {
      setFormState({
        loading: false,
        kind: "error",
        message: "The contact form isn't connected yet. Add your deployed Google Apps Script URL in app.js, then try again."
      });
      return;
    }

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim()
    };
    setFormState({ loading: true, message: "", kind: "" });
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`The contact service returned ${response.status}.`);
      const result = await response.json();
      if (result.status !== "success") throw new Error(result.message || "The contact service could not save your message.");
      form.reset();
      setFormState({
        loading: false,
        kind: result.warning ? "warning" : "success",
        message: result.warning
          ? `Message saved successfully. ${result.message}`
          : "Message sent successfully. Thank you for contacting me."
      });
    } catch (error) {
      setFormState({
        loading: false,
        kind: "error",
        message: error instanceof Error
          ? `${error.message} Please check the Apps Script deployment and try again.`
          : "Your message could not be sent. Please check the Apps Script deployment and try again."
      });
    }
  }

  function downloadResume() {
    const pdf = new jsPDF({ unit: "pt", format: "a4" });
    const left = 54;
    const pageWidth = pdf.internal.pageSize.getWidth();
    pdf.setFillColor(119, 88, 225);
    pdf.rect(0, 0, pageWidth, 126, "F");
    pdf.setTextColor(255, 255, 255);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(25);
    pdf.text("Yashwanth B S", left, 57);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.text("MCA Data Science Student | Aspiring Data Analyst | Python & AI Enthusiast", left, 82);
    pdf.setFontSize(10);
    pdf.text("Bengaluru, Karnataka  |  " + EMAIL, left, 104);
    let y = 163;
    const section = (title, lines) => {
      pdf.setTextColor(112, 82, 205);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(13);
      pdf.text(title.toUpperCase(), left, y);
      y += 14;
      pdf.setDrawColor(225, 219, 242);
      pdf.line(left, y, pageWidth - left, y);
      y += 19;
      pdf.setTextColor(63, 61, 77);
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10.5);
      lines.forEach((line) => {
        const wrapped = pdf.splitTextToSize(line, pageWidth - left * 2);
        pdf.text(wrapped, left, y);
        y += wrapped.length * 15 + 5;
      });
      y += 8;
    };
    section("Profile", [
      "BCA graduate with a strong interest in data science, data analytics, artificial intelligence, and emerging technologies. Currently pursuing an MCA in Data Science and building practical technical skills through study and application projects."
    ]);
    section("Education", [
      "MCA, Data Science — Chanakya University, Bengaluru | Expected 2028 | Pursuing",
      "BCA, Bachelor of Computer Applications — Indian Academy Degree College (Autonomous) | 2026 | Completed"
    ]);
    section("Skills", [
      "Programming: Python, HTML, CSS",
      "Database: SQL, MySQL",
      "Data & BI: Data Analytics, Power BI, Data Visualization",
      "Emerging technology: Machine Learning, Artificial Intelligence"
    ]);
    section("Selected Projects", [
      "Gym Trainer — Fitness application concept covering trainer profiles, workouts, diet plans, BMI, memberships, and progress tracking.",
      "Online Voting System — Voting application concept with voter registration, one-vote validation, counting, results, and administration.",
      "Hospital Management System — Healthcare application concept for patient records, doctors, appointments, departments, and billing."
    ]);
    pdf.save("Yashwanth-B-S-Resume.pdf");
  }

  const title = (id, label, heading, intro) => h("div", { className: "section-heading" },
    h("span", { className: "section-kicker" }, label),
    h("h2", { id, className: "section-title" }, heading),
    intro ? h("p", { className: "section-intro" }, intro) : null
  );

  return h(React.Fragment, null,
    h("header", { className: "nav-shell" },
      h("nav", { className: "nav-bar glass flex items-center justify-between", "aria-label": "Main navigation" },
        h("a", { href: "#home", className: "brand-mark flex items-center gap-2", "aria-label": "Yashwanth B S, home", onClick: () => setMenuOpen(false) },
          h("span", { className: "brand-initials" }, "YB"),
          h("span", null, "Yashwanth B S")
        ),
        h("ul", { className: `nav-links${menuOpen ? " nav-links--open" : ""}` },
          navigation.map(([label, href]) => h("li", { key: href },
            h("a", { href, onClick: () => setMenuOpen(false) }, label)
          ))
        ),
        h("a", { className: "gradient-button nav-contact", href: "#contact" }, "Let's talk", h(ArrowRight, { size: 15 })),
        h("button", {
          className: "menu-toggle", type: "button", "aria-label": menuOpen ? "Close navigation" : "Open navigation",
          "aria-expanded": menuOpen, onClick: () => setMenuOpen(!menuOpen)
        }, menuOpen ? h(X, { size: 21 }) : h(Menu, { size: 21 }))
      )
    ),

    h("main", null,
      h("section", { id: "home", className: "hero section-wrap", "aria-labelledby": "hero-title" },
        h("div", { className: "hero-grid" },
          h(MotionSection, {
            initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 },
            transition: { duration: .7, ease: "easeOut" }
          },
            h("div", { className: "availability" }, h("span", { className: "availability-dot" }), "Available for Internship / Opportunities"),
            h("h1", { id: "hero-title", className: "hero-title font-display" }, "Hi, I'm ", h("span", { className: "gradient-text" }, "Yashwanth B S")),
            h("p", { className: "hero-subtitle gradient-text" }, "Aspiring Data Analyst & AI Enthusiast"),
            h("p", { className: "hero-copy" }, "BCA Graduate | MCA Data Science Student | Python Developer | Data Analytics Enthusiast."),
            h("div", { className: "hero-actions flex flex-wrap gap-3" },
              h("a", { className: "gradient-button", href: "#projects" }, "Explore My Work", h(ArrowDown, { size: 16 })),
              h("button", { className: "outline-button", type: "button", onClick: downloadResume }, h(Download, { size: 16 }), "Download Resume")
            )
          ),
          h(Reveal, { className: "hero-visual", delay: .12 },
            h("div", { className: "hero-orbit", "aria-hidden": "true" }),
            h("div", { className: "floating-chip chip-python" }, h(Code2, { size: 16 }), "Python"),
            h("div", { className: "floating-chip chip-sql" }, h(Database, { size: 16 }), "SQL"),
            h("div", { className: "floating-chip chip-powerbi" }, h(PieChart, { size: 16 }), "Power BI"),
            h("div", { className: "floating-chip chip-ai" }, h(BrainCircuit, { size: 16 }), "AI / ML"),
            h("div", { className: "profile-card glass" },
              h("div", { className: "avatar", "aria-label": "Yashwanth B S initials avatar" }, "YB"),
              h("div", { className: "profile-label" }, "Curious mind. Data-driven ideas."),
              h("div", { className: "profile-name" }, "Yashwanth B S"),
              h("div", { className: "profile-location" }, h(MapPin, { size: 13 }), "Bengaluru, India"),
              h("div", { className: "hero-stats" },
                h("div", { className: "hero-stat" }, h("strong", null, "BCA 2026"), h("span", null, "Graduate")),
                h("div", { className: "hero-stat" }, h("strong", null, "MCA 2028"), h("span", null, "Expected")),
                h("div", { className: "hero-stat" }, h("strong", null, "Bengaluru"), h("span", null, "Based in"))
              )
            )
          )
        )
      ),

      h("div", { className: "marquee-wrap", "aria-label": `Skills: ${skills.join(", ")}` },
        h("div", { className: "marquee-track", "aria-hidden": "true" },
          [0, 1].map((copy) => h("div", { className: "marquee-group", key: copy },
            skills.map((skill) => h("span", { className: "marquee-item", key: skill }, skill))
          ))
        )
      ),

      h("section", { id: "about", className: "section-wrap section-space", "aria-labelledby": "about-title" },
        h(Reveal, null, title("about-title", "A little about me", h(React.Fragment, null, "Curious by nature, ", h("span", { className: "gradient-text" }, "driven by discovery.")), "I enjoy learning how technology and data can turn thoughtful questions into practical solutions.")),
        h("div", { className: "about-grid" },
          h(Reveal, { className: "about-main glass" },
            h("span", { className: "card-eyebrow" }, "My story"),
            h("h3", null, "Learning today. Building for tomorrow."),
            h("p", null, "I am a BCA graduate with a strong interest in Data Science, Data Analytics, Artificial Intelligence, and emerging technologies. I am currently pursuing MCA in Data Science at Chanakya University. I enjoy exploring new technologies, solving problems, developing applications, and transforming data into meaningful insights. My goal is to develop practical technical expertise and build innovative solutions using modern technologies."),
            h("div", { className: "about-note" }, h(Sparkles, { size: 18 }), h("span", null, "Always curious about what's possible when data, code, and creativity meet."))
          ),
          [
            { title: "My Goal", text: "Build practical expertise and create useful, data-informed solutions.", icon: Target },
            { title: "Interests", text: "Data science, analytics, AI, machine learning, and emerging technology.", icon: Lightbulb },
            { title: "Strengths", text: "Curiosity, problem-solving, continuous learning, and creativity.", icon: Sparkles },
            { title: "Location", text: "Bengaluru, Karnataka, India.", icon: MapPin }
          ].map((item, index) => h(Reveal, { className: "about-small glass", delay: index * .06, key: item.title },
            h("span", { className: "about-icon" }, h(item.icon, { size: 19 })),
            h("div", null, h("h3", null, item.title), h("p", null, item.text))
          ))
        )
      ),

      h("section", { id: "education", className: "section-wrap section-space", "aria-labelledby": "education-title" },
        h(Reveal, null, title("education-title", "The learning journey", h(React.Fragment, null, "Grounded in learning. ", h("span", { className: "gradient-text" }, "Growing with purpose.")))),
        h("div", { className: "timeline" },
          [
            { degree: "MCA – Master of Computer Applications (Data Science)", college: "Chanakya University", date: "Expected 2028", status: "Pursuing", icon: BrainCircuit },
            { degree: "BCA – Bachelor of Computer Applications", college: "Indian Academy Degree College (Autonomous)", date: "2026", status: "Completed", icon: Check }
          ].map((item, index) => h(Reveal, { className: "timeline-item", delay: index * .12, key: item.degree },
            h("div", { className: "timeline-dot" }, h(item.icon, { size: 20 })),
            h("article", { className: "education-card glass" },
              h("h3", null, item.degree), h("p", null, item.college),
              h("div", { className: "education-meta" },
                h("span", { className: "meta-pill" }, h(BriefcaseBusiness, { size: 13 }), item.date),
                h("span", { className: "meta-pill" }, item.status)
              )
            )
          ))
        )
      ),

      h("section", { id: "skills", className: "section-wrap section-space", "aria-labelledby": "skills-title" },
        h(Reveal, null, title("skills-title", "My toolkit", h(React.Fragment, null, "Skills I'm ", h("span", { className: "gradient-text" }, "growing every day.")), "A developing toolkit across programming, databases, data visualization, and emerging technology.")),
        h("div", { className: "skills-grid grid grid-cols-2 gap-4" },
          skillGroups.map((group, index) => h(Reveal, { className: "skill-card glass", delay: index * .07, key: group.title },
            h("div", { className: "skill-card-head" }, h("span", { className: "skill-icon" }, h(group.icon, { size: 21 })), h("h3", null, group.title)),
            h("div", { className: "skill-chips" }, group.items.map((skill) => h("span", { className: "skill-chip", key: skill }, skill))),
            h("div", { className: "skill-accent", "aria-hidden": "true" })
          ))
        ),
        h("p", { className: "skills-note" }, "Skills are presented without percentage ratings.")
      ),

      h("section", { className: "section-wrap section-space", "aria-labelledby": "services-title" },
        h(Reveal, null, title("services-title", "Ways I can contribute", h(React.Fragment, null, "Curiosity put ", h("span", { className: "gradient-text" }, "into practice.")), "Areas I'm excited to explore and contribute to through projects and opportunities.")),
        h("div", { className: "services-grid" },
          services.map((service, index) => h(Reveal, { className: "service-card glass", delay: index * .055, key: service.title },
            h("span", { className: "service-icon", style: { "--tone-a": service.colors[0], "--tone-b": service.colors[1] } }, h(service.icon, { size: 23 })),
            h("h3", null, service.title), h("p", null, service.text)
          ))
        )
      ),

      h("section", { id: "projects", className: "section-wrap section-space", "aria-labelledby": "projects-title" },
        h(Reveal, null, title("projects-title", "Selected projects", h(React.Fragment, null, "Ideas brought to ", h("span", { className: "gradient-text" }, "life.")), "Application concepts focused on useful features, clear workflows, and solving everyday problems.")),
        h("div", { className: "projects-grid" },
          projects.map((project, index) => h(Reveal, { key: project.id, delay: index * .09 },
            h("article", { className: "project-card glass", onPointerMove: handleProjectMove, onPointerLeave: handleProjectLeave },
              h("div", { className: `project-art project-art--${project.art}` }, h(ProjectArtwork, { kind: project.art })),
              h("div", { className: "project-content" },
                h("h3", null, project.title),
                h("p", null, project.description),
                h("div", { className: "project-tags" }, project.tags.map((tag) => h("span", { className: "project-tag", key: tag }, tag))),
                h("button", { className: "details-button", type: "button", onClick: () => setActiveProject(project) }, "View Details", h(ChevronRight, { size: 16 }))
              )
            )
          ))
        )
      ),

      h("section", { className: "section-wrap section-space", "aria-labelledby": "resume-title" },
        h(Reveal, { className: "resume-card glass" },
          h("div", { className: "resume-copy" },
            h("span", { className: "section-kicker" }, "A quick introduction"),
            h("h3", { id: "resume-title" }, "A little more about my journey."),
            h("p", null, "Download my resume for a concise overview of my education, developing technical skills, and selected academic application projects."),
            h("button", { className: "gradient-button", type: "button", onClick: downloadResume }, h(Download, { size: 16 }), "Download Resume (PDF)")
          ),
          h("div", { className: "resume-preview", "aria-label": "Resume preview illustration" },
            h("div", { className: "resume-preview-title" }, "Yashwanth B S"),
            h("div", { className: "resume-preview-sub" }, "DATA SCIENCE · ANALYTICS · PYTHON"),
            h("div", { className: "resume-line resume-line--medium", style: { marginTop: 22 } }),
            h("div", { className: "resume-mini-heading" }, "EDUCATION"),
            h("div", { className: "resume-line" }),
            h("div", { className: "resume-line resume-line--short" }),
            h("div", { className: "resume-mini-heading" }, "SKILLS & PROJECTS"),
            h("div", { className: "resume-line resume-line--medium" }),
            h("div", { className: "resume-line" }),
            h("div", { className: "resume-status" }, h(FileText, { size: 14 }), "PDF · Prepared for you")
          )
        )
      ),

      h("section", { id: "contact", className: "section-wrap section-space", "aria-labelledby": "contact-title" },
        h(Reveal, null, title("contact-title", "Let's connect", h(React.Fragment, null, "Have an opportunity or ", h("span", { className: "gradient-text" }, "an idea to share?")), "I would love to hear from you. Send a note and I'll get back to you.")),
        h("div", { className: "contact-grid" },
          h(Reveal, { className: "contact-info glass" },
            h("h3", null, "Get in touch"),
            h("p", null, "Open to internship opportunities, thoughtful conversations, and exciting new ideas."),
            h("div", { className: "contact-item" }, h("span", { className: "contact-item-icon" }, h(Mail, { size: 19 })), h("div", null, h("span", null, "Email me"), h("a", { href: `mailto:${EMAIL}` }, h("strong", null, EMAIL)))),
            h("div", { className: "contact-item" }, h("span", { className: "contact-item-icon" }, h(MapPin, { size: 19 })), h("div", null, h("span", null, "Location"), h("strong", null, "Bengaluru, Karnataka – 562001, India"))),
            h("div", { className: "contact-item" }, h("span", { className: "contact-item-icon" }, h<MessageCircleIcon, null), h("div", null, h("span", null, "Currently"), h("strong", null, "MCA Data Science student · Chanakya University")))
          ),
          h(Reveal, { className: "contact-form glass", delay: .1 },
            h("h3", null, "Send a message"),
            h("p", null, "Your message is added to the portfolio message sheet."),
            h("form", { className: "contact-form grid gap-3", onSubmit: handleSubmit },
              h("div", { className: "form-field" }, h("label", { htmlFor: "contact-name" }, "Full Name"), h("input", { id: "contact-name", name: "name", autoComplete: "name", placeholder: "Your name", required: true, maxLength: 120 })),
              h("div", { className: "form-field" }, h("label", { htmlFor: "contact-email" }, "Email Address"), h("input", { id: "contact-email", name: "email", type: "email", autoComplete: "email", placeholder: "you@example.com", required: true, maxLength: 254 })),
              h("div", { className: "form-field form-field--wide" }, h("label", { htmlFor: "contact-subject" }, "Subject"), h("input", { id: "contact-subject", name: "subject", placeholder: "What would you like to discuss?", required: true, maxLength: 180 })),
              h("div", { className: "form-field form-field--wide" }, h("label", { htmlFor: "contact-message" }, "Message"), h("textarea", { id: "contact-message", name: "message", placeholder: "Write your message...", required: true, minLength: 10, maxLength: 5000 })),
              h("p", { className: `form-status${formState.kind ? ` form-status--${formState.kind}` : ""}`, role: "status", "aria-live": "polite" }, formState.message),
              h("button", { className: "gradient-button form-submit", type: "submit", disabled: formState.loading }, formState.loading ? h(React.Fragment, null, h(Sparkles, { size: 16, className: "spin-icon" }), "Sending...") : h(React.Fragment, null, h(Send, { size: 16 }), "Send Message"))
            ),
            h("p", { className: "form-hint" }, "Messages are saved to Google Sheets and emailed after the Apps Script URL is configured.")
          )
        )
      )
    ),

    h("footer", { className: "footer" },
      h("div", { className: "section-wrap" },
        h("div", { className: "footer-main" },
          h("div", { className: "footer-brand" },
            h("a", { href: "#home", className: "brand-mark" }, h("span", { className: "brand-initials" }, "YB"), h("span", null, "Yashwanth B S")),
            h("p", null, "MCA Data Science Student | Aspiring Data Analyst | Python & AI Enthusiast.")
          ),
          h("div", { className: "footer-links" }, navigation.map(([label, href]) => h("a", { key: href, href }, label)), h("a", { href: `mailto:${EMAIL}` }, "Email"))
        ),
        h("div", { className: "footer-bottom" },
          h("span", null, `© ${new Date().getFullYear()} Yashwanth B S. Made with curiosity.`),
          h("a", { className: "back-top", href: "#home" }, "Back to top", h(ArrowUp, { size: 14 }))
        )
      )
    ),

    activeProject ? h("div", { className: "modal-backdrop", role: "presentation", onClick: (event) => { if (event.target === event.currentTarget) setActiveProject(null); } },
      h("section", { className: "modal-card glass", role: "dialog", "aria-modal": "true", "aria-labelledby": "project-modal-title" },
        h("button", { className: "modal-close", type: "button", "aria-label": "Close project details", onClick: () => setActiveProject(null) }, h(X, { size: 18 })),
        h("span", { className: "section-kicker" }, "Project overview"),
        h("h2", { id: "project-modal-title" }, activeProject.title),
        h("p", null, activeProject.details),
        h("div", { className: "project-tags" }, activeProject.tags.map((tag) => h("span", { className: "project-tag", key: tag }, tag)))
      )
    ) : null
  );
}

function MessageCircleIcon() {
  return h(MessageCircle, { size: 19 });
}

const root = createRoot(document.getElementById("root"));
root.render(h(React.StrictMode, null, h(App)));
