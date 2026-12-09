import { Download, Eye, FileText, Mail, UploadCloud } from 'lucide-react';
import { profileData } from '../data';
import { useReveal } from '../hooks/useReveal';
import { scrollToSection } from '../utils/links';
import SectionHeader from './SectionHeader';

export default function ResumeSection({ onDownloadResume, onViewResume }) {
  const { ref, isVisible } = useReveal();
  const { resume } = profileData;

  return (
    <section id="resume" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Resume"
          title="Curriculum Vitae & Verified Summary"
          subtitle="Download or preview my official resume once uploaded — built to present verified academic and project milestones."
        />

        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-sky-400/20 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-gradient-to-br from-sky-500/15 to-purple-600/15 blur-3xl pointer-events-none"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-xs font-mono text-sky-300">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {resume.isUploaded
                    ? `PDF Ready · Updated ${resume.lastUpdated}`
                    : 'Awaiting Real PDF Upload'}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
                {profileData.name} — Resume
              </h3>

              <p className="text-slate-300 leading-relaxed max-w-2xl">
                {resume.isUploaded
                  ? 'View or download my latest verified resume covering my AIML coursework, full stack web projects, and practical exposure at PR Digital Solutions.'
                  : 'To preserve complete accuracy without fabricated degrees or certificates, this section connects directly to your uploaded PDF file once placed in public/resume/.'}
              </p>

              {!resume.isUploaded && (
                <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <UploadCloud className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{resume.setupNote}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 shadow-lg shadow-sky-500/20 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={onViewResume}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-100 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-sky-400/50 transition-all cursor-pointer"
              >
                <Eye className="w-4 h-4 text-sky-400" aria-hidden="true" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
