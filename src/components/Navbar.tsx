import { useState } from 'react';
import { Menu, X, MapPin, Phone, Clock } from 'lucide-react';
import { ASTRO_LOGO_PATH } from '../data/inventory';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  onOpenPreApprove: () => void;
}

const NAV_LINKS = [
  { label: 'Inventory', href: '#inventory' },
  { label: 'Financing', href: '#financing' },
  { label: 'Sell & Trade', href: '#sell-buy' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenPreApprove }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Slim Top Utility Strip (non-sticky) */}
      <div className="bg-[#0B0D12] text-white/80 text-xs border-b border-white/10 hidden md:block">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#DC141C]" />
              <span>4800 Velocity Blvd, Suite 100, Austin, TX</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <Phone className="w-3.5 h-3.5 text-[#DC141C]" />
              <span>(555) 284-9100</span>
            </span>
          </div>

          <div className="flex items-center gap-5 text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#DC141C]" />
              <span>Sales: Mon–Sat 9am–8pm</span>
            </span>
            <span aria-hidden="true" className="text-white/25">|</span>
            <span>Service &amp; Parts: Mon–Sat 7:30am–6pm</span>
          </div>
        </div>
      </div>

      {/* Main Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E6E8ED]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Logo + Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC141C] rounded-lg"
          >
            <span className="w-10 h-10 rounded-full overflow-hidden bg-[#0B0B0D] ring-1 ring-[#DC141C]/50 shrink-0 block">
              <ResilientImage
                src={ASTRO_LOGO_PATH}
                alt="Astro Autos logo"
                className="w-full h-full object-cover scale-105"
                fallbackLabel="AA"
              />
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-[#0B0D12]">
              ASTRO <span className="text-[#DC141C]">AUTOS</span>
            </span>
          </a>

          {/* Zone 2: 5 Single-line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-wide text-[#2A2D35]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 py-1.5 hover:text-[#DC141C] relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#DC141C] hover:after:w-full after:transition-all after:duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC141C]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA Button + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenPreApprove}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#DC141C] hover:bg-[#B80F16] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC141C]"
            >
              Get Pre-Approved
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E6E8ED] text-[#0B0D12] hover:bg-[#F5F6F8] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E6E8ED] bg-white px-4 py-4 space-y-2">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-semibold text-[#111216] hover:bg-[#F5F6F8] hover:text-[#DC141C] rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPreApprove();
              }}
              className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#DC141C] hover:bg-[#B80F16] rounded-md transition-colors cursor-pointer"
            >
              Get Pre-Approved
            </button>
          </div>
        )}
      </header>
    </>
  );
}
