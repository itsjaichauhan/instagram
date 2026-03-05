import { CheckBadgeIcon } from "@heroicons/react/24/solid";

function StatBox({ value, label }) {
  const formatted =
    value >= 1_000_000
      ? `${(value / 1_000_000).toFixed(1)}M`
      : value >= 1_000
      ? `${(value / 1_000).toFixed(1)}K`
      : value;

  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-xl font-bold text-gray-800 dark:text-gray-100">{formatted}</span>
      <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">{label}</span>
    </div>
  );
}

export default function ProfileCard({ user }) {
  const {
    profile_pic_url,
    profile_pic_url_wrapped,
    hd_profile_pic_url_info,
    username,
    full_name,
    biography,
    follower_count,
    following_count,
    media_count,
    is_verified,
    is_private,
    is_business,
    external_url,
    threads_profile_glyph_url,
  } = user;

  // Prefer proxied wrapped URLs to avoid Instagram CDN CORS/hotlink blocks
  console.log("Profile pic URLs:",  hd_profile_pic_url_info );
  
  const profilePicSrc =
    hd_profile_pic_url_info?.url_wrapped ||
    profile_pic_url_wrapped ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(full_name || username)}&background=random`;

  return (
    <div className="glass-card rounded-2xl shadow-2xl p-8 max-w-md mx-auto mt-10 transition-all duration-300 hover:shadow-pink-200/40 dark:hover:shadow-pink-900/40">
      {/* Profile picture with gradient ring */}
      <div className="flex flex-col items-center mb-6">
        <div className="p-1 rounded-full gradient-bg shadow-lg mb-4">
          <div className="p-0.5 bg-white dark:bg-gray-900 rounded-full">
            <img
              src={profilePicSrc}
              alt={username}
              className="w-24 h-24 rounded-full object-cover"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(full_name || username)}&background=random`;
              }}
            />
          </div>
        </div>

        {/* Username + verified badge */}
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            @{username}
          </span>
          {is_verified && (
            <CheckBadgeIcon className="w-5 h-5 text-blue-500" title="Verified" />
          )}
        </div>

        {/* Full name */}
        {full_name && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{full_name}</p>
        )}

        {/* Badges */}
        <div className="flex gap-2 mt-1 flex-wrap justify-center">
          {is_private && (
            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">
              🔒 Private
            </span>
          )}
          {is_business && (
            <span className="text-xs bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full">
              💼 Business
            </span>
          )}
        </div>
      </div>

      {/* Bio */}
      {biography && (
        <p className="text-sm text-center text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          {biography}
        </p>
      )}

      {/* External URL */}
      {external_url && (
        <div className="text-center mb-5">
          <a
            href={external_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-pink-500 hover:underline break-all"
          >
            {external_url}
          </a>
        </div>
      )}

      {/* Stats */}
      <div className="flex justify-around border-t border-gray-100 dark:border-gray-700 pt-5 mb-4">
        <StatBox value={media_count} label="Posts" />
        <div className="w-px bg-gray-100 dark:bg-gray-700" />
        <StatBox value={follower_count} label="Followers" />
        <div className="w-px bg-gray-100 dark:bg-gray-700" />
        <StatBox value={following_count} label="Following" />
      </div>

      {/* View on Instagram */}
      <div className="mt-4 text-center">
        <a
          href={`https://www.instagram.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block animated-gradient-btn text-white text-sm font-semibold px-6 py-2.5 rounded-xl
            hover:scale-105 active:scale-95 transition-transform duration-200 shadow-md"
        >
          View on Instagram ↗
        </a>
      </div>

      {/* Threads link */}
      {threads_profile_glyph_url && (
        <div className="mt-2 text-center">
          <a
            href={threads_profile_glyph_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            View on Threads
          </a>
        </div>
      )}
    </div>
  );
}
