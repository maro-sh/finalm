import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/quotes", label: "Quotes" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => {
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest(".navbar-container")) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const DesktopNav = () => (
    <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
      {navItems.map((item) => (
        <motion.div
          key={item.path}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to={item.path}
            style={{
              fontFamily: "'Cursive', sans-serif",
              color: isDarkMode
                ? "var(--text-primary-dark)"
                : "var(--text-primary)",
              fontSize: "1.1rem",
              padding: "0.5rem 1rem",
              borderRadius: "var(--border-radius)",
              transition: "var(--transition)",
            }}
            onMouseEnter={(e) => {
              e.target.style.background =
                "linear-gradient(45deg, var(--ocean-blue), var(--deep-blue))";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = isDarkMode
                ? "var(--text-primary-dark)"
                : "var(--text-primary)";
            }}
          >
            {item.label}
          </Link>
        </motion.div>
      ))}

      <ThemeToggleButton />
    </div>
  );

  const MobileNav = () => (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="glass"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            zIndex: 99,
            padding: "1rem",
            borderRadius: "0 0 var(--border-radius) var(--border-radius)",
            background: isDarkMode ? "var(--nav-bg-dark)" : "var(--nav-bg)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
          }}
        >
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {navItems.map((item) => (
              <motion.div key={item.path} whileTap={{ scale: 0.95 }}>
                <Link
                  to={item.path}
                  onClick={closeMobileMenu}
                  style={{
                    display: "block",
                    fontFamily: "'Cursive', sans-serif",
                    color: isDarkMode
                      ? "var(--text-primary-dark)"
                      : "var(--text-primary)",
                    fontSize: "1.2rem",
                    padding: "0.8rem 1rem",
                    borderRadius: "var(--border-radius)",
                    transition: "var(--transition)",
                    textAlign: "center",
                    width: "100%",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background =
                      "linear-gradient(45deg, var(--ocean-blue), var(--deep-blue))";
                    e.target.style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = isDarkMode
                      ? "var(--card-bg-dark)"
                      : "var(--card-bg)";
                    e.target.style.color = isDarkMode
                      ? "var(--text-primary-dark)"
                      : "var(--text-primary)";
                  }}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginTop: "1rem",
              }}
            >
              <ThemeToggleButton />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const ThemeToggleButton = () => (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{
        background:
          "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
        border: "none",
        borderRadius: "50%",
        width: "50px",
        height: "50px",
        cursor: "pointer",
        fontSize: "1.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "var(--box-shadow)",
      }}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDarkMode ? "☀️" : "🌙"}
    </motion.button>
  );

  const HamburgerButton = () => (
    <motion.button
      onClick={toggleMobileMenu}
      whileTap={{ scale: 0.95 }}
      style={{
        background:
          "linear-gradient(45deg, var(--ocean-blue), var(--deep-blue))",
        border: "none",
        borderRadius: "8px",
        width: "50px",
        height: "50px",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        padding: "10px",
        position: "relative",
        zIndex: 100,
      }}
      aria-label="Toggle menu"
    >
      <motion.span
        animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          width: "25px",
          height: "3px",
          background: "white",
          borderRadius: "2px",
          display: "block",
        }}
      />
      <motion.span
        animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          width: "25px",
          height: "3px",
          background: "white",
          borderRadius: "2px",
          display: "block",
        }}
      />
      <motion.span
        animate={
          isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
        }
        transition={{ duration: 0.3 }}
        style={{
          width: "25px",
          height: "3px",
          background: "white",
          borderRadius: "2px",
          display: "block",
        }}
      />
    </motion.button>
  );

  return (
    <nav
      className="navbar-container"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        width: "100%",
      }}
    >
      <motion.div
        className="glass"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          padding: "1rem 2rem",
          borderRadius: "0 0 var(--border-radius) var(--border-radius)",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* Logo */}
          <motion.div
            className="logo"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: isMobile ? "1.8rem" : "2rem",
              fontWeight: "bold",
              background:
                "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              cursor: "pointer",
            }}
          >
            <Link to="/" style={{ color: "transparent" }}>
              Cosmic Quotes
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          {!isMobile && <DesktopNav />}

          {/* Mobile Navigation */}
          {isMobile && (
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <ThemeToggleButton />
              <HamburgerButton />
            </div>
          )}
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobile && <MobileNav />}
      </motion.div>

      {/* Overlay for mobile menu */}
      {isMobile && isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeMobileMenu}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            zIndex: 98,
            backdropFilter: "blur(2px)",
          }}
        />
      )}
    </nav>
  );
};

export default Navbar;
