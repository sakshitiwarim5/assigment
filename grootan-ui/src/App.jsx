import React, { useState } from "react";
import {
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Shield,
  Lock,
  Search,
  Menu,
  X,
  Plus,
  Cpu,
  Globe,
  Layout,
  Database,
  Cloud,
  FileText,
  Eye,
  Code,
} from "lucide-react";

const ArcGalleryHero = ({
  images,
  startAngle = 20,
  endAngle = 160,
  radiusLg = 480,
  radiusMd = 360,
  radiusSm = 260,
  cardSizeLg = 120,
  cardSizeMd = 100,
  cardSizeSm = 80,
  className = "",
}) => {
  const [dimensions, setDimensions] = React.useState({
    radius: radiusLg,
    cardSize: cardSizeLg,
  });

  React.useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setDimensions({ radius: radiusSm, cardSize: cardSizeSm });
      } else if (width < 1024) {
        setDimensions({ radius: radiusMd, cardSize: cardSizeMd });
      } else {
        setDimensions({ radius: radiusLg, cardSize: cardSizeLg });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [radiusLg, radiusMd, radiusSm, cardSizeLg, cardSizeMd, cardSizeSm]);

  const count = Math.max(images.length, 2);
  const step = (endAngle - startAngle) / (count - 1);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        width: "100%",
        height: dimensions.radius * 1.2,
        perspective: "1200px",
      }}
    >
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2">
        {images.map((src, i) => {
          const angle = startAngle + step * i;
          const angleRad = (angle * Math.PI) / 180;

          const x = Math.cos(angleRad) * dimensions.radius;
          const y = Math.sin(angleRad) * dimensions.radius;

          // Calculate perspective skew based on position
          const centerAngle = (startAngle + endAngle) / 2;
          const angleDiff = angle - centerAngle;
          const perspectiveSkew = (angleDiff / 90) * 15; // Max 15deg tilt

          const isCenter = i === Math.floor(count / 2);

          return (
            <div
              key={i}
              className="absolute opacity-0 animate-fade-in-up"
              style={{
                width: dimensions.cardSize,
                height: dimensions.cardSize,
                left: `calc(50% + ${x}px)`,
                bottom: `${y}px`,
                transform: "translate(-50%, 50%)",
                animationDelay: `${i * 100}ms`,
                animationFillMode: "forwards",
                zIndex: count - i,
              }}
            >
              {isCenter && (
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-30">
                  <div className="relative">
                    <div className="bg-blue-600 text-white text-center text-sm font-bold px-8 py-3 rounded-full whitespace-nowrap shadow-lg">
                      App Development
                    </div>
                    <div
                      className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0 border-l-6 border-r-6 border-t-6 border-l-transparent border-r-transparent border-t-blue-600"
                      style={{
                        borderLeftWidth: "12px",
                        borderRightWidth: "12px",
                        borderTopWidth: "12px",
                        borderLeftColor: "transparent",
                        borderRightColor: "transparent",
                        borderTopColor: "#2563EB",
                      }}
                    ></div>
                  </div>
                </div>
              )}
              <div
                className="w-full h-full rounded-2xl shadow-2xl overflow-hidden ring-1 ring-gray-200 bg-white transition-all hover:scale-105 hover:shadow-3xl"
                style={{
                  transform: `rotateY(${perspectiveSkew}deg) rotateZ(${angle / 4}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <img
                  src={src}
                  alt={`Card ${i + 1}`}
                  className="w-full h-full object-cover block"
                  draggable={false}
                />
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translate(-50%, 60%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 50%);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
      {/* Navbar */}
      <nav className="fixed top-8 left-12 right-12 z-50 bg-gradient-to-r from-[#020617]/90 via-slate-800/40 to-slate-700/40 backdrop-blur-xl border border-white/5 px-6 py-4 rounded-3xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Grootan Logo" className="h-10 w-auto" />
          </div>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium text-white">
            {["Product", "Solutions", "Industry", "Resource", "Company"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-white transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
                </a>
              ),
            )}
          </div>

          <button className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-7 py-2.5 rounded-lg text-sm font-bold transition-all shadow-xl shadow-blue-600/30 active:scale-95 border border-blue-500/60 group-hover:border-blue-400/60">
            <Plus size={18} />
            Let's Talk
          </button>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#020617] border-b border-white/5 p-6 flex flex-col gap-4 z-40 animate-in fade-in slide-in-from-top-4">
            {["Product", "Solutions", "Industry", "Resource", "Company"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors py-2 text-lg font-medium border-b border-white/5"
                >
                  {item}
                </a>
              ),
            )}
            <button className="bg-blue-600 text-white py-4 font-bold mt-2 flex items-center justify-center gap-2">
              <Plus size={20} />
              Let's Talk
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-44 pb-32 bg-[#020617] overflow-hidden flex flex-col items-center">
        {/* The Atmospheric Arc */}
        <svg
          width="1400"
          height="800"
          viewBox="0 0 1400 800"
          fill="none"
          className="absolute top-[28%] left-1/2 -translate-x-1/2 w-full max-w-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient
              id="mainArcGlow"
              cx="700"
              cy="720"
              r="700"
              fx="700"
              fy="800"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#1E3A8A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#030712" stopOpacity="0" />
            </radialGradient>

            <linearGradient
              id="edgeHighlight"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
              <stop offset="50%" stopColor="#93C5FD" stopOpacity="1" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>

            <mask id="ringMask">
              <circle cx="700" cy="720" r="650" fill="white" />
              <circle cx="700" cy="720" r="450" fill="black" />
            </mask>
          </defs>

          <circle
            cx="700"
            cy="720"
            r="650"
            fill="url(#mainArcGlow)"
            opacity="0.5"
            style={{ filter: "blur(70px)" }}
          />

          <path
            d="M30 720 A 650 650 0 0 1 1370 720"
            stroke="url(#edgeHighlight)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M150 720 A 550 550 0 0 1 1250 720"
            stroke="#1E40AF"
            strokeWidth="0.5"
            strokeOpacity="0.3"
            fill="none"
          />
        </svg>

        {/* Decorative SVGs around arc in circular form */}

        {/* Top Right (45°) */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          className="absolute top-[40%] right-[19%] pointer-events-none opacity-70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4"
            y="6"
            width="16"
            height="12"
            rx="3"
            fill="#2D3A5F"
            transform="rotate(-35 12 12)"
          />
          <path
            d="M10 8L10 12M14 8L14 12"
            stroke="#1A2440"
            strokeWidth="2"
            strokeLinecap="round"
            transform="rotate(-35 12 12)"
          />
          <path
            d="M7 7L17 7"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
            transform="rotate(-35 12 12)"
          />
        </svg>

        {/* Right (90°) */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          className="absolute top-[54%] right-[10%] pointer-events-none opacity-70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4"
            y="6"
            width="16"
            height="12"
            rx="3"
            fill="#2D3A5F"
            transform="rotate(-35 12 12)"
          />
          <path
            d="M10 8L10 12M14 8L14 12"
            stroke="#1A2440"
            strokeWidth="2"
            strokeLinecap="round"
            transform="rotate(-35 12 12)"
          />
          <path
            d="M7 7L17 7"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
            transform="rotate(-35 12 12)"
          />
        </svg>

        {/* Left (270°) */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          className="absolute top-[54%] left-[10%] pointer-events-none opacity-70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4"
            y="6"
            width="16"
            height="12"
            rx="3"
            fill="#2D3A5F"
            transform="rotate(45 12 12)"
          />
          <path
            d="M10 8L10 12M14 8L14 12"
            stroke="#1A2440"
            strokeWidth="2"
            strokeLinecap="round"
            transform="rotate(45 12 12)"
          />
          <path
            d="M7 7L17 7"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
            transform="rotate(45 12 12)"
          />
        </svg>

        {/* Top Left (315°) */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          className="absolute top-[40%] left-[19%] pointer-events-none opacity-70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="4"
            y="6"
            width="16"
            height="12"
            rx="3"
            fill="#2D3A5F"
            transform="rotate(45 12 12)"
          />
          <path
            d="M10 8L10 12M14 8L14 12"
            stroke="#1A2440"
            strokeWidth="2"
            strokeLinecap="round"
            transform="rotate(45 12 12)"
          />
          <path
            d="M7 7L17 7"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="0.5"
            transform="rotate(45 12 12)"
          />
        </svg>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="flex flex-col items-center mb-10 group cursor-default">
            <div className="relative w-24 h-24 mb-6">
              {/* Soft glow effect */}
              <div className="absolute inset-0 bg-linear-to-b from-purple-500/30 to-cyan-500/20 blur-2xl rounded-full animate-pulse"></div>

              {/* Dark card background */}
              <div className="relative w-24 h-24 bg-[#0b0f1a] rounded-3xl border border-white/5 flex items-center justify-center shadow-2xl overflow-hidden group-hover:border-white/10 transition-all duration-700">
                {/* Futuristic diamond icon SVG */}
                <svg
                  className="w-16 h-16"
                  width="100"
                  height="100"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="diamond-grad"
                      x1="20"
                      y1="20"
                      x2="80"
                      y2="80"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#E19DFF" />
                      <stop offset="50%" stopColor="#A2B4FF" />
                      <stop offset="100%" stopColor="#7EF2E1" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M50 15 L80 45 L50 85 L20 45 Z"
                    fill="url(#diamond-grad)"
                  />

                  <path
                    d="M50 15 V85"
                    stroke="white"
                    strokeOpacity="0.2"
                    strokeWidth="0.5"
                  />
                  <path
                    d="M20 45 H80"
                    stroke="white"
                    strokeOpacity="0.1"
                    strokeWidth="0.5"
                  />
                </svg>
              </div>
            </div>

            <span className="text-[11px] uppercase tracking-[0.3em] text-white font-bold border border-blue-500/60 px-4 py-1.5 rounded-md bg-gradient-to-r from-blue-500/30 via-blue-500/25 to-cyan-500/20 backdrop-blur-md group-hover:border-blue-400/60 group-hover:from-blue-500/40 group-hover:via-blue-500/35 group-hover:to-cyan-500/30 transition-all duration-700">
              Artificial Intelligence
            </span>
          </div>

          <div className="pt-64">
            <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-8 tracking-tight leading-[1.1]">
              Gravitating Towards
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-gray-400">
                Tech Excellence
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto font-normal leading-relaxed">
              Smart, secure, and scalable digital solutions.
            </p>

            <button className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all shadow-2xl shadow-blue-600/40 hover:-translate-y-1 border border-blue-500/60 group-hover:border-blue-400/60">
              Explore More
            </button>
          </div>
        </div>
      </section>

      {/* Solutions / Perspective Cards Section */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-0">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 -mb-16 tracking-tight">
            Solutions, Delivered
            <br />
            Intelligence, Secured
          </h2>
        </div>

        <div className="flex items-center justify-center gap-3 -mb-64 pt-20">
          <span className="text-gray-700 font-medium">
            Supported Industries
          </span>
          <button className="flex items-center gap-2 border-2 border-blue-600 text-blue-600 px-5 py-2 rounded-full text-sm font-bold hover:bg-blue-600 hover:text-white hover:border-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-lg">
            Gaming
            <div className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white rounded-full group-hover:bg-white group-hover:text-blue-600 transition-all duration-300">
              <ChevronDown size={16} />
            </div>
          </button>
        </div>

        <ArcGalleryHero
          images={[
            "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://plus.unsplash.com/premium_photo-1680700308566-543a60569017?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1737644467636-6b0053476bb2?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          ]}
          startAngle={20}
          endAngle={160}
          radiusLg={300}
          radiusMd={190}
          radiusSm={140}
          cardSizeLg={180}
          cardSizeMd={150}
          cardSizeSm={120}
          className="min-h-screen"
        />
      </section>

      {/* Old Perspective Cards Section - Hidden */}
      <section className="hidden py-28 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Solutions, Delivered
            <br />
            Intelligence, Secured
          </h2>

          <div className="flex items-center justify-center gap-3 mb-20">
            <span className="text-gray-400 font-medium">
              Supported Industries
            </span>
            <button className="flex items-center gap-2 border-2 border-blue-600 text-blue-600 px-5 py-2 rounded-full text-sm font-bold hover:bg-blue-50 transition-all">
              Gaming <ChevronDown size={18} />
            </button>
          </div>

          {/* Perspective Tilted Cards (Matching the image style) */}
          <div className="flex flex-wrap justify-center gap-4 perspective-1000">
            {[
              {
                title: "Security",
                icon: <Shield className="w-10 h-10" />,
                color: "text-blue-500",
              },
              {
                title: "Cloud",
                icon: <Cloud className="w-10 h-10" />,
                color: "text-sky-400",
              },
              {
                title: "App Dev",
                icon: <Layout className="w-10 h-10" />,
                color: "text-indigo-500",
                highlight: true,
              },
              {
                title: "AI/ML",
                icon: <Cpu className="w-10 h-10" />,
                color: "text-purple-500",
              },
              {
                title: "Analytics",
                icon: <Database className="w-10 h-10" />,
                color: "text-cyan-500",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`relative group w-44 h-64 bg-white rounded-4xl border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] p-6 flex flex-col items-center justify-center transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl ${item.highlight ? "ring-2 ring-blue-500 -translate-y-2" : "rotate-2 group-hover:rotate-0"}`}
              >
                {item.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full whitespace-nowrap z-20 shadow-lg">
                    App Development
                  </div>
                )}
                <div
                  className={`w-full h-40 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 border border-gray-100/50 ${item.color}`}
                >
                  {item.icon}
                </div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-blue-600 transition-colors">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Suite Section - Digital Solutions */}
      <section className="relative py-28 px-6 bg-[#F6F9FC] overflow-hidden">
        {/* Decorative curved bracket SVG - two vertical curved lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
          viewBox="0 0 1000 1000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Left straight line with curve at top */}
          <path
            d="M 100 50 Q 100 150, 150 150 L 150 900"
            stroke="#BFD8FF"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Right straight line with curve at top */}
          <path
            d="M 900 50 Q 900 150, 850 150 L 850 900"
            stroke="#BFD8FF"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        <div className="max-w-3xl mx-auto relative z-10">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
              Our Comprehensive Range of Digital Solutions
            </h2>
            <p className="text-gray-600 text-lg">
              Innovative solutions combining intelligence and security to help
              thrive
            </p>
          </div>

          {/* Cards Container */}
          <div className="space-y-4">
            {/* Top Card: Verify */}
            <div className="flex justify-center">
              <div
                className="bg-gradient-to-r from-[#1e3a5f] to-[#0a0e1a] 
                  rounded-3xl p-5 flex items-center gap-5
                  max-w-[680px] w-full
                  hover:shadow-lg transition-all 
                  border border-blue-400/20 cursor-pointer"
              >
                <div className="text-xl font-black italic text-white">
                  <span className="text-blue-400">e</span>zto
                  <div className="text-xs font-bold text-gray-300 not-italic">
                    Verify
                  </div>
                </div>

                <h4 className="text-white font-semibold text-base whitespace-nowrap ml-auto text-right">
                  Unified Identity Verification <br></br>Platform
                </h4>
              </div>
            </div>

            {/* Main Card: Audit - Highlighted */}
            <div className="bg-gradient-to-r from-[#1b4d2e] to-[#0f1419] rounded-3xl p-8 overflow-hidden relative group hover:shadow-2xl transition-all border border-emerald-500/30">
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-r from-emerald-700/10 to-transparent pointer-events-none"></div>

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Left Content */}
                <div className="flex-1">
                  <div className="text-2xl font-black italic text-white mb-4 flex items-center gap-2">
                    <span className="text-emerald-300">e</span>zto
                    <span className="text-emerald-300 not-italic text-lg">
                      Audit
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                    We Offer a User-friendly and Safe Platform
                  </h3>
                  <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-all flex items-center gap-2 group/btn shadow-lg">
                    Take a look
                    <ArrowRight
                      size={18}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </button>
                </div>

                {/* Right Illustration */}
                <div className="flex-shrink-0 w-40 h-48 relative">
                  {/* Shield background */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 200 240" className="w-full h-full">
                      <defs>
                        <linearGradient
                          id="shieldGrad"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#3b82f6"
                            stopOpacity="0.4"
                          />
                          <stop
                            offset="100%"
                            stopColor="#6366f1"
                            stopOpacity="0.2"
                          />
                        </linearGradient>
                      </defs>
                      {/* Shield */}
                      <path
                        d="M 100 20 L 160 50 L 160 140 Q 100 200 100 200 Q 100 200 40 140 L 40 50 Z"
                        fill="url(#shieldGrad)"
                      />
                      {/* Shield border */}
                      <path
                        d="M 100 20 L 160 50 L 160 140 Q 100 200 100 200 Q 100 200 40 140 L 40 50 Z"
                        stroke="#4f46e5"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      {/* User head */}
                      <circle
                        cx="100"
                        cy="90"
                        r="20"
                        fill="#10b981"
                        opacity="0.9"
                      />
                      {/* User body */}
                      <ellipse
                        cx="100"
                        cy="140"
                        rx="25"
                        ry="35"
                        fill="#10b981"
                        opacity="0.7"
                      />
                    </svg>
                  </div>

                  {/* Checkmark overlay */}
                  <div className="absolute bottom-4 right-4 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Card: Vision */}
            <div className="flex justify-center">
              <div
                className="bg-gradient-to-r from-[#2d1b4e] to-[#0a0e1a] 
                            rounded-3xl p-5 flex items-center gap-5
                            max-w-[680px] w-full
                            hover:shadow-lg transition-all 
                            border border-purple-400/20 cursor-pointer"
              >
                <div className="text-xl font-black italic text-white">
                  <span className="text-purple-400">e</span>zto
                  <div className="text-xs font-bold text-gray-300 not-italic">
                    Vision
                  </div>
                </div>

                <h4 className="text-white font-semibold text-base whitespace-nowrap ml-auto text-right">
                  Turn Every Camera into Business <br></br>Intelligence
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-28 px-6 bg-[#F6FAFF]">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-slate-900 mb-6">
              Explore Our Case Studies
            </h2>
            <p className="text-slate-700 max-w-2xl mx-auto">
              Explore our case studies to see how we deliver measurable{" "}
              <br></br>digital impact across diverse industries.
            </p>
          </div>

          {/* Cards Layout */}
          <div className="flex flex-wrap gap-6">
            {/* Card 1 - Featured */}
            <div className="flex-1 min-w-[500px] lg:min-w-[700px] cursor-pointer">
              <div className="bg-[#DFF1E8] rounded-2xl p-8 h-96 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-slate-700 text-sm">
                    Lokesh Ravichandran on Apr 2024
                  </p>
                  <span className="text-xs bg-white px-2 py-1 rounded-full text-slate-600">
                    6 min
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-6 flex-grow">
                  Expanding Keycloak's interoperability with AWS KMS
                </h3>

                <div className="rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80"
                    alt="Case study"
                    className="w-full h-56 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex-1 min-w-[220px] cursor-pointer">
              <div className="bg-[#EAE6FF] rounded-2xl p-4 h-56 flex flex-col">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs text-slate-600">Lokesh Ravichandran</p>
                  <span className="text-xs bg-white px-2 py-1 rounded-full">
                    6 min
                  </span>
                </div>

                <h4 className="font-bold text-sm text-slate-900 mb-3 flex-grow">
                  Integration of In-Person Authentication with Keycloak
                </h4>

                <div className="rounded-xl overflow-hidden bg-yellow-400">
                  <img
                    src="https://images.unsplash.com/photo-1667453466805-75bbf36e8707?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt=""
                    className=" ml-4 w-50 h-24 object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex-1 min-w-[220px] cursor-pointer">
              <div className="bg-[#FFECD6] rounded-2xl p-4 h-56 flex flex-col">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs text-slate-600">Lokesh Ravichandran</p>
                  <span className="text-xs bg-white px-2 py-1 rounded-full">
                    6 min
                  </span>
                </div>

                <h4 className="font-bold text-sm text-slate-900 mb-3 flex-grow">
                  How We Made Our Customers Happy With The Right Solutions
                </h4>

                <div className="rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80"
                    alt=""
                    className="w-full h-24 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="-mt-8 flex items-center justify-end gap-58 mr-22">
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-500 hover:border-blue-500 hover:text-blue-500 transition">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-500 hover:border-blue-500 hover:text-blue-500 transition">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <a
              href="#"
              className="text-blue-600 font-semibold text-sm hover:underline"
            >
              Explore more case
            </a>
          </div>
        </div>
      </section>

      {/* Tech Stack Section (Icon Grid) */}
      <section className="relative py-28 px-6 bg-gradient-to-b from-[#F6FAFF] to-white overflow-hidden">
        {/* Soft blue glow background */}
        <div className="absolute inset-0 top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-300/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold text-slate-900 mb-20">
            Tech Stack
          </h2>

          <div className="flex flex-col gap-12">
            {/* Row 1 */}
            <div className="overflow-hidden">
              <div className="scroll-row-1 flex gap-8 md:gap-10 w-max">
                <TechStackIcon name="React" delay={0} />
                <TechStackIcon name="JavaScript" delay={100} />
                <TechStackIcon name="TypeScript" delay={200} />
                <TechStackIcon name="Node" delay={300} />
                <TechStackIcon name="AWS" delay={400} />
                <TechStackIcon name="Docker" delay={500} />
                {/* Duplicate for seamless loop */}
                <TechStackIcon name="React" delay={0} />
                <TechStackIcon name="JavaScript" delay={100} />
                <TechStackIcon name="TypeScript" delay={200} />
                <TechStackIcon name="Node" delay={300} />
                <TechStackIcon name="AWS" delay={400} />
                <TechStackIcon name="Docker" delay={500} />
              </div>
            </div>

            {/* Row 2 */}
            <div className="overflow-hidden">
              <div className="scroll-row-2 flex gap-8 md:gap-10 w-max">
                <TechStackIcon name="Tailwind" delay={150} />
                <TechStackIcon name="MongoDB" delay={250} />
                <TechStackIcon name="Git" delay={350} />
                <TechStackIcon name="Python" delay={450} />
                <TechStackIcon name="Java" delay={550} />
                <TechStackIcon name="Kubernetes" delay={650} />
                {/* Duplicate for seamless loop */}
                <TechStackIcon name="Tailwind" delay={150} />
                <TechStackIcon name="MongoDB" delay={250} />
                <TechStackIcon name="Git" delay={350} />
                <TechStackIcon name="Python" delay={450} />
                <TechStackIcon name="Java" delay={550} />
                <TechStackIcon name="Kubernetes" delay={650} />
              </div>
            </div>

            {/* Row 3 */}
            <div className="overflow-hidden">
              <div className="scroll-row-3 flex gap-8 md:gap-10 w-max">
                <TechStackIcon name="Redis" delay={200} />
                <TechStackIcon name="GraphQL" delay={300} />
                <TechStackIcon name="NextJS" delay={400} />
                <TechStackIcon name="Vue" delay={500} />
                <TechStackIcon name="PostgreSQL" delay={600} />
                <TechStackIcon name="Vite" delay={700} />
                {/* Duplicate for seamless loop */}
                <TechStackIcon name="Redis" delay={200} />
                <TechStackIcon name="GraphQL" delay={300} />
                <TechStackIcon name="NextJS" delay={400} />
                <TechStackIcon name="Vue" delay={500} />
                <TechStackIcon name="PostgreSQL" delay={600} />
                <TechStackIcon name="Vite" delay={700} />
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }
          
          @keyframes infinitePulse {
            0%, 100% {
              box-shadow: 0 8px 30px rgb(0, 0, 0, 0.06);
            }
            50% {
              box-shadow: 0 12px 40px rgba(56, 189, 248, 0.15);
            }
          }
          
          @keyframes infiniteGlow {
            0%, 100% {
              filter: brightness(1);
            }
            50% {
              filter: brightness(1.05);
            }
          }
          
          @keyframes scrollRight1 {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          
          @keyframes scrollRight2 {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          
          @keyframes scrollRight3 {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          
          .tech-icon-infinite {
            animation: infinitePulse 4s ease-in-out infinite, infiniteGlow 3s ease-in-out infinite;
          }
          
          .scroll-row-1 {
            animation: scrollRight1 30s linear infinite;
          }
          
          .scroll-row-2 {
            animation: scrollRight2 32s linear infinite reverse;
          }
          
          .scroll-row-3 {
            animation: scrollRight3 28s linear infinite;
          }
        `}</style>
      </section>

      {/* Footer */}
      <footer className="bg-[#020617] border-t border-white/5 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Main Content */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            {/* Brand */}
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Grootan" className="h-8 w-auto" />
            </div>

            {/* Quick Links */}
            <div className="flex gap-8 text-sm text-gray-400">
              <a href="#" className="hover:text-blue-400 transition-colors">
                About
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/5 mb-8"></div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
            <p>© 2026 Grootan. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-300 transition-colors">
                Twitter
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                LinkedIn
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const TechStackIcon = ({ name, delay }) => {
  const icons = {
    React: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="2" fill="#61DAFB" />
        <path
          d="M12 14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
          fill="none"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="6"
          ry="2"
          fill="none"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="6"
          ry="2"
          fill="none"
          stroke="#61DAFB"
          strokeWidth="1.5"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="6"
          ry="2"
          fill="none"
          stroke="#61DAFB"
          strokeWidth="1.5"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
    JavaScript: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#F7DF1E"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="#000"
        >
          JS
        </text>
      </svg>
    ),
    TypeScript: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#3178C6"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="2" width="20" height="20" rx="2" fill="#3178C6" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize="9"
          fontWeight="bold"
          fill="#fff"
        >
          TS
        </text>
      </svg>
    ),
    Node: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#68A063"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
          fill="#68A063"
        />
      </svg>
    ),
    AWS: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#FF9900"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 10c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v4c0 1.1-.9 2-2 2h-4c-1.1 0-2-.9-2-2v-4z"
          fill="#FF9900"
          opacity="0.3"
        />
        <circle cx="12" cy="12" r="3" fill="#FF9900" />
      </svg>
    ),
    Docker: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#2496ED"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20 11H4V7h16m-8 8H4v-4h8m8-4h-4V3h4m0 8h-4V7h4m0 8h-4v-4h4"
          stroke="#2496ED"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    ),
    Tailwind: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#06B6D4"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="6" cy="12" r="3" fill="#06B6D4" />
        <circle cx="12" cy="6" r="3" fill="#06B6D4" opacity="0.7" />
        <circle cx="18" cy="12" r="3" fill="#06B6D4" opacity="0.5" />
      </svg>
    ),
    MongoDB: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#13AA52"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2c5.5 0 10 4.5 10 10s-4.5 10-10 10S2 17.5 2 12 6.5 2 12 2z"
          fill="#13AA52"
          opacity="0.2"
        />
        <path
          d="M12 4c3.86 0 7 3.14 7 7s-3.14 7-7 7-7-3.14-7-7 3.14-7 7-7z"
          stroke="#13AA52"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    ),
    Git: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#F1502F"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          fill="none"
          stroke="#F1502F"
          strokeWidth="1.5"
        />
        <circle cx="8" cy="12" r="1.5" fill="#F1502F" />
        <circle cx="16" cy="12" r="1.5" fill="#F1502F" />
        <path d="M8 12h8" stroke="#F1502F" strokeWidth="1" />
      </svg>
    ),
    Vite: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#646CFF"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon points="12,2 22,22 12,18 2,22" fill="#646CFF" />
      </svg>
    ),
    PostgreSQL: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#336791"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="#336791"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="12" r="3" fill="#336791" />
      </svg>
    ),
    Redis: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#DC382D"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="4"
          y="8"
          width="16"
          height="8"
          rx="1"
          fill="#DC382D"
          opacity="0.2"
          stroke="#DC382D"
          strokeWidth="1"
        />
        <circle cx="12" cy="12" r="2" fill="#DC382D" />
      </svg>
    ),
    Python: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#3776AB"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3"
          y="2"
          width="18"
          height="20"
          rx="2"
          fill="none"
          stroke="#3776AB"
          strokeWidth="1.5"
        />
        <circle cx="8" cy="8" r="2" fill="#3776AB" />
        <circle cx="16" cy="8" r="2" fill="#3776AB" />
        <path
          d="M6 14h12"
          stroke="#3776AB"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    Java: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#ED8B00"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 6c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z"
          fill="#ED8B00"
        />
        <path
          d="M7 10c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z"
          fill="#ED8B00"
          opacity="0.8"
        />
        <path
          d="M11 10c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z"
          fill="#ED8B00"
          opacity="0.6"
        />
        <path
          d="M8 14c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z"
          fill="#ED8B00"
        />
      </svg>
    ),
    Kubernetes: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#326CE5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="12" cy="12" r="3" fill="#326CE5" />
        <circle cx="5" cy="5" r="2" fill="#326CE5" opacity="0.6" />
        <circle cx="19" cy="5" r="2" fill="#326CE5" opacity="0.6" />
        <circle cx="5" cy="19" r="2" fill="#326CE5" opacity="0.6" />
        <circle cx="19" cy="19" r="2" fill="#326CE5" opacity="0.6" />
      </svg>
    ),
    GraphQL: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#E10098"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="12,2 22,8 22,16 12,22 2,16 2,8"
          fill="none"
          stroke="#E10098"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="12" r="1.5" fill="#E10098" />
      </svg>
    ),
    NextJS: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#000000"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="2"
          fill="none"
          stroke="#000000"
          strokeWidth="1.5"
        />
        <path
          d="M8 8v8m0 0h8"
          stroke="#000000"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16 8v8"
          stroke="#000000"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    Vue: (
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="#4FC08D"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon points="12,2 22,22 12,18 2,22" fill="#4FC08D" />
        <polygon points="12,8 18,18 12,16 6,18" fill="#fff" opacity="0.8" />
      </svg>
    ),
  };

  return (
    <div
      className="group relative"
      style={{
        animation: `float 3s ease-in-out infinite`,
        animationDelay: `${delay}ms`,
      }}
    >
      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex items-center justify-center border border-blue-100/50 hover:shadow-[0_20px_50px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-105 cursor-pointer group tech-icon-infinite">
        <div className="flex items-center justify-center">{icons[name]}</div>
      </div>
      <div className="absolute inset-0 rounded-full bg-blue-400/0 group-hover:bg-blue-400/10 transition-all duration-300 blur-xl -z-10"></div>
    </div>
  );
};

export default App;
