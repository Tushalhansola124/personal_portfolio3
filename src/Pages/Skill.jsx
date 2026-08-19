import React, { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Particles from "../components/Particles";
import GradientText from "../components/GradientText.jsx";

gsap.registerPlugin(ScrollTrigger);

const Skill = () => {
  const [activeTab, setActiveTab] = useState("frontend");
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const ringRefs = useRef([]);

  const skillsData = {
    frontend: [
      { name: "HTML", level: 80, color: "#ff4d4d", img: "/html.jpg" },
      { name: "CSS", level: 70, color: "#4d9fff", img: "/css.png" },
      { name: "JavaScript", level: 60, color: "#ffd700", img: "/js.png" },
      { name: "Bootstrap", level: 70, color: "#8b5cf6", img: "/bootstrap.jpeg" },
      { name: "Tailwind", level: 65, color: "#22d3ee", img: "/tailwind.jpg" },
      { name: "React", level: 70, color: "#38bdf8", img: "/react.png" },
      { name: "Next.js", level: 80, color: "#3b82f6", img: "/next-js.png" },
      { name: "GSAP", level: 75, color: "#22c55e", img: "/gsap.png" },
    ],
    backend: [
      { name: "PHP", level: 70, color: "#a855f7", img: "/php.png" },
      { name: "MySQL", level: 78, color: "#f97316", img: "/mysql.png" },
      { name: "Git", level: 60, color: "#ec4899", img: "/git2.png" },
      { name: "GitHub", level: 70, color: "#6b7280", img: "/github2.png" },
    ],
    tools: [
      { name: "Git", level: 60, color: "#ec4899", img: "/git2.png" },
      { name: "GitHub", level: 70, color: "#6b7280", img: "/github2.png" },
    ],
  };

  const currentSkills = skillsData[activeTab];
  const circumference = 2 * Math.PI * 42; // r = 42

  // Animate rings + cards when tab changes
  useEffect(() => {
    // Reset rings first
    ringRefs.current.forEach((ring) => {
      if (ring) {
        gsap.set(ring, { strokeDashoffset: circumference });
      }
    });

    // Animate rings
    const timer = setTimeout(() => {
      ringRefs.current.forEach((ring, index) => {
        if (!ring) return;
        const level = currentSkills[index]?.level || 0;
        gsap.to(ring, {
          strokeDashoffset: circumference - (circumference * level) / 100,
          duration: 1.4,
          ease: "power3.out",
          delay: index * 0.08,
        });
      });
    }, 50);

    // Animate cards in
    gsap.fromTo(
      cardsRef.current,
      { y: 30, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "all",
      }
    );

    return () => clearTimeout(timer);
  }, [activeTab, currentSkills]);

  // Scroll entrance
  useGSAP(() => {
    gsap.from(sectionRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 90%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    });
  }, []);

  return (
    <section
      id="skill"
      className="w-full bg-gray-950 pb-24 relative overflow-hidden"
    >
      <Particles />

      <div
        ref={sectionRef}
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 tracking-tight">
            <GradientText
              colors={["#40ffaa", "#4079ff", "#40ffaa"]}
              animationSpeed={3}
            >
              My Skills
            </GradientText>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto">
            Technologies I use to craft clean, fast & modern experiences
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-gray-900/80 border border-gray-800 backdrop-blur-sm">
            {["frontend", "backend", "tools"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2.5 text-sm sm:text-base font-medium capitalize rounded-xl transition-all duration-300 ${
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {activeTab === tab && (
                  <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30" />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {currentSkills.map((skill, index) => (
            <div
              key={`${activeTab}-${skill.name}`}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group relative bg-gray-900/60 border border-gray-800 hover:border-gray-600 rounded-2xl p-5 sm:p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/5"
            >
              {/* Icon */}
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <img
                  src={skill.img}
                  alt={skill.name}
                  className="w-full h-full object-contain rounded-lg relative z-10"
                />
              </div>

              {/* Circular Progress */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4">
                <svg
                  className="w-full h-full -rotate-90"
                  viewBox="0 0 100 100"
                >
                  {/* Background track */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="#1f2937"
                    strokeWidth="7"
                    fill="none"
                  />
                  {/* Progress ring */}
                  <circle
                    ref={(el) => (ringRefs.current[index] = el)}
                    cx="50"
                    cy="50"
                    r="42"
                    stroke={skill.color}
                    strokeWidth="7"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference}
                    className="drop-shadow-[0_0_6px_rgba(0,0,0,0.3)]"
                    style={{
                      filter: `drop-shadow(0 0 6px ${skill.color}40)`,
                    }}
                  />
                </svg>

                {/* Percentage */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-base sm:text-lg tracking-tight">
                    {skill.level}%
                  </span>
                </div>
              </div>

              {/* Name */}
              <h3 className="text-white text-sm sm:text-base font-semibold tracking-wide">
                {skill.name}
              </h3>

              {/* Subtle bottom accent */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: skill.color }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;