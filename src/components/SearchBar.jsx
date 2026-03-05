import { useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function SearchBar({ onSearch, loading }) {
  const [username, setUsername] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = username.trim();

    if (!trimmed) {
      setValidationError("Please enter an Instagram username.");
      return;
    }
    if (!/^[a-zA-Z0-9._]{1,30}$/.test(trimmed)) {
      setValidationError("Invalid username. Only letters, numbers, . and _ allowed.");
      return;
    }

    setValidationError("");
    onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <MagnifyingGlassIcon className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Enter Instagram username..."
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (validationError) setValidationError("");
            }}
            disabled={loading}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600
              bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-pink-400
              placeholder-gray-400 dark:placeholder-gray-500
              shadow-sm transition-all disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="animated-gradient-btn text-white font-semibold px-6 py-3 rounded-xl
            shadow-md hover:shadow-pink-300/50 hover:scale-105 active:scale-95
            transition-transform duration-200 disabled:opacity-60 disabled:cursor-not-allowed
            flex items-center gap-2 justify-center min-w-[140px]"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Fetching...
            </>
          ) : (
            "Fetch Profile"
          )}
        </button>
      </div>

      {validationError && (
        <p className="mt-2 text-sm text-red-500 dark:text-red-400 text-center">
          {validationError}
        </p>
      )}
    </form>
  );
}
