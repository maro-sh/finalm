import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  :root {
    /* Midnight Sky Colors */
    --midnight-blue: #00296b;
    --deep-blue: #003f88;
    --ocean-blue: #00509d;
    --gold-yellow: #fdc500;
    --light-gold: #ffd500;
    
    /* Light Theme Colors */
    --bg-primary: #f0f2f5;
    --bg-secondary: #ffffff;
    --text-primary: #1a1a1a;
    --text-secondary: #4a5568;
    --card-bg: rgba(255, 255, 255, 0.9);
    --nav-bg: rgba(255, 255, 255, 0.95);
    
    /* Dark Theme Colors */
    --bg-primary-dark: #0a192f;
    --bg-secondary-dark: #112240;
    --text-primary-dark: #e6f1ff;
    --text-secondary-dark: #8892b0;
    --card-bg-dark: rgba(17, 34, 64, 0.7);
    --nav-bg-dark: rgba(10, 25, 47, 0.95);
    
    /* Common */
    --transition: all 0.3s ease;
    --border-radius: 12px;
    --box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    --glass-effect: backdrop-filter: blur(10px);
  }

  body {
    background: ${(props) =>
      props.isDarkMode ? "var(--bg-primary-dark)" : "var(--bg-primary)"};
    color: ${(props) =>
      props.isDarkMode ? "var(--text-primary-dark)" : "var(--text-primary)"};
    transition: var(--transition);
    min-height: 100vh;
    position: relative;
    overflow-x: hidden;
  }

  /* Stars Background */
  .stars-bg {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    opacity: ${(props) => (props.isDarkMode ? "0.8" : "0.3")};
  }

  .star {
    position: absolute;
    background: white;
    border-radius: 50%;
    animation: twinkle 3s infinite;
  }

  @keyframes twinkle {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 1; }
  }

  /* Glass Effect */
  .glass {
    background: ${(props) =>
      props.isDarkMode ? "rgba(17, 34, 64, 0.7)" : "rgba(255, 255, 255, 0.7)"};
    backdrop-filter: blur(10px);
    border: 1px solid ${(props) =>
      props.isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"};
  }
`;

export default GlobalStyles;
