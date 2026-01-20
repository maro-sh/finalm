import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const QuoteCard = ({ quote, author, category }) => {
  const { isDarkMode } = useTheme();

  const getCategoryColor = (cat) => {
    const colors = {
      inspirational:
        "linear-gradient(45deg, var(--deep-blue), var(--ocean-blue))",
      motivational: "linear-gradient(45deg, var(--ocean-blue), #0066cc)",
      life: "linear-gradient(45deg, #0066cc, #0088ff)",
      love: "linear-gradient(45deg, #ff66b2, #ff3385)",
      wisdom: "linear-gradient(45deg, var(--midnight-blue), var(--deep-blue))",
      success: "linear-gradient(45deg, var(--gold-yellow), #ffcc00)",
      technology: "linear-gradient(45deg, #00cc66, #00ff88)",
      "famous-quotes": "linear-gradient(45deg, #9933ff, #cc66ff)",
    };

    return (
      colors[cat] ||
      "linear-gradient(45deg, var(--deep-blue), var(--ocean-blue))"
    );
  };

  return (
    <motion.div
      className="glass"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
      }}
      style={{
        padding: "2rem",
        borderRadius: "var(--border-radius)",
        margin: "0",
        minHeight: "250px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "var(--box-shadow)",
        background: isDarkMode ? "var(--card-bg-dark)" : "var(--card-bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative corner */}
      <div
        style={{
          position: "absolute",
          top: "0",
          right: "0",
          width: "60px",
          height: "60px",
          background:
            "linear-gradient(135deg, transparent 50%, var(--gold-yellow) 50%)",
          borderBottomLeftRadius: "var(--border-radius)",
          opacity: 0.2,
        }}
      />

      <div>
        <motion.p
          style={{
            fontSize: "1.2rem",
            fontStyle: "italic",
            marginBottom: "1.5rem",
            fontFamily: "'Playfair Display', serif",
            lineHeight: "1.6",
            position: "relative",
            paddingLeft: "1.5rem",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: "0",
              top: "0",
              fontSize: "2rem",
              color: "var(--gold-yellow)",
              opacity: 0.5,
            }}
          >
            "
          </span>
          {quote}
        </motion.p>
        <motion.p
          style={{
            textAlign: "right",
            fontWeight: "bold",
            color: "var(--gold-yellow)",
            fontFamily: "'Cursive', sans-serif",
            fontSize: "1.1rem",
          }}
        >
          — {author}
        </motion.p>
      </div>
      <motion.span
        style={{
          display: "inline-block",
          padding: "0.5rem 1rem",
          background: getCategoryColor(category),
          color: "white",
          borderRadius: "20px",
          fontSize: "0.9rem",
          alignSelf: "flex-start",
          marginTop: "1rem",
          fontFamily: "'Cursive', sans-serif",
          textTransform: "capitalize",
        }}
      >
        {category.replace("-", " ")}
      </motion.span>
    </motion.div>
  );
};

export default QuoteCard;
