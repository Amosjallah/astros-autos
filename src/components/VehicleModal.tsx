import { useState, useEffect, type FormEvent } from 'react';
import { X, Check, ShieldCheck, Calendar, Calculator } from 'lucide-react';
import { Vehicle, VEHICLE_ADDONS, formatCedis } from '../data/inventory';
import { ResilientImage } from './ResilientImage';

interface VehicleModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onStartTradeIn: (vehicleName: string) => void;
}

export function VehicleModal({ vehicle, onClose, onStartTradeIn }: VehicleModalProps) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [termMonths, setTermMonths] = useState(60);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [requestType, setRequestType] = useState<'Test Drive' | 'Reserve & Buy'>('Test Drive');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setDownPaymentPercent(20);
    setTermMonths(60);
    setSelectedAddons([]);
  }, [vehicle?.id]);

  if (!vehicle) return null;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addonsTotal = VEHICLE_ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0
  );
  const totalVehiclePrice = vehicle.price + addonsTotal;
  const downPaymentAmount = Math.round((totalVehiclePrice * downPaymentPercent) / 100);
  const principal = totalVehiclePrice - downPaymentAmount;
  const apr = 0.059; // 5.9% representative APR
  const monthlyRate = apr / 12;
  const monthlyPayment = Math.round(
    (principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
      (Math.pow(1 + monthlyRate, termMonths) - 1)
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerPhone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-[#DFE2E7] overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-[#E6E8ED]">
          <div>
            <div className="text-xs font-medium text-[#5E626E] tabular-nums">
              {vehicle.year} · {vehicle.category} · VIN {vehicle.vin}
            </div>
            <h2 id="vehicle-modal-title" className="font-display text-xl font-bold text-[#0B0B0D]">
              {vehicle.year} {vehicle.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            className="w-10 h-10 rounded-lg border border-[#E6E8ED] flex items-center justify-center text-[#4A4D57] hover:text-[#0B0B0D] hover:bg-[#F5F6F8] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
          {/* Left Column: Image + Technical Specs + Inspection */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F5F6F8] border border-[#E6E8ED]">
              <ResilientImage
                src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-full object-cover"
                fallbackLabel={vehicle.name}
              />
            </div>

            {/* Key Specifications Table */}
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B0B0D] mb-3">
                Vehicle Specifications
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Mileage', value: `${vehicle.mileage.toLocaleString()} mi` },
                  { label: 'Powertrain', value: vehicle.engine },
                  { label: 'Output', value: `${vehicle.horsepower} hp` },
                  { label: 'Drivetrain', value: vehicle.drivetrain },
                  { label: 'Transmission', value: vehicle.transmission },
                  { label: 'Exterior', value: vehicle.exteriorColor },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className="p-3 rounded-xl bg-[#F5F6F8] border border-[#E6E8ED]"
                  >
                    <div className="text-[11px] font-medium text-[#5E626E]">{spec.label}</div>
                    <div className="text-sm font-semibold text-[#0B0B0D] mt-0.5 tabular-nums truncate">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Optional Dealership Product Add-Ons */}
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B0B0D] mb-2.5">
                Optional Dealership Products &amp; Upgrades
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {VEHICLE_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                        checked
                          ? 'bg-[#0B0B0D] text-white border-[#0B0B0D]'
                          : 'bg-[#F5F6F8] text-[#111216] border-[#E6E8ED] hover:border-[#0B0B0D]/40'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold leading-snug">{addon.name}</div>
                        <div
                          className={`text-[11px] mt-0.5 font-mono tabular-nums ${
                            checked ? 'text-[#DC141C]' : 'text-[#5E626E]'
                          }`}
                        >
                          +{formatCedis(addon.price)} · {addon.category}
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                          checked
                            ? 'bg-[#DC141C] border-[#DC141C] text-white'
                            : 'bg-white border-[#D0D4DC]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 150-Point Inspection & Equipment */}
            <div className="p-4 rounded-xl bg-[#0B0B0D] text-white space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#DC141C]" />
                <span>Astro Certified 150-Point Inspection</span>
              </div>
              <p className="text-xs leading-relaxed text-white/80">{vehicle.inspectionSummary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10">
                {vehicle.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-white/90">
                    <Check className="w-3.5 h-3.5 text-[#DC141C] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase & Financing Module */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-5 rounded-xl bg-[#F5F6F8] border border-[#E6E8ED]">
              <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#DFE2E7]">
                <div>
                  <div className="text-xs font-medium text-[#5E626E]">
                    {addonsTotal > 0 ? 'Total Configured Price' : 'Transparent Cash Price'}
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#0B0B0D] tabular-nums">
                    {formatCedis(totalVehiclePrice)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-medium text-[#5E626E]">Est. Monthly</div>
                  <div className="font-mono text-lg font-bold text-[#DC141C] tabular-nums">
                    {formatCedis(monthlyPayment)}/mo
                  </div>
                </div>
              </div>

              {/* Live Financing Estimator */}
              <div className="pt-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0B0B0D]">
                  <Calculator className="w-3.5 h-3.5 text-[#DC141C]" />
                  <span>Financing Estimator (5.9% APR est.)</span>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-[#4A4D57] mb-1.5">
                    <span>Down Payment ({downPaymentPercent}%)</span>
                    <span className="font-mono font-semibold text-[#0B0B0D] tabular-nums">
                      {formatCedis(downPaymentAmount)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full accent-[#DC141C] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="text-xs text-[#4A4D57] mb-1.5">Loan Term</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[36, 48, 60, 72].map((months) => (
                      <button
                        key={months}
                        type="button"
                        onClick={() => setTermMonths(months)}
                        className={`py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                          termMonths === months
                            ? 'bg-[#0B0B0D] text-white border-[#0B0B0D]'
                            : 'bg-white text-[#4A4D57] border-[#DFE2E7] hover:border-[#0B0B0D]'
                        }`}
                      >
                        {months} mo
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Reservation / Test Drive Form */}
            {submitted ? (
              <div className="p-5 rounded-xl bg-white border border-[#DC141C]/30 space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#DC141C]/10 text-[#DC141C] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="font-display text-base font-bold text-[#0B0B0D]">
                  {requestType} Request Confirmed
                </h4>
                <p className="text-xs leading-relaxed text-[#4A4D57]">
                  Thank you, {buyerName}. Our Astro Autos specialist has reserved your{' '}
                  {requestType.toLowerCase()} slot for the {vehicle.name} and will call{' '}
                  <span className="font-mono font-medium text-[#0B0B0D]">{buyerPhone}</span> within
                  15 minutes.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 text-xs font-semibold text-white bg-[#0B0B0D] hover:bg-[#DC141C] rounded-lg transition-colors cursor-pointer"
                >
                  Return to Showroom
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 rounded-xl border border-[#E6E8ED] space-y-3.5">
                <div className="flex items-center gap-1 p-1 bg-[#F5F6F8] rounded-lg">
                  {(['Test Drive', 'Reserve & Buy'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setRequestType(mode)}
                      className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        requestType === mode
                          ? 'bg-white text-[#0B0B0D] shadow-xs'
                          : 'text-[#5E626E] hover:text-[#0B0B0D]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div>
                  <label htmlFor="modal-buyer-name" className="block text-xs font-medium text-[#4A4D57] mb-1">
                    Full Name
                  </label>
                  <input
                    id="modal-buyer-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Jordan Mercer"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="modal-buyer-phone" className="block text-xs font-medium text-[#4A4D57] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="modal-buyer-phone"
                      type="tel"
                      required
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      placeholder="+1 (555) 234-8910"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-buyer-email" className="block text-xs font-medium text-[#4A4D57] mb-1">
                      Email (Optional)
                    </label>
                    <input
                      id="modal-buyer-email"
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-[#DC141C] hover:bg-[#B80F16] rounded-xl transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>
                    {requestType === 'Test Drive'
                      ? 'Book Private Test Drive'
                      : 'Hold Vehicle & Start Purchase'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartTradeIn(vehicle.name);
                  }}
                  className="w-full py-2 text-xs font-semibold text-[#4A4D57] hover:text-[#DC141C] transition-colors cursor-pointer"
                >
                  Have a car to trade in toward this {vehicle.brand}? Get instant offer →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
