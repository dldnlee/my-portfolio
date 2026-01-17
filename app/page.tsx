"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const navLinks = [
  { name: "PROJECTS", href: "#projects" },
  { name: "SKILLS", href: "#skills" },
  { name: "EXPERIENCE", href: "#experience" },
  { name: "CONTACT", href: "#contact" },
];

const socialLinks = [
  { name: "GITHUB", href: "https://github.com/eunwonlee" },
  { name: "LINKEDIN", href: "https://linkedin.com/in/eunwonlee" },
  { name: "EMAIL", href: "mailto:eunwon.lee@yonsei.ac.kr" },
];

const frontendSkills = [
  { title: "React / Next.js" },
  { title: "TypeScript / JavaScript" },
  { title: "Flutter / Dart" },
  { title: "Tailwind CSS" },
  { title: "Vue.js" },
];

const backendSkills = [
  { title: "Python" },
  { title: "Firebase (Storage, Functions)" },
  { title: "MySQL / PostgreSQL" },
  { title: "Supabase / PocketBase" },
  { title: "Spring Framework" },
];

const toolsSkills = [
  { title: "Git / GitHub" },
  { title: "Vercel / Firebase Hosting" },
  { title: "Figma" },
  { title: "Prompt Engineering / AI Tools" },
  { title: "REST APIs" },
];

const experienceList = [
  { year: "2025", title: "Tech Lead | Startup (Custom Apparel Platform)" },
  { year: "2025", title: "Full Stack Developer | E-commerce Shopping Mall" },
  { year: "2025", title: "Full Stack Developer | Startup (Landing & ERP)" },
  { year: "2023", title: "Full Stack Developer | SoulTalk App Startup" },
  { year: "2023", title: "Frontend Developer | Bootcamp Project" },
];

const journeyMilestones = [
  {
    period: "Early Years",
    title: "Growing Up Globally",
    description: "Raised across Indonesia, USA, and back to Indonesia, I developed native-level English proficiency and a multicultural perspective that shapes how I approach problem-solving and collaboration.",
  },
  {
    period: "2020 - Present",
    title: "Yonsei University",
    description: "Studying Applied Information Engineering at one of Korea's top universities. Earned the Freshman Excellence Award and multiple awards for app/web programming projects.",
  },
  {
    period: "2022 - 2023",
    title: "Military Service",
    description: "Served at the Capital Defense Command where I discovered my developer mindset by creating VBA automation tools that reduced manual work by 80%, even without internet access.",
  },
  {
    period: "2023 - Present",
    title: "Professional Journey",
    description: "From bootcamp to startup roles, I've grown into a full-stack developer building real products — from Flutter apps to Next.js platforms handling 400+ orders.",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Left Nav */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="nav-link text-xs lg:text-sm font-medium tracking-wider text-gray-900 hover:text-[#7eb8da] transition-colors"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>

            {/* Current Role Indicator - Mobile */}
            <div className="md:hidden flex items-center">
              <span className="text-[#7eb8da] mr-1">→</span>
              <span className="text-xs font-medium">Full Stack Dev</span>
            </div>

            {/* Logo */}
            <motion.div
              className="absolute left-1/2 transform -translate-x-1/2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <Link href="/" className="text-2xl sm:text-3xl font-light tracking-[0.3em] text-gray-900">
                EWL
              </Link>
            </motion.div>

            {/* Right Nav - Social */}
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] lg:text-xs font-medium text-gray-600 hover:text-[#7eb8da] transition-colors"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  ({link.name})
                </motion.a>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Current Role Indicator - Desktop */}
          <motion.div
            className="hidden md:flex items-center pb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-[#7eb8da] mr-2">→</span>
            <span className="text-sm font-medium">Full Stack Developer</span>
          </motion.div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen overflow-hidden pt-20 sm:pt-24">
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{ y: heroImageY, opacity: heroOpacity }}
        >
          <div className="relative w-full h-full bg-gradient-to-b from-gray-100 to-gray-200">
            <Image
              src="/hero-portrait.svg"
              alt="Developer Portrait"
              fill
              className="object-cover object-top"
              priority
              sizes="100vw"
            />
          </div>
        </motion.div>

        {/* Hero Text Overlay */}
        <motion.div
          className="absolute bottom-16 sm:bottom-24 left-1/2 transform -translate-x-1/2 text-center z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wider drop-shadow-lg">
            <span className="block mb-2">Eunwon Lee</span>
            <span className="block text-lg sm:text-xl md:text-2xl font-normal tracking-[0.2em]">FULL STACK DEVELOPER</span>
          </h1>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section id="about" className="bg-[#7eb8da] text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Left Column */}
            <div className="lg:col-span-5">
              <motion.h2
                className="text-3xl sm:text-4xl lg:text-5xl font-light mb-4"
                variants={fadeInUp}
              >
                About Me
              </motion.h2>
              <motion.p
                className="text-sm sm:text-base opacity-90 mb-8"
                variants={fadeInUp}
              >
                SOFTWARE ENGINEER | YONSEI UNIVERSITY
              </motion.p>
              <motion.p
                className="text-sm sm:text-base leading-relaxed opacity-90"
                variants={fadeInUp}
              >
                I&apos;m a full-stack developer who thrives on turning inefficiencies
                into elegant solutions. My journey started during military service,
                where I built automation tools with VBA — and I haven&apos;t stopped
                problem-solving since.
              </motion.p>
              <motion.p
                className="text-sm sm:text-base leading-relaxed opacity-90 mt-4"
                variants={fadeInUp}
              >
                With experience across React, Next.js, Flutter, and backend technologies,
                I&apos;ve built everything from mobile apps to e-commerce platforms.
                I pick up new technologies fast and deliver results that matter.
              </motion.p>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 lg:col-start-8">
              <motion.div
                className="flex justify-end mb-8"
                variants={fadeInRight}
              >
                <a
                  href="https://github.com/eunwonlee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium hover:underline transition-all"
                >
                  View GitHub
                </a>
              </motion.div>
              <motion.p
                className="text-sm sm:text-base leading-relaxed opacity-90"
                variants={fadeInUp}
              >
                Growing up across Indonesia and the USA gave me a global perspective
                and native English skills (TOEIC 955, Speaking 200). I communicate
                effectively and adapt quickly to any environment.
              </motion.p>
              <motion.p
                className="text-sm sm:text-base leading-relaxed opacity-90 mt-4"
                variants={fadeInUp}
              >
                I believe in getting things done right. Whether it&apos;s a startup MVP
                or a complex enterprise tool, I bring reliability, fast learning,
                and a commitment to quality. Let&apos;s build something great together.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Journey Section - Timeline */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 mb-12 sm:mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            My Journey
          </motion.h2>

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline Line */}
            <motion.div
              className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 sm:-translate-x-1/2"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              style={{ originY: 0 }}
            />

            {/* Timeline Items */}
            {journeyMilestones.map((milestone, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center mb-12 last:mb-0 ${
                  index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                {/* Timeline Dot */}
                <motion.div
                  className="absolute left-4 sm:left-1/2 w-4 h-4 bg-[#7eb8da] rounded-full border-4 border-white shadow-md sm:-translate-x-1/2 z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
                />

                {/* Animated Pulse Ring */}
                <motion.div
                  className="absolute left-4 sm:left-1/2 w-4 h-4 bg-[#7eb8da] rounded-full sm:-translate-x-1/2 z-0"
                  initial={{ scale: 1, opacity: 0.6 }}
                  whileInView={{ scale: 2.5, opacity: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.2 + 0.3 }}
                />

                {/* Content Card */}
                <motion.div
                  className={`ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? "sm:pr-8 sm:text-right" : "sm:pl-8 sm:text-left"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    <motion.span
                      className="inline-block text-xs font-semibold text-[#7eb8da] uppercase tracking-wider mb-2"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.2 + 0.4 }}
                    >
                      {milestone.period}
                    </motion.span>
                    <motion.h3
                      className="text-xl font-medium text-gray-900 mb-2"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.2 + 0.5 }}
                    >
                      {milestone.title}
                    </motion.h3>
                    <motion.p
                      className="text-sm text-gray-600 leading-relaxed"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.2 + 0.6 }}
                    >
                      {milestone.description}
                    </motion.p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Gallery Section */}
      <section id="projects" className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <motion.div
            className="relative aspect-[3/4] md:aspect-auto md:h-[80vh] overflow-hidden"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/gallery-portrait.svg"
              alt="Project Screenshot"
              fill
              className="object-cover image-hover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end p-8">
              <div className="text-white">
                <h3 className="text-2xl font-light mb-2">E-Commerce Shopping Mall</h3>
                <p className="text-sm opacity-80">Next.js • Payment Integration • 400+ Orders</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="relative aspect-[3/4] md:aspect-auto md:h-[80vh] overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Image
              src="/gallery-nature.svg"
              alt="Project Screenshot"
              fill
              className="object-cover image-hover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end p-8">
              <div className="text-white">
                <h3 className="text-2xl font-light mb-2">SoulTalk Mobile App</h3>
                <p className="text-sm opacity-80">Flutter • Firebase • MySQL • Spring</p>
              </div>
            </div>
            {/* View More Button */}
            <motion.a
              href="#"
              className="absolute top-4 right-4 sm:top-8 sm:right-8 px-4 py-2 bg-[#7eb8da] text-white text-sm font-medium rounded hover:bg-[#5a9fc4] transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Projects
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-[#7eb8da] text-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl sm:text-4xl lg:text-5xl font-light mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Skills & Technologies
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {/* Frontend */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-lg font-medium mb-6">Frontend</h3>
              <ul className="space-y-3">
                {frontendSkills.map((item, index) => (
                  <motion.li
                    key={index}
                    className="text-sm opacity-90 flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {item.title}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Backend */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-lg font-medium mb-6">Backend</h3>
              <ul className="space-y-3">
                {backendSkills.map((item, index) => (
                  <motion.li
                    key={index}
                    className="text-sm opacity-90 flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {item.title}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Tools */}
            <motion.div variants={fadeInUp}>
              <h3 className="text-lg font-medium mb-6">Tools & DevOps</h3>
              <ul className="space-y-3">
                {toolsSkills.map((item, index) => (
                  <motion.li
                    key={index}
                    className="text-sm opacity-90 flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="w-1.5 h-1.5 bg-white rounded-full" />
                    {item.title}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Experience */}
          <motion.div
            id="experience"
            className="mt-12 sm:mt-16 lg:mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-lg font-medium mb-6">Experience</h3>
            <ul className="space-y-3 max-w-3xl">
              {experienceList.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex flex-col sm:flex-row sm:gap-4 text-sm opacity-90"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="font-medium min-w-[50px]">{item.year}</span>
                  <span>{item.title}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* CTA Branding */}
          <motion.div
            id="contact"
            className="mt-16 sm:mt-20 lg:mt-24 flex flex-col sm:flex-row items-start sm:items-end justify-between"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div>
              <p className="text-xs opacity-60 mb-2">Available for freelance</p>
              <a
                href="mailto:eunwon.lee@yonsei.ac.kr"
                className="text-sm hover:underline"
              >
                sungeun8877@gmail.com
              </a>
            </div>
            <motion.h2
              className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-wider mt-8 sm:mt-0"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              LET&apos;S TALK
            </motion.h2>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              © 2025 Eunwon Lee. Built with Next.js & Tailwind CSS.
            </p>
            <div className="flex items-center space-x-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-500 hover:text-[#7eb8da] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
