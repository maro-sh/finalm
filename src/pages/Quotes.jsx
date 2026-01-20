import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import QuoteCard from "../components/QuoteCard";
import { useTheme } from "../context/ThemeContext";

const Quotes = () => {
  const [quotes, setQuotes] = useState([]);
  const [filteredQuotes, setFilteredQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTag, setSelectedTag] = useState("all");
  const [error, setError] = useState(null);
  const { isDarkMode } = useTheme();

  const API_KEY = "4qccTue3CrZb1etZFmG3NZUJpJHayG3Xaj3uMAPl";

  const tags = [
    { value: "all", label: "All Quotes" },
    { value: "inspirational", label: "Inspirational" },
    { value: "happiness", label: "Happiness" },
    { value: "life", label: "Life" },
    { value: "love", label: "Love" },
    { value: "wisdom", label: "Wisdom" },
    { value: "success", label: "Success" },
    { value: "friendship", label: "Friendship" },
    { value: "motivational", label: "Motivational" },
  ];

  useEffect(() => {
    fetchQuotes();
  }, []);

  useEffect(() => {
    if (selectedTag === "all") {
      setFilteredQuotes(quotes);
    } else {
      const filtered = getSampleQuotes(selectedTag);
      setFilteredQuotes(filtered);
    }
  }, [selectedTag, quotes]);

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get("https://api.api-ninjas.com/v1/quotes", {
        headers: {
          "X-Api-Key": API_KEY,
        },
      });

      if (Array.isArray(response.data) && response.data.length > 0) {
        const promises = [];
        for (let i = 0; i < 5; i++) {
          promises.push(
            axios
              .get("https://api.api-ninjas.com/v1/quotes", {
                headers: { "X-Api-Key": API_KEY },
              })
              .catch(() => null)
          );
        }

        const results = await Promise.all(promises);
        const apiQuotes = results
          .filter((res) => res && res.data && res.data[0])
          .map((res) => ({
            ...res.data[0],
            category: getRandomCategory(),
          }));

        const allQuotes = [...apiQuotes, ...getAllSampleQuotes()];
        const uniqueQuotes = removeDuplicates(allQuotes);

        setQuotes(uniqueQuotes);
        setFilteredQuotes(uniqueQuotes);
      } else {
        throw new Error("No quotes returned from API");
      }
    } catch (err) {
      console.error("Error fetching quotes:", err);

      if (err.response) {
        if (err.response.status === 401) {
          setError("Invalid API Key. Please check your API key.");
        } else if (err.response.status === 429) {
          setError("API rate limit exceeded. Using sample quotes only.");
        } else if (err.response.data && err.response.data.error) {
          setError(
            `API Error: ${err.response.data.error}. Using sample quotes only.`
          );
        } else {
          setError("Failed to fetch quotes. Using sample quotes only.");
        }
      } else if (err.message === "Network Error") {
        setError(
          "Network error. Check your connection or using sample quotes only."
        );
      } else {
        setError("Failed to fetch quotes. Using sample quotes only.");
      }

      const sampleQuotes = getAllSampleQuotes();
      setQuotes(sampleQuotes);
      setFilteredQuotes(sampleQuotes);
    } finally {
      setLoading(false);
    }
  };

  const getRandomCategory = () => {
    const categories = [
      "inspirational",
      "happiness",
      "life",
      "love",
      "wisdom",
      "success",
      "friendship",
      "motivational",
    ];
    return categories[Math.floor(Math.random() * categories.length)];
  };

  const removeDuplicates = (quotesArray) => {
    const seen = new Set();
    return quotesArray.filter((quote) => {
      const key = `${quote.quote}-${quote.author}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  };

  const getAllSampleQuotes = () => {
    const allQuotes = [];
    const categories = [
      "inspirational",
      "happiness",
      "life",
      "love",
      "wisdom",
      "success",
      "friendship",
      "motivational",
    ];

    categories.forEach((category) => {
      const categoryQuotes = getSampleQuotes(category);
      allQuotes.push(...categoryQuotes);
    });

    return allQuotes;
  };

  const getSampleQuotes = (category) => {
    const sampleQuotes = {
      inspirational: [
        {
          quote: "The only way to do great work is to love what you do.",
          author: "Steve Jobs",
          category: "inspirational",
        },
        {
          quote: "Believe you can and you're halfway there.",
          author: "Theodore Roosevelt",
          category: "inspirational",
        },
        {
          quote:
            "The future belongs to those who believe in the beauty of their dreams.",
          author: "Eleanor Roosevelt",
          category: "inspirational",
        },
        {
          quote:
            "It is during our darkest moments that we must focus to see the light.",
          author: "Aristotle",
          category: "inspirational",
        },
        {
          quote: "Whoever is happy will make others happy too.",
          author: "Anne Frank",
          category: "inspirational",
        },
      ],
      happiness: [
        {
          quote:
            "Happiness is not something ready made. It comes from your own actions.",
          author: "Dalai Lama",
          category: "happiness",
        },
        {
          quote: "The purpose of our lives is to be happy.",
          author: "Dalai Lama",
          category: "happiness",
        },
        {
          quote: "Happiness depends upon ourselves.",
          author: "Aristotle",
          category: "happiness",
        },
        {
          quote:
            "For every minute you are angry you lose sixty seconds of happiness.",
          author: "Ralph Waldo Emerson",
          category: "happiness",
        },
        {
          quote: "Happiness is a direction, not a place.",
          author: "Sydney J. Harris",
          category: "happiness",
        },
      ],
      life: [
        {
          quote:
            "Life is what happens to you while you're busy making other plans.",
          author: "John Lennon",
          category: "life",
        },
        {
          quote: "Get busy living or get busy dying.",
          author: "Stephen King",
          category: "life",
        },
        {
          quote:
            "Life is really simple, but we insist on making it complicated.",
          author: "Confucius",
          category: "life",
        },
        {
          quote:
            "The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate.",
          author: "Ralph Waldo Emerson",
          category: "life",
        },
        {
          quote: "Life is 10% what happens to you and 90% how you react to it.",
          author: "Charles R. Swindoll",
          category: "life",
        },
      ],
      love: [
        {
          quote: "The best thing to hold onto in life is each other.",
          author: "Audrey Hepburn",
          category: "love",
        },
        {
          quote: "Love is composed of a single soul inhabiting two bodies.",
          author: "Aristotle",
          category: "love",
        },
        {
          quote: "To love and be loved is to feel the sun from both sides.",
          author: "David Viscott",
          category: "love",
        },
        {
          quote: "We are most alive when we're in love.",
          author: "John Updike",
          category: "love",
        },
        {
          quote:
            "Love is when the other person's happiness is more important than your own.",
          author: "H. Jackson Brown, Jr.",
          category: "love",
        },
      ],
      wisdom: [
        {
          quote: "The only true wisdom is in knowing you know nothing.",
          author: "Socrates",
          category: "wisdom",
        },
        {
          quote: "Knowing yourself is the beginning of all wisdom.",
          author: "Aristotle",
          category: "wisdom",
        },
        {
          quote:
            "The fool doth think he is wise, but the wise man knows himself to be a fool.",
          author: "William Shakespeare",
          category: "wisdom",
        },
        {
          quote:
            "Wisdom is not a product of schooling but of the lifelong attempt to acquire it.",
          author: "Albert Einstein",
          category: "wisdom",
        },
        {
          quote: "The wise man does at once what the fool does finally.",
          author: "Baltasar Gracián",
          category: "wisdom",
        },
      ],
      success: [
        {
          quote:
            "Success is not final, failure is not fatal: it is the courage to continue that counts.",
          author: "Winston Churchill",
          category: "success",
        },
        {
          quote: "The way to get started is to quit talking and begin doing.",
          author: "Walt Disney",
          category: "success",
        },
        {
          quote:
            "Success is not the key to happiness. Happiness is the key to success.",
          author: "Albert Schweitzer",
          category: "success",
        },
        {
          quote:
            "Success usually comes to those who are too busy to be looking for it.",
          author: "Henry David Thoreau",
          category: "success",
        },
        {
          quote:
            "Don't aim for success if you want it; just do what you love and believe in, and it will come naturally.",
          author: "David Frost",
          category: "success",
        },
      ],
      friendship: [
        {
          quote:
            "A real friend is one who walks in when the rest of the world walks out.",
          author: "Walter Winchell",
          category: "friendship",
        },
        {
          quote:
            "Friendship is born at that moment when one person says to another, 'What! You too? I thought I was the only one.'",
          author: "C.S. Lewis",
          category: "friendship",
        },
        {
          quote:
            "Friends show their love in times of trouble, not in happiness.",
          author: "Euripides",
          category: "friendship",
        },
        {
          quote:
            "A friend is someone who knows all about you and still loves you.",
          author: "Elbert Hubbard",
          category: "friendship",
        },
        {
          quote:
            "Friendship is the only cement that will ever hold the world together.",
          author: "Woodrow Wilson",
          category: "friendship",
        },
      ],
      motivational: [
        {
          quote: "Don't watch the clock; do what it does. Keep going.",
          author: "Sam Levenson",
          category: "motivational",
        },
        {
          quote:
            "The only limit to our realization of tomorrow will be our doubts of today.",
          author: "Franklin D. Roosevelt",
          category: "motivational",
        },
        {
          quote: "It always seems impossible until it's done.",
          author: "Nelson Mandela",
          category: "motivational",
        },
        {
          quote:
            "You are never too old to set another goal or to dream a new dream.",
          author: "C.S. Lewis",
          category: "motivational",
        },
        {
          quote:
            "The only way to achieve the impossible is to believe it is possible.",
          author: "Charles Kingsleigh",
          category: "motivational",
        },
      ],
    };

    return sampleQuotes[category] || sampleQuotes.inspirational;
  };

  const handleRefresh = () => {
    fetchQuotes();
  };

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
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          textAlign: "center",
          fontFamily: "'Dancing Script', cursive",
          fontSize: "clamp(2rem, 5vw, 3rem)",
          marginBottom: "2rem",
          background:
            "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          padding: "0 1rem",
        }}
      >
        Cosmic Wisdom Collection
      </motion.h1>

      {/* Refresh Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{ textAlign: "center", marginBottom: "2rem" }}
      >
        <motion.button
          onClick={handleRefresh}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background:
              "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))",
            color: "var(--midnight-blue)",
            border: "none",
            padding: "0.8rem 1.5rem",
            borderRadius: "25px",
            cursor: "pointer",
            fontFamily: "'Cursive', sans-serif",
            fontWeight: "bold",
            fontSize: "1rem",
            boxShadow: "0 4px 15px rgba(253, 197, 0, 0.3)",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span>✨</span> Get New Quotes
        </motion.button>
      </motion.div>

      {/* Category Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          justifyContent: "center",
          marginBottom: "3rem",
          padding: "0 1rem",
        }}
      >
        {tags.map((tag) => (
          <motion.button
            key={tag.value}
            onClick={() => setSelectedTag(tag.value)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background:
                selectedTag === tag.value
                  ? "linear-gradient(45deg, var(--gold-yellow), var(--light-gold))"
                  : "linear-gradient(45deg, var(--deep-blue), var(--ocean-blue))",
              color:
                selectedTag === tag.value ? "var(--midnight-blue)" : "white",
              border: "none",
              padding: "0.6rem 1.2rem",
              borderRadius: "25px",
              cursor: "pointer",
              fontFamily: "'Cursive', sans-serif",
              fontWeight: selectedTag === tag.value ? "bold" : "normal",
              boxShadow:
                selectedTag === tag.value
                  ? "0 4px 20px rgba(253, 197, 0, 0.3)"
                  : "none",
              fontSize: "clamp(0.8rem, 2vw, 0.9rem)",
              flex: "1 0 auto",
              minWidth: "120px",
              maxWidth: "200px",
            }}
          >
            {tag.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Loading State */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            textAlign: "center",
            padding: "4rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            style={{ fontSize: "3rem" }}
          >
            ✨
          </motion.div>
          <p
            style={{ fontFamily: "'Cursive', sans-serif", fontSize: "1.2rem" }}
          >
            Gathering cosmic wisdom from the stars...
          </p>
        </motion.div>
      )}

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass"
          style={{
            textAlign: "center",
            padding: "2rem",
            margin: "2rem auto",
            maxWidth: "600px",
            borderRadius: "var(--border-radius)",
            background: isDarkMode ? "var(--card-bg-dark)" : "var(--card-bg)",
            border: "2px solid var(--gold-yellow)",
          }}
        >
          <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⚠️</div>
          <p
            style={{
              color: "var(--light-gold)",
              fontFamily: "'Cursive', sans-serif",
            }}
          >
            {error}
          </p>
          <p
            style={{
              fontSize: "0.9rem",
              marginTop: "0.5rem",
              color: isDarkMode
                ? "var(--text-secondary-dark)"
                : "var(--text-secondary)",
            }}
          >
            (Using sample quotes - categories work with sample quotes)
          </p>
        </motion.div>
      )}

      {/* Quotes Grid */}
      {!loading && filteredQuotes.length > 0 && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
              gap: "1.5rem",
              padding: "0 1rem",
            }}
          >
            {filteredQuotes.map((quote, index) => (
              <QuoteCard
                key={index}
                quote={quote.quote}
                author={quote.author}
                category={quote.category || "inspirational"}
              />
            ))}
          </motion.div>

          {/* Quote Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{
              textAlign: "center",
              marginTop: "2rem",
              fontFamily: "'Cursive', sans-serif",
              color: isDarkMode
                ? "var(--text-secondary-dark)"
                : "var(--text-secondary)",
            }}
          >
            <p>
              Showing {filteredQuotes.length}{" "}
              {selectedTag !== "all" ? selectedTag : ""} quote
              {filteredQuotes.length !== 1 ? "s" : ""}
            </p>
          </motion.div>
        </>
      )}

      {/* No Quotes Found */}
      {!loading && filteredQuotes.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass"
          style={{
            textAlign: "center",
            padding: "3rem",
            margin: "2rem auto",
            maxWidth: "600px",
            borderRadius: "var(--border-radius)",
            background: isDarkMode ? "var(--card-bg-dark)" : "var(--card-bg)",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🌌</div>
          <h3
            style={{
              fontFamily: "'Cursive', sans-serif",
              color: "var(--gold-yellow)",
              marginBottom: "1rem",
            }}
          >
            No quotes found for "{selectedTag}"
          </h3>
          <p style={{ fontFamily: "'Cursive', sans-serif" }}>
            Try selecting "All Quotes" or a different category.
          </p>
        </motion.div>
      )}

      {!loading && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          style={{
            textAlign: "center",
            marginTop: "3rem",
            padding: "1rem",
            fontFamily: "'Cursive', sans-serif",
            fontSize: "0.9rem",
            color: isDarkMode
              ? "var(--text-secondary-dark)"
              : "var(--text-secondary)",
          }}
        >
          <p>
            Powered by{" "}
            <span style={{ color: "var(--gold-yellow)" }}>API Ninjas</span> •
            Categories work with sample quotes
          </p>
          <p style={{ fontSize: "0.8rem", marginTop: "0.5rem" }}>
            Free API tier provides random quotes without category filtering
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Quotes;
