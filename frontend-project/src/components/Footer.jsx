import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Truck, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-sweet-card border-t border-gray-200 dark:border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <Truck className="w-6 h-6 text-orange-500" />
              </motion.div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                Swift<span className="text-orange-500">Wheels</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your trusted Fleet Management System. Efficient, reliable, and smart transport solutions.
            </p>
            <motion.span
              className="text-2xl inline-block cursor-pointer"
              whileHover={{ scale: 1.3, rotate: [0, -15, 15, -15, 0] }}
              transition={{ duration: 0.5 }}
            >
              🚛
            </motion.span>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
              Quick Links
            </h3>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-500 transition-colors">
                Dashboard
              </Link>
              <Link to="/vehicles" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-500 transition-colors">
                Vehicles
              </Link>
              <Link to="/trips" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-500 transition-colors">
                Trips
              </Link>
              <Link to="/maintenance" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-500 transition-colors">
                Maintenance
              </Link>
              <Link to="/reports" className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-500 transition-colors">
                Reports
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
              Connect With Us
            </h3>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-orange-100 dark:hover:bg-orange-900/20 hover:text-orange-500 transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-orange-100 dark:hover:bg-orange-900/20 hover:text-orange-500 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-orange-100 dark:hover:bg-orange-900/20 hover:text-orange-500 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-orange-100 dark:hover:bg-orange-900/20 hover:text-orange-500 transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">Theme:</span>
              <ThemeToggle />
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-center text-sm text-gray-400 dark:text-gray-500">
            &copy; {currentYear} SwiftWheels Fleet Management System. All rights reserved. Made with 🧡 in Rwanda
          </p>
        </div>
      </div>
    </footer>
  );
}
