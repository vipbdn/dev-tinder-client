import React, { useState } from "react";
import { X, Upload, Globe, Github as GithubIcon } from "lucide-react";
import Toast from "../components/common/toast/Toast";

const EditProfilePage = () => {
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState({
    displayName: "Jordan Dev",
    jobTitle: "Senior React Developer",
    bio: "Passionate about clean code and user experience. Currently learning Rust and WebAssembly.",
    github: "jordandev",
    portfolio: "https://jordan.dev",
  });

  const [tags, setTags] = useState(["React", "Node.js", "Tailwind", "Rust"]);
  const [newTag, setNewTag] = useState("");

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleAddTag = (e) => {
    if (e.key === "Enter" && newTag.trim() !== "") {
      e.preventDefault();
      if (!tags.includes(newTag.trim())) {
        setTags([...tags, newTag.trim()]);
      }
      setNewTag("");
    }
  };

  // 2. Create a handler for the "Save" button
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate an API call
    console.log("Saving data...", formData);

    // Show the success toast
    setShowToast(true);
  };

  return (
    <section className="min-h-screen bg-[var(--color-bg-950)] py-8 px-4">
      <div className="max-w-4xl mx-auto py-4">
        <h2
          className="text-2xl font-bold text-white mb-6"
          style={{ fontFamily: "var(--font-heading-name)" }}
        >
          Edit Profile
        </h2>

        <div className="bg-[var(--color-bg-900)] rounded-[var(--radius-large)] border border-white/5 p-6 sm:p-8 shadow-[var(--shadow-custom)]">
          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* Photo Upload Section */}
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 pb-6 border-b border-white/5">
              <div className="relative group">
                <img
                  className="h-24 w-24 object-cover rounded-full border-2 border-[var(--color-bg-800)] group-hover:opacity-70 transition-opacity"
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
                  alt="Profile"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <Upload className="text-white w-6 h-6" />
                </div>
              </div>
              <div className="text-center sm:text-left">
                <label className="cursor-pointer bg-[var(--color-bg-800)] text-white px-4 py-2 rounded-[var(--radius-small)] text-sm font-medium hover:bg-white hover:text-[var(--color-bg-950)] transition-all">
                  Change Photo
                  <input type="file" className="hidden" />
                </label>
                <p className="text-neutral-500 text-xs mt-2">
                  JPG, GIF or PNG. Max size 2MB.
                </p>
              </div>
            </div>

            {/* Basic Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Display Name
                </label>
                <input
                  type="text"
                  value={formData.displayName}
                  onChange={(e) =>
                    setFormData({ ...formData, displayName: e.target.value })
                  }
                  className="w-full bg-[var(--color-bg-950)] border border-white/10 rounded-[var(--radius-small)] px-4 py-2 text-white focus:outline-none focus:border-[var(--color-primary-500)] transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Job Title
                </label>
                <input
                  type="text"
                  value={formData.jobTitle}
                  onChange={(e) =>
                    setFormData({ ...formData, jobTitle: e.target.value })
                  }
                  className="w-full bg-[var(--color-bg-950)] border border-white/10 rounded-[var(--radius-small)] px-4 py-2 text-white focus:outline-none focus:border-[var(--color-primary-500)] transition-colors"
                />
              </div>
            </div>

            {/* Bio Area */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                Bio
              </label>
              <textarea
                rows="4"
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                className="w-full bg-[var(--color-bg-950)] border border-white/10 rounded-[var(--radius-small)] px-4 py-2 text-white focus:outline-none focus:border-[var(--color-primary-500)] transition-colors resize-none"
              />
            </div>

            {/* Dynamic Tech Stack */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                Tech Stack (Tags)
              </label>
              <div className="flex flex-wrap gap-2 p-3 bg-[var(--color-bg-950)] rounded-[var(--radius-small)] border border-white/10">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center px-2.5 py-1 rounded bg-[var(--color-primary-900)]/20 border border-[var(--color-primary-500)]/30 text-xs text-[var(--color-primary-400)]"
                  >
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-1.5 hover:text-white transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  placeholder="Type and hit Enter..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={handleAddTag}
                  className="flex-grow bg-transparent text-xs text-white focus:outline-none min-w-[120px]"
                />
              </div>
            </div>

            {/* External Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  GitHub Username
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-[var(--radius-small)] border border-r-0 border-white/10 bg-[var(--color-bg-800)] text-neutral-400 text-xs">
                    <GithubIcon size={14} className="mr-2" /> github.com/
                  </span>
                  <input
                    type="text"
                    value={formData.github}
                    onChange={(e) =>
                      setFormData({ ...formData, github: e.target.value })
                    }
                    className="flex-1 bg-[var(--color-bg-950)] border border-white/10 rounded-r-[var(--radius-small)] px-3 py-2 text-white text-sm focus:outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  Portfolio URL
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-[var(--radius-small)] border border-r-0 border-white/10 bg-[var(--color-bg-800)] text-neutral-400 text-xs">
                    <Globe size={14} />
                  </span>
                  <input
                    type="text"
                    value={formData.portfolio}
                    onChange={(e) =>
                      setFormData({ ...formData, portfolio: e.target.value })
                    }
                    className="flex-1 bg-[var(--color-bg-950)] border border-white/10 rounded-r-[var(--radius-small)] px-3 py-2 text-white text-sm focus:outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end items-center gap-4 pt-6 border-t border-white/5">
              <button
                type="button"
                className="text-neutral-400 hover:text-white transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[var(--color-primary-500)] text-white px-6 py-2.5 rounded-[var(--radius-small)] text-sm font-bold shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:bg-[var(--color-primary-400)] transition-all active:scale-95"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
      <Toast
        isVisible={showToast}
        message="Profile updated successfully!"
        onClose={() => setShowToast(false)}
      />
    </section>
  );
};

export default EditProfilePage;
