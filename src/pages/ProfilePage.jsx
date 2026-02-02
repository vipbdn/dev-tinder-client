import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Github,
  MapPin,
  Clock,
  Check,
  ExternalLink,
} from "lucide-react";

const ProfilePage = () => {
  const navigate = useNavigate();

  // Mock data - in a real app, you'd fetch this based on an ID
  const profile = {
    name: "Elena Rodriguez",
    role: "Frontend Architect @ TechCorp",
    location: "San Francisco, CA",
    localTime: "10:42 AM",
    bio: "Obsessed with pixel-perfect UIs and smooth animations. Currently building a WebGL visualization library. I love solving complex frontend performance challenges and making the web feel like a native app. Looking for backend partners for a hackathon next month! 🚀",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    skills: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Three.js",
      "GraphQL",
      "Framer Motion",
    ],
    stats: { repos: 42, stars: "2.4k", contributions: "1,240" },
  };

  return (
    <section className="min-h-screen bg-[var(--color-bg-950)] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Navigation */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-neutral-400 hover:text-white transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Discovery
        </button>

        {/* Profile Card */}
        <div className="bg-[var(--color-bg-900)] rounded-[var(--radius-large)] border border-white/5 overflow-hidden shadow-[var(--shadow-custom)]">
          {/* Cover Photo / Header Gradient */}
          <div className="h-48 bg-gradient-to-r from-[var(--color-secondary-900)] to-[var(--color-primary-900)] relative">
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          <div className="px-6 sm:px-10 pb-10">
            {/* Avatar & Actions Row */}
            <div className="relative flex flex-col sm:flex-row justify-between items-center sm:items-end -mt-16 mb-8 gap-4">
              <img
                src={profile.image}
                className="w-32 h-32 rounded-full border-4 border-[var(--color-bg-900)] object-cover shadow-xl"
                alt={profile.name}
              />
              <div className="flex gap-3 mb-2">
                <button className="flex items-center px-4 py-2 bg-[var(--color-bg-800)] border border-white/10 text-white rounded-[var(--radius-small)] hover:bg-[var(--color-bg-100)] hover:text-[var(--color-bg-900)] transition-all font-medium text-sm">
                  <Github className="w-4 h-4 mr-2" /> GitHub
                </button>
                <button className="px-6 py-2 bg-[var(--color-primary-500)] text-white rounded-[var(--radius-small)] hover:bg-[var(--color-primary-400)] font-bold text-sm shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all">
                  Connect Request
                </button>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Left Column: Info & Bio */}
              <div className="lg:col-span-2 space-y-8">
                <div className="text-center sm:text-left">
                  <h1
                    className="text-4xl font-bold text-white mb-1"
                    style={{ fontFamily: "var(--font-heading-name)" }}
                  >
                    {profile.name}
                  </h1>
                  <p className="text-[var(--color-primary-400)] font-mono font-medium">
                    {profile.role}
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start items-center text-neutral-400 text-sm mt-3 gap-4">
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1.5" /> {profile.location}
                    </span>
                    <span className="hidden sm:inline text-neutral-700">|</span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1.5" /> {profile.localTime}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4 border-b border-white/5 pb-2">
                    About Me
                  </h3>
                  <p className="text-neutral-300 leading-relaxed">
                    {profile.bio}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4 border-b border-white/5 pb-2">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-[var(--color-bg-800)] rounded-full text-xs text-neutral-200 border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Stats & Meta */}
              <div className="space-y-6">
                <div className="bg-[var(--color-bg-950)] p-5 rounded-[var(--radius-large)] border border-white/5">
                  <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] mb-5">
                    GitHub Analytics
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400 text-sm">
                        Repositories
                      </span>
                      <span className="text-white font-mono font-bold">
                        {profile.stats.repos}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400 text-sm">
                        Stars Earned
                      </span>
                      <span className="text-white font-mono font-bold">
                        {profile.stats.stars}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400 text-sm">
                        Contributions
                      </span>
                      <span className="text-[var(--color-primary-400)] font-mono font-bold">
                        {profile.stats.contributions}
                      </span>
                    </div>
                  </div>

                  {/* Language Progress Bar */}
                  <div className="mt-6">
                    <div className="flex gap-1 h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                      <div className="w-1/2 bg-yellow-400"></div>
                      <div className="w-1/4 bg-[var(--color-secondary-500)]"></div>
                      <div className="w-1/4 bg-[var(--color-accent-500)]"></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-neutral-500 mt-2">
                      <span>JS 50%</span>
                      <span>TS 25%</span>
                      <span>CSS 25%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[var(--color-bg-950)] p-5 rounded-[var(--radius-large)] border border-white/5">
                  <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] mb-4">
                    Availability
                  </h4>
                  <ul className="space-y-3">
                    {[
                      "Hackathon Teammates",
                      "Open Source Collab",
                      "Mentorship",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center text-sm text-neutral-300"
                      >
                        <Check className="w-4 h-4 text-[var(--color-primary-500)] mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
