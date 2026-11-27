import { useState, useMemo } from 'react';
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Tag,
  CircleDollarSign,
  Headphones,
  Phone,
  Mail,
  MapPin,
  Gauge,
  Settings2,
} from 'lucide-react';
import {
  ASTRO_LOGO_PATH,
  SPLIT_WHITE_SEDAN_IMAGE,
  SPLIT_TRADE_KEY_IMAGE,
  TOP_BRANDS,
  VEHICLES,
  Vehicle,
  VehicleCategory,
  formatCedis,
} from './data/inventory';
import { Navbar } from './components/Navbar';
import { HeroSection, HeroSearchCriteria } from './components/HeroSection';
import { ResilientImage } from './components/ResilientImage';
import { VehicleModal } from './components/VehicleModal';
import { SellTradeSection } from './components/SellTradeSection';

const VEHICLE_CATEGORIES: { label: string; value: VehicleCategory }[] = [
  { label: 'ALL VEHICLES', value: 'All' },
  { label: 'SEDANS', value: 'Sedans' },
  { label: 'SUVS', value: 'SUVs' },
  { label: 'COUPES', value: 'Coupes' },
  { label: 'TRUCKS', value: 'Trucks' },
  { label: 'ELECTRIC', value: 'Electric' },
];

const MODEL_YEARS = [0, 2026, 2025, 2024, 2023, 2022];

const TRUST_FEATURES = [
  {
    icon: ShieldCheck,
    title: 'QUALITY YOU CAN TRUST',
    description: 'All vehicles undergo a thorough 150-point inspection for your peace of mind.',
  },
  {
    icon: Tag,
    title: 'BEST PRICE GUARANTEE',
    description: 'We offer affordable, transparent pricing and fair value on every vehicle.',
  },
  {
    icon: CircleDollarSign,
    title: 'FLEXIBLE FINANCING',
    description: 'Multiple financing options tailored to fit your monthly budget.',
  },
  {
    icon: Headphones,
    title: 'EXPERT SUPPORT',
    description: 'Dedicated buy, sell, and parts specialists ready to help every step of the way.',
  },
];

export default function App() {
  // Inventory Filtering State
  const [vehicleCategory, setVehicleCategory] = useState<VehicleCategory>('All');
  const [selectedMake, setSelectedMake] = useState('All');
  const [yearFilter, setYearFilter] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [showAllVehicles, setShowAllVehicles] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  // Sell / Pre-Approve Hub State
  const [hubMode, setHubMode] = useState<'sell' | 'contact'>('sell');
  const [tradeInTarget, setTradeInTarget] = useState('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleHeroSearch = (criteria: HeroSearchCriteria) => {
    setSelectedMake(criteria.make);
    setVehicleCategory(criteria.bodyStyle);
    setYearFilter(criteria.yearFilter);
    setMaxPrice(criteria.maxPrice);
    setKeyword(criteria.keyword);
    setShowAllVehicles(true);
    scrollToSection('inventory');
  };

  const handleBrandFilter = (brand: string) => {
    setSelectedMake((prev) => (prev === brand ? 'All' : brand));
    setVehicleCategory('All');
    setShowAllVehicles(true);
    scrollToSection('inventory');
  };

  const clearInventoryFilters = () => {
    setVehicleCategory('All');
    setSelectedMake('All');
    setYearFilter(0);
    setMaxPrice(0);
    setKeyword('');
  };

  const toggleSaveVehicle = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredVehicles = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return VEHICLES.filter((car) => {
      if (vehicleCategory !== 'All' && car.category !== vehicleCategory) return false;
      if (selectedMake !== 'All' && car.brand !== selectedMake) return false;
      if (yearFilter > 0 && car.year !== yearFilter) return false;
      if (maxPrice > 0 && car.price > maxPrice) return false;
      if (
        q &&
        !car.name.toLowerCase().includes(q) &&
        !car.brand.toLowerCase().includes(q) &&
        !car.engine.toLowerCase().includes(q) &&
        !car.drivetrain.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [vehicleCategory, selectedMake, yearFilter, maxPrice, keyword]);

  const hasActiveSearchFilters =
    selectedMake !== 'All' || yearFilter > 0 || maxPrice > 0 || keyword.trim() !== '';

  const visibleVehicles =
    showAllVehicles || hasActiveSearchFilters || vehicleCategory !== 'All'
      ? filteredVehicles
      : filteredVehicles.slice(0, 12);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111216]">
      {/* Top Bar */}
      <Navbar
        onOpenPreApprove={() => {
          setHubMode('contact');
          scrollToSection('financing');
        }}
      />

      <main className="flex-1">
        {/* 1. Scenic Dark Hero + Redesigned Unified Search Command Bar */}
        <HeroSection
          totalInventoryCount={VEHICLES.length}
          onBrowseInventory={() => scrollToSection('inventory')}
          onGetPreApproved={() => {
            setHubMode('contact');
            scrollToSection('financing');
          }}
          onSearchSubmit={handleHeroSearch}
        />

        {/* 2. Shop Our Inventory / Popular Picks (4-Column Grid) */}
        <section id="inventory" className="py-14 sm:py-16 bg-[#F7F8FA]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Centered Header */}
            <div className="text-center max-w-xl mx-auto mb-7">
              <div className="text-xs font-bold uppercase tracking-widest text-[#DC141C] mb-1.5">
                Shop Our 2022–2026 Inventory
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#0B0D12]">
                Popular Picks
              </h2>
            </div>

            {/* Centered Underline Tabs */}
            <div className="flex items-center justify-center flex-wrap gap-6 border-b border-[#E2E5EB] mb-5">
              {VEHICLE_CATEGORIES.map((tab) => {
                const isActive = vehicleCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setVehicleCategory(tab.value)}
                    className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[1px] ${
                      isActive
                        ? 'text-[#0B0D12] border-[#DC141C]'
                        : 'text-[#5E626E] border-transparent hover:text-[#0B0D12]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* 2022–2026 Model Year Filter Bar */}
            <div className="flex items-center justify-center flex-wrap gap-2 mb-8">
              {MODEL_YEARS.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYearFilter(yr)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors tabular-nums cursor-pointer border ${
                    yearFilter === yr
                      ? 'bg-[#0B0D12] text-white border-[#0B0D12]'
                      : 'bg-white text-[#4A4D57] border-[#E2E5EB] hover:border-[#0B0D12]'
                  }`}
                >
                  {yr === 0 ? 'All Years (2022–2026)' : `${yr} Models`}
                </button>
              ))}
            </div>

            {/* Active Search Filter Notice */}
            {hasActiveSearchFilters && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white border border-[#E2E5EB] text-xs">
                <div className="text-[#4A4D57]">
                  Showing <strong className="text-[#0B0D12] tabular-nums">{filteredVehicles.length}</strong>{' '}
                  matching vehicle(s)
                  {selectedMake !== 'All' ? ` · Make: ${selectedMake}` : ''}
                  {yearFilter > 0 ? ` · Year: ${yearFilter}` : ''}
                  {maxPrice > 0 ? ` · Under ${formatCedis(maxPrice)}` : ''}
                  {keyword ? ` · "${keyword}"` : ''}
                </div>
                <button
                  type="button"
                  onClick={clearInventoryFilters}
                  className="font-bold text-[#DC141C] hover:underline cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* 4-Column Vehicle Cards */}
            {visibleVehicles.length === 0 ? (
              <div className="py-14 text-center rounded-xl bg-white border border-[#E2E5EB] space-y-3">
                <div className="font-display text-lg font-bold text-[#0B0D12]">
                  No vehicles match these filters
                </div>
                <p className="text-xs text-[#5E626E]">
                  Reset your search criteria to browse all 12 Astro Certified vehicles.
                </p>
                <button
                  type="button"
                  onClick={clearInventoryFilters}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#DC141C] hover:bg-[#B80F16] rounded-md transition-colors cursor-pointer"
                >
                  Show All Inventory
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {visibleVehicles.map((car) => {
                  const isSaved = savedIds.includes(car.id);
                  return (
                    <article
                      key={car.id}
                      onClick={() => setSelectedVehicle(car)}
                      className="group bg-white rounded-lg border border-[#E2E5EB] overflow-hidden cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between"
                    >
                      <div>
                        {/* 4:3 Studio Photo + Year Badge */}
                        <div className="relative aspect-[4/3] bg-[#EBEDF2] overflow-hidden">
                          <ResilientImage
                            src={car.image}
                            alt={`${car.year} ${car.name}`}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            fallbackLabel={car.name}
                          />
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[11px] font-bold bg-[#0B0D12]/90 text-white rounded-xs font-mono tabular-nums">
                            {car.year}
                          </span>
                          <button
                            type="button"
                            aria-label={isSaved ? `Remove ${car.name} from saved` : `Save ${car.name}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSaveVehicle(car.id);
                            }}
                            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#4A4D57] hover:text-[#DC141C] transition-colors cursor-pointer"
                          >
                            <Heart
                              className={`w-4 h-4 ${isSaved ? 'fill-[#DC141C] text-[#DC141C]' : ''}`}
                            />
                          </button>
                        </div>

                        {/* Card Details */}
                        <div className="p-4">
                          <h3 className="font-display text-[15px] font-bold text-[#0B0D12] group-hover:text-[#DC141C] transition-colors leading-snug line-clamp-1">
                            {car.year} {car.name}
                          </h3>

                          <div className="flex items-center gap-3 text-xs text-[#5E626E] mt-2 tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <Gauge className="w-3.5 h-3.5 text-[#8E939E]" />
                              {car.mileage.toLocaleString()} mi
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Settings2 className="w-3.5 h-3.5 text-[#8E939E]" />
                              {car.transmission}
                            </span>
                          </div>

                          <div className="font-display text-xl font-bold text-[#0B0D12] mt-3 tabular-nums">
                            {formatCedis(car.price)}
                          </div>
                        </div>
                      </div>

                      <div className="px-4 pb-4 pt-2 border-t border-[#F0F2F5]">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#DC141C] group-hover:gap-2.5 transition-all">
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Centered View All Inventory Button */}
            {filteredVehicles.length > 12 && !hasActiveSearchFilters && vehicleCategory === 'All' && (
              <div className="mt-9 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllVehicles((prev) => !prev)}
                  className="px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0B0D12] bg-white hover:bg-[#0B0D12] hover:text-white border border-[#0B0D12] rounded-md transition-colors cursor-pointer"
                >
                  {showAllVehicles
                    ? 'Show Top 12 Picks'
                    : `View All Inventory (${filteredVehicles.length})`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 3. Dark 4-Column Dealership Trust Strip */}
        <section className="bg-[#0B0D12] text-white py-11 border-y border-white/10">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {TRUST_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-[#DC141C]/15 border border-[#DC141C]/40 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#DC141C]" />
                    </div>
                    <div>
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-white/70">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. 50/50 Split Banner: Easy Financing (Light) & Value Your Trade (Dark) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#E6E8ED]">
          {/* Left Half: Easy Financing */}
          <div className="relative bg-white overflow-hidden min-h-[300px] sm:min-h-[340px] flex items-center">
            <div className="relative z-10 max-w-md px-6 sm:px-10 lg:pl-16 py-10 space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#DC141C]">
                Easy Financing
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase leading-tight text-[#0B0D12]">
                Drive Now,
                <br />
                Pay Your Way
              </h2>
              <p className="text-xs sm:text-sm text-[#4A4D57] leading-relaxed max-w-[30ch]">
                Get pre-approved in minutes and choose a flexible payment plan that fits your
                budget.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setHubMode('contact');
                    scrollToSection('financing');
                  }}
                  className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#DC141C] hover:bg-[#B80F16] rounded-md transition-colors cursor-pointer"
                >
                  Get Pre-Approved
                </button>
              </div>
            </div>

            <div className="hidden sm:block absolute inset-y-0 right-0 w-[55%] pointer-events-none">
              <ResilientImage
                src={SPLIT_WHITE_SEDAN_IMAGE}
                alt="White luxury sports sedan"
                className="w-full h-full object-cover object-left"
                fallbackLabel="Easy Financing"
              />
              <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
            </div>
          </div>

          {/* Right Half: Value Your Trade */}
          <div className="relative bg-[#0E1015] text-white overflow-hidden min-h-[300px] sm:min-h-[340px] flex items-center">
            <div className="absolute inset-0">
              <ResilientImage
                src={SPLIT_TRADE_KEY_IMAGE}
                alt="Hand holding car key fob in dark showroom"
                className="w-full h-full object-cover object-right opacity-85"
                fallbackLabel="Value Your Trade"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0E1015] via-[#0E1015]/85 to-transparent" />
            </div>

            <div className="relative z-10 max-w-md px-6 sm:px-10 lg:pl-12 py-10 space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#DC141C]">
                Value Your Trade
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase leading-tight text-white">
                What&apos;s Your
                <br />
                Car Worth?
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-[30ch]">
                Get a fair same-day cash buyout or trade-in valuation for your vehicle in just a few
                clicks.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setHubMode('sell');
                    scrollToSection('sell-buy');
                  }}
                  className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-transparent hover:bg-white hover:text-[#0B0D12] border border-white/75 rounded-md transition-colors cursor-pointer"
                >
                  Value Your Trade
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Sell / Trade-In Valuation & Pre-Approval / Contact Hub */}
        <SellTradeSection initialMode={hubMode} tradeInTargetVehicle={tradeInTarget} />

        {/* 7. We Proudly Carry Top Brands Strip */}
        <section className="py-12 bg-white border-b border-[#E6E8ED]">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-center text-sm sm:text-base font-bold uppercase tracking-widest text-[#0B0D12] mb-7">
              We Proudly Carry Top Brands
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
              {TOP_BRANDS.map((brand) => {
                const isSelected = selectedMake === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => handleBrandFilter(brand)}
                    className={`px-4 py-2 rounded-md text-xs sm:text-sm font-display font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                      isSelected
                        ? 'bg-[#DC141C] text-white border-[#DC141C]'
                        : 'bg-[#F7F8FA] text-[#2A2D35] border-[#E2E5EB] hover:border-[#0B0D12] hover:text-[#0B0D12]'
                    }`}
                  >
                    {brand}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 8. Dark 4-Column Footer Matching Design Reference */}
      <footer className="bg-[#0B0D12] text-white pt-12 pb-7">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            {/* Col 1: Astro Autos Brand Emblem & Tagline */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-full overflow-hidden border border-[#DC141C] bg-[#0B0B0D] block shrink-0">
                  <ResilientImage
                    src={ASTRO_LOGO_PATH}
                    alt="Astro Autos Emblem"
                    className="w-full h-full object-cover scale-105"
                    fallbackLabel="AA"
                  />
                </span>
                <div>
                  <div className="font-display text-lg font-bold tracking-tight">
                    ASTRO <span className="text-[#DC141C]">AUTOS</span>
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-white/60">
                    Drive Your Dreams
                  </div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-white/70 max-w-xs">
                We&apos;re more than a dealership. We&apos;re your trusted partner for buying,
                selling, financing, and maintaining your vehicle for life.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                Quick Links
              </h3>
              <ul className="space-y-2 text-xs text-white/70">
                <li>
                  <a href="#inventory" className="hover:text-[#DC141C] transition-colors">
                    Inventory
                  </a>
                </li>
                <li>
                  <a href="#financing" className="hover:text-[#DC141C] transition-colors">
                    Financing
                  </a>
                </li>
                <li>
                  <a href="#sell-buy" className="hover:text-[#DC141C] transition-colors">
                    Value Your Trade
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#DC141C] transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Customer Care */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                Customer Care
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75">
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#DC141C] shrink-0" />
                  <span className="font-mono tabular-nums">(555) 284-9100</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#DC141C] shrink-0" />
                  <span>sales@astroautos.com</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#DC141C] shrink-0 mt-0.5" />
                  <span>4800 Velocity Blvd, Suite 100, Austin, TX</span>
                </li>
              </ul>
            </div>

            {/* Col 4: Hours */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                Hours
              </h3>
              <div className="space-y-2 text-xs text-white/75 tabular-nums">
                <div>
                  <div className="font-semibold text-white">Sales</div>
                  <div className="flex justify-between gap-4">
                    <span>Mon – Sat</span>
                    <span>9:00 AM – 8:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-4 text-white/55">
                    <span>Sunday</span>
                    <span>10:00 AM – 5:00 PM</span>
                  </div>
                </div>
                <div className="pt-1">
                  <div className="font-semibold text-white">Service &amp; Parts</div>
                  <div className="flex justify-between gap-4">
                    <span>Mon – Sat</span>
                    <span>7:30 AM – 6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
            <div>© 2026 Astro Autos. All rights reserved.</div>
            <div>Affordable Prices · Trusted Dealer · Excellent Service</div>
          </div>
        </div>
      </footer>

      {/* Vehicle Detail Modal */}
      <VehicleModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onStartTradeIn={(vehicleName) => {
          setTradeInTarget(vehicleName);
          setHubMode('sell');
          scrollToSection('sell-buy');
        }}
      />
    </div>
  );
}
