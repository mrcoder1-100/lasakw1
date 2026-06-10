"use client";

import React, { useEffect, useMemo, useState, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import VirtualCADSandbox from "@/components/VirtualCADSandbox";
import IntroScreen from "@/components/IntroScreen";
import GooeyNav from "@/components/GooeyNav";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  Check,
  ChevronRight,
  CircuitBoard,
  DraftingCompass,
  Factory,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Settings,
  Sparkles,
  Target,
  Users,
  X,
} from "lucide-react";

type Course = {
  title: string;
  category: string;
  duration: string;
  image: string;
  description: string;
  tools: string[];
  topics: string[];
  projects: string[];
};

const navItems = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "courses", label: "COURSES" },
  { id: "placements", label: "PLACEMENTS" },
  { id: "contact", label: "CONTACT" },
];

const heroCourses = [
  "AutoCAD",
  "SolidWorks",
  "Creo",
  "CATIA",
  "NX CAD",
  "Inventor",
  "ANSYS",
  "HyperMesh",
  "ANSA",
  "CFD",
  "Wiring Harness",
  "MasterCAM",
  "NX CAM",
  "3D Printing",
];

const objectives = [
  ["Reading Industrial Drawing", DraftingCompass],
  ["Sketching", Target],
  ["3D Modelling", Settings],
  ["Assembly Design", CircuitBoard],
  ["Drafting", GraduationCap],
  ["GD&T", Award],
  ["Real-Time Projects", Factory],
  ["Soft Skills", Users],
];

const whyChoose = [
  "ISO Certified Courses",
  "Affordable Fees",
  "Flexible Timing",
  "Real-Time Industrial Project Experience",
  "Soft Skill Training",
  "Flexible Classroom + Online Training",
  "100% Placement Assistance & Guidance",
];

const courses: Course[] = [
  {
    title: "AutoCAD",
    category: "Design Courses",
    duration: "30 Hrs",
    image: "/images/gear/12.jpg",
    description: "Professional 2D drafting, detailing, 3D modelling documentation, and machine drawing workflows.",
    tools: ["AutoCAD", "Blocks and Attributes", "Layouts and Plotting"],
    topics: ["Concept of graphical language", "Designing concepts", "Drawing settings", "Simple sketches: line, arc, circle, ellipse, polygon", "Part drawing", "Assembly drawing", "Complicated sketches", "Sectional and isometric views", "Tolerance concepts in machine drawing", "Text, annotations, and dimensions", "Blocks and attributes", "Linking, sharing, exporting, printing, and layout"],
    projects: ["Part drawing documentation", "Assembly drawing sheet", "Sectional and isometric drawing set"],
  },
  {
    title: "SolidWorks",
    category: "Design Courses",
    duration: "60 Hrs",
    image: "/images/gear/35.jpg",
    description: "Easy-to-use 3D mechanical CAD training for modelling, assemblies, drawings, and project work.",
    tools: ["SolidWorks", "Sheet Metal", "Surface", "Weldments", "Motion Simulation"],
    topics: ["Sketch toolbar for 2D sketching", "Features toolbar for 3D modelling", "Heads-up view toolbar", "Sheet metal designing", "Surface", "Weldments", "Mould designing", "Assembly drawing", "Drawing", "Images to 3D model", "Introduction to motion simulation and process", "GD&T symbols"],
    projects: ["Case studies from the brochure", "Assembly drawing project", "3D model from image reference"],
  },
  {
    title: "Creo",
    category: "Design Courses",
    duration: "60 Hrs",
    image: "/images/gear/58.jpg",
    description: "PTC Creo product design training from initial concept through parametric 3D modelling.",
    tools: ["Creo Parametric", "Sheet Metal", "Surface Modelling", "Drafting"],
    topics: ["Concept of parametric 3D modelling", "Drawing settings", "Top-down and bottom-up design procedures", "Creating parts", "Assembly designing", "Sheet metal designing", "Surface modelling", "Drafting", "Photo-realistic images", "GD&T symbols"],
    projects: ["Parametric part model", "Assembly design workflow", "Drafting and GD&T documentation"],
  },
  {
    title: "CATIA",
    category: "Design Courses",
    duration: "65 Hrs",
    image: "/images/gear/74.jpg",
    description: "Process-centric CAD/CAM training for automotive, machinery, plant design, and shipbuilding workflows.",
    tools: ["CATIA", "Generative Shape Design", "Drafting"],
    topics: ["Concept of parametric 3D modelling", "Drawing settings", "Top-down and bottom-up design procedures", "Creating parts", "Assembly designing", "Sheet metal designing", "Surface modelling", "Drafting", "Photo-realistic images", "GD&T symbols"],
    projects: ["Automotive component modelling", "Assembly design workflow", "Drafting and GD&T documentation"],
  },
  {
    title: "NX CAD",
    category: "Design Courses",
    duration: "72 Hrs",
    image: "/images/gear/88.jpg",
    description: "NX training for beginners and experienced users who work with NX on a regular basis.",
    tools: ["NX CAD", "Assembly Modelling", "Surface Modelling", "Sheet Metal"],
    topics: ["Introduction", "Drawing sketches for solid models", "Geometric and dimensional sketch constraints", "Editing, extruding, and revolving sketches", "Datum plane coordinate system", "Advanced modelling tools I and II", "Editing features", "Assembly modelling I and II", "Surface modelling", "Advanced surface modelling", "Drawing view generation and dimensioning", "Sheet metal", "Introduction to mechatronics concept design", "GD&T symbols"],
    projects: ["Solid model sketch workflow", "Assembly modelling project", "Drawing view and dimensioning sheet"],
  },
  {
    title: "Autodesk Inventor",
    category: "Design Courses",
    duration: "70 Hrs",
    image: "/images/gear/102.jpg",
    description: "Mechanical CAD training for creating, analyzing, and documenting mechanical designs.",
    tools: ["Autodesk Inventor", "Sheet Metal", "Projection Drawing", "Motion Simulation"],
    topics: ["Sketch toolbar for 2D sketching", "Features toolbar for 3D modelling", "Heads-up view toolbar", "Sheet metal designing", "Assembly drawing", "Drawing", "Projection drawing", "Introduction to motion simulation and process", "Case studies and projects", "GD&T symbols"],
    projects: ["2D sketch to 3D model", "Assembly drawing", "Motion simulation introduction project"],
  },
  {
    title: "ANSYS",
    category: "Analysis Courses",
    duration: "145 Hrs",
    image: "/images/gear/118.jpg",
    description: "Finite element analysis training for structural and thermal simulation, design validation, and optimization.",
    tools: ["ANSYS", "Meshing", "FEA Workflow"],
    topics: ["Concept of FEA", "The GUI", "Graphics and picking", "Database and files", "Introduction of ANSYS", "Basics of meshing with ANSYS", "Nodes and element types for structural and thermal analysis", "Linear static analysis", "Non-linear static analysis", "Modal analysis", "Buckling analysis", "Dynamic analysis", "FEM case studies", "Industry problems"],
    projects: ["Structural response study", "Thermal analysis model", "FEM case study and industry problem"],
  },
  {
    title: "HyperMesh",
    category: "Analysis Courses",
    duration: "145 Hrs",
    image: "/images/gear/130.jpg",
    description: "CAD-to-FEA pre-processing training for meshing, connectors, simulation setup, and design response study.",
    tools: ["HyperMesh", "FEA Pre-processing", "1D/2D/3D Meshing"],
    topics: ["Concept of FEA", "The GUI", "Graphics and picking", "Database and files", "Introduction of HyperMesh", "Basics of meshing with HyperMesh", "Nodes and element types for structural and thermal analysis", "1D, 2D, and 3D meshing", "Pre-processing", "Connectors", "Linear static analysis", "Non-linear static analysis", "FEM case studies", "Industry problems"],
    projects: ["CAD model preparation", "Meshed component model", "Industry FEA problem"],
  },
  {
    title: "ANSA",
    category: "Analysis Courses",
    duration: "125 Hrs",
    image: "/images/gear/145.jpg",
    description: "Specialized pre-processing for CFD and FEA: cleanup, healing, meshing, and assembly connections.",
    tools: ["ANSA", "CAD Translators", "Surface and Volume Mesh"],
    topics: ["Introduction", "Theory of FEA", "Basics of the ANSA GUI", "Translator settings", "CAD geometry cleanup and healing", "Surface and volume mesh creation", "1D meshing: rod, bar, rigids, RBE3", "2D meshing and industry guidelines", "3D tetra and hexa meshing", "Quality checks and quality parameters", "Assembly connections: spot welds, seam welds, bolted connection, adhesives"],
    projects: ["CAD cleanup project", "Surface and volume mesh project", "Assembly connection setup"],
  },
  {
    title: "CFD",
    category: "Analysis Courses",
    duration: "115 Hrs",
    image: "/images/gear/158.jpg",
    description: "Computational fluid dynamics training for fluid flow, heat transfer, turbulence, and case studies.",
    tools: ["ANSYS Fluent", "Mesh Generation", "CFD Post-processing"],
    topics: ["Introduction to CFD", "Basic fluid flow and CFD", "ANSYS Fluent and mesh generation", "Materials", "Boundary condition setup", "Cell zones: fluid and solid", "Porous media", "Solver theory and solver settings", "Convergence and accuracy", "Unsteady flow modelling", "Pressure and velocity fluid flow modelling", "Turbulence modelling", "Aerodynamics modelling", "Turbo machinery", "Heat transfer modelling", "Transient flow modelling", "Post processing and case studies"],
    projects: ["Transient compressible flow through a nozzle diffuser", "Cyclone separator and airfoil", "Centrifugal pump and race car design", "Manifold flow analysis", "Axial fan simulation"],
  },
  {
    title: "Wiring Harness CATIA",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/170.jpg",
    description: "CATIA V5 electrical harness training for automotive and electrical pathway routing designs.",
    tools: ["CATIA V5 Electrical Harness", "Electrical Assembly Design Workbench"],
    topics: ["Introduction", "Connectors and Components Placement", "Wire Bundle Definition & Routing", "Electrical part design library", "Electrical assembly design workbench", "CATIA V5 electrical harness assembly workbench", "Electrical components and materials for automotive harnesses"],
    projects: ["Harness layout from scratch", "Electrical harness assembly workbench", "Real job experience project and advice"],
  },
  {
    title: "Wiring Harness Creo",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/180.jpg",
    description: "Creo Parametric wiring harness training for heavy vehicles and motorsport electrical packaging.",
    tools: ["Creo Electrical Harness Routing", "Cabling Workbench"],
    topics: ["Introduction to Cabling in Creo", "Creo electrical harness assembly workbench", "Routing Wires and Cables", "Motorsport and Formula One harness materials", "Creating cabling flat states & manufacturing documentation"],
    projects: ["Motorsport wiring routing", "Harness layout from schematic", "Real job experience project and advice"],
  },
  {
    title: "MasterCAM",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/184.jpg",
    description: "CAD/CAM training for 2D and 3D design, complex geometry, milling operations, and G-code generation.",
    tools: ["MasterCAM Design", "CAD/CAM Workflow", "G-code and M-code"],
    topics: ["Introduction", "Geometry creation", "Geometry modification", "Solid creation", "Solid modification", "Milling operation", "Blank and tool creation", "Cut levels option", "Generate G-code and M-code", "Multi-axis operation"],
    projects: ["Geometry creation and modification", "Milling operation setup", "G-code and M-code generation"],
  },
  {
    title: "NX CAM",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/194.jpg",
    description: "Siemens NX CAM training for a unified design-to-manufacturing workflow.",
    tools: ["NX CAM", "NX CAD Integration", "G-code and M-code"],
    topics: ["Introduction", "Geometry creation", "Geometry modification", "Solid creation", "Solid modification", "3-axis milling operation", "Cutting parameters and non-cutting moves", "Blank and tool creation", "Cut levels option", "Generate G-code and M-code", "Multi-axis operation"],
    projects: ["3-axis milling program", "Tool and blank setup", "Manufacturing output generation"],
  },
  {
    title: "3D Printing",
    category: "Specialized Courses",
    duration: "45 Hrs",
    image: "/images/gear/200.jpg",
    description: "Additive manufacturing workflow from CAD preparation to print settings and finishing.",
    tools: ["Simplify3D", "Tinkercad", "Cura", "Slicer Settings"],
    topics: ["Introduction", "Types of 3D printers", "Types of filaments", "Slicing", "Slicer settings", "Simplify3D for 3D printing", "Tinkercad for 3D printing", "Cura for 3D printing", "Materials for 3D printing", "Printing your design", "Finishing your 3D prints", "Cost estimation for 3D printed parts", "3D printing resources", "Challenges in manufacturing"],
    projects: ["Print-ready digital model", "Sliced 3D printing setup", "Finished 3D printed part costing"],
  },
];

const recruiters = [
  "CADOpt Technologies",
  "Capgemini",
  "Radisson BLU",
  "HCL",
  "PROMINANCE",
  "KKR Precision Components",
  "DesignTech",
  "AXISCADES",
  "CLOSENSE 26",
  "EUROTECH",
  "ARR KAY",
  "Roots",
  "Pricol",
  "HIROTEC",
  "Craftsman",
  "Bull",
  "Power Engineering Source",
  "Logesh Ganga Looms"
];

const achievers = [
  { name: "Kishore", role: "Design Engineer", package: "3.45 LPA", company: "CADOpt Technologies" },
  { name: "Lithin", role: "Design Engineer", package: "2.6 LPA", company: "LCB" },
  { name: "Ganesh Pradeep V", role: "Design Engineer", package: "3 LPA", company: "CADOpt Technologies" },
  { name: "Ashok G", role: "Design Engineer", package: "2.9 LPA", company: "CADOpt Technologies" },
  { name: "Muthu Lingam", role: "Design Engineer", package: "4.7 LPA", company: "SMH Engineering" },
  { name: "Dharsan V", role: "Design Engineer", package: "3.5 LPA", company: "DesignTech" },
  { name: "Vishnukumar V", role: "Design Engineer", package: "3 LPA", company: "DesignTech" },
  { name: "Saravanakumar", role: "Design Engineer", package: "3 LPA", company: "CADOpt Technologies" },
  { name: "Anish Joseph", role: "Design Engineer", package: "3.2 LPA", company: "Z" },
  { name: "Kevin", role: "Design Engineer", package: "6.5 LPA", company: "SMH Engineering" },
  { name: "Surya M", role: "Design Engineer", package: "4.9 LPA", company: "Hindhuja Tech" },
  { name: "Ruthresh", role: "Design Engineer", package: "3.2 LPA", company: "CADOpt Technologies" },
  { name: "Lokkesh V", role: "Design Engineer", package: "3.7 LPA", company: "CADOpt Technologies" },
  { name: "Chandralega K", role: "Design Engineer", package: "2.9 LPA", company: "CADOpt Technologies" },
  { name: "Vishnu Lakshmi S", role: "Design Engineer", package: "7 LPA", company: "LMW" },
];

const groupedCourses = ["Design Courses", "Analysis Courses", "Specialized Courses"];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, -80]);
  const videoScale = useTransform(scrollY, [0, 700], [1.28, 1.42]);
  const videoRef = useRef<HTMLVideoElement>(null);

  const marqueeRecruiters = useMemo(() => [...recruiters, ...recruiters], []);

  // Set video speed on load - keep playing the entire time
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.65; // Even slower for longer duration
    }
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const navItemsWithHref = navItems.map(item => ({
    label: item.label,
    href: `#${item.id}`,
  }));

  const handlePillNavClick = (index: number) => {
    const id = navItems[index].id;
    scrollToSection(id);
  };

  const currentActiveIndex = navItems.findIndex(item => item.id === activeSection);

  return (
    <>
      {showIntro && <IntroScreen onComplete={() => setShowIntro(false)} />}
      
      <main className="min-h-screen bg-white text-[#111111]">
      {/* Gooey Navigation Bar */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-lasak-steel bg-white/92 backdrop-blur-xl">
        <div className="flex items-center justify-between px-5 py-3">
          <button onClick={() => scrollToSection("home")} className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-lasak-navy text-white">
              <span className="font-heading text-sm font-black">LE</span>
            </div>
            <span className="font-heading text-lg font-black text-lasak-navy">LASAK EDU</span>
          </button>
          
          {/* Desktop Gooey Nav */}
          <div className="hidden lg:block" style={{ height: "80px", position: "relative" }}>
            <GooeyNav
              items={navItemsWithHref}
              activeIndex={Math.max(currentActiveIndex, 0)}
              initialActiveIndex={0}
              particleCount={24}
              particleDistances={[170, 40]}
              particleR={170}
              animationTime={900}
              timeVariance={450}
              colors={[1, 2, 3, 1, 2, 3, 1, 4]}
              onItemClick={handlePillNavClick}
            />
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileOpen(true)} className="rounded-md border border-lasak-steel p-2 text-lasak-navy lg:hidden" aria-label="Open navigation">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] bg-lasak-navy text-white">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
              <span className="font-heading text-xl font-black">LASAK EDU</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close navigation">
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="grid gap-1 p-5">
              {navItems.map((item) => (
                <button key={item.id} onClick={() => scrollToSection(item.id)} className="flex items-center justify-between border-b border-white/10 py-5 text-left font-heading text-2xl font-extrabold">
                  {item.label}
                  <ChevronRight className="h-5 w-5" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-20">
        <section id="home" className="relative min-h-screen overflow-hidden bg-white">
          <motion.video
            ref={videoRef}
            style={{ scale: videoScale }}
            className="absolute inset-0 h-full w-full object-cover"
            src="/videos/gear.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-label="Cinematic spinning mechanical gear"
          />
          <div className="absolute inset-0 lasak-hero-mask" />
          <div className="absolute inset-0 engineering-grid opacity-40" />

          <motion.div style={{ y: heroY }} className="relative z-10 flex min-h-screen items-center px-5 pt-20 sm:px-10 lg:px-16">
            <div className="max-w-4xl">
              <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.7 }} className="mb-5 inline-flex items-center gap-2 border border-lasak-navy/20 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-lasak-navy backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Certified Mechanical Engineering Training
              </motion.div>
              <motion.h1 variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.8, delay: 0.08 }} className="font-heading text-5xl font-black leading-[0.95] tracking-normal text-lasak-navy sm:text-6xl xl:text-8xl">
                BECOME A CERTIFIED DESIGN ENGINEER
              </motion.h1>
              <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.8, delay: 0.16 }} className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-700 sm:text-2xl">
                Mechanical Design & Analysis Training built around real CAD workflows, simulation validation, manufacturing projects, and placement preparation.
              </motion.p>
              <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.8, delay: 0.24 }} className="mt-8 flex flex-wrap gap-2">
                {heroCourses.map((course) => (
                  <span key={course} className="border border-lasak-steel bg-white/82 px-3 py-2 text-xs font-semibold text-lasak-navy shadow-sm backdrop-blur">
                    {course}
                  </span>
                ))}
              </motion.div>
              <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.8, delay: 0.32 }} className="mt-10 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => scrollToSection("courses")} className="inline-flex items-center justify-center gap-2 bg-lasak-navy px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#111111]">
                  Explore Courses <ArrowRight className="h-4 w-4" />
                </button>
                <button onClick={() => scrollToSection("contact")} className="inline-flex items-center justify-center gap-2 border border-lasak-navy bg-white/85 px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-lasak-navy transition hover:bg-lasak-light">
                  Contact Us
                </button>
              </motion.div>
            </div>
          </motion.div>

          <div className="relative z-20 grid border-y border-lasak-steel bg-white/94 backdrop-blur md:grid-cols-4">
            {["14+ Career Courses", "100% Placement Guarantee", "ISO 9001 Certified Lab", "IAF / EIAC / LMS Accredited"].map((stat) => (
              <div key={stat} className="border-lasak-steel p-6 md:border-r text-center">
                <p className="font-heading text-lg font-black text-lasak-navy">{stat}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="bg-white px-5 py-24 sm:px-10 lg:px-16">
          <SectionIntro kicker="About LASAK EDU" title="Training for the engineering office, not just the classroom." text="Every block is shaped around what mechanical design and analysis teams expect: drawing reading, modelling discipline, assembly thinking, documentation, simulation logic, and professional communication." />

          <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {objectives.map(([label, Icon]) => (
              <motion.div key={label as string} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="border border-lasak-steel bg-white p-6 shadow-sm">
                {typeof Icon !== "string" && <Icon className="mb-7 h-7 w-7 text-lasak-navy" />}
                <h3 className="font-heading text-lg font-extrabold text-lasak-navy">{label as string}</h3>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 grid gap-8 xl:grid-cols-2">
            <FeatureBlock
              image="/images/gear/24.jpg"
              eyebrow="Design Field"
              title="CAD modelling, assembly creation, drafting, and product development."
              text="Students practice the design path used in product teams: concept sketches, parametric models, assembly control, drawing release, and design intent that survives manufacturing feedback."
              benefits={["White Collar Job", "Non-Stressable Work", "General Shift"]}
            />
            <FeatureBlock
              image="/images/gear/126.jpg"
              eyebrow="Analysis Field"
              title="Finite element analysis, CFD, simulation, and performance validation."
              text="Analysis training focuses on engineering judgement: clean geometry, mesh control, realistic constraints, solver discipline, and communicating results with clarity."
              benefits={["White Collar Job", "Non-Stressable Work", "General Shift", "Industrial Knowledge"]}
            />
          </div>

          <div className="mt-16 bg-lasak-light p-6 sm:p-10">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-lasak-navy">Why Choose Us</p>
                <h3 className="mt-3 font-heading text-3xl font-black text-lasak-navy sm:text-4xl">Built for job-ready mechanical engineers.</h3>
              </div>
              <p className="max-w-xl text-sm leading-7 text-slate-600">Premium structure, practical projects, flexible delivery, and placement support in one focused engineering program.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {whyChoose.map((item) => (
                <div key={item} className="flex min-h-28 items-start gap-4 border border-lasak-steel bg-white p-5">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-lasak-navy" />
                  <span className="font-semibold text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <VirtualCADSandbox />

        <section id="courses" className="bg-lasak-light px-5 py-24 sm:px-10 lg:px-16">
          <SectionIntro kicker="Courses" title="One brochure, fourteen focused career tracks." text="Course cards stay concise on the page. Open any course for overview, duration, tools, topics, and project work." />

          <div className="mt-14 space-y-16">
            {groupedCourses.map((group, groupIndex) => (
              <div key={group} className={groupIndex % 2 === 0 ? "bg-white p-5 sm:p-8" : "p-0"}>
                <h3 className="mb-6 font-heading text-2xl font-black text-lasak-navy">{group}</h3>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {courses.filter((course) => course.category === group).map((course) => (
                    <button key={course.title} onClick={() => setSelectedCourse(course)} className="group overflow-hidden border border-lasak-steel bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                      <div className="relative h-56 overflow-hidden bg-slate-200">
                        <Image src={course.image} alt={`${course.title} industrial training visual`} width={900} height={650} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-lasak-navy/80 to-transparent" />
                        <span className="absolute bottom-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-lasak-navy">{course.duration}</span>
                      </div>
                      <div className="p-6">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">{course.category}</p>
                        <h4 className="mt-2 font-heading text-2xl font-black text-lasak-navy">{course.title}</h4>
                        <p className="mt-3 min-h-20 text-sm leading-7 text-slate-600">{course.description}</p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-lasak-navy">
                          View Syllabus <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="placements" className="navy-gradient overflow-hidden px-5 py-24 text-white sm:px-10 lg:px-16">
          <SectionIntro dark kicker="Placements" title="Projects, recruiters, and achievers with industry context." text="The training path is tied to practical project exposure, recruiter readiness, and role-focused placement support." />

          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {["Reverse Engineering Project", "Retro Fitting Projects", "New Development Projects", "E-Vehicle Projects", "Patent Projects", "Analyzing Projects"].map((project, index) => (
              <motion.div key={project} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="border border-white/12 bg-white/8 p-6 backdrop-blur">
                <Factory className="mb-8 h-8 w-8 text-white" />
                <h3 className="font-heading text-2xl font-black">{project}</h3>
                <p className="mt-4 text-sm leading-7 text-white/72">Hands-on engineering exposure with documentation, design review, and delivery discipline.</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 border-y border-white/10 py-8">
            <div className="marquee-track flex w-max gap-4">
              {marqueeRecruiters.map((name, index) => (
                <div key={`${name}-${index}`} className="flex h-20 w-48 items-center justify-center border border-white/10 bg-white/95 font-heading text-xl font-black text-lasak-navy">
                  {name}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 grid gap-5 md:grid-cols-3">
            {achievers.map((student) => (
              <div key={student.name} className="border border-white/16 bg-white/12 p-6 backdrop-blur-xl">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white text-lasak-navy">
                  <GraduationCap className="h-9 w-9" />
                </div>
                <h3 className="font-heading text-2xl font-black">{student.name}</h3>
                <p className="mt-2 text-white/70">{student.role}</p>
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-sm">
                  <span>
                    <strong className="block text-lg text-white">{student.package}</strong>
                    Package
                  </span>
                  <span>
                    <strong className="block text-lg text-white">{student.company}</strong>
                    Company
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-white px-5 py-24 sm:px-10 lg:px-16">
          <div className="grid gap-12 xl:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-lasak-navy">Contact</p>
              <h2 className="mt-4 font-heading text-5xl font-black leading-tight text-lasak-navy">LASAK EDU</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Talk to the training team about course selection, class timing, project expectations, and placement preparation.</p>
              <div className="mt-10 grid gap-4">
                <ContactLine icon={Phone} label="Phone" value="+91 7418 732 525" />
                <ContactLine icon={Mail} label="Email" value="info@lasakedu.in" />
                <ContactLine icon={MapPin} label="Address" value="11A, STV Nagar, Peelamedu, Nava India Signal, Coimbatore - 641004" />
                <ContactLine icon={Building2} label="Social" value="LinkedIn / Instagram / YouTube" />
              </div>
            </div>

            <form className="border border-lasak-steel bg-lasak-light p-6 sm:p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Name" placeholder="Your name" />
                <Field label="Phone" placeholder="+91" />
                <Field label="Email" placeholder="you@example.com" type="email" />
                <label className="grid gap-2 text-sm font-semibold text-lasak-navy">
                  Course Interested
                  <select className="h-12 border border-lasak-steel bg-white px-4 text-slate-700 outline-none focus:border-lasak-navy">
                    {courses.map((course) => <option key={course.title}>{course.title}</option>)}
                  </select>
                </label>
              </div>
              <label className="mt-5 grid gap-2 text-sm font-semibold text-lasak-navy">
                Message
                <textarea rows={6} placeholder="Tell us your current background and preferred timing" className="resize-none border border-lasak-steel bg-white p-4 text-slate-700 outline-none focus:border-lasak-navy" />
              </label>
              <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-lasak-navy px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#111111] sm:w-auto">
                Submit Button <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </section>
      </div>

      <AnimatePresence>
        {selectedCourse && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex items-center justify-center bg-[#111111]/70 p-4 backdrop-blur-sm">
            <motion.div initial={{ y: 30, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: 0.98 }} className="max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-white shadow-2xl">
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-lasak-steel bg-white p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">{selectedCourse.category}</p>
                  <h3 className="font-heading text-3xl font-black text-lasak-navy">{selectedCourse.title}</h3>
                </div>
                <button onClick={() => setSelectedCourse(null)} className="rounded-md border border-lasak-steel p-2 text-lasak-navy" aria-label="Close course modal">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-8 p-6 lg:grid-cols-[0.85fr_1.15fr]">
                <Image src={selectedCourse.image} alt={`${selectedCourse.title} syllabus visual`} width={900} height={900} className="h-full min-h-80 w-full object-cover" />
                <div>
                  <p className="text-lg leading-8 text-slate-700">{selectedCourse.description}</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <InfoPanel icon={CalendarClock} label="Duration" value={selectedCourse.duration} />
                    <InfoPanel icon={BriefcaseBusiness} label="Projects Included" value={`${selectedCourse.projects.length} practical projects`} />
                  </div>
                  <SyllabusBlock title="Tools Used" items={selectedCourse.tools} />
                  <SyllabusBlock title="Topics Covered" items={selectedCourse.topics} />
                  <SyllabusBlock title="Projects Included" items={selectedCourse.projects} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </main>
    </>
  );
}

function SectionIntro({ kicker, title, text, dark = false }: { kicker: string; title: string; text: string; dark?: boolean }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="max-w-4xl">
      <p className={`text-xs font-bold uppercase tracking-[0.28em] ${dark ? "text-white/65" : "text-lasak-navy"}`}>{kicker}</p>
      <h2 className={`mt-4 font-heading text-4xl font-black leading-tight sm:text-5xl ${dark ? "text-white" : "text-lasak-navy"}`}>{title}</h2>
      <p className={`mt-5 text-lg leading-8 ${dark ? "text-white/72" : "text-slate-600"}`}>{text}</p>
    </motion.div>
  );
}

function FeatureBlock({ image, eyebrow, title, text, benefits, loading = "lazy" }: { image: string; eyebrow: string; title: string; text: string; benefits: string[]; loading?: "lazy" | "eager" }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid overflow-hidden border border-lasak-steel bg-white md:grid-cols-2">
      <Image src={image} alt={`${eyebrow} industrial visual`} width={900} height={760} loading={loading} className="h-full min-h-80 w-full object-cover" />
      <div className="p-7 sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-lasak-navy">{eyebrow}</p>
        <h3 className="mt-4 font-heading text-3xl font-black leading-tight text-lasak-navy">{title}</h3>
        <p className="mt-5 text-sm leading-7 text-slate-600">{text}</p>
        <div className="mt-7 grid gap-3">
          {benefits.map((benefit) => (
            <span key={benefit} className="flex items-center gap-3 text-sm font-semibold text-slate-800">
              <Check className="h-4 w-4 text-lasak-navy" />
              {benefit}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ContactLine({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex gap-4 border border-lasak-steel bg-lasak-light p-5">
      <Icon className="mt-1 h-5 w-5 shrink-0 text-lasak-navy" />
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lasak-navy">{label}</p>
        <p className="mt-1 text-slate-700">{value}</p>
      </div>
    </div>
  );
}

function Field({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-lasak-navy">
      {label}
      <input type={type} placeholder={placeholder} className="h-12 border border-lasak-steel bg-white px-4 text-slate-700 outline-none focus:border-lasak-navy" />
    </label>
  );
}

function InfoPanel({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="border border-lasak-steel bg-lasak-light p-4">
      <Icon className="mb-4 h-5 w-5 text-lasak-navy" />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-1 font-heading text-xl font-black text-lasak-navy">{value}</p>
    </div>
  );
}

function SyllabusBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-7">
      <h4 className="font-heading text-xl font-black text-lasak-navy">{title}</h4>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <span key={item} className="flex items-center gap-2 bg-lasak-light px-3 py-2 text-sm text-slate-700">
            <Check className="h-4 w-4 shrink-0 text-lasak-navy" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
