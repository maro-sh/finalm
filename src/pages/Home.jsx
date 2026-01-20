import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Home = () => {
  const { isDarkMode } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "2rem",
      }}
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        style={{
          textAlign: "center",
          marginBottom: "4rem",
        }}
      >
        <h1
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "4rem",
            marginBottom: "1rem",
            background:
              "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Welcome to Cosmic Quotes
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            color: isDarkMode
              ? "var(--text-secondary-dark)"
              : "var(--text-secondary)",
            maxWidth: "800px",
            margin: "0 auto",
            fontFamily: "'Cursive', sans-serif",
          }}
        >
          Discover inspiring quotes that light up your soul like stars in the
          midnight sky. Each quote is a beacon of wisdom in our cosmic journey
          through life.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2rem",
          marginBottom: "4rem",
        }}
      >
        {[
          {
            title: "Wisdom Collection",
            description:
              "Explore thousands of inspiring quotes from great minds",
            icon: "🌟",
            color:
              "linear-gradient(45deg, var(--midnight-blue), var(--deep-blue))",
          },
          {
            title: "Daily Inspiration",
            description: "Get your daily dose of motivation and positivity",
            icon: "✨",
            color:
              "linear-gradient(45deg, var(--deep-blue), var(--ocean-blue))",
          },
          {
            title: "Share Wisdom",
            description: "Save and share your favorite quotes with friends",
            icon: "💫",
            color:
              "linear-gradient(45deg, var(--ocean-blue), var(--gold-yellow))",
          },
        ].map((feature, index) => (
          <motion.div
            key={index}
            className="glass"
            whileHover={{ scale: 1.05, y: -10 }}
            style={{
              padding: "2rem",
              borderRadius: "var(--border-radius)",
              textAlign: "center",
              background: feature.color,
              color: "white",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>
              {feature.icon}
            </div>
            <h3
              style={{
                fontFamily: "'Cursive', sans-serif",
                marginBottom: "1rem",
              }}
            >
              {feature.title}
            </h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        style={{ textAlign: "center" }}
      >
        <Link to="/quotes">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background:
                "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
              color: "var(--midnight-blue)",
              border: "none",
              padding: "1rem 3rem",
              borderRadius: "50px",
              fontSize: "1.2rem",
              fontWeight: "bold",
              cursor: "pointer",
              fontFamily: "'Cursive', sans-serif",
              boxShadow: "var(--box-shadow)",
            }}
          >
            Explore Quotes 🌌
          </motion.button>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default Home;
