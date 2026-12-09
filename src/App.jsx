import { useCallback, useEffect, useState } from 'react';
import { profileData } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Roadmap from './components/Roadmap';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeSection';
import ResumeModal from './components/ResumeModal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const [toast, setToast] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const showToast = useCallback((title, message, variant = 'info') => {
    setToast({ title, message, variant });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5500);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleUnconfiguredLink = useCallback(
    (label, hint) => {
      showToast(`${label} is configurable`, hint, 'info');
    },
    [showToast]
  );

  const handleResumeDownload = useCallback(() => {
    const { resume } = profileData;

    if (!resume.isUploaded) {
      setResumeModalOpen(true);
      showToast(
        'Resume PDF not uploaded yet',
        resume.setupNote,
        'info'
      );
      return;
    }

    const link = document.createElement('a');
    link.href = resume.fileUrl;
    link.download = resume.downloadFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Download started', `Downloading ${resume.downloadFilename}`, 'success');
  }, [showToast]);

  return (
    <div className="min-h-screen flex flex-col bg-[#050816] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-sky-500 focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero
          onUnconfiguredLink={handleUnconfiguredLink}
          onResumeDownload={handleResumeDownload}
        />
        <About />
        <Education />
        <Skills />
        <Projects onUnconfiguredLink={handleUnconfiguredLink} />
        <Experience />
        <Roadmap />
        <Achievements onUnconfiguredLink={handleUnconfiguredLink} />
        <ResumeSection
          onDownloadResume={handleResumeDownload}
          onViewResume={() => setResumeModalOpen(true)}
        />
        <Contact onUnconfiguredLink={handleUnconfiguredLink} />
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        onDownloadResume={handleResumeDownload}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
