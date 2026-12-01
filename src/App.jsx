import { Helmet, HelmetProvider } from "react-helmet-async";
import { ErrorBoundary } from "react-error-boundary";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "react-hot-toast";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import ParticleBackground from "./components/ParticleBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProject from "./components/FeaturedProject";
import About from "./components/About";
import Skills from "./components/Skills";
import DataEngineeringJourney from "./components/DataEngineeringJourney";
import Projects from "./components/Projects";
import DataEngineeringProjects from "./components/DataEngineeringProjects";
import CodingStats from "./components/CodingStats";
import Experience from "./components/Experience";
import DataEngineeringCertifications from "./components/DataEngineeringCertifications";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Quote from "./components/Quote";
import Contact from "./components/Contact";

// Error Fallback Component
function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#050505] text-white p-6">
      <div className="glass-card p-8 rounded-3xl border border-red-500/20 max-w-lg text-center">
        <h2 className="text-3xl font-bold text-red-400 mb-4">
          System Anomaly Detected
        </h2>
        <p className="text-gray-400 mb-6">
          A critical error occurred in the interface. Please try reloading the
          system.
        </p>
        <pre className="text-sm text-red-300/70 bg-red-900/10 p-4 rounded-xl text-left overflow-auto mb-6">
          {error.message}
        </pre>
        <button
          onClick={resetErrorBoundary}
          className="px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl transition-all"
        >
          Reboot System
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <div className="bg-[#050505] text-white min-h-screen selection:bg-cyan-500/30">
          <Helmet>
            <title>Pandiri Chandu | Full Stack Developer, AI & Data Engineering</title>
            <meta
              name="description"
              content="Portfolio of Pandiri Chandu, building scalable AI-powered web applications, modern full-stack systems, and Azure & Databricks Data Engineering pipelines."
            />
            <meta
              property="og:title"
              content="Pandiri Chandu | Developer Portfolio"
            />
            <meta
              property="og:description"
              content="Building scalable AI-powered web applications, modern full-stack systems, and cloud Data Engineering pipelines."
            />
            <meta property="og:type" content="website" />
            <meta name="theme-color" content="#050505" />
          </Helmet>

          <Preloader />
          <CustomCursor />
          <ScrollProgress />
          <ParticleBackground />

          <Navbar />

          <main>
            <Hero />
            <FeaturedProject />
            <About />
            <Skills />
            <DataEngineeringJourney />
            <Projects />
            <DataEngineeringProjects />
            <CodingStats />
            <Experience />
            <DataEngineeringCertifications />
            <Achievements />
            <Education />
            <Quote />
            <Contact />
          </main>

          <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5">
            <p>
              © {new Date().getFullYear()} Pandiri Chandu. All rights reserved.
            </p>
            <p className="mt-2 text-xs">
              Designed with React, Tailwind & Framer Motion.
            </p>
          </footer>
        </div>
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#111827', // Tailwind gray-900
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '16px',
              padding: '16px',
              boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(10px)',
            },
            success: {
              iconTheme: {
                primary: '#4ade80',
                secondary: '#111827',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#111827',
              },
            },
          }}
        />
        <Analytics />
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
