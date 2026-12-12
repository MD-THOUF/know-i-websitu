import React from 'react';

const GithubIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const DiscordIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="9" cy="12" r="1" />
    <circle cx="15" cy="12" r="1" />
    <path d="M7.5 16.5c2 1 5 1 7 0" />
    <path d="M10 4.5C9 3 7 3 7 3S6 5.5 7 8c-1.5 1-2.5 2.5-2.5 4.5 0 4 3.5 7 7.5 7s7.5-3 7.5-7c0-2-1-3.5-2.5-4.5 1-2.5 0-5 0-5s-2 0-3 1.5C12.5 4 11.5 4 10 4.5Z" />
  </svg>
);

const MailIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ExternalLinkIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

const Footer = ({ onOpenContact }) => {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer
      id="footer"
      className="relative z-10 bg-bgDark border-t border-borderDark/50 pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 flex flex-col gap-6 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.045] to-transparent p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accentBlue">
              Have an idea? Let&apos;s explore it.
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
              Start a conversation with KNOW-I.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/55">
              Reach out about research, projects, workshops, or collaborations.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex w-fit flex-shrink-0 items-center rounded-full bg-accentBlue px-6 py-3 text-sm font-bold text-[#080808] transition-colors hover:bg-[#ffda74] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accentBlue"
          >
            Email the club
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          {/* Column 1: Brand & Socials */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col items-start">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white mb-6 focus:outline-none"
            >
              <img
                src="/knowi.jpeg"
                alt="KNOW-I Logo"
                className="w-10 h-10 object-contain flex-shrink-0"
                width="40"
                height="40"
                decoding="async"
                style={{ mixBlendMode: 'screen' }}
              />
              <span className="font-display">
                KNOW-<span className="text-accentBlue">I</span>
              </span>
            </a>
            <p className="text-sm text-textMuted leading-relaxed max-w-sm mb-8 font-light">
              Fostering a premier research atmosphere for AI &amp; ML. Building the future of intelligent systems at Sri Venkateswara College of Engineering.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://github.com/Know-IResearchClub"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-borderDark hover:border-accentBlue/40 text-textMuted hover:text-accentBlue bg-white/[0.01] hover:bg-accentBlue/5 transition-all duration-300"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/know-i-club/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-borderDark hover:border-accentBlue/40 text-textMuted hover:text-accentBlue bg-white/[0.01] hover:bg-accentBlue/5 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/know_i_club/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-borderDark hover:border-accentBlue/40 text-textMuted hover:text-accentBlue bg-white/[0.01] hover:bg-accentBlue/5 transition-all duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold font-display text-white tracking-widest uppercase mb-6">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About', href: '#about' },
                { name: 'Events', href: '#events' },
                { name: 'Meet the Team', href: '#team' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group flex items-center gap-2 text-sm text-textMuted hover:text-white transition-colors duration-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accentBlue/30 group-hover:bg-accentBlue group-hover:shadow-[0_0_8px_#F6C64B] transition-all duration-300 flex-shrink-0" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 className="text-sm font-bold font-display text-white tracking-widest uppercase mb-6">
              Resources
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="https://www.svce.ac.in/departments/computer-science-and-engineering/?page=technical-associations&subMenu=know-i"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-textMuted hover:text-white transition-colors duration-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accentBlue/30 group-hover:bg-accentBlue group-hover:shadow-[0_0_8px_#F6C64B] transition-all duration-300 flex-shrink-0" />
                  Find us at SVCE
                  <ExternalLinkIcon className="w-3 h-3 opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              </li>
              <li>
                <a
                  href="/annual-report.pdf"
                  download="KnowI_Annual_Report.pdf"
                  className="group flex items-center gap-2 text-sm text-textMuted hover:text-white transition-colors duration-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accentBlue/30 group-hover:bg-accentBlue group-hover:shadow-[0_0_8px_#F6C64B] transition-all duration-300 flex-shrink-0" />
                  Annual Report
                  <ExternalLinkIcon className="w-3 h-3 opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h4 className="text-sm font-bold font-display text-white tracking-widest uppercase mb-6">
              Connect
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="mailto:know-i@svce.ac.in"
                  className="group flex items-start gap-3 text-sm text-textMuted hover:text-white transition-colors duration-300"
                >
                  <span className="mt-0.5 p-2 rounded-lg border border-borderDark group-hover:border-accentBlue/40 bg-white/[0.02] group-hover:bg-accentBlue/5 transition-all duration-300 flex-shrink-0">
                    <MailIcon className="w-3.5 h-3.5 text-accentBlue/60 group-hover:text-accentBlue transition-colors duration-300" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs text-textMuted/60 mb-0.5 uppercase tracking-wider font-medium">Club Email</span>
                    <span className="font-medium group-hover:text-[#F6C64B] transition-colors duration-300 break-all">know-i@svce.ac.in</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="border-t border-borderDark/40 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-textMuted gap-4">
          <span>&copy; 2026 KNOW-I. All rights reserved.</span>
          <span>Built by the KNOW-I Web Team, 2026.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
