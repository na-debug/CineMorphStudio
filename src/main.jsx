import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

/* GLOBAL FOUNDATION */
import "./styles/globals.css"; // this MUST load first

/* COMPONENT-LEVEL CSS */
import "./styles/Header.css";
import "./styles/Hero.css";
import "./styles/Portfolio.css";
import "./styles/Services.css";
import "./styles/Contact.css";
import "./styles/Footer.css";

/* CINEMATIC BACKGROUND, CURSOR, PARTICLES, LOADER — ALWAYS LAST */
import "./styles/App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
