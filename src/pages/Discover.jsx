import React, { useState } from "react";
import { X, Code2, Star, Info, ChevronLeft, ChevronRight } from "lucide-react";

const DEVELOPERS_DATA = [
  {
    id: 1,
    name: "Sarah",
    age: 28,
    role: "Full Stack Engineer",
    repos: 42,
    tags: ["Python", "Django", "AWS"],
    bio: "Building scalable cloud architectures. Looking for a frontend wizard to help me launch my SaaS idea. Love hiking and coffee.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Elena",
    age: 26,
    role: "Frontend Architect",
    repos: "2.4k",
    tags: ["React", "TypeScript", "Tailwind"],
    bio: "Obsessed with pixel-perfect UIs and smooth animations. Currently building a WebGL visualization library.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "David",
    age: 31,
    role: "DevOps Specialist",
    repos: 150,
    tags: ["Docker", "Kubernetes", "Go"],
    bio: "Automating everything I can. Maintainer of two open source tools. Let's talk CI/CD pipelines.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
];

const Discover = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAction = (type) => {
    const currentDev = DEVELOPERS_DATA[currentIndex];
    console.log(`Action: ${type}`, currentDev);

    // Loop back to start or stop at end (here we loop)
    setCurrentIndex((prev) => (prev + 1) % DEVELOPERS_DATA.length);
  };

  const currentDev = DEVELOPERS_DATA[currentIndex];

  return (
    <section className="min-h-screen bg-[#0a0f1a] flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white mb-1">
          Discover Developers
        </h2>
        <p className="text-neutral-500 text-sm">
          Swipe right to connect, left to skip
        </p>
      </div>

      {/* Card Stack Container */}
      <div className="relative w-full max-w-sm aspect-[3/4]">
        {/* Background Decorative Cards for "Stack" look */}
        <div className="absolute inset-0 translate-y-4 scale-90 bg-[#161e2d] rounded-3xl opacity-40 border border-white/5" />
        <div className="absolute inset-0 translate-y-2 scale-95 bg-[#1a2333] rounded-3xl opacity-80 border border-white/10" />

        {/* Main Active Card */}
        <div className="relative h-full w-full bg-[#1e293b] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col transition-all duration-300">
          {/* Top Image Section */}
          <div className="h-[45%] relative">
            <img
              src={currentDev.image}
              alt={currentDev.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] via-transparent to-transparent" />
          </div>

          {/* Content Section */}
          <div className="flex-1 p-6 flex flex-col">
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-2xl font-bold text-white">
                {currentDev.name}, {currentDev.age}
              </h3>
              <span className="text-yellow-500 font-bold text-sm">
                {currentDev.repos} Repos
              </span>
            </div>

            <p className="text-green-400 font-medium text-sm mb-4">
              {currentDev.role}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {currentDev.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-md bg-[#2d3a4f] text-xs text-gray-300 border border-gray-600/30"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed mb-6 flex-grow">
              {currentDev.bio}
            </p>

            {/* Interaction Buttons - Positioned exactly like the UI */}
            <div className="flex justify-center gap-12 items-center mt-auto">
              <button
                onClick={() => handleAction("SKIP")}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-[#2d3a4f] text-neutral-400 hover:bg-red-500/20 hover:text-red-400 transition-colors"
              >
                <X size={24} />
              </button>

              <button
                onClick={() => handleAction("CONNECT")}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-[#2d3a4f] text-neutral-400 hover:bg-green-500/20 hover:text-green-400 transition-colors"
              >
                <Code2 size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Discover;
