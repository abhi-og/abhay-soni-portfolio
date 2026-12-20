import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ExternalLink, Sparkles, Activity, Pill, ShieldCheck, FileText, 
  BookOpen, Users, Layers, Clock, X, ArrowLeft, ArrowRight, Eye,
  MousePointer, Code2, Terminal, Gamepad2, Sliders, Timer, Cpu, ToggleLeft
} from 'lucide-react';
import { GithubIcon } from './icons';

export function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDossierOpen, setIsDossierOpen] = useState(false);

  const books = [
    {
      id: "prescripto",
      title: "Prescripto",
      coverTitle: "Prescripto",
      subtitle: "AI CLINICAL WORKSPACE",
      fullTitle: "Prescripto — AI Clinical Workspace",
      year: "2026",
      badge: "IEEE Hackathon Project",
      subBadge: "Team Logiccoders",
      spineArt: "⚕️",
      coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
      tagline: "Intelligent prescription digitization and real-time clinical safety.",
      desc: "An AI-powered clinical workspace built during an IEEE Hackathon. Helps digitize doctor prescriptions, detect medication contraindications, match bioequivalent generic alternatives, and reinforce dosage compliance.",
      highlights: [
        { icon: FileText, label: "Prescription Digitization (OCR)", note: "Instant extraction from handwritten doctor notes" },
        { icon: ShieldCheck, label: "Medication Interaction Safety", note: "Real-time contraindication and allergy alerts" },
        { icon: Pill, label: "Generic Medicine Price Matching", note: "Matches affordable bioequivalent formulations" },
        { icon: Activity, label: "Dosage & Adherence Guidance", note: "Personalized scheduling and regimen reminders" }
      ],
      tags: ["AI / LLM", "Full-Stack", "Healthcare Tech", "Rapid Prototyping"],
      githubUrl: "https://github.com/Logic-Coders-Prescripto/PrescriptoPlus",
      liveUrl: null,
      primaryBtnText: "View on GitHub"
    },
    {
      id: "jee-tracker",
      title: "JEE Daily Sheet",
      coverTitle: "JEE Daily Sheet",
      subtitle: "PROGRESS TRACKER",
      fullTitle: "JEE Daily Sheet — Progress Tracker",
      year: "2026",
      badge: "Web App • Study System",
      subBadge: "Dual-Role Dashboard",
      spineArt: "🎯",
      coverImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
      tagline: "Dual-role accountability and syllabus tracking for competitive exams.",
      desc: "A daily preparation and accountability platform engineered for competitive engineering aspirants. Solves the mentor-student visibility gap with synchronized views for PCM chapter checklists, revision tracking, and previous-year question practice logging.",
      highlights: [
        { icon: Users, label: "Dual Interface: Student & Parent", note: "Shared real-time visibility without micro-management" },
        { icon: Layers, label: "PCM Chapter Syllabus Checklist", note: "Categorized tracking across Physics, Chem & Math" },
        { icon: Clock, label: "Daily Study Hours & PYQ Counts", note: "Quantitative accountability and pace measurement" },
        { icon: BookOpen, label: "Instant Local Caching & Sync", note: "Zero-latency persistence and fast offline loading" }
      ],
      tags: ["HTML5 / JS", "Study System", "Dark Mode UI", "PWA / Web App"],
      githubUrl: "https://github.com/abhi-og/jee-tracker",
      liveUrl: "https://abhi-og.github.io/jee-tracker/student-tracker.html",
      primaryBtnText: "Live Student Tracker"
    },
    {
      id: "gazemouse",
      title: "GazeMouse",
      coverTitle: "GazeMouse",
      subtitle: "EYE-TRACKING CURSOR",
      fullTitle: "GazeMouse — Hands-Free Cursor Control",
      year: "2026",
      badge: "Desktop App • macOS",
      subBadge: "Computer Vision",
      spineArt: "👁️",
      coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      tagline: "Minimalist macOS eye-tracking cursor control powered by webcam iris tracking.",
      desc: "Hands-free desktop mouse control using a MacBook webcam, MediaPipe FaceLandmarker, PyAutoGUI, and PyQt6. Features EMA-smoothed iris tracking, selectable wink or blink-timing clicks, live permission onboarding, and a global pause hotkey.",
      highlights: [
        { icon: MousePointer, label: "Iris-Based Gaze Control", note: "EMA smoothing, configurable sensitivity, deadzone & one-click recenter" },
        { icon: Eye, label: "Dual Click Modes (Wink & Blink)", note: "Left/right wink detection or double/long-blink timing with normal blink filtering" },
        { icon: Sliders, label: "4-Step Interactive Onboarding", note: "Live macOS Camera & Accessibility checks with an in-app click tester" },
        { icon: ShieldCheck, label: "Dashboard & Safety Failsafes", note: "Global Cmd+Shift+Space pause toggle, corner failsafe & modular OS layer" }
      ],
      tags: ["Python", "MediaPipe", "PyQt6", "PyAutoGUI", "Computer Vision"],
      githubUrl: "https://github.com/abhi-og/gazemouse",
      liveUrl: null,
      primaryBtnText: "View on GitHub"
    },
    {
      id: "codeforces-leetcode-theme",
      title: "CF × LeetCode",
      coverTitle: "CF LeetCode Theme",
      subtitle: "SPLIT-SCREEN IDE THEME",
      fullTitle: "Codeforces LeetCode Theme — Chrome Extension",
      year: "2026",
      badge: "Chrome Extension • MV3",
      subBadge: "Developer Tooling",
      spineArt: "💻",
      coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      tagline: "Transforms Codeforces into a sleek LeetCode-style split-screen IDE.",
      desc: "A Manifest V3 Chrome extension that redesigns Codeforces with an authentic LeetCode Dark interface, side-by-side problem/editor workspace, live contest stopwatch, sample testcase runner, and Easy/Medium/Hard difficulty mapping.",
      highlights: [
        { icon: Code2, label: "Dynamic Split-Screen IDE Workspace", note: "Problem statement on the left, multi-language editor & testcases on the right" },
        { icon: Terminal, label: "1-Click Run, Test & Submit", note: "Run against sample cases, auto-save code across C++/Python/Java/Rust/Go" },
        { icon: Timer, label: "Live Stopwatch & Rating Pills", note: "Built-in timer plus Easy / Medium / Hard pills mapped from CF ratings" },
        { icon: ToggleLeft, label: "Authentic Dark UI & Classic Toggle", note: "Full MathJax contrast support and 1-click toggle back to Classic View" }
      ],
      tags: ["Chrome Extension", "Manifest V3", "JavaScript", "CSS", "UI Redesign"],
      githubUrl: "https://github.com/abhi-og/codeforces-leetcode-theme",
      liveUrl: null,
      primaryBtnText: "View on GitHub"
    },
    {
      id: "padplay",
      title: "PadPlay",
      coverTitle: "PadPlay",
      subtitle: "GAMEPAD TO KEYBOARD",
      fullTitle: "PadPlay — Browser Game Controller Extension",
      year: "2026",
      badge: "Chrome Extension • Gaming",
      subBadge: "Gamepad API Engine",
      spineArt: "🎮",
      coverImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
      tagline: "Play keyboard-and-mouse browser games with any USB or Bluetooth controller.",
      desc: "A Chrome extension built on the browser Gamepad API that translates sticks, triggers, and buttons into realistic keyboard and virtual mouse inputs—complete with cross-origin game iframe injection, presets, and a live controller remapper.",
      highlights: [
        { icon: Gamepad2, label: "Gamepad-to-Keyboard & Mouse Engine", note: "Dispatches keydown/keyup, pointer moves, virtual cursor & click events" },
        { icon: Layers, label: "Cross-Origin Game Iframe Support", note: "Runs across all frames (all_frames) with per-site profiles on Poki & itch.io" },
        { icon: Sliders, label: "Built-In Presets & JSON Profiles", note: "WASD + Mouse, Platformer Arrows, Racing presets & custom export/import" },
        { icon: Cpu, label: "Live Controller Tester & Mapper", note: "Real-time raw axis/button detector backed by Node.js unit tests" }
      ],
      tags: ["Chrome Extension", "Gamepad API", "JavaScript", "Manifest V3", "Node Tests"],
      githubUrl: "https://github.com/abhi-og/PadPlay",
      liveUrl: null,
      primaryBtnText: "View on GitHub"
    }
  ];

  const selectedBook = books[selectedIndex] || books[0];

  const prevBook = () => {
    setSelectedIndex((prev) => (prev - 1 + books.length) % books.length);
  };

  const nextBook = () => {
    setSelectedIndex((prev) => (prev + 1) % books.length);
  };

  return (
    <section id="work" className="relative w-full py-28 sm:py-36 px-4 sm:px-6 bg-[#F4F3EF] scroll-mt-20 overflow-hidden select-none">
      
      {/* Top Faded Shade / Vignette (Gentle Ambient Depth from Intro) */}
      <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-black/[0.035] via-black/[0.01] to-transparent pointer-events-none z-10" />

      {/* Bottom Faded Shade & Seamless Transition towards Journey (#F5F6F3) */}
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-b from-transparent via-[#F5F6F3]/65 to-[#F5F6F3] pointer-events-none z-10" />
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-black/[0.03] via-black/[0.01] to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 inset-x-0 flex justify-center pointer-events-none z-10">
        <div className="w-full max-w-5xl h-px bg-gradient-to-r from-transparent via-[#DDDED8]/80 to-transparent" />
      </div>

      {/* Editorial Header */}
      <div className="max-w-6xl mx-auto space-y-10 relative z-20">
        
        <div className="border-b border-[#DDD9CE]/70 pb-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#5A5850] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#1C2E1E]" />
            <span>Selected Projects • Bookshelf</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-[#141412]">
            The Project Shelf
          </h2>
        </div>

        {/* ======================================================== */}
        {/* THE 3D BOOKSHELF ROW                                     */}
        {/* ======================================================== */}
        <div className="relative py-12 flex flex-col items-center justify-center">
          
          {/* Books Row Container */}
          <div 
            className="w-full max-w-5xl h-[420px] sm:h-[480px] flex items-center justify-center relative"
            style={{ perspective: '1600px' }}
          >
            {/* Horizontal Line Shelf Base */}
            <div className="absolute bottom-6 inset-x-2 sm:inset-x-10 h-[2px] bg-[#DDD9CE]" />
            <div className="absolute bottom-[22px] inset-x-6 sm:inset-x-14 h-4 bg-gradient-to-b from-black/8 to-transparent pointer-events-none" />

            {/* Standing Books Row */}
            <div className="relative flex items-end justify-center gap-2 sm:gap-5 md:gap-7 z-20 pb-6 w-full px-8 sm:px-14">
              {books.map((book, idx) => {
                const isSelected = selectedIndex === idx;

                return (
                  <div
                    key={book.id}
                    onClick={() => setSelectedIndex(idx)}
                    className="relative cursor-pointer transition-transform duration-300 shrink-0"
                    style={{ perspective: '1200px' }}
                  >
                    
                    {/* IF NOT SELECTED: Standing book spine in the shelf row */}
                    {!isSelected && (
                      <motion.div
                        whileHover={{ y: -22, rotateY: -8, scale: 1.03 }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        className="w-[36px] sm:w-[62px] md:w-[74px] h-[290px] sm:h-[350px] md:h-[380px] rounded-t-xs rounded-b-2xs overflow-hidden shadow-xl border-l border-t border-white/20 relative flex flex-col justify-between"
                        style={{
                          background: `linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 15%), linear-gradient(to bottom, #1E1C18, #110F0D)`,
                        }}
                      >
                        {/* Spine Top Artwork Emblem */}
                        <div className="pt-3 sm:pt-4 flex flex-col items-center gap-1.5">
                          <span className="text-xs sm:text-base md:text-lg opacity-90">{book.spineArt}</span>
                          <div className="w-4 sm:w-5 h-[1px] bg-white/20" />
                        </div>

                        {/* Spine Vertical Title Text */}
                        <div className="my-auto flex flex-col items-center justify-center h-[190px] sm:h-[235px] overflow-hidden">
                          <span 
                            className="text-[10px] sm:text-xs md:text-sm font-bold tracking-widest text-[#E6E3DB] whitespace-nowrap uppercase font-serif"
                            style={{ 
                              writingMode: 'vertical-rl',
                              textOrientation: 'mixed',
                              transform: 'rotate(180deg)'
                            }}
                          >
                            {book.title}
                          </span>
                        </div>

                        {/* Spine Bottom Vintage Badge */}
                        <div className="pb-2.5 sm:pb-3 flex flex-col items-center space-y-1">
                          <div className="w-4 sm:w-5 h-[1px] bg-white/20" />
                          <span className="hidden sm:block text-[8px] font-mono tracking-widest text-neutral-400 font-bold uppercase">
                            ABHAY
                          </span>
                          <span className="text-[6.5px] sm:text-[7.5px] font-mono tracking-widest text-white/60 border border-white/20 px-1 sm:px-1.5 py-0.5 rounded-2xs">
                            VOL.{idx + 1}
                          </span>
                        </div>

                        {/* Subtle tactile shadow crease on left and right */}
                        <div className="absolute inset-y-0 left-0 w-1 sm:w-1.5 bg-black/40 pointer-events-none" />
                        <div className="absolute inset-y-0 right-0 w-1 sm:w-1.5 bg-black/30 pointer-events-none" />
                      </motion.div>
                    )}

                    {/* IF SELECTED: Pulled completely forward, angled in 3D showing front cover & spine */}
                    {isSelected && (
                      <motion.div
                        layoutId="activePulledBook"
                        initial={{ scale: 0.9, y: 10 }}
                        animate={{ 
                          scale: 1.08, 
                          y: -28, 
                          rotateY: -22, 
                          rotateX: 4, 
                          z: 120 
                        }}
                        transition={{ type: "spring", stiffness: 280, damping: 22 }}
                        className="relative w-[178px] sm:w-[245px] md:w-[280px] h-[305px] sm:h-[370px] md:h-[400px] shadow-2xl rounded-r-sm rounded-l-xs overflow-hidden border border-white/30 cursor-pointer"
                        style={{
                          transformStyle: 'preserve-3d',
                          boxShadow: '25px 25px 50px rgba(0,0,0,0.35), -5px 10px 25px rgba(0,0,0,0.2)'
                        }}
                        onClick={() => setIsDossierOpen(true)}
                        title="Click to open project dossier"
                      >
                        {/* 3D BOOK COVER (Front Face) */}
                        <div className="w-full h-full relative bg-[#141815] text-white flex flex-col justify-between p-4 sm:p-6 overflow-hidden">
                          
                          {/* Background Artwork Image with vintage film wash */}
                          <div 
                            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105"
                            style={{ backgroundImage: `url(${book.coverImage})` }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                          {/* Cover Top Header */}
                          <div className="relative z-10 space-y-1">
                            <span className="text-[8px] sm:text-[10px] font-mono tracking-widest text-neutral-400 uppercase block">
                              AN ABHAY SONI PRODUCTION • {book.year}
                            </span>
                            <div className="w-8 h-[1px] bg-white/40" />
                          </div>

                          {/* Center Cover Art & Title */}
                          <div className="relative z-10 my-auto text-center py-4">
                            <span className="text-xl sm:text-3xl mb-2 block">{book.spineArt}</span>
                            <h3 className="text-lg sm:text-2xl md:text-[25px] font-serif font-black tracking-tight text-white uppercase leading-tight drop-shadow-md">
                              {book.coverTitle || book.title}
                            </h3>
                            <span className="text-[9px] sm:text-[11px] font-mono tracking-widest text-emerald-400 mt-2 inline-block font-semibold">
                              {book.subtitle}
                            </span>
                          </div>

                          {/* Cover Footer & Vintage Tape Badge */}
                          <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/20">
                            <span className="text-[8px] sm:text-[9px] font-mono text-neutral-300 truncate max-w-[100px] sm:max-w-none">
                              {book.badge}
                            </span>
                            <div className="flex items-center gap-1 sm:gap-1.5 bg-white/10 px-1.5 sm:px-2 py-0.5 rounded-xs border border-white/20 shrink-0">
                              <span className="text-[7px] sm:text-[8px] font-mono font-bold tracking-widest text-white">NST</span>
                              <span className="text-[7px] sm:text-[8px] font-mono text-neutral-400">VOL.{idx + 1}</span>
                            </div>
                          </div>

                          {/* Inspect Eye Action Button */}
                          <motion.div 
                            whileHover={{ scale: 1.15 }}
                            className="absolute bottom-5 left-1/2 -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-black flex items-center justify-center shadow-xl border border-neutral-300 z-20"
                          >
                            <Eye className="w-4 h-4 text-[#1C2E1E]" />
                          </motion.div>

                          {/* Left spine depth shadow */}
                          <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/80 to-transparent pointer-events-none" />
                        </div>

                        {/* Top Page Edge of the Pulled Book */}
                        <div className="absolute top-0 right-0 w-full h-2 bg-[#F6F4EE] border-b border-neutral-400 opacity-90 shadow-inner" />
                      </motion.div>
                    )}

                  </div>
                );
              })}
            </div>

            {/* Left / Right Arrow Controls */}
            <button
              onClick={prevBook}
              className="absolute left-0 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white border border-[#DDD9CE] shadow-sm flex items-center justify-center text-[#1C2E1E] transition-all cursor-pointer z-30"
              title="Previous project"
              aria-label="Previous project"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={nextBook}
              className="absolute right-0 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white border border-[#DDD9CE] shadow-sm flex items-center justify-center text-[#1C2E1E] transition-all cursor-pointer z-30"
              title="Next project"
              aria-label="Next project"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Shelf Selector Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-2 px-2">
            {books.map((book, idx) => {
              const active = selectedIndex === idx;
              return (
                <button
                  key={book.id}
                  onClick={() => setSelectedIndex(idx)}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#1C2E1E] text-white border-[#1C2E1E] shadow-xs'
                      : 'bg-white/70 text-[#5A5850] border-[#DDD9CE] hover:bg-white hover:text-[#141412]'
                  }`}
                >
                  0{idx + 1} · {book.title}
                </button>
              );
            })}
          </div>

          {/* Bottom Title & Details */}
          <div className="text-center mt-6 space-y-2">
            <h4 className="text-2xl sm:text-3xl font-serif text-[#141412] tracking-tight">
              {selectedBook.fullTitle}
            </h4>
            <div className="text-xs font-mono font-bold tracking-widest text-emerald-800 uppercase">
              {selectedBook.badge} • {selectedBook.subBadge} • {selectedBook.year}
            </div>
            <p className="text-xs sm:text-sm text-[#5A5850] max-w-lg mx-auto leading-relaxed pt-1">
              {selectedBook.desc}
            </p>

            {/* Action buttons under book */}
            <div className="pt-4 flex items-center justify-center gap-3">
              <button
                onClick={() => setIsDossierOpen(true)}
                className="inline-flex items-center gap-2 bg-[#1C2E1E] text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium hover:bg-[#2A442D] transition-colors shadow-sm cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Open Project Dossier</span>
              </button>

              {selectedBook.liveUrl && (
                <a
                  href={selectedBook.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white border border-[#DDD9CE] text-[#141412] px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium hover:border-black transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              )}

              <a
                href={selectedBook.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-white border border-[#DDD9CE] text-[#141412] px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium hover:border-black transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* ======================================================== */}
      {/* FULL PROJECT DOSSIER MODAL (OPENS WHEN BOOK IS CLICKED)   */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isDossierOpen && selectedBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDossierOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* The Opened Book Spread */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", stiffness: 280, damping: 25 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden z-10 my-auto"
            >
              
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#FAFBF9] border-b border-[#E8EAE6]">
                <button
                  onClick={() => setIsDossierOpen(false)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1C2E1E] hover:text-emerald-700 transition-colors group cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  <span>Return to Shelf</span>
                </button>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-[#738273] tracking-wider uppercase">
                    {selectedBook.badge} • {selectedBook.year}
                  </span>
                  <button
                    onClick={() => setIsDossierOpen(false)}
                    className="w-8 h-8 rounded-full bg-neutral-200/70 hover:bg-neutral-300 flex items-center justify-center text-neutral-700 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 2-Column Content Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-150">
                
                {/* Left Column: Cover & Summary */}
                <div className="lg:col-span-5 p-7 sm:p-9 bg-gradient-to-b from-[#FAFBF9] to-white flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-[#1C2E1E] text-white text-xs px-3 py-1 rounded-full font-medium">
                        {selectedBook.badge}
                      </span>
                      <span className="text-xs text-[#5A635A] font-medium border border-neutral-200 bg-white px-2.5 py-0.5 rounded-full">
                        {selectedBook.subBadge}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-black leading-tight">
                      {selectedBook.fullTitle}
                    </h3>

                    <p className="text-sm font-medium text-emerald-800 leading-snug">
                      "{selectedBook.tagline}"
                    </p>

                    <p className="text-sm text-[#5A635A] leading-relaxed pt-1">
                      {selectedBook.desc}
                    </p>
                  </div>

                  {/* Stack */}
                  <div className="pt-4 border-t border-neutral-100">
                    <span className="text-xs font-semibold text-black uppercase tracking-wider block mb-2">
                      Technologies & Methods:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedBook.tags.map(t => (
                        <span key={t} className="text-xs font-medium bg-neutral-100 text-[#4A554A] px-2.5 py-1 rounded-md border border-neutral-200/60">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Capabilities & Action Links */}
                <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-6 bg-white">
                  
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-black uppercase tracking-wider block">
                      Core Architecture & Capabilities:
                    </span>
                    <div className="grid grid-cols-1 gap-3">
                      {selectedBook.highlights.map((h, i) => {
                        const Icon = h.icon;
                        return (
                          <div 
                            key={i}
                            className="p-3.5 rounded-2xl bg-[#FAFBF9] border border-[#E8EAE6] flex items-start gap-3.5"
                          >
                            <div className="w-8 h-8 rounded-xl bg-white border border-[#E2E4DE] flex items-center justify-center shrink-0 text-[#2D4A30] shadow-2xs mt-0.5">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-black leading-snug">
                                {h.label}
                              </h4>
                              <p className="text-xs text-[#5A635A] leading-relaxed mt-0.5">
                                {h.note}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="pt-6 border-t border-neutral-150 flex flex-wrap items-center gap-3">
                    {selectedBook.liveUrl ? (
                      <>
                        <a
                          href={selectedBook.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-[#1C2E1E] text-white px-5 py-3 rounded-full text-xs sm:text-sm font-medium hover:bg-[#2A442D] transition-colors shadow-sm"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>{selectedBook.primaryBtnText}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-70 ml-0.5" />
                        </a>
                        <a
                          href={selectedBook.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-white border border-[#E5E7E5] text-black px-4 py-3 rounded-full text-xs sm:text-sm font-medium hover:border-black transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>GitHub Repository</span>
                        </a>
                      </>
                    ) : (
                      <>
                        <a
                          href={selectedBook.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-[#1C2E1E] text-white px-5 py-3 rounded-full text-xs sm:text-sm font-medium hover:bg-[#2A442D] transition-colors shadow-sm"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>{selectedBook.primaryBtnText}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-70 ml-0.5" />
                        </a>
                        <span className="text-xs text-[#738273] flex items-center gap-1.5 ml-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span>Active Open-Source Project</span>
                        </span>
                      </>
                    )}
                  </div>

                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default ProjectsSection;
