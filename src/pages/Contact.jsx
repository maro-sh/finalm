import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

const Contact = () => {
  const { isDarkMode } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "cosmic@quotes.com",
      color: "linear-gradient(45deg, var(--ocean-blue), var(--deep-blue))",
    },
    {
      icon: "📱",
      title: "Phone",
      value: "+995 555 55 55 55",
      color: "linear-gradient(45deg, var(--deep-blue), var(--midnight-blue))",
    },
    {
      icon: "📍",
      title: "Location",
      value: "Celestial Avenue, Stardust City",
      color: "linear-gradient(45deg, var(--midnight-blue), var(--ocean-blue))",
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
          Connect With The Cosmos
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
          Send your message across the cosmic waves. We're always listening to
          the whispers of the stars.
        </p>
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "3rem",
          alignItems: "start",
        }}
      >
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2
            style={{
              fontFamily: "'Cursive', sans-serif",
              marginBottom: "2rem",
              color: "var(--gold-yellow)",
            }}
          >
            Cosmic Coordinates
          </h2>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                className="glass"
                whileHover={{ scale: 1.05, x: 10 }}
                style={{
                  padding: "1.5rem",
                  borderRadius: "var(--border-radius)",
                  background: info.color,
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div style={{ fontSize: "2rem" }}>{info.icon}</div>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cursive', sans-serif",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {info.title}
                  </h3>
                  <p>{info.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="glass"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{
              marginTop: "2rem",
              padding: "1.5rem",
              borderRadius: "var(--border-radius)",
              background: isDarkMode ? "var(--card-bg-dark)" : "var(--card-bg)",
            }}
          >
            <h3
              style={{
                fontFamily: "'Cursive', sans-serif",
                marginBottom: "1rem",
                color: "var(--light-gold)",
              }}
            >
              Office Hours
            </h3>
            <p style={{ fontFamily: "'Cursive', sans-serif" }}>
              Monday - Friday: 9:00 AM - 6:00 PM
              <br />
              Saturday: 10:00 AM - 4:00 PM
              <br />
              Sunday: Closed
            </p>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2
            style={{
              fontFamily: "'Cursive', sans-serif",
              marginBottom: "2rem",
              color: "var(--gold-yellow)",
            }}
          >
            Send Cosmic Message
          </h2>

          <form onSubmit={handleSubmit}>
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass"
                style={{
                  padding: "1rem",
                  borderRadius: "var(--border-radius)",
                  background:
                    "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
                  color: "var(--midnight-blue)",
                  textAlign: "center",
                  marginBottom: "1.5rem",
                  fontFamily: "'Cursive', sans-serif",
                  fontWeight: "bold",
                }}
              >
                ✨ Message sent successfully! We'll respond soon.
              </motion.div>
            )}

            <div style={{ marginBottom: "1.5rem" }}>
              <label
                htmlFor="name"
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontFamily: "'Cursive', sans-serif",
                  color: isDarkMode
                    ? "var(--text-primary-dark)"
                    : "var(--text-primary)",
                }}
              >
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "1rem",
                  borderRadius: "var(--border-radius)",
                  background: isDarkMode
                    ? "var(--bg-secondary-dark)"
                    : "var(--bg-secondary)",
                  color: isDarkMode
                    ? "var(--text-primary-dark)"
                    : "var(--text-primary)",
                  border: `1px solid ${
                    isDarkMode
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.1)"
                  }`,
                  fontFamily: "'Cursive', sans-serif",
                  fontSize: "1rem",
                }}
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label
                htmlFor="email"
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontFamily: "'Cursive', sans-serif",
                  color: isDarkMode
                    ? "var(--text-primary-dark)"
                    : "var(--text-primary)",
                }}
              >
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "1rem",
                  borderRadius: "var(--border-radius)",
                  background: isDarkMode
                    ? "var(--bg-secondary-dark)"
                    : "var(--bg-secondary)",
                  color: isDarkMode
                    ? "var(--text-primary-dark)"
                    : "var(--text-primary)",
                  border: `1px solid ${
                    isDarkMode
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.1)"
                  }`,
                  fontFamily: "'Cursive', sans-serif",
                  fontSize: "1rem",
                }}
              />
            </div>

            <div style={{ marginBottom: "2rem" }}>
              <label
                htmlFor="message"
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontFamily: "'Cursive', sans-serif",
                  color: isDarkMode
                    ? "var(--text-primary-dark)"
                    : "var(--text-primary)",
                }}
              >
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                style={{
                  width: "100%",
                  padding: "1rem",
                  borderRadius: "var(--border-radius)",
                  background: isDarkMode
                    ? "var(--bg-secondary-dark)"
                    : "var(--bg-secondary)",
                  color: isDarkMode
                    ? "var(--text-primary-dark)"
                    : "var(--text-primary)",
                  border: `1px solid ${
                    isDarkMode
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.1)"
                  }`,
                  fontFamily: "'Cursive', sans-serif",
                  fontSize: "1rem",
                  resize: "vertical",
                }}
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: "100%",
                background:
                  "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
                color: "var(--midnight-blue)",
                border: "none",
                padding: "1rem",
                borderRadius: "var(--border-radius)",
                fontSize: "1.1rem",
                fontWeight: "bold",
                cursor: "pointer",
                fontFamily: "'Cursive', sans-serif",
                boxShadow: "var(--box-shadow)",
              }}
            >
              Launch Message 🚀
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;
