import { useEffect } from 'react';
import { Download, ExternalLink, FileText, Info, X } from 'lucide-react';
import { educationData, experienceData, profileData, projectsData, skillsData } from '../data';

export default function ResumeModal({ isOpen, onClose, onDownloadResume }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { resume } = profileData;
  const practicalSkills = skillsData.filter((s) => s.tier === 'practical').map((s) => s.name);
  const learningSkills = skillsData.filter((s) => s.tier === 'learning').map((s) => s.name);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 border border-sky-400/30 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-300">
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>{resume.isUploaded ? 'Official Resume PDF' : 'Verified Portfolio Summary'}</span>
            </div>
            <h3 id="resume-modal-title" className="font-display text-2xl font-bold text-slate-50">
              {profileData.name}
            </h3>
            <p className="text-sm text-purple-300 font-mono">{profileData.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {resume.isUploaded ? (
          <div className="space-y-4">
            <iframe
              src={resume.fileUrl}
              title="Sairaj Pavnak Resume PDF"
              className="w-full h-[60vh] rounded-2xl border border-slate-800 bg-slate-950"
            />
            <div className="flex flex-wrap gap-3 justify-end">
              <a
                href={resume.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-900 border border-slate-700 text-slate-200 hover:text-white"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open in New Tab</span>
              </a>
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5 text-sm">
            <div className="rounded-2xl bg-sky-500/10 border border-sky-500/25 p-4 flex items-start gap-3 text-slate-200">
              <Info className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-slate-100">No PDF Uploaded Yet</p>
                <p className="text-slate-300 leading-relaxed">{resume.setupNote}</p>
              </div>
            </div>

            {/* Verified Summary Preview */}
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-4">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-sky-300 mb-1">
                  Education
                </h4>
                <p className="font-semibold text-slate-100">{educationData[0].program}</p>
                <p className="text-slate-300">
                  {educationData[0].status} · {educationData[0].institution}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-sky-300 mb-1">
                  Experience
                </h4>
                <p className="font-semibold text-slate-100">
                  {experienceData[0].organization} — {experienceData[0].role}
                </p>
                <p className="text-slate-300 text-xs mt-1">
                  {experienceData[0].verifiedResponsibilities.join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-sky-300 mb-1">
                  Technical Skills
                </h4>
                <p className="text-slate-200">
                  <span className="text-slate-400">Practical:</span> {practicalSkills.join(', ')}
                </p>
                <p className="text-slate-200 mt-1">
                  <span className="text-slate-400">Learning:</span> {learningSkills.join(', ')}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-sky-300 mb-1">
                  Projects &amp; R&amp;D Exposure
                </h4>
                <ul className="list-disc list-inside text-slate-300 space-y-1">
                  {projectsData.map((p) => (
                    <li key={p.id}>
                      <span className="text-slate-100 font-medium">{p.title}</span> — {p.subtitle}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
