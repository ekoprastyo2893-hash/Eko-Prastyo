import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  FlaskConical,
  Menu,
  Plus,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { Incoterm, Language, ProductCategory, QuoteItem, VanillaProduct } from './types';
import {
  CURING_IMAGE,
  CURING_STAGES,
  HERO_IMAGE,
  TRACE_LOTS,
  VANILLA_PRODUCTS,
} from './data/vanillaData';
import { SafeImage } from './components/SafeImage';
import { ProductSpecModal } from './components/ProductSpecModal';
import { QuoteDrawer } from './components/QuoteDrawer';
import { CompanyProfileSection } from './components/CompanyProfileSection';
import { CompanyFactSheetModal } from './components/CompanyFactSheetModal';
import { OriginTraceSection } from './components/OriginTraceSection';
import {
  ExportEstimatorSection,
  type EstimatorPayload,
} from './components/ExportEstimatorSection';

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [incoterm, setIncoterm] = useState<Incoterm>('FOB');
  const [specProduct, setSpecProduct] = useState<VanillaProduct | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isFactSheetOpen, setIsFactSheetOpen] = useState(false);

  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([
    { productId: 'planifolia-grade-a', quantityKg: 25 },
  ]);

  // Bottom RFQ form state
  const [rfqName, setRfqName] = useState('');
  const [rfqCompany, setRfqCompany] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqPhone, setRfqPhone] = useState('');
  const [rfqProductId, setRfqProductId] = useState(VANILLA_PRODUCTS[0].id);
  const [rfqVolume, setRfqVolume] = useState('25');
  const [rfqNotes, setRfqNotes] = useState('');
  const [rfqError, setRfqError] = useState('');
  const [rfqSubmittedCode, setRfqSubmittedCode] = useState<string | null>(null);

  const filteredProducts =
    activeCategory === 'all'
      ? VANILLA_PRODUCTS
      : VANILLA_PRODUCTS.filter((p) => p.category === activeCategory);

  const photoProducts = filteredProducts.filter((p) => Boolean(p.image));
  const compactProducts = filteredProducts.filter((p) => !p.image);

  const addToQuote = (productId: string, customQty?: number) => {
    const product = VANILLA_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantityKg: item.quantityKg + (customQty ?? 5) }
            : item
        );
      }
      return [...prev, { productId, quantityKg: customQty ?? product.moqKg }];
    });
  };

  const handleReserveLot = (lotCode: string) => {
    const lot = TRACE_LOTS.find((l) => l.code === lotCode);
    if (!lot) return;
    const matchedProductId = lot.species.includes('tahitensis')
      ? 'tahitensis-grade-a'
      : lot.species.includes('Grade B')
        ? 'extraction-grade-b'
        : 'planifolia-grade-a';

    addToQuote(matchedProductId, 25);
    setRfqProductId(matchedProductId);
    setRfqVolume('25');
    setRfqNotes(
      lang === 'id'
        ? `Prioritas alokasi dari Batch Lot ${lot.code} (${lot.region} · Lab ${lot.labRef}).`
        : `Priority allocation from Batch Lot ${lot.code} (${lot.region} · Lab ${lot.labRef}).`
    );
    setIsQuoteOpen(true);
  };

  const handleApplyEstimateToRfq = (payload: EstimatorPayload) => {
    setRfqProductId(payload.productId);
    setRfqVolume(String(payload.volumeKg));
    setRfqNotes(
      lang === 'id'
        ? `Estimasi kalkulator: ${payload.volumeKg} kg · Skema ${payload.shippingMode} · Tujuan ${payload.destination} · Total Indikatif USD $${payload.estimatedTotalUsd.toLocaleString('en-US')}.`
        : `Calculator estimate: ${payload.volumeKg} kg · ${payload.shippingMode} · Destination ${payload.destination} · Indicative Total USD $${payload.estimatedTotalUsd.toLocaleString('en-US')}.`
    );
    const rfqEl = document.getElementById('rfq');
    rfqEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRfqSubmit = (e: FormEvent) => {
    e.preventDefault();
    setRfqError('');

    if (!rfqName.trim() || !rfqCompany.trim()) {
      setRfqError(
        lang === 'id'
          ? 'Mohon lengkapi nama lengkap dan nama perusahaan.'
          : 'Please provide your full name and company name.'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(rfqEmail.trim())) {
      setRfqError(
        lang === 'id'
          ? 'Format alamat email bisnis tidak valid.'
          : 'Please enter a valid business email address.'
      );
      return;
    }

    const numericVol = Number(rfqVolume);
    if (!numericVol || numericVol <= 0) {
      setRfqError(
        lang === 'id'
          ? 'Masukkan estimasi kebutuhan volume dalam kilogram.'
          : 'Please enter an estimated volume in kilograms.'
      );
      return;
    }

    setRfqSubmittedCode(`RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const navLinks = [
    { href: '#profil', label: lang === 'id' ? 'Profil Perusahaan' : 'Company' },
    { href: '#katalog', label: lang === 'id' ? 'Katalog Mutu' : 'Grades' },
    { href: '#petani', label: lang === 'id' ? 'Asal Petani' : 'Origin' },
    { href: '#curing', label: lang === 'id' ? 'Proses Curing' : 'Curing' },
    { href: '#ekspor', label: lang === 'id' ? 'Ekspor & RFQ' : 'Export & RFQ' },
  ];

  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: lang === 'id' ? 'Semua Mutu' : 'All Grades' },
    { id: 'gourmet', label: lang === 'id' ? 'Gourmet Grade A' : 'Gourmet Grade A' },
    { id: 'extraction', label: lang === 'id' ? 'Ekstraksi Grade B' : 'Extraction Grade B' },
    { id: 'derivative', label: lang === 'id' ? 'Kaviar & Bubuk' : 'Caviar & Powder' },
  ];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#171614]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FAFAF7]/95 backdrop-blur-md border-b border-black/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[#171614] whitespace-nowrap shrink-0"
          >
            Bumi Vanila
          </a>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav
            aria-label={lang === 'id' ? 'Navigasi utama' : 'Primary navigation'}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5852]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#171614] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (+ Mobile Menu button on <md) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsQuoteOpen(true)}
              className="px-4 py-2 rounded-lg text-xs font-medium bg-[#1B4332] text-white hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              {lang === 'id' ? 'Daftar Penawaran' : 'Export Quote'}
              {quoteItems.length > 0 ? ` (${quoteItems.length})` : ''}
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label={lang === 'id' ? 'Buka menu navigasi' : 'Toggle navigation menu'}
              aria-expanded={mobileNavOpen}
              className="md:hidden p-2 rounded-lg text-[#171614] hover:bg-black/5"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <nav className="md:hidden px-6 pb-4 pt-2 border-t border-black/8 bg-[#FAFAF7] flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="py-2 text-sm font-medium text-[#3B3833] hover:text-[#171614]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Section 1: Modern Editorial Hero Split + Full-Width 4-Column Proof Strip */}
        <section className="pt-10 lg:pt-16 pb-16 lg:pb-20">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-xs font-medium text-[#5C5852] tracking-wide">
                  {lang === 'id'
                    ? 'PT Bumi Pesona Bersama · Eksportir Vanila Indonesia · Sejak 2019'
                    : 'PT Bumi Pesona Bersama · Indonesian Vanilla Export House · Est. 2019'}
                </p>

                <h1 className="font-display text-[clamp(2.35rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#171614] text-balance max-w-2xl">
                  {lang === 'id'
                    ? 'Vanila Murni Nusantara, Langsung dari Kebun Petani ke Pasar Dunia.'
                    : 'Single-Origin Indonesian Vanilla, Direct from Smallholder Farms to Global Buyers.'}
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#3B3833] max-w-xl">
                  {lang === 'id'
                    ? 'Perusahaan ekspor agrikultur yang bermitra langsung dengan 424 petani di dataran tinggi vulkanik untuk menghadirkan Vanilla planifolia dan tahitensis bermutu gourmet dengan uji HPLC serta ketertelusuran penuh.'
                    : 'An Indonesian agricultural export house partnering directly with 424 highland smallholder farmers to deliver HPLC-verified Vanilla planifolia and tahitensis pods with full batch traceability.'}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#rfq"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1B4332] text-white text-sm font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    {lang === 'id' ? 'Minta Sampel & Harga FOB' : 'Request Samples & FOB Quote'}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsFactSheetOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-black/15 bg-white text-sm font-medium text-[#171614] hover:bg-[#F3F2ED] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    {lang === 'id' ? 'Profil Perusahaan' : 'Company Profile'}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[320px] lg:min-h-[470px] rounded-xl overflow-hidden border border-black/10 bg-[#ECEAE2]">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt={
                      lang === 'id'
                        ? 'Ikatan polong vanila Planifolia hitam hasil panen petani dataran tinggi Indonesia'
                        : 'Freshly cured Indonesian Planifolia vanilla bean bundle on volcanic stone'
                    }
                    fallbackLabel="Bumi Vanila Harvest 2026"
                    className="w-full h-full lg:h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6">
                    <p className="text-xs font-mono text-white/85 tabular-nums">
                      {lang === 'id'
                        ? 'Panen Raya 2026 · Vanilin 2.1%–2.7% · Kelembapan Terjaga 28%–33%'
                        : '2026 Main Harvest · 2.1%–2.7% Vanillin · 28%–33% Gourmet Moisture'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Corporate & Export Proof Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 py-7 border-y border-black/10">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium text-[#171614] tabular-nums">
                  424 {lang === 'id' ? 'Petani' : 'Farmers'}
                </p>
                <p className="text-xs text-[#5C5852] mt-1">
                  {lang === 'id'
                    ? 'Kemitraan langsung tanpa tengkulak di 4 provinsi'
                    : 'Direct cooperative contracts across 4 provinces'}
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium text-[#171614] tabular-nums">
                  18,4 {lang === 'id' ? 'Ton' : 'Tons'}
                </p>
                <p className="text-xs text-[#5C5852] mt-1">
                  {lang === 'id'
                    ? 'Kapasitas ekspor tahunan panen 2025–2026'
                    : 'Verified annual export capacity for 2025–2026'}
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium text-[#171614] tabular-nums">
                  14 {lang === 'id' ? 'Negara' : 'Countries'}
                </p>
                <p className="text-xs text-[#5C5852] mt-1">
                  {lang === 'id'
                    ? 'Tujuan ekspor di Eropa, AS, Jepang & Timur Tengah'
                    : 'Active export destinations across EU, US, JP & MENA'}
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-medium text-[#171614] tabular-nums">
                  100%
                </p>
                <p className="text-xs text-[#5C5852] mt-1">
                  {lang === 'id'
                    ? 'Ketertelusuran batch hingga koperasi & tanggal panen'
                    : 'Lot traceability to farmer group & curing batch'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Modern Company Profile (Identity, Vision/Mission, Milestones, Export Reach, Leadership & Buyer Proof) */}
        <CompanyProfileSection
          lang={lang}
          onOpenFactSheet={() => setIsFactSheetOpen(true)}
        />

        {/* Section 3: Katalog Mutu Ekspor */}
        <section id="katalog" className="py-20 lg:py-28 bg-[#F3F2ED] border-t border-black/10">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-medium text-[#5C5852] tracking-wide">
                  {lang === 'id'
                    ? '02. Katalog Mutu & Spesifikasi Ekspor'
                    : '02. Export Grades & Technical Specifications'}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#171614] text-balance">
                  {lang === 'id'
                    ? 'Pilihan Polong Utuh Gourmet, Ekstraksi Industri & Turunan Murni'
                    : 'Gourmet Whole Pods, Extraction Beans & Pure Vanilla Derivatives'}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Category Tabs */}
                <div
                  role="tablist"
                  aria-label={lang === 'id' ? 'Filter kategori vanila' : 'Filter vanilla category'}
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#E6E3DA] border border-black/8"
                >
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        activeCategory === cat.id
                          ? 'bg-white text-[#171614] shadow-xs'
                          : 'text-[#5C5852] hover:text-[#171614]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Incoterm Toggle */}
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#E6E3DA] border border-black/8">
                  <button
                    type="button"
                    onClick={() => setIncoterm('FOB')}
                    className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      incoterm === 'FOB'
                        ? 'bg-[#1B4332] text-white'
                        : 'text-[#5C5852] hover:text-[#171614]'
                    }`}
                  >
                    FOB
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncoterm('CIF')}
                    className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      incoterm === 'CIF'
                        ? 'bg-[#1B4332] text-white'
                        : 'text-[#5C5852] hover:text-[#171614]'
                    }`}
                  >
                    CIF Air
                  </button>
                </div>
              </div>
            </div>

            {/* Primary 3-Column Photo Cards */}
            {photoProducts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {photoProducts.map((product) => {
                  const unitPrice =
                    incoterm === 'FOB' ? product.fobPriceUsd : product.cifPriceUsd;
                  const isInQuote = quoteItems.some((item) => item.productId === product.id);

                  return (
                    <motion.article
                      key={product.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col bg-[#FAFAF7] rounded-xl border border-black/10 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="aspect-[4/3] bg-[#ECEAE2] overflow-hidden border-b border-black/8">
                        <SafeImage
                          src={product.image}
                          alt={
                            product.imageAlt ? product.imageAlt[lang] : product.name[lang]
                          }
                          fallbackLabel={product.name[lang]}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 p-6 flex flex-col justify-between space-y-5">
                        <div className="space-y-2.5">
                          <p className="text-xs text-[#6B665E]">
                            {product.species}
                            <span aria-hidden="true"> · </span>
                            {product.origin}
                          </p>

                          <h3 className="font-display text-xl font-medium text-[#171614]">
                            {product.name[lang]}
                          </h3>

                          <p className="text-xs text-[#5C5852]">{product.gradeLabel[lang]}</p>

                          <dl className="grid grid-cols-3 gap-2 pt-3 border-t border-black/8 text-xs">
                            <div>
                              <dt className="text-[#6B665E]">
                                {lang === 'id' ? 'Panjang' : 'Length'}
                              </dt>
                              <dd className="font-mono text-[#171614] tabular-nums mt-0.5">
                                {product.podLength}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#6B665E]">
                                {lang === 'id' ? 'Air' : 'Moisture'}
                              </dt>
                              <dd className="font-mono text-[#171614] tabular-nums mt-0.5">
                                {product.moisture}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-[#6B665E]">Vanilin</dt>
                              <dd className="font-mono text-[#171614] tabular-nums mt-0.5">
                                {product.vanillin}
                              </dd>
                            </div>
                          </dl>
                        </div>

                        <div className="pt-4 border-t border-black/10 space-y-3">
                          <div className="flex items-baseline justify-between">
                            <div>
                              <span className="text-[11px] font-mono text-[#6B665E] block">
                                {incoterm === 'FOB' ? 'FOB Indonesia' : 'CIF Air Express'}
                              </span>
                              <span className="font-mono text-lg font-semibold text-[#171614] tabular-nums">
                                ${unitPrice}{' '}
                                <span className="text-xs font-normal text-[#5C5852]">/ kg</span>
                              </span>
                            </div>
                            <span className="text-xs font-mono text-[#5C5852] tabular-nums">
                              MOQ {product.moqKg} kg
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSpecProduct(product)}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-black/15 text-xs font-medium text-[#171614] hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
                            >
                              <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                              {lang === 'id' ? 'Spek Lab' : 'Lab Specs'}
                            </button>

                            <button
                              type="button"
                              onClick={() => addToQuote(product.id)}
                              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                                isInQuote
                                  ? 'bg-[#1B4332]/12 text-[#1B4332] border border-[#1B4332]/30 hover:bg-[#1B4332]/20'
                                  : 'bg-[#1B4332] text-white hover:bg-[#143326]'
                              }`}
                            >
                              {isInQuote ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  {lang === 'id' ? 'Ditambahkan' : 'In Quote'}
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  {lang === 'id' ? 'Tambah RFQ' : 'Add Quote'}
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}

            {/* Secondary Clean Typographic Cards (Caviar, Powder, Industrial Cuts) */}
            {compactProducts.length > 0 && (
              <div className="space-y-4 pt-2">
                <h3 className="text-sm font-semibold text-[#171614]">
                  {lang === 'id'
                    ? 'Produk Turunan & Format Industri Lainnya'
                    : 'Pure Derivatives & Industrial Formats'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {compactProducts.map((product) => {
                    const unitPrice =
                      incoterm === 'FOB' ? product.fobPriceUsd : product.cifPriceUsd;
                    const isInQuote = quoteItems.some((item) => item.productId === product.id);

                    return (
                      <article
                        key={product.id}
                        className="p-6 rounded-xl bg-[#FAFAF7] border border-black/10 flex flex-col justify-between space-y-5"
                      >
                        <div className="space-y-2">
                          <p className="text-xs font-mono text-[#6B665E]">
                            {product.sku} · HS {product.hsCode}
                          </p>
                          <h4 className="font-display text-lg font-medium text-[#171614]">
                            {product.name[lang]}
                          </h4>
                          <p className="text-xs text-[#5C5852] leading-relaxed">
                            {product.aromaNotes[lang]}
                          </p>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-black/8">
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="font-mono text-[#171614] tabular-nums">
                              ${unitPrice}/kg ({incoterm})
                            </span>
                            <span className="font-mono text-[#6B665E] tabular-nums">
                              {product.vanillin} · MOQ {product.moqKg} kg
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSpecProduct(product)}
                              className="flex-1 py-2 px-3 rounded-lg border border-black/15 text-xs font-medium text-[#171614] hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
                            >
                              {lang === 'id' ? 'Spek Lab' : 'Lab Specs'}
                            </button>
                            <button
                              type="button"
                              onClick={() => addToQuote(product.id)}
                              className="flex-1 py-2 px-3 rounded-lg bg-[#1B4332] text-white text-xs font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0"
                            >
                              {isInQuote
                                ? lang === 'id'
                                  ? '+5 kg lagi'
                                  : '+5 kg more'
                                : lang === 'id'
                                  ? 'Tambah RFQ'
                                  : 'Add Quote'}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 4: Farmer Origins & Batch Traceability */}
        <OriginTraceSection lang={lang} onSelectLotForQuote={handleReserveLot} />

        {/* Section 5: Curing Process (High-Contrast Botanical Dark Surface) */}
        <section id="curing" className="py-20 lg:py-28 bg-[#171614] text-[#F7F6F2]">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-medium text-white/65 tracking-wide">
                  {lang === 'id'
                    ? '04. Proses Curing Tradisional & Uji Laboratorium'
                    : '04. Traditional Sun-Sweating & Lab Quality Control'}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-white text-balance">
                  {lang === 'id'
                    ? '115 Hari Pematangan Alami Tanpa Oven Gas atau Pelarut Kimia'
                    : '115 Days of Slow Sun-Curing Without Gas Ovens or Solvents'}
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm leading-relaxed text-white/75 tracking-[0.01em]">
                {lang === 'id'
                  ? 'Kami mempertahankan metode Bourbon curing klasik di dataran tinggi agar gula alami, glukovanilin, dan minyak atsiri di dalam polong terkaramelisasi secara perlahan.'
                  : 'We preserve classical highland Bourbon curing so natural sugars, glucovanillin, and botanical oils mature gently inside every pod without scorching.'}
              </p>
            </div>

            <div className="aspect-[16/9] max-h-[520px] w-full rounded-xl overflow-hidden border border-white/15 bg-[#23211E]">
              <SafeImage
                src={CURING_IMAGE}
                alt={
                  lang === 'id'
                    ? 'Proses penjemuran tradisional polong vanila di atas meja bambu pegunungan Indonesia'
                    : 'Traditional open-air bamboo rack sun-curing of Indonesian vanilla pods in mountain highlands'
                }
                fallbackLabel="Highland Sun Curing"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {CURING_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="p-6 rounded-xl bg-white/[0.04] border border-white/12 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-[#A7D7B8]">
                      <span>{stage.step}</span>
                      <span>{stage.duration[lang]}</span>
                    </div>
                    <h3 className="font-display text-xl font-medium text-white">
                      {stage.title[lang]}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/75 tracking-[0.01em]">
                      {stage.description[lang]}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-white/10 text-xs font-mono text-white/65 tabular-nums">
                    {stage.metric}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Export Documentation & Interactive Estimator */}
        <ExportEstimatorSection lang={lang} onApplyEstimateToRfq={handleApplyEstimateToRfq} />

        {/* Section 7: Direct B2B RFQ & Sample Request Form */}
        <section id="rfq" className="py-20 lg:py-28 border-t border-black/10 bg-[#F3F2ED]">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-xs font-medium text-[#5C5852] tracking-wide">
                  {lang === 'id'
                    ? '06. Permintaan Penawaran & Sampel Ekspor'
                    : '06. Request Proforma Invoice & Sample Kit'}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#171614] text-balance">
                  {lang === 'id'
                    ? 'Mulai Pengadaan Vanila Langsung dari Koperasi Petani Kami'
                    : 'Start Direct-Trade Vanilla Sourcing with Our Export Desk'}
                </h2>
                <p className="text-sm leading-relaxed text-[#3B3833]">
                  {lang === 'id'
                    ? 'Tim ekspor kami melayani pembelian sampel 500 gram untuk uji laboratorium R&D hingga kontrak pasokan tahunan bervolume tonase untuk industri makanan, es krim, kopi, dan wewangian.'
                    : 'Our export desk fulfills everything from 500g R&D evaluation sample kits to multi-ton annual supply contracts for food, gelato, beverage, and fragrance houses.'}
                </p>

                <dl className="space-y-4 pt-4 border-t border-black/10 text-sm">
                  <div>
                    <dt className="text-xs text-[#6B665E]">
                      {lang === 'id' ? 'Kantor Pusat & Gudang Konsolidasi' : 'HQ & Export Consolidation'}
                    </dt>
                    <dd className="font-medium text-[#171614] mt-0.5">
                      Surabaya (Tanjung Perak) & Badung, Bali
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B665E]">Email Resmi</dt>
                    <dd className="font-mono text-[#171614] mt-0.5">
                      bumipesonabersama@gmail.com
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B665E]">
                      {lang === 'id' ? 'Metode Pembayaran Ekspor' : 'Accepted Trade Terms'}
                    </dt>
                    <dd className="text-[#171614] mt-0.5">
                      T/T Wire Transfer · Irrevocable L/C at Sight (≥ 250 kg)
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-white border border-black/10">
                {rfqSubmittedCode ? (
                  <div className="py-6 space-y-4">
                    <div className="flex items-center gap-2.5 text-[#1B4332]">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      <h3 className="font-display text-2xl font-medium text-[#171614]">
                        {lang === 'id'
                          ? 'Permintaan Penawaran Terkirim'
                          : 'Quote Request Confirmed'}
                      </h3>
                    </div>
                    <p className="text-sm text-[#3B3833] leading-relaxed">
                      {lang === 'id'
                        ? `Terima kasih, ${rfqName} (${rfqCompany}). Spesialis ekspor kami telah mencatat permintaan Anda dan akan mengirimkan Proforma Invoice beserta salinan COA lot ke ${rfqEmail}.`
                        : `Thank you, ${rfqName} (${rfqCompany}). Our export specialist has logged your inquiry and will send a Proforma Invoice with lot COA copies to ${rfqEmail}.`}
                    </p>
                    <div className="p-4 rounded-lg bg-[#F3F2ED] border border-black/8 grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-[#6B665E] block">Reference ID</span>
                        <span className="text-[#171614] font-semibold mt-0.5 block">
                          {rfqSubmittedCode}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6B665E] block">
                          {lang === 'id' ? 'Volume Diminta' : 'Requested Volume'}
                        </span>
                        <span className="text-[#171614] font-semibold mt-0.5 block">
                          {rfqVolume} kg
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setRfqSubmittedCode(null);
                        setRfqNotes('');
                      }}
                      className="px-5 py-2.5 rounded-lg border border-black/15 text-xs font-medium text-[#171614] hover:bg-black/5 transition-colors"
                    >
                      {lang === 'id' ? 'Buat Permintaan Lain' : 'Submit Another Inquiry'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRfqSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="rfq-name"
                          className="block text-xs font-medium text-[#3B3833] mb-1.5"
                        >
                          {lang === 'id' ? 'Nama Lengkap *' : 'Full Name *'}
                        </label>
                        <input
                          id="rfq-name"
                          type="text"
                          value={rfqName}
                          onChange={(e) => setRfqName(e.target.value)}
                          placeholder={lang === 'id' ? 'Nama PIC pembelian' : 'Buyer contact name'}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rfq-company"
                          className="block text-xs font-medium text-[#3B3833] mb-1.5"
                        >
                          {lang === 'id' ? 'Perusahaan & Negara *' : 'Company & Country *'}
                        </label>
                        <input
                          id="rfq-company"
                          type="text"
                          value={rfqCompany}
                          onChange={(e) => setRfqCompany(e.target.value)}
                          placeholder={lang === 'id' ? 'Contoh: Nordik Gelato, Swedia' : 'e.g. Nordik Gelato, Sweden'}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="rfq-email"
                          className="block text-xs font-medium text-[#3B3833] mb-1.5"
                        >
                          {lang === 'id' ? 'Email Bisnis *' : 'Business Email *'}
                        </label>
                        <input
                          id="rfq-email"
                          type="email"
                          value={rfqEmail}
                          onChange={(e) => setRfqEmail(e.target.value)}
                          placeholder="buying@company.com"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rfq-phone"
                          className="block text-xs font-medium text-[#3B3833] mb-1.5"
                        >
                          {lang === 'id' ? 'WhatsApp / Telepon' : 'WhatsApp / Phone'}
                        </label>
                        <input
                          id="rfq-phone"
                          type="tel"
                          value={rfqPhone}
                          onChange={(e) => setRfqPhone(e.target.value)}
                          placeholder="+62 812..."
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="rfq-product"
                          className="block text-xs font-medium text-[#3B3833] mb-1.5"
                        >
                          {lang === 'id' ? 'Mutu Vanila Utama' : 'Primary Vanilla Grade'}
                        </label>
                        <select
                          id="rfq-product"
                          value={rfqProductId}
                          onChange={(e) => setRfqProductId(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                        >
                          {VANILLA_PRODUCTS.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name[lang]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="rfq-volume"
                          className="block text-xs font-medium text-[#3B3833] mb-1.5"
                        >
                          {lang === 'id' ? 'Volume (kg) *' : 'Volume (kg) *'}
                        </label>
                        <input
                          id="rfq-volume"
                          type="number"
                          min={1}
                          value={rfqVolume}
                          onChange={(e) => setRfqVolume(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-notes"
                        className="block text-xs font-medium text-[#3B3833] mb-1.5"
                      >
                        {lang === 'id'
                          ? 'Detail Pengiriman, Target Kadar Air, atau Permintaan Sampel'
                          : 'Shipping Notes, Moisture Target, or Sample Request'}
                      </label>
                      <textarea
                        id="rfq-notes"
                        rows={3}
                        value={rfqNotes}
                        onChange={(e) => setRfqNotes(e.target.value)}
                        placeholder={
                          lang === 'id'
                            ? 'Tuliskan pelabuhan tujuan, jadwal kebutuhan, atau permintaan paket sampel 500g...'
                            : 'Specify destination port, target delivery schedule, or 500g sample kit request...'
                        }
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                      />
                    </div>

                    {rfqError && (
                      <p role="alert" className="text-xs font-medium text-red-700">
                        {rfqError}
                      </p>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <span className="text-xs text-[#6B665E]">
                        {lang === 'id'
                          ? 'Respon resmi & COA lot dikirim dalam 1×24 jam kerja.'
                          : 'Formal quotation & lot COA delivered within 24 business hours.'}
                      </span>
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-lg bg-[#1B4332] text-white text-sm font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                      >
                        {lang === 'id' ? 'Kirim Permintaan Penawaran' : 'Submit Export Inquiry'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-black/10 bg-[#FAFAF7] py-12">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-1.5">
            <span className="font-display text-lg font-semibold text-[#171614] block">
              Bumi Vanila
            </span>
            <p className="text-xs text-[#5C5852]">
              PT Bumi Pesona Bersama · Jawa Tengah · Bali · Flores · Papua · bumipesonabersama@gmail.com
            </p>
            <p className="text-xs text-[#6B665E]">
              © {new Date().getFullYear()} Bumi Vanila.{' '}
              {lang === 'id' ? 'Hak cipta dilindungi.' : 'All rights reserved.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#5C5852]">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-[#171614] transition-colors">
                {link.label}
              </a>
            ))}

            <div className="inline-flex items-center p-0.5 rounded-md bg-[#ECEAE2] border border-black/10">
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                  lang === 'id' ? 'bg-white text-[#171614] shadow-xs' : 'text-[#5C5852]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                  lang === 'en' ? 'bg-white text-[#171614] shadow-xs' : 'text-[#5C5852]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals / Drawers */}
      <CompanyFactSheetModal
        isOpen={isFactSheetOpen}
        lang={lang}
        onClose={() => setIsFactSheetOpen(false)}
        onOpenRfq={() => {
          const rfqEl = document.getElementById('rfq');
          rfqEl?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <ProductSpecModal
        product={specProduct}
        lang={lang}
        incoterm={incoterm}
        isAdded={
          specProduct ? quoteItems.some((item) => item.productId === specProduct.id) : false
        }
        onClose={() => setSpecProduct(null)}
        onAddToQuote={(id) => addToQuote(id)}
      />

      <QuoteDrawer
        isOpen={isQuoteOpen}
        lang={lang}
        incoterm={incoterm}
        items={quoteItems}
        products={VANILLA_PRODUCTS}
        onClose={() => setIsQuoteOpen(false)}
        onChangeIncoterm={setIncoterm}
        onUpdateQty={(id, qty) =>
          setQuoteItems((prev) =>
            prev.map((item) => (item.productId === id ? { ...item, quantityKg: qty } : item))
          )
        }
        onRemoveItem={(id) =>
          setQuoteItems((prev) => prev.filter((item) => item.productId !== id))
        }
        onClearItems={() => setQuoteItems([])}
      />
    </div>
  );
}
