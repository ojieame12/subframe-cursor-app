import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.tsx";
import { IntakeForm } from "./components/IntakeForm.tsx";
import { Landing } from "./components/Landing.tsx";
import { DevNav } from "./components/DevNav.tsx";
import "./index.css";
import { SiteContentProvider } from "@/context/SiteContentContext";
import { DarkModeProvider } from "@/context/DarkModeContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <DarkModeProvider>
        <SiteContentProvider>
          <>
            <Routes>
            <Route path="/" element={<App />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="/start" element={<IntakeForm />} />
            <Route path="/review" element={<div className="min-h-screen flex items-center justify-center">Review Page (Coming Soon)</div>} />
          </Routes>
          <DevNav />
        </>
        </SiteContentProvider>
      </DarkModeProvider>
    </BrowserRouter>
  </React.StrictMode>
);