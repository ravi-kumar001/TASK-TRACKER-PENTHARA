import HomePage from "./pages/HomePage";
import logo from "./assets/task-tracker.png";
import { Toaster } from "react-hot-toast";

/**
 * App Component
 * Root-level component that wraps the entire Task Tracker UI.
 * Displays page layout and renders the HomePage.
 *
 * @component
 * @returns {JSX.Element} The rendered App component
 */
export default function App() {
  return (
    <div className="max-w-4xl mx-auto p-4">
     {/* Toast Container for Message Toast */}
      <Toaster position="top-right" />

      {/* App Title */}
      <div className="text-center mb-6">
        <img
          src={logo}
          alt="Task Tracker Logo"
          className="w-14 mx-auto mb-2"
        />
        <h1 className="text-3xl font-bold">Task Tracker</h1>
      </div>

      {/* Load Our Home Page Component */}
      <HomePage />
    </div>
  );
}
