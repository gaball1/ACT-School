/* eslint-disable no-unused-vars */
import { Link } from "react-router-dom";
import { createElement, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiActivity,
  FiArrowRight,
  FiBarChart2,
  FiCalendar,
  FiCheck,
  FiCpu,
  FiFeather,
  FiFacebook,
  FiInstagram,
  FiMail,
  FiMusic,
  FiShield,
  FiUsers,
  FiBookOpen,
  FiUser,
  FiBell,
} from "react-icons/fi";
import projectLogo from "../assets/logo.jpg";

const nav = [
  { href: "#top", label: "Home" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#activities", label: "Activities" },
  { href: "#features", label: "Features" },
  { href: "#contact", label: "Contact" },
];

const howCards = [
  {
    title: "Teachers",
    tone: "from-sky-400/20 to-sky-100/80",
    icon: FiBookOpen,
    points: [
      "Create activities and set capacity, points, and schedules.",
      "Record attendance and keep students engaged.",
    ],
  },
  {
    title: "Students",
    tone: "from-emerald-400/20 to-emerald-100/80",
    icon: FiUser,
    points: [
      "Browse approved activities and join with one tap.",
      "Earn points for participation and track attendance.",
    ],
  },
  {
    title: "Management",
    tone: "from-amber-400/25 to-amber-100/80",
    icon: FiShield,
    points: [
      "Approve or reject activities from a single queue.",
      "See school-wide usage, users, and notifications.",
    ],
  },
];

const activityTiles = [
  { icon: FiFeather, label: "Outdoor & clubs", color: "text-amber-600 bg-amber-50" },
  { icon: FiMusic, label: "Arts & theater", color: "text-violet-600 bg-violet-50" },
  { icon: FiActivity, label: "Sports", color: "text-emerald-600 bg-emerald-50" },
  { icon: FiBarChart2, label: "STEM labs", color: "text-sky-600 bg-sky-50" },
  { icon: FiCpu, label: "Tech & coding", color: "text-orange-600 bg-orange-50" },
];

const platformFeatures = [
  { icon: FiBarChart2, title: "Reports", text: "Clear stats on activities and participation." },
  { icon: FiCalendar, title: "Scheduling", text: "Dates and locations in one structured calendar." },
  { icon: FiUsers, title: "Organization", text: "Roles for students, teachers, and admins." },
  { icon: FiShield, title: "Governance", text: "Approval workflow before activities go live." },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35 } },
};

function RevealSection({ id, className, children }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={sectionVariants}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function LandingPage() {
  return (
    <div id="top" className="min-h-screen bg-white font-sans text-slate-900">
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md"
      >
        <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={projectLogo}
              alt="ACT School"
              className="h-11 w-auto rounded-xl object-contain ring-1 ring-slate-200"
            />
            <span className="text-lg font-extrabold tracking-tight text-brand-navy">
              ACT School
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-sky-50 hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/signup"
              className="rounded-xl border-2 border-brand-orange px-4 py-2 text-sm font-bold text-brand-orange transition hover:bg-brand-orange/10"
            >
              Sign up
            </Link>
            <Link
              to="/login"
              className="rounded-xl bg-gradient-to-r from-brand-orange to-brand-orange-deep px-4 py-2 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:opacity-95"
            >
              Log in
            </Link>
          </div>
        </div>
      </motion.header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-sky-soft via-white to-sky-50/80">
          <motion.div
            aria-hidden
            initial={{ opacity: 0, x: 20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9 }}
            className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-sky-200/60 blur-3xl"
          />
          <motion.div
            aria-hidden
            initial={{ opacity: 0, x: -18, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-amber-200/40 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-sm font-bold uppercase tracking-widest text-sky-700"
              >
                School activity management, simplified
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-5xl lg:text-[2.75rem]"
              >
                Run school activities with clarity
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600"
              >
                One place for students to join events, teachers to manage sessions, and
                admins to approve and oversee the whole program.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-orange to-brand-orange-deep px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition hover:opacity-95"
                  >
                    Get started
                    <FiArrowRight className="h-5 w-5" />
                  </Link>
                </motion.div>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-2xl border-2 border-brand-navy/20 bg-white px-8 py-4 text-base font-bold text-brand-navy shadow-sm transition hover:border-brand-navy/40"
                >
                  How it works
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="relative"
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border border-sky-100 bg-white p-8 shadow-xl shadow-slate-900/10 ring-1 ring-slate-100"
              >
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase text-sky-600">
                      Live overview
                    </p>
                    <p className="text-lg font-bold text-brand-navy">
                      Activity dashboard
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    On track
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.1 }}
                  className="mt-6 grid grid-cols-3 gap-3"
                >
                  {[
                    { label: "Sessions", v: "32", c: "bg-sky-100 text-sky-800" },
                    { label: "Joined", v: "1.2k", c: "bg-amber-100 text-amber-900" },
                    { label: "Rate", v: "94%", c: "bg-emerald-100 text-emerald-800" },
                  ].map((b, index) => (
                    <motion.div
                      key={b.label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + index * 0.1 }}
                      className={`rounded-2xl p-4 ${b.c}`}
                    >
                      <p className="text-xs font-semibold opacity-80">{b.label}</p>
                      <p className="mt-1 text-2xl font-extrabold tabular-nums">{b.v}</p>
                    </motion.div>
                  ))}
                </motion.div>

                <div className="mt-6 flex gap-2">
                  <motion.div
                    initial={{ scaleY: 0.35 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.65, delay: 0.25 }}
                    className="h-28 flex-1 origin-bottom rounded-2xl bg-gradient-to-t from-sky-500/90 to-sky-400/70"
                  />
                  <motion.div
                    initial={{ scaleY: 0.35 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.65, delay: 0.33 }}
                    className="h-28 flex-1 origin-bottom rounded-2xl bg-gradient-to-t from-brand-orange/90 to-amber-400/70"
                  />
                </div>

                <p className="mt-4 text-center text-xs text-slate-500">
                  Preview illustration · your real metrics appear after sign-in
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <RevealSection id="how-it-works" className="border-t border-slate-100 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center text-3xl font-extrabold text-brand-navy sm:text-4xl"
            >
              How does ACT School work?
            </motion.h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
              Each role gets a tailored experience while sharing the same trusted data underneath.
            </p>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={staggerContainer}
              className="mt-14 grid gap-8 md:grid-cols-3"
            >
              {howCards.map((card) => (
                <motion.li
                  key={card.title}
                  variants={staggerItem}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className={`rounded-3xl border border-slate-100 bg-gradient-to-br ${card.tone} p-8 shadow-md shadow-slate-900/5`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-navy shadow-sm">
                    {createElement(card.icon, { className: "h-7 w-7" })}
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-brand-navy">{card.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {card.points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                        <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </RevealSection>

        <RevealSection id="activities" className="border-t border-slate-100 bg-brand-sky-soft/40 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center text-3xl font-extrabold text-brand-navy sm:text-4xl"
            >
              Available activities
            </motion.h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
              Support every kind of program your school runs—from clubs to labs to game day.
            </p>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={staggerContainer}
              className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-5"
            >
              {activityTiles.map((t) => (
                <motion.li
                  key={t.label}
                  variants={staggerItem}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 text-center shadow-md shadow-slate-900/5 ring-1 ring-slate-100 transition hover:shadow-lg"
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${t.color}`}>
                    {createElement(t.icon, { className: "h-7 w-7" })}
                  </span>
                  <span className="text-xs font-bold text-brand-navy">{t.label}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </RevealSection>

        <RevealSection id="features" className="border-t border-slate-100 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-center text-3xl font-extrabold text-brand-navy sm:text-4xl"
            >
              Platform features
            </motion.h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
              Everything you need to coordinate extracurricular life without spreadsheets and scattered messages.
            </p>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={staggerContainer}
              className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {platformFeatures.map((f) => (
                <motion.li
                  key={f.title}
                  variants={staggerItem}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-md shadow-slate-900/5"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-sky-700 shadow-inner">
                    {createElement(f.icon, { className: "h-7 w-7" })}
                  </div>
                  <h3 className="mt-4 font-bold text-brand-navy">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </RevealSection>

        <RevealSection className="border-t border-slate-100 bg-white py-16" id="">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-3 sm:px-6">
            {[
              { n: "500+", l: "Students engaged" },
              { n: "30+", l: "Active activity types" },
              { n: "95%", l: "Target participation rate" },
            ].map((s) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-3xl border border-sky-100 bg-brand-sky-soft/60 px-6 py-10 text-center shadow-sm"
              >
                <p className="text-4xl font-extrabold text-brand-navy">{s.n}</p>
                <p className="mt-2 text-sm font-semibold text-slate-600">{s.l}</p>
              </motion.div>
            ))}
          </div>
        </RevealSection>

        <RevealSection className="border-t border-slate-100 bg-gradient-to-r from-sky-100/80 via-sky-50 to-amber-50/80 py-20" id="">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-extrabold text-brand-navy sm:text-4xl"
            >
              Start improving school activities today
            </motion.h2>
            <p className="mt-4 text-slate-600">
              Create your school account or sign in to explore the dashboards built for your role.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
            >
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-brand-orange to-brand-orange-deep px-10 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-95"
              >
                Register your organization
              </Link>
              <a
                href="mailto:support@actschool.example"
                className="inline-flex items-center justify-center rounded-2xl border-2 border-brand-navy bg-brand-navy px-10 py-4 text-base font-bold text-white shadow-md transition hover:bg-brand-navy/90"
              >
                Request a demo
              </a>
            </motion.div>
          </div>
        </RevealSection>
      </main>

      <footer id="contact" className="border-t border-slate-800 bg-brand-navy py-12 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/abdelrahman.gabal.16/"
              className="rounded-xl border border-white/10 p-2 transition hover:bg-white/10"
              aria-label="Facebook"
            >
              <FiFacebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/_abdellrahman_gaball_/"
              className="rounded-xl border border-white/10 p-2 transition hover:bg-white/10"
              aria-label="Instagram"
            >
              <FiInstagram className="h-5 w-5" />
            </a>
            <a
              href="mailto:abdelrahmangaballl@gmail.com"
              className="rounded-xl border border-white/10 p-2 transition hover:bg-white/10"
              aria-label="Email"
            >
              <FiMail className="h-5 w-5" />
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="mailto:abdelrahmangaballl@gmail.com" className="hover:text-white">Contact us</a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} ACT School. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
