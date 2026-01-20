import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import GlobalStyles from "./styles/GlobalStyles";
import StarsBackground from "./styles/StarsBackground";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Quotes from "./pages/Quotes";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { useTheme } from "./context/ThemeContext";

const AppContent = () => {
  const { isDarkMode } = useTheme();

  return (
    <>
      <GlobalStyles isDarkMode={isDarkMode} />
      <StarsBackground />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quotes" element={<Quotes />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </Router>
  );
}

export default App;
