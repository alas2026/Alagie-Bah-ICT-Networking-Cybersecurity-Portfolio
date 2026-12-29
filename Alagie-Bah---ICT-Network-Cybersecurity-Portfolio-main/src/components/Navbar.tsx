import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Download,
  Mail,
  Info,
  Network,
  GraduationCap,
  Award,
  BriefcaseBusiness,
  FolderGit2,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';

interface NavbarProps {
  onOpenCV: () => void;
}

type NavLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  eyebrow: string;
  description: string;
  highlights: string[];
};

const navLinks: NavLink[] = [
  {
    label: 'About',
    href: '#about',
    icon: Info,
    eyebrow: 'Professional overview',
    description: 'A quick introduction to Alagie’s ICT background, professional direction and career interests.',
    highlights: ['ICT support and operations', 'Networking and cybersecurity interests', 'Professional profile and languages'],
  },
  {
    label: 'Skills',
    href: '#skills',
    icon: Network,
    eyebrow: 'Technical capabilities',
    description: 'Explore practical skills across networking, security, systems, hardware and end-user support.',
    highlights: ['Cisco, VLANs and network administration', 'Network security and Linux', 'PC maintenance and technical support'],
  },
  {
    label: 'Education',
    href: '#education',
    icon: GraduationCap,
    eyebrow: 'Academic background',
    description: 'Review formal computer science education and technical training.',
    highlights: ['National Diploma in Computer Science — MDI', 'IT and computer hardware training', 'Academic status and qualifications'],
  },
  {
    label: 'Certifications',
    href: '#certifications',
    icon: Award,
    eyebrow: 'Professional training',
    description: 'See the certificates and focused technical training supporting the portfolio.',
    highlights: ['CCNA Network Security', 'PC Repair and Maintenance', 'Additional ICT training and credentials'],
  },
  {
    label: 'Experience',
    href: '#experience',
    icon: BriefcaseBusiness,
    eyebrow: 'Professional experience',
    description: 'Discover experience across broadcast operations, customer technical support and community programmes.',
    highlights: ['QTV — broadcast media operations', 'Qcell — customer care and technical support', 'NSGA — community engagement'],
  },
  {
    label: 'Projects',
    href: '#projects',
    icon: FolderGit2,
    eyebrow: 'Selected work and labs',
    description: 'Browse practical projects, technical demonstrations and code repositories.',
    highlights: ['Cisco Packet Tracer networking labs', 'Cisco and Linux configuration inspector', 'Project case studies and GitHub repositories'],
  },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCV }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0B0D]/95 backdrop-blur-md border-b border-[#5C4A1F]/60 shadow-lg shadow-black/40'
          : 'bg-[#0B0B0D]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand identity */}
          <a href="#hero" className="flex items-center gap-2.5 group text-left">
            <div className="w-9 h-9 rounded-lg bg-[#1C1C20] border border-[#5C4A1F] flex items-center justify-center text-[#D4AF37] font-mono font-bold text-sm group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/15 transition-all shadow-sm">
              AB
            </div>
            <div>
              <span className="text-base sm:text-lg font-bold tracking-tight text-[#F5F5F5] group-hover:text-[#FFD700] transition-colors block">
                Alagie Bah
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#F3E5AB]/80 block leading-none">
                ICT &amp; Cybersecurity
              </span>
            </div>
          </a>

          {/* Desktop navigation: hover and keyboard-focus previews */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#B8B8C0]">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <div key={link.label} className="relative group/nav">
                  <a
                    href={link.href}
                    aria-haspopup="true"
                    className="inline-flex items-center gap-1.5 hover:text-[#FFD700] transition-colors py-3 relative"
                  >
                    {link.label}
                    <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] transition-all duration-200 group-hover/nav:w-full" />
                  </a>

                  <div className="invisible opacity-0 translate-y-2 pointer-events-none group-hover/nav:visible group-hover/nav:opacity-100 group-hover/nav:translate-y-0 group-hover/nav:pointer-events-auto group-focus-within/nav:visible group-focus-within/nav:opacity-100 group-focus-within/nav:translate-y-0 group-focus-within/nav:pointer-events-auto transition-all duration-200 absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[min(22rem,calc(100vw-2rem))] z-50">
                    <div className="rounded-xl border border-[#5C4A1F] bg-[#151518]/[.98] backdrop-blur-xl shadow-2xl shadow-black/60 p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 shrink-0 rounded-lg border border-[#5C4A1F] bg-[#0B0B0D] flex items-center justify-center text-[#D4AF37]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D4AF37]">{link.eyebrow}</p>
                          <p className="mt-1 text-sm leading-relaxed text-[#B8B8C0]">{link.description}</p>
                        </div>
                      </div>
                      <ul className="mt-3 pt-3 border-t border-[#5C4A1F]/60 space-y-2">
                        {link.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#F3E5AB]">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-[#D4AF37] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <a href={link.href} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFD700] hover:text-[#F3E5AB] transition-colors">
                        Explore {link.label}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenCV}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F3E5AB] bg-[#1C1C20] border border-[#5C4A1F] rounded-lg hover:border-[#D4AF37] hover:text-[#FFD700] hover:bg-[#D4AF37]/10 transition-all whitespace-nowrap cursor-pointer shadow-sm"
              title="Open printable CV"
            >
              <Download className="w-4 h-4 text-[#D4AF37]" />
              <span>Download CV</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#0B0B0D] bg-gradient-to-r from-[#D4AF37] to-[#FFD700] hover:from-[#FFD700] hover:to-[#F3E5AB] rounded-lg transition-all whitespace-nowrap shadow-md shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#0B0B0D]" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenCV}
              className="px-2.5 py-1.5 text-xs font-medium text-[#F3E5AB] bg-[#1C1C20] border border-[#5C4A1F] rounded-md hover:border-[#D4AF37] transition-colors"
              title="Open CV"
            >
              <Download className="w-3.5 h-3.5 text-[#D4AF37] inline mr-1" />
              CV
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#B8B8C0] hover:text-[#FFD700] rounded-lg border border-[#5C4A1F]/50 bg-[#1C1C20] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 text-[#FFD700]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation: each destination includes its preview */}
      {isMobileMenuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="md:hidden border-b border-[#5C4A1F] bg-[#151518]/[.98] backdrop-blur-xl px-4 pt-3 pb-6 shadow-2xl max-h-[75vh] overflow-y-auto">
          <div className="space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <div key={link.label} className="rounded-lg border border-[#5C4A1F]/70 bg-[#1C1C20]/70 p-3">
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-sm font-semibold text-[#F5F5F5] hover:text-[#FFD700] transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    {link.label}
                    <ArrowUpRight className="w-3.5 h-3.5 ml-auto text-[#8E8E98]" aria-hidden="true" />
                  </a>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8B8C0]">{link.description}</p>
                  <p className="mt-2 text-[11px] leading-relaxed text-[#F3E5AB]">{link.highlights.join('  •  ')}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-4 mt-4 border-t border-[#5C4A1F]/60 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenCV();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F3E5AB] bg-[#1C1C20] border border-[#5C4A1F] rounded-lg hover:border-[#D4AF37]"
            >
              <Download className="w-4 h-4 text-[#D4AF37]" />
              <span>View &amp; Download CV</span>
            </button>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0B0B0D] bg-gradient-to-r from-[#D4AF37] to-[#FFD700] rounded-lg"
            >
              <Mail className="w-4 h-4 text-[#0B0B0D]" />
              <span>Contact Me</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
