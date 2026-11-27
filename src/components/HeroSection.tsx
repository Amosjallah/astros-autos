import { useState, type FormEvent } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { HERO_MOUNTAIN_IMAGE, TOP_BRANDS, VehicleCategory } from '../data/inventory';
import { ResilientImage } from './ResilientImage';

export interface HeroSearchCriteria {
  make: string;
  bodyStyle: VehicleCategory;
  yearFilter: number; // 0 = All, or exact year 2022..2026
  maxPrice: number;
  keyword: string;
}

interface HeroSectionProps {
  totalInventoryCount: number;
  onBrowseInventory: () => void;
  onGetPreApproved: () => void;
  onSearchSubmit: (criteria: HeroSearchCriteria) => void;
}

const BODY_STYLE_TABS: { label: string; value: VehicleCategory }[] = [
  { label: 'All', value: 'All' },
  { label: 'Sedans', value: 'Sedans' },
  { label: 'SUVs', value: 'SUVs' },
  { label: 'Coupes', value: 'Coupes' },
  { label: 'Trucks', value: 'Trucks' },
  { label: 'Electric', value: 'Electric' },
];

const YEAR_OPTIONS = [0, 2026, 2025, 2024, 2023, 2022];

export function HeroSection({
  totalInventoryCount,
  onBrowseInventory,
  onGetPreApproved,
  onSearchSubmit,
}: HeroSectionProps) {
  const [make, setMake] = useState('All');
  const [bodyStyle, setBodyStyle] = useState<VehicleCategory>('All');
  const [yearFilter, setYearFilter] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [keyword, setKeyword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit({ make, bodyStyle, yearFilter, maxPrice, keyword });
  };

  const handleQuickYearClick = (yr: number) => {
    setYearFilter(yr);
    onSearchSubmit({ make, bodyStyle, yearFilter: yr, maxPrice, keyword });
  };

  const handleBodyTabClick = (style: VehicleCategory) => {
    setBodyStyle(style);
  };

  return (
    <section id="top" className="relative bg-[#0B0D12] text-white overflow-hidden">
      {/* Full-Bleed Dark Scenic Automotive Backdrop */}
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_MOUNTAIN_IMAGE}
          alt="Luxury performance SUV on scenic mountain highway"
          className="w-full h-full object-cover object-center"
          fallbackLabel="Astro Autos Flagship Showcase"
        />
        <div className="absolute inset-0 bg-[#0B0D12]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-transparent to-[#0B0D12]/50" />
      </div>

      {/* Foreground Content + Redesigned Unified Search Dock */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 lg:pt-24 pb-10">
        {/* Centered Typographic Hero Stack */}
        <div className="max-w-2xl mx-auto text-center space-y-5 pb-12 sm:pb-14 flex flex-col items-center">
          <div className="text-xs sm:text-sm font-bold tracking-wider uppercase">
            <span className="text-[#DC141C]">Affordable Prices.</span>{' '}
            <span className="text-white">Trusted Dealer.</span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,4.8vw,3.75rem)] font-bold uppercase leading-[1.03] tracking-tight text-balance">
            <span className="block text-white">Find Your</span>
            <span className="block text-[#DC141C]">Perfect Match</span>
          </h1>

          <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-[50ch] mx-auto">
            Shop our 2022–2026 inventory of quality verified vehicles, sell or trade in your car,
            and drive home with transparent financing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onBrowseInventory}
              className="px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#DC141C] hover:bg-[#B80F16] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Browse Inventory
            </button>

            <button
              type="button"
              onClick={onGetPreApproved}
              className="px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#0B0D12]/65 hover:bg-white hover:text-[#0B0D12] border border-white/70 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Pre-Approved
            </button>
          </div>
        </div>

        {/* Redesigned Unified Search Command Bar */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#0F1218]/95 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4"
        >
          {/* Top Bar: Title + Body Style Segmented Selector */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-xs font-bold uppercase tracking-widest text-white">
                Search Inventory
              </span>
              <span className="text-xs text-white/50 tabular-nums">
                ({totalInventoryCount} cars · 2022–2026)
              </span>
            </div>

            <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg overflow-x-auto max-w-full">
              {BODY_STYLE_TABS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => handleBodyTabClick(tab.value)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    bodyStyle === tab.value
                      ? 'bg-[#DC141C] text-white'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Unified Seamless White Command Strip */}
          <div className="bg-white rounded-xl p-1.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-1.5 items-stretch">
            {/* Keyword Search */}
            <div className="sm:col-span-2 lg:col-span-4 relative flex items-center border-b sm:border-b lg:border-b-0 lg:border-r border-[#E6E8ED]">
              <Search className="w-4 h-4 text-[#6B707B] absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search model, V8, hybrid, AWD..."
                aria-label="Search model or keyword"
                className="w-full h-11 pl-10 pr-3 text-sm text-[#111216] placeholder:text-[#6B707B] bg-transparent focus:outline-none"
              />
            </div>

            {/* Make */}
            <div className="lg:col-span-2 relative flex items-center border-b sm:border-b-0 sm:border-r border-[#E6E8ED]">
              <select
                id="hero-make"
                aria-label="Filter by Make"
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className="w-full h-11 pl-3.5 pr-8 text-sm font-medium text-[#111216] bg-transparent appearance-none focus:outline-none cursor-pointer"
              >
                <option value="All">All Makes</option>
                {TOP_BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#5E626E] absolute right-3 pointer-events-none" />
            </div>

            {/* Model Year (2022–2026) */}
            <div className="lg:col-span-2 relative flex items-center border-b sm:border-b-0 lg:border-r border-[#E6E8ED]">
              <select
                id="hero-year"
                aria-label="Filter by Model Year"
                value={yearFilter}
                onChange={(e) => setYearFilter(Number(e.target.value))}
                className="w-full h-11 pl-3.5 pr-8 text-sm font-medium text-[#111216] bg-transparent appearance-none focus:outline-none cursor-pointer tabular-nums"
              >
                <option value={0}>2022–2026 (All)</option>
                <option value={2026}>2026 Models</option>
                <option value={2025}>2025 Models</option>
                <option value={2024}>2024 Models</option>
                <option value={2023}>2023 Models</option>
                <option value={2022}>2022 Models</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#5E626E] absolute right-3 pointer-events-none" />
            </div>

            {/* Max Price */}
            <div className="lg:col-span-2 relative flex items-center sm:border-r lg:border-r-0 border-[#E6E8ED]">
              <select
                id="hero-price"
                aria-label="Filter by Max Price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-11 pl-3.5 pr-8 text-sm font-medium text-[#111216] bg-transparent appearance-none focus:outline-none cursor-pointer tabular-nums"
              >
                <option value={0}>Any Budget</option>
                <option value={550000}>Under GH₵550,000</option>
                <option value={1000000}>Under GH₵1,000,000</option>
                <option value={1600000}>Under GH₵1,600,000</option>
                <option value={2200000}>Under GH₵2,200,000</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#5E626E] absolute right-3 pointer-events-none" />
            </div>

            {/* Full-Width / Aligned Red Submit CTA */}
            <div className="sm:col-span-2 lg:col-span-2">
              <button
                type="submit"
                className="w-full h-11 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#DC141C] hover:bg-[#B80F16] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Find Cars
              </button>
            </div>
          </div>

          {/* Bottom Row: Instant Year Quick-Select Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-white/60 mr-1">Quick Year:</span>
              {YEAR_OPTIONS.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => handleQuickYearClick(yr)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors tabular-nums cursor-pointer ${
                    yearFilter === yr
                      ? 'bg-white text-[#0B0D12]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {yr === 0 ? 'All Years' : yr}
                </button>
              ))}
            </div>

            <span className="text-xs text-white/55">
              150-point inspected · Buy, sell &amp; trade-in available
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
