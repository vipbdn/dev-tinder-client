import React, { useState } from "react";
import { Link } from "react-router-dom";

const Connections = () => {
  const [activeTab, setActiveTab] = useState("Connected");

  const connectionData = {
    Connected: [
      {
        id: 1,
        name: "Marcus Chen",
        role: "Backend Dev @ Stripe",
        status: "online",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      },
      {
        id: 2,
        name: "Sarah Wilson",
        role: "UX Engineer",
        status: "offline",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      },
      {
        id: 3,
        name: "Alex Thompson",
        role: "Full Stack Freelancer",
        status: "online",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      },
    ],
    Pending: [
      {
        id: 4,
        name: "Jessica Lee",
        role: "Data Scientist",
        status: "online",
        image:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      },
    ],
    Sent: [
      {
        id: 5,
        name: "David Miller",
        role: "Security Expert",
        status: "offline",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      },
    ],
  };

  const tabs = [
    { name: "Connected", count: connectionData.Connected.length },
    {
      name: "Pending Requests",
      count: connectionData.Pending.length,
      key: "Pending",
    },
    { name: "Sent", count: connectionData.Sent.length },
  ];

  return (
    <section className="min-h-screen bg-[var(--color-bg-950)] py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <h2
          className="text-2xl font-bold text-white mb-6"
          style={{ fontFamily: "var(--font-heading-name)" }}
        >
          Connections
        </h2>

        {/* Dynamic Tabs */}
        <div className="border-b border-white/10 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const tabKey = tab.key || tab.name;
              const isActive = activeTab === tabKey;
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tabKey)}
                  className={`
                    whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition-all
                    ${
                      isActive
                        ? "border-[var(--color-primary-500)] text-[var(--color-primary-500)]"
                        : "border-transparent text-neutral-400 hover:text-neutral-300 hover:border-neutral-700"
                    }
                  `}
                >
                  {tab.name} ({tab.count})
                </button>
              );
            })}
          </nav>
        </div>

        {/* Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {connectionData[activeTab].map((person) => (
            <div
              key={person.id}
              className="bg-[var(--color-bg-900)] border border-white/5 rounded-[var(--radius-large)] p-6 flex items-center space-x-4 hover:border-[var(--color-primary-500)]/30 transition-all group shadow-[var(--shadow-custom)]"
            >
              {/* Avatar with Status indicator */}
              <div className="relative">
                <img
                  className="h-16 w-16 rounded-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all"
                  src={person.image}
                  alt={person.name}
                />
                <div
                  className={`absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-bg-900)] ${
                    person.status === "online"
                      ? "bg-green-500"
                      : "bg-neutral-600"
                  }`}
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-bold text-white truncate"
                  style={{ fontFamily: "var(--font-body-name)" }}
                >
                  {person.name}
                </p>
                <p className="text-xs text-neutral-400 truncate mb-3">
                  {person.role}
                </p>

                <div className="flex space-x-2">
                  <button className="text-[10px] uppercase tracking-wider font-bold bg-[var(--color-primary-900)]/30 text-[var(--color-primary-400)] px-3 py-1.5 rounded-[var(--radius-small)] hover:bg-[var(--color-primary-900)]/50 transition-colors">
                    Message
                  </button>
                  <Link
                    to={"/profile/dfds"}
                    className="text-[10px] uppercase tracking-wider font-bold bg-[var(--color-bg-800)] text-neutral-300 px-3 py-1.5 rounded-[var(--radius-small)] hover:bg-[var(--color-bg-100)] hover:text-[var(--color-bg-900)] transition-all"
                  >
                    Profile
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (Optional) */}
        {connectionData[activeTab].length === 0 && (
          <div className="text-center py-20">
            <p className="text-neutral-500">
              No connections found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Connections;
