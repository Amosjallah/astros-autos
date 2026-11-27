import { useState, useEffect, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, ArrowRight, Repeat, MessageSquare } from 'lucide-react';
import { formatCedis } from '../data/inventory';

interface SellTradeSectionProps {
  initialMode?: 'sell' | 'contact';
  tradeInTargetVehicle?: string;
}

type SegmentTier = 'Sedan' | 'SUV' | 'Sports Coupe' | 'Electric / Luxury';
type ConditionGrade = 'Excellent' | 'Good' | 'Fair';

export function SellTradeSection({
  initialMode = 'sell',
  tradeInTargetVehicle = '',
}: SellTradeSectionProps) {
  const [activeTab, setActiveTab] = useState<'sell' | 'contact'>(initialMode);

  // Sell / Trade-In Form State
  const [makeModel, setMakeModel] = useState('');
  const [year, setYear] = useState(2022);
  const [mileage, setMileage] = useState(28000);
  const [segment, setSegment] = useState<SegmentTier>('SUV');
  const [condition, setCondition] = useState<ConditionGrade>('Excellent');
  const [targetVehicle, setTargetVehicle] = useState(tradeInTargetVehicle);
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [sellSubmitted, setSellSubmitted] = useState(false);

  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Buying a Vehicle');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    setActiveTab(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (tradeInTargetVehicle) {
      setTargetVehicle(tradeInTargetVehicle);
      setActiveTab('sell');
      setSellSubmitted(false);
    }
  }, [tradeInTargetVehicle]);

  // Live deterministic valuation range in Ghana Cedis based on year, mileage, segment, and condition
  const baseBySegment: Record<SegmentTier, number> = {
    Sedan: 590000,
    SUV: 805000,
    'Sports Coupe': 1050000,
    'Electric / Luxury': 1180000,
  };
  const agePenalty = Math.max(0, 2026 - year) * 48000;
  const mileagePenalty = Math.round(mileage * 2.8);
  const conditionMult = condition === 'Excellent' ? 1.06 : condition === 'Good' ? 0.96 : 0.84;
  const rawEstimate = Math.max(130000, Math.round((baseBySegment[segment] - agePenalty - mileagePenalty) * conditionMult));
  const estLow = Math.round((rawEstimate * 0.94) / 1000) * 1000;
  const estHigh = Math.round((rawEstimate * 1.05) / 1000) * 1000;

  const handleSellSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!makeModel.trim() || !sellerName.trim() || !sellerPhone.trim()) return;
    setSellSubmitted(true);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    setContactSubmitted(true);
  };

  return (
    <section id="sell-buy" className="py-16 bg-[#F5F6F8] border-y border-[#E6E8ED]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Context, Mode Switcher & Direct Contact Card */}
          <div id="contact" className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#DC141C] mb-2">
                Buy · Sell · Trade-In
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0B0D] tracking-tight text-balance">
                Sell Your Car or Connect With Our Showroom
              </h2>
              <p className="text-sm leading-relaxed text-[#4A4D57] mt-3">
                Looking to sell outright for same-day funds, trade up into a verified Astro Autos
                vehicle, or book a private viewing? Get started in under two minutes.
              </p>
            </div>

            {/* Interactive Mode Toggle */}
            <div id="financing" className="inline-flex p-1 bg-white border border-[#DFE2E7] rounded-xl w-full sm:w-auto scroll-mt-24">
              <button
                type="button"
                onClick={() => setActiveTab('sell')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'sell'
                    ? 'bg-[#0B0B0D] text-white'
                    : 'text-[#4A4D57] hover:text-[#0B0B0D]'
                }`}
              >
                <Repeat className="w-3.5 h-3.5 text-[#DC141C]" />
                <span>Sell / Value Trade</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('contact')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'contact'
                    ? 'bg-[#0B0B0D] text-white'
                    : 'text-[#4A4D57] hover:text-[#0B0B0D]'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#DC141C]" />
                <span>Pre-Approve &amp; Contact</span>
              </button>
            </div>

            {/* Direct Showroom Contact Details */}
            <div className="p-6 rounded-2xl bg-[#0B0B0D] text-white space-y-4">
              <div className="text-sm font-display font-bold tracking-tight">
                Astro Autos Direct Contact
              </div>
              <div className="space-y-3 text-sm text-white/85">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#DC141C] shrink-0" />
                  <span className="font-mono tabular-nums">+1 (555) 284-9100</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#DC141C] shrink-0" />
                  <span>sales@astroautos.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#DC141C] shrink-0" />
                  <span>4800 Velocity Blvd, Suite 100, Austin, TX</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#DC141C] shrink-0" />
                  <span>Daily 9:00 AM – 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Valuation / Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DFE2E7]">
              {activeTab === 'sell' ? (
                sellSubmitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#DC141C]/10 text-[#DC141C] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B0B0D]">
                      Valuation Request Received
                    </h3>
                    <p className="text-sm text-[#4A4D57] max-w-md mx-auto leading-relaxed">
                      Thank you, {sellerName}. Based on your {year} {makeModel} ({mileage.toLocaleString()} mi,{' '}
                      {condition} condition), our preliminary buyout range is{' '}
                      <span className="font-mono font-semibold text-[#0B0B0D] tabular-nums">
                        {formatCedis(estLow)} – {formatCedis(estHigh)}
                      </span>
                      . Our appraisal lead will contact you at {sellerPhone} to finalize.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSellSubmitted(false)}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B0B0D] hover:bg-[#DC141C] rounded-lg transition-colors cursor-pointer"
                    >
                      Value Another Vehicle
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSellSubmit} className="space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E6E8ED]">
                      <div>
                        <div className="text-xs font-medium text-[#5E626E]">
                          Live Preliminary Buyout Range
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#0B0B0D] tabular-nums mt-0.5">
                          {formatCedis(estLow)} – {formatCedis(estHigh)}
                        </div>
                      </div>
                      <div className="text-xs text-[#4A4D57] sm:text-right">
                        Instant cash buyout or{' '}
                        <span className="font-semibold text-[#DC141C]">+GH₵22,000 trade-in bonus</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="sell-make-model" className="block text-xs font-semibold text-[#111216] mb-1.5">
                          Vehicle Make &amp; Model
                        </label>
                        <input
                          id="sell-make-model"
                          type="text"
                          required
                          value={makeModel}
                          onChange={(e) => setMakeModel(e.target.value)}
                          placeholder="e.g. 2022 BMW X5 M50i"
                          className="w-full px-3.5 py-2.5 text-sm border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                        />
                      </div>

                      <div>
                        <label htmlFor="sell-segment" className="block text-xs font-semibold text-[#111216] mb-1.5">
                          Body Segment
                        </label>
                        <select
                          id="sell-segment"
                          value={segment}
                          onChange={(e) => setSegment(e.target.value as SegmentTier)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                        >
                          <option value="Sedan">Executive Sedan</option>
                          <option value="SUV">Luxury / Performance SUV</option>
                          <option value="Sports Coupe">Sports Coupe / GT</option>
                          <option value="Electric / Luxury">Electric / Flagship</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="sell-year" className="block text-xs font-semibold text-[#111216] mb-1.5">
                          Model Year
                        </label>
                        <input
                          id="sell-year"
                          type="number"
                          min={2010}
                          max={2026}
                          value={year}
                          onChange={(e) => setYear(Number(e.target.value) || 2022)}
                          className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                        />
                      </div>

                      <div>
                        <label htmlFor="sell-mileage" className="block text-xs font-semibold text-[#111216] mb-1.5">
                          Mileage (mi)
                        </label>
                        <input
                          id="sell-mileage"
                          type="number"
                          min={0}
                          max={250000}
                          step={500}
                          value={mileage}
                          onChange={(e) => setMileage(Number(e.target.value) || 0)}
                          className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                        />
                      </div>

                      <div>
                        <label htmlFor="sell-condition" className="block text-xs font-semibold text-[#111216] mb-1.5">
                          Condition
                        </label>
                        <select
                          id="sell-condition"
                          value={condition}
                          onChange={(e) => setCondition(e.target.value as ConditionGrade)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                        >
                          <option value="Excellent">Excellent</option>
                          <option value="Good">Good</option>
                          <option value="Fair">Fair</option>
                        </select>
                      </div>
                    </div>

                    {targetVehicle && (
                      <div className="px-3.5 py-2.5 rounded-lg bg-[#F5F6F8] border border-[#E6E8ED] text-xs text-[#4A4D57] flex items-center justify-between gap-2">
                        <span>
                          Trading toward: <strong className="text-[#0B0B0D]">{targetVehicle}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => setTargetVehicle('')}
                          className="text-[#DC141C] font-semibold hover:underline cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="seller-name" className="block text-xs font-semibold text-[#111216] mb-1.5">
                          Your Name
                        </label>
                        <input
                          id="seller-name"
                          type="text"
                          required
                          value={sellerName}
                          onChange={(e) => setSellerName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="w-full px-3.5 py-2.5 text-sm border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                        />
                      </div>

                      <div>
                        <label htmlFor="seller-phone" className="block text-xs font-semibold text-[#111216] mb-1.5">
                          Phone Number
                        </label>
                        <input
                          id="seller-phone"
                          type="tel"
                          required
                          value={sellerPhone}
                          onChange={(e) => setSellerPhone(e.target.value)}
                          placeholder="+1 (555) 390-1122"
                          className="w-full px-3.5 py-2.5 text-sm border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#DC141C] hover:bg-[#B80F16] rounded-xl transition-colors cursor-pointer"
                    >
                      <span>Lock In Valuation &amp; Request Offer</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )
              ) : contactSubmitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#DC141C]/10 text-[#DC141C] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B0B0D]">
                    Message Sent to Astro Autos
                  </h3>
                  <p className="text-sm text-[#4A4D57] max-w-md mx-auto leading-relaxed">
                    Thank you, {contactName}. Our concierge team received your inquiry regarding{' '}
                    <span className="font-semibold text-[#0B0B0D]">{contactTopic}</span> and will
                    reach out to {contactPhone} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSubmitted(false)}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B0B0D] hover:bg-[#DC141C] rounded-lg transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="pb-3 border-b border-[#E6E8ED]">
                    <h3 className="font-display text-lg font-bold text-[#0B0B0D]">
                      Schedule a Showroom Visit or Consultation
                    </h3>
                    <p className="text-xs text-[#5E626E] mt-1">
                      Direct answers on vehicle availability, financing terms, or parts installation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#111216] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Taylor Bennett"
                        className="w-full px-3.5 py-2.5 text-sm border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#111216] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+1 (555) 702-4410"
                        className="w-full px-3.5 py-2.5 text-sm border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#111216] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="taylor@example.com"
                        className="w-full px-3.5 py-2.5 text-sm border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#111216] mb-1.5">
                        Department
                      </label>
                      <select
                        id="contact-topic"
                        value={contactTopic}
                        onChange={(e) => setContactTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C]"
                      >
                        <option value="Buying a Vehicle">Buying a Vehicle</option>
                        <option value="Selling or Trade-In">Selling or Trade-In</option>
                        <option value="Parts & Detailing">Parts &amp; Detailing</option>
                        <option value="Financing & Delivery">Financing &amp; Delivery</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#111216] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Tell us which vehicle, service, or appointment time you prefer..."
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DFE2E7] rounded-lg focus:outline-none focus:border-[#DC141C] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#0B0B0D] hover:bg-[#DC141C] rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
