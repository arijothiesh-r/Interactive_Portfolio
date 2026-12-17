import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import Lenis from 'lenis';
import { ArrowUp } from 'lucide-react';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import { GlobalBackground3D } from './components/3d/GlobalBackground3D';
import { Navbar } from './components/navigation/Navbar';
import { HangingPullCord } from './components/theme/HangingPullCord';
import { CinematicIntro } from './sections/Intro/CinematicIntro';
import { HeroSection } from './sections/Hero/HeroSection';
import { AboutSection } from './sections/About/AboutSection';
import { CertificatesSection } from './sections/Certificates/CertificatesSection';
import { SkillsSection } from './sections/Skills/SkillsSection';
import { JourneySection } from './sections/Journey/JourneySection';
import { ProjectsSection } from './sections/Projects/ProjectsSection';
import { EducationSection } from './sections/Education/EducationSection';
import { AchievementsSection } from './sections/Achievements/AchievementsSection';
import { GithubDashboard } from './sections/GitHub/GithubDashboard';
import { ContactSection } from './sections/Contact/ContactSection';
import { PROJECTS, ProjectItem } from './data/projects';
import { PROFILE } from './data/profile';

const CaseStudyModal = React.lazy(() =>
  import('./components/projects/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const RecruiterQuickViewModal = React.lazy(() =>
  import('./components/ui/RecruiterQuickViewModal').then((m) => ({
    default: m.RecruiterQuickViewModal,
  }))
);
const ProjectEditorModal = React.lazy(() =>
  import('./components/projects/ProjectEditorModal').then((m) => ({
    default: m.ProjectEditorModal,
  }))
);

const INTRO_SESSION_KEY = 'ajr-intro-played';
const PROJECTS_STORAGE_KEY = 'ajr-projects-v1';

const PortfolioShell: React.FC = () => {
  const { reducedMotion } = useTheme();
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId?: string }>();

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(PROJECTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProjectItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return PROJECTS;
  });

  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Sync URL /projects/:projectId deep link
  useEffect(() => {
    if (projectId) {
      const match = projects.find((p) => p.id === projectId);
      if (match) setActiveCaseStudy(match);
    }
  }, [projectId, projects]);

  // Smooth scrolling via Lenis when reducedMotion is not set
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // ignore
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  const handleSelectProject = useCallback(
    (proj: ProjectItem) => {
      setActiveCaseStudy(proj);
      navigate(`/projects/${proj.id}`, { replace: false });
    },
    [navigate]
  );

  const handleCloseCaseStudy = useCallback(() => {
    setActiveCaseStudy(null);
    if (projectId) {
      navigate('/', { replace: true });
    }
  }, [navigate, projectId]);

  const handleSaveLocalProjects = (updated: ProjectItem[]) => {
    setProjects(updated);
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetProjects = () => {
    setProjects(PROJECTS);
    try {
      localStorage.removeItem(PROJECTS_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* 1. Cinematic 3D Introduction */}
      <CinematicIntro visible={showIntro} onComplete={handleIntroComplete} />

      {/* Global 3D Particle & Neural Atmosphere */}
      <GlobalBackground3D />

      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenQuickView={() => setQuickViewOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      {/* Signature Hanging Pull-Cord Dual-Theme Switch */}
      <HangingPullCord />

      {/* Updated Section Order: Certificates placed in 6th section */}
      <main className="relative z-10">
        {/* Hero */}
        <HeroSection onOpenQuickView={() => setQuickViewOpen(true)} />

        {/* 01. About Me */}
        <AboutSection />

        {/* 02. Technical Skills */}
        <SkillsSection />

        {/* 03. My Journey and Experience */}
        <JourneySection />

        {/* 04. Featured Projects */}
        <ProjectsSection
          projects={projects}
          onSelectProject={handleSelectProject}
          onOpenEditor={() => setEditorOpen(true)}
        />

        {/* 05. Education and Honors */}
        <EducationSection />

        {/* 06. 3D Certificate Exhibition */}
        <CertificatesSection />

        {/* 07. Achievements and Research */}
        <AchievementsSection />

        {/* 08. GitHub Dashboard */}
        <GithubDashboard />

        {/* 09. Contact and Footer */}
        <ContactSection onOpenQuickView={() => setQuickViewOpen(true)} />
      </main>

      <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] backdrop-blur-md no-print">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8 text-xs text-[var(--text-secondary)]">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.monogram}) ·{' '}
            {PROFILE.primaryTagline}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              Edit local content
            </button>
            <button
              type="button"
              onClick={handleReplayIntro}
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              Replay 3D Intro
            </button>
            <a
              href="#home"
              className="font-semibold text-[var(--accent-primary)] hover:underline"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] text-[var(--accent-primary)] shadow-lg backdrop-blur-md transition hover:scale-105 no-print"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      <Suspense fallback={null}>
        <CaseStudyModal project={activeCaseStudy} onClose={handleCloseCaseStudy} />
        <RecruiterQuickViewModal
          isOpen={quickViewOpen}
          onClose={() => setQuickViewOpen(false)}
        />
        <ProjectEditorModal
          isOpen={editorOpen}
          projects={projects}
          onSaveLocal={handleSaveLocalProjects}
          onReset={handleResetProjects}
          onClose={() => setEditorOpen(false)}
        />
      </Suspense>
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PortfolioShell />} />
          <Route path="/projects/:projectId" element={<PortfolioShell />} />
          <Route path="*" element={<PortfolioShell />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
