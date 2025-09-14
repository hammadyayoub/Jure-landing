import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
// Import pages
import Landing from "./landing";
import Features from "./pages/Features";
import Solutions from "./pages/Solutions";
import Security from "./pages/Security";
import Docs from "./pages/Docs";
import Community from "./pages/Community";
import Contact from "./pages/Contact";
import Demo from "./pages/Demo";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Status from "./pages/Status";

// Router configuration
const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  { path: "/features", element: <Features /> },
  { path: "/solutions", element: <Solutions /> },
  { path: "/security", element: <Security /> },
  { path: "/docs", element: <Docs /> },
  { path: "/community", element: <Community /> },
  { path: "/contact", element: <Contact /> },
  { path: "/demo", element: <Demo /> },
  { path: "/privacy", element: <Privacy /> },
  { path: "/terms", element: <Terms /> },
  { path: "/status", element: <Status /> },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </React.StrictMode>
);
