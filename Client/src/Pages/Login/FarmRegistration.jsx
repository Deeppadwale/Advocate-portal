import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useCreateFirmMutation } from "../../services/firmMasterApi"; 
import logo from "../../assets/firm.png";


function RegisterFirmPage() {
  const navigate = useNavigate();
  const [createFirm] = useCreateFirmMutation();
  const controls = useAnimation();

  const [firmName, setFirmName] = useState("");
  const [firmEmail, setFirmEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

 
  useEffect(() => {
    controls.start({
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      transition: { duration: 18, repeat: Infinity, ease: "linear" },
    });
  }, [controls]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    try {
      await createFirm({
        Firm_name: firmName.trim(),
        Firm_email: firmEmail.trim(),
        Password: password.trim(),
      }).unwrap();

      setSuccess("Firm registered successfully!");
      setTimeout(() => navigate("app/FirmLoginPage"), 2000);
    } catch (err) {
      console.error("Registration failed:", err);
      setError(err.data?.detail || "Something went wrong during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
      animate={controls}
      style={{
        background:
          "linear-gradient(-45deg, #000000, #232721db, #f2f7fbf3, #0b0033)",
        backgroundSize: "400% 400%",
      }}
    >
      {/* 🌌 Floating Neon Orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl opacity-30"
          style={{
            background: i % 2 === 0 ? "#00FFFF" : "#8B5CF6",
            width: Math.random() * 150 + 100,
            height: Math.random() * 150 + 100,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, 50 * (i % 2 === 0 ? 1 : -1), 0],
            y: [0, 40 * (i % 2 === 0 ? -1 : 1), 0],
          }}
          transition={{
            duration: 9 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* 💎 Glass Card */}
      <motion.div
        className="relative z-10 w-full max-w-md p-8 rounded-3xl shadow-[0_0_25px_rgba(0,255,255,0.3)] backdrop-blur-xl border border-cyan-400/30"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          background:
            "linear-gradient(135deg, rgba(20,20,30,0.75), rgba(0,0,40,0.5))",
        }}
      >
        {/* 🏢 Firm Logo */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <motion.img
            src={logo}
            alt="Firm Logo"
            className="w-24 h-24 rounded-full shadow-[0_0_20px_rgba(0,255,255,0.4)]"
            whileHover={{ rotate: 10, scale: 1.1 }}
          />
        </motion.div>

        <h2 className="text-3xl font-bold text-center text-cyan-300 mb-2">
          Firm Registration
        </h2>
        <p className="text-center text-gray-400 mb-6">
          Create a secure FirmMaster account
        </p>

        {/* 🔔 Error or Success Message */}
        {error && (
          <motion.div
            className="mb-4 p-3 bg-red-900/40 text-red-400 border border-red-600 rounded-md text-sm text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.div>
        )}
        {success && (
          <motion.div
            className="mb-4 p-3 bg-green-900/40 text-green-400 border border-green-600 rounded-md text-sm text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {success}
          </motion.div>
        )}

        {/* 📝 Registration Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          {/* Firm Name */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <label
              htmlFor="firmName"
              className="block text-sm text-gray-300 font-medium mb-1"
            >
              Firm Name
            </label>
            <input
              type="text"
              id="firmName"
              value={firmName}
              onChange={(e) => setFirmName(e.target.value)}
              className="w-full bg-transparent text-cyan-100 px-4 py-2 border border-cyan-500/40 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-500"
              placeholder="Enter firm name"
              required
            />
          </motion.div>

          {/* Firm Email */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <label
              htmlFor="email"
              className="block text-sm text-gray-300 font-medium mb-1"
            >
              Firm Email
            </label>
            <input
              type="email"
              id="email"
              value={firmEmail}
              onChange={(e) => setFirmEmail(e.target.value)}
              className="w-full bg-transparent text-cyan-100 px-4 py-2 border border-cyan-500/40 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-500"
              placeholder="firm@example.com"
              required
            />
          </motion.div>

          {/* Password */}
          <motion.div whileHover={{ scale: 1.02 }} className="relative">
            <label
              htmlFor="password"
              className="block text-sm text-gray-300 font-medium mb-1"
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent text-cyan-100 px-4 py-2 pr-12 border border-cyan-500/40 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-500"
              placeholder="••••••••"
              required
            />
            <motion.button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              whileTap={{ scale: 0.9 }}
              className="absolute inset-y-0 right-3 flex items-center justify-center text-cyan-400 hover:text-cyan-200"
            >
              {showPassword ? "🙈" : "👁️"}
            </motion.button>
          </motion.div>

          {/* Confirm Password */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <label
              htmlFor="confirmPassword"
              className="block text-sm text-gray-300 font-medium mb-1"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-transparent text-cyan-100 px-4 py-2 border border-cyan-500/40 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-500"
              placeholder="Re-enter password"
              required
            />
          </motion.div>

          {/* Register Button */}
          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 20px rgba(0,255,255,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 text-lg font-semibold text-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 rounded-md hover:from-cyan-300 hover:to-purple-400 transition-all"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                Registering...
              </div>
            ) : (
              "Register Firm"
            )}
          </motion.button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          © 2025 | FirmMaster Registration Portal
        </p>
      </motion.div>
    </motion.div>
  );
}

export default RegisterFirmPage;
