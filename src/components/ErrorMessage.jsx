import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

export default function ErrorMessage({ message }) {
  return (
    <div className="glass-card rounded-2xl shadow-lg p-8 max-w-md mx-auto mt-10 text-center border border-red-100 dark:border-red-900">
      <ExclamationCircleIcon className="w-16 h-16 text-red-400 mx-auto mb-4" />
      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
        Oops! Something went wrong
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm">
        {message || "User not found. Please check the username and try again."}
      </p>
    </div>
  );
}
