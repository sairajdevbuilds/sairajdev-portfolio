import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { profileData } from '../data';
import { isValidConfiguredUrl, scrollToSection } from '../utils/links';
import HeroVisual from './HeroVisual';

export default function Hero({ onUnconfiguredLink, onResumeDownload }) {
  const { hero, roleTags, availabilityNote, socials } = profileData;

  const handleSocialClick = (e, socialItem) => {
    if (!isValidConfiguredUrl(socialItem.url)) {
      e.preventDefault();
      onUnconfiguredLink(socialItem.label, socialItem.placeholderHint);
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle decorative radial lights */}
      <div
        aria-hidden="true"
        className="absolute top-20 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-sky-400/30 text-xs sm:text-sm text-sky-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              <span>{availabilityNote}</span>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-sky-300 font-display">
                {hero.greeting}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.4rem] font-bold text-slate-50 leading-[1.1]">
                <span className="text-gradient">Building Intelligent Experiences</span>{' '}
                Through AI &amp; Full Stack Development.
              </h1>
            </div>

            {/* Role identity tags */}
            <div className="flex flex-wrap items-center gap-2">
              {roleTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900/90 border border-slate-700/80 text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {hero.subtitle}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onResumeDownload}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-100 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-sky-400/50 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-sky-400" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Configurable Social Links */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Profiles:
              </span>
              <a
                href={isValidConfiguredUrl(socials.github.url) ? socials.github.url : '#contact'}
                target={isValidConfiguredUrl(socials.github.url) ? '_blank' : undefined}
                rel={isValidConfiguredUrl(socials.github.url) ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialClick(e, socials.github)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-200 bg-slate-900/75 border border-slate-800 hover:border-sky-400/45 hover:text-white transition-all"
              >
                <Github className="w-4 h-4 text-sky-400" aria-hidden="true" />
                <span>GitHub</span>
                {!isValidConfiguredUrl(socials.github.url) && (
                  <span className="text-[10px] font-mono text-slate-400">(Config)</span>
                )}
              </a>

              <a
                href={isValidConfiguredUrl(socials.linkedin.url) ? socials.linkedin.url : '#contact'}
                target={isValidConfiguredUrl(socials.linkedin.url) ? '_blank' : undefined}
                rel={isValidConfiguredUrl(socials.linkedin.url) ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialClick(e, socials.linkedin)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-200 bg-slate-900/75 border border-slate-800 hover:border-purple-400/45 hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4 text-purple-400" aria-hidden="true" />
                <span>LinkedIn</span>
                {!isValidConfiguredUrl(socials.linkedin.url) && (
                  <span className="text-[10px] font-mono text-slate-400">(Config)</span>
                )}
              </a>
            </div>
          </div>

          {/* Right column: Animated AI/Dev Visual */}
          <div className="lg:col-span-5 animate-float-slow">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
