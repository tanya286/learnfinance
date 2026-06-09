import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="max-w-md mx-auto px-4 py-24 text-center">
    <p className="text-6xl mb-4">🧭</p>
    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Page Not Found</h1>
    <p className="text-gray-500 dark:text-gray-400 mb-6">
      The page you're looking for doesn't exist or was moved.
    </p>
    <Link
      to="/"
      className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
    >
      Go Home
    </Link>
  </div>
);

export default NotFound;
