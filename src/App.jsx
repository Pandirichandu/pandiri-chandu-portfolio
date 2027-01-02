import { Helmet, HelmetProvider } from "react-helmet-async";
import { ErrorBoundary } from "react-error-boundary";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "react-hot-toast";
import ScrollProgress from "./components/ScrollProgress";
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

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#09090b] text-zinc-100 p-6">
      <div className="glass-card p-8 rounded-2xl border border-red-500/20 max-w-lg text-center">
        <h2 className="text-2xl font-bold text-red-400 mb-3">
          Something went wrong
        </h2>
        <p className="text-zinc-400 mb-6 text-sm">
          An unexpected error occurred while rendering the page. Please try
          reloading.
        </p>
        <pre className="text-xs text-red-300/80 bg-red-950/30 p-4 rounded-xl text-left overflow-auto mb-6 border border-red-500/10">
          {error.message}
        </pre>
        <button
          onClick={resetErrorBoundary}
          className="px-6 py-2.5 bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm rounded-xl transition-colors"
        >
          Reload Page
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <div className="text-zinc-100 min-h-screen selection:bg-sky-500/25">
          <Helmet>
            <title>
              Pandiri Chandu | Data Engineer, Full Stack & AI Developer
            </title>
            <meta
              name="description"
              content="Portfolio of Pandiri Chandu, building scalable Azure Data Engineering pipelines, AI-powered solutions, and modern full-stack applications."
            />
            <meta
              property="og:title"
              content="Pandiri Chandu | Developer Portfolio"
            />
            <meta
              property="og:description"
              content="Building scalable Azure Data Engineering pipelines, AI-powered applications, and modern full-stack systems."
            />
            <meta property="og:type" content="website" />
            <meta name="theme-color" content="#09090b" />
          </Helmet>

          <ScrollProgress />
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

          <footer className="py-10 text-center text-zinc-500 text-sm border-t border-zinc-800/80 bg-zinc-950/60">
            <p className="text-zinc-400">
              © {new Date().getFullYear()} Pandiri Chandu. All rights reserved.
            </p>
            <p className="mt-1.5 text-xs text-zinc-500">
              Data Engineering • Full Stack Development • Cloud Architecture
            </p>
          </footer>
        </div>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#18181b",
              color: "#fafafa",
              border: "1px solid #27272a",
              borderRadius: "12px",
              padding: "14px 16px",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
            },
            success: {
              iconTheme: {
                primary: "#34d399",
                secondary: "#18181b",
              },
            },
            error: {
              iconTheme: {
                primary: "#f87171",
                secondary: "#18181b",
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
