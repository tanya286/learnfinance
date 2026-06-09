import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 mt-10">
    <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">
      <div>
        <h2 className="text-white text-xl font-bold mb-3">FinanceLearn</h2>
        <p className="text-sm">Learn financial skills, build wealth, and secure your future.</p>
      </div>
      <div>
        <h3 className="text-white font-semibold mb-3">Explore</h3>
        <ul className="space-y-2 text-sm">
          <li><Link to="/courses" className="hover:text-green-400 transition-colors">Courses</Link></li>
          <li><Link to="/quiz" className="hover:text-green-400 transition-colors">Quiz</Link></li>
          <li><Link to="/policies" className="hover:text-green-400 transition-colors">Policies</Link></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white font-semibold mb-3">Support</h3>
        <ul className="space-y-2 text-sm">
          <li><Link to="#" className="hover:text-green-400 transition-colors">Help Center</Link></li>
          <li><Link to="#" className="hover:text-green-400 transition-colors">Contact Us</Link></li>
          <li><Link to="#" className="hover:text-green-400 transition-colors">FAQs</Link></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white font-semibold mb-3">Stay Updated</h3>
        <p className="text-sm mb-2">Get latest financial tips & courses.</p>
        <div className="flex">
          <input
            type="email"
            placeholder="Your email"
            className="w-full px-3 py-1.5 text-sm bg-gray-800 text-white rounded-l border border-gray-700 focus:outline-none focus:border-green-500"
          />
          <button className="bg-green-500 hover:bg-green-600 px-3 py-1.5 rounded-r text-white text-sm transition-colors">
            Join
          </button>
        </div>
      </div>
    </div>
    <div className="border-t border-gray-700 text-center py-4 text-sm">
      © {new Date().getFullYear()} FinanceLearn. All rights reserved.
    </div>
  </footer>
);

export default Footer;
