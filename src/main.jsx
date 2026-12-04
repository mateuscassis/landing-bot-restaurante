import "./index.css";
import "./tracking.css";
import React from "react";
import ReactDOM from "react-dom/client";
import LandingPage from "./LandingPage";
import AdminApp from "./Admin";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {window.location.pathname.startsWith("/admin") ? <AdminApp /> : <LandingPage />}
  </React.StrictMode>
);