import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const About = () => {
  const { isDarkMode } = useTheme();

  const teamMembers = [
    {
      name: "Stella Nova",
      role: "Quote Curator",
      bio: "Passionate about collecting wisdom from across the cosmos",
      emoji: "👩‍🚀",
    },
    {
      name: "Orion Sky",
      role: "Inspiration Architect",
      bio: "Designs experiences that spark motivation",
      emoji: "🎨",
    },
    {
      name: "Luna Starlight",
      role: "Community Guardian",
      bio: "Ensures every visitor feels the cosmic warmth",
      emoji: "🌟",
    },
  ];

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
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", marginBottom: "4rem" }}
      >
        <h1
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "3rem",
            marginBottom: "1rem",
            background:
              "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Our Cosmic Journey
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
          Like stars in the midnight sky, each quote on our platform is a beacon
          of wisdom, guiding souls through life's cosmic journey.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass"
        style={{
          padding: "3rem",
          borderRadius: "var(--border-radius)",
          marginBottom: "3rem",
          background: isDarkMode ? "var(--card-bg-dark)" : "var(--card-bg)",
        }}
      >
        <h2
          style={{
            fontFamily: "'Cursive', sans-serif",
            marginBottom: "1.5rem",
            color: "var(--gold-yellow)",
          }}
        >
          Our Mission
        </h2>
        <p
          style={{
            fontSize: "1.1rem",
            lineHeight: "1.8",
            marginBottom: "1.5rem",
            fontFamily: "'Cursive', sans-serif",
          }}
        >
          At Cosmic Quotes, we believe that words have the power to illuminate
          paths, heal hearts, and inspire greatness. Our mission is to create a
          celestial sanctuary where wisdom from across ages and cultures
          converges to light up your journey.
        </p>
        <p
          style={{
            fontSize: "1.1rem",
            lineHeight: "1.8",
            fontFamily: "'Cursive', sans-serif",
          }}
        >
          Like constellations guiding ancient navigators, our curated quotes
          serve as celestial markers in your personal and professional voyage
          through life.
        </p>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{
          textAlign: "center",
          fontFamily: "'Cursive', sans-serif",
          marginBottom: "2rem",
          color: "var(--light-gold)",
        }}
      >
        Meet Our Cosmic Crew
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2rem",
          marginBottom: "4rem",
        }}
      >
        {teamMembers.map((member, index) => (
          <motion.div
            key={index}
            className="glass"
            whileHover={{ scale: 1.05, rotateY: 10 }}
            style={{
              padding: "2rem",
              borderRadius: "var(--border-radius)",
              textAlign: "center",
              background: `linear-gradient(45deg, 
                ${
                  isDarkMode
                    ? "var(--bg-secondary-dark)"
                    : "var(--bg-secondary)"
                }, 
                ${isDarkMode ? "var(--card-bg-dark)" : "var(--card-bg)"})`,
            }}
          >
            <div
              style={{
                fontSize: "3rem",
                marginBottom: "1rem",
                display: "inline-block",
                transform: "rotate(0deg)",
                transition: "transform 0.3s",
              }}
            >
              {member.emoji}
            </div>
            <h3
              style={{
                fontFamily: "'Cursive', sans-serif",
                marginBottom: "0.5rem",
                color: "var(--gold-yellow)",
              }}
            >
              {member.name}
            </h3>
            <p
              style={{
                color: isDarkMode
                  ? "var(--text-secondary-dark)"
                  : "var(--text-secondary)",
                marginBottom: "1rem",
                fontWeight: "bold",
              }}
            >
              {member.role}
            </p>
            <p
              style={{
                fontFamily: "'Cursive', sans-serif",
                fontSize: "0.9rem",
              }}
            >
              {member.bio}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="glass"
        style={{
          padding: "2rem",
          borderRadius: "var(--border-radius)",
          textAlign: "center",
          background:
            "linear-gradient(45deg, var(--midnight-blue), var(--deep-blue))",
          color: "white",
        }}
      >
        <h3
          style={{ fontFamily: "'Cursive', sans-serif", marginBottom: "1rem" }}
        >
          Join Our Constellation
        </h3>
        <p style={{ fontFamily: "'Cursive', sans-serif" }}>
          Every day, we add new stars (quotes) to our cosmic collection. Be part
          of this ever-expanding galaxy of wisdom!
        </p>
      </motion.div>
    </motion.div>
  );
};

export default About;
