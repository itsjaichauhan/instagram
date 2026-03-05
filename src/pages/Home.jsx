import { useState } from "react";
import SearchBar from "../components/SearchBar";
import ProfileCard from "../components/ProfileCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { getInstagramProfile } from "../services/api";

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (username) => {
    setLoading(true);
    setProfile(null);
    setError("");
    try {
      const user = await getInstagramProfile(username);
      setProfile(user);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-purple-950 transition-colors duration-300">
      {/* Hero Section */}
      <section className="max-w-3xl mx-auto px-4 pt-20 pb-12 text-center">
        {/* Decorative gradient blob */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-pink-300 via-purple-300 to-orange-300 opacity-20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <span className="inline-block text-sm font-semibold gradient-bg text-white px-4 py-1 rounded-full mb-4 shadow-sm">
            🔍 Profile Intelligence Tool
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-5 leading-tight">
            Instagram{" "}
            <span className="gradient-text">Profile Scraper</span>
          </h1>

          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Instantly look up any public Instagram profile — followers, bio,
            posts count, and more. Just type a username below.
          </p>

          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>
      </section>

      {/* Results Section */}
      <section className="max-w-xl mx-auto px-4 pb-20">
        {loading && <Loader />}
        {!loading && error && <ErrorMessage message={error} />}
        {!loading && !error && profile && <ProfileCard user={profile} />}
      </section>

      {/* About section */}
      <section
        id="about"
        className="max-w-3xl mx-auto px-4 pb-24 text-center text-gray-400 dark:text-gray-500 text-sm"
      >
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
          <p>
            Built with ⚡ React + Vite + Tailwind CSS · Powered by{" "}
            <a
              href="https://rapidapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 hover:underline"
            >
              RapidAPI
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
