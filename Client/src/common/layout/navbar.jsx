import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  // Dropdown states
  const [companyOpen, setCompanyOpen] = useState(false);
  const [masterOpen, setMasterOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  // Profile dropdown
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token"); // if you store JWT token
    navigate("/login");               // redirect login
  };

  return (
    <header className="backdrop-blur-xl bg-white/70 shadow-lg border-b border-gray-200">
      <nav className="flex items-center justify-between px-6 py-4 text-gray-900 font-medium">

        {/* MENU ITEMS */}
        <div className="flex space-x-10 text-[15px] font-semibold">

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button className="hover:text-blue-600 transition-all duration-300">
              Company
            </button>

            <AnimatePresence>
              {companyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="absolute left-0 top-full mt-2 w-60 rounded-xl shadow-xl border border-gray-200 bg-white/90 backdrop-blur-xl z-50"
                >
                  <div className="py-2">
                    <Link
                      to="/app/company_master"
                      className="block px-4 py-3 hover:bg-blue-50 transition-all rounded-md"
                    >
                      Create Company
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Master Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMasterOpen(true)}
            onMouseLeave={() => setMasterOpen(false)}
          >
            <button className="hover:text-blue-600 transition-all duration-300">
              Master
            </button>

            <AnimatePresence>
              {masterOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="absolute left-0 top-full mt-2 w-60 rounded-xl shadow-xl border border-gray-200 bg-white/90 backdrop-blur-xl z-50"
                >
                  <div className="py-2">
                    <Link
                      to="/app/groupcode"
                      className="block px-4 py-3 hover:bg-blue-50 transition-all rounded-md"
                    >
                      Group Master
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setContactOpen(true)}
            onMouseLeave={() => setContactOpen(false)}
          >
            <button className="hover:text-blue-600 transition-all duration-300">
              Contact Information
            </button>

            <AnimatePresence>
              {contactOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="absolute left-0 top-full mt-2 w-60 rounded-xl shadow-xl border border-gray-200 bg-white/90 backdrop-blur-xl z-50"
                >
                  <div className="py-2">
                    <Link
                      to="/app/contact"
                      className="block px-4 py-3 hover:bg-blue-50 transition-all rounded-md"
                    >
                      Contact
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Profile Button */}
        <div className="relative">
          <motion.button
            onClick={() => setProfileOpen((p) => !p)}
            whileHover={{ scale: 1.05, boxShadow: "0px 4px 12px rgba(0,0,0,0.15)" }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
          >
            Profile
          </motion.button>

          {/* Profile Dropdown */}
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-xl shadow-xl z-50"
              >
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-600 rounded-md"
                >
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </nav>
    </header>
  );
}
