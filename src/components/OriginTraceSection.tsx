import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../types';
import { FARMER_IMAGE, ORIGIN_REGIONS, TRACE_LOTS } from '../data/vanillaData';
import { SafeImage } from './SafeImage';

interface OriginTraceSectionProps {
  lang: Language;
  onSelectLotForQuote: (lotCode: string) => void;
}

export function OriginTraceSection({ lang, onSelectLotForQuote }: OriginTraceSectionProps) {
  const [selectedRegionId, setSelectedRegionId] = useState<string>(ORIGIN_REGIONS[0].id);
  const [selectedLotCode, setSelectedLotCode] = useState<string>(TRACE_LOTS[0].code);

  const activeRegion =
    ORIGIN_REGIONS.find((r) => r.id === selectedRegionId) ?? ORIGIN_REGIONS[0];
  const activeLot = TRACE_LOTS.find((l) => l.code === selectedLotCode) ?? TRACE_LOTS[0];

  const handleRegionChange = (regionId: string) => {
    setSelectedRegionId(regionId);
    const region = ORIGIN_REGIONS.find((r) => r.id === regionId);
    if (region) {
      setSelectedLotCode(region.readyLotCode);
    }
  };

  return (
    <section id="petani" className="py-20 lg:py-28 border-t border-black/10 bg-[#FAFAF7]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-xl overflow-hidden border border-black/10 bg-[#ECEAE2]">
              <SafeImage
                src={FARMER_IMAGE}
                alt={
                  lang === 'id'
                    ? 'Petani vanila mitra memeriksa polong hijau segar di kebun agroforestri dataran tinggi'
                    : 'Partner smallholder farmer inspecting fresh green vanilla pods on highland agroforestry trellis'
                }
                fallbackLabel="Koperasi Petani Mitra"
                className="w-full h-full object-cover"
              />
            </div>

            <blockquote className="p-6 rounded-xl bg-[#F3F2ED] border border-black/8 space-y-3">
              <p className="font-display text-lg leading-snug text-[#171614]">
                {lang === 'id'
                  ? '“Sebelum bermitra langsung dengan Bumi Vanila, kami menjual polong basah ke tengkulak tanpa standar kadar air. Kini koperasi kami melakukan curing bersama dan pendapatan bersih petani naik 42% dalam tiga musim panen.”'
                  : '“Before partnering directly with Bumi Vanila, we sold green pods to middlemen with no moisture grading. Now our cooperative cures collectively and net farmer income has risen 42% across three harvests.”'}
              </p>
              <footer className="text-xs text-[#5C5852]">
                <span className="font-semibold text-[#171614]">Hendra Wijaya</span>
                <span aria-hidden="true"> · </span>
                <span>
                  {lang === 'id'
                    ? 'Ketua Koperasi Tani Vanila Lereng Sindoro, Jawa Tengah'
                    : 'Chair, Lereng Sindoro Vanilla Cooperative, Central Java'}
                </span>
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#5C5852] tracking-wide">
                {lang === 'id'
                  ? '03. Kemitraan Petani & Peta Asal · 4 Provinsi Penghasil'
                  : '03. Direct Farmer Partnerships · 4 Producing Provinces'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#171614] text-balance max-w-2xl">
                {lang === 'id'
                  ? 'Terhubung Langsung ke 424 Petani Pemilik Lahan di Dataran Tinggi Vulkanik'
                  : 'Direct Origin Sourcing Across 424 Smallholder Highland Farms'}
              </h2>
              <p className="text-base text-[#3B3833] leading-relaxed max-w-2xl">
                {lang === 'id'
                  ? 'Setiap kilogram vanila yang kami ekspor berasal dari koperasi desa binaan dengan kontrak harga panen transparan, pelatihan penyerbukan tangan, dan pencatatan digital per lot panen.'
                  : 'Every kilogram we export originates from partner village cooperatives with transparent farmgate pricing contracts, hand-pollination agronomy, and lot-level digital logging.'}
              </p>
            </div>

            <div className="space-y-5">
              <div
                role="tablist"
                aria-label={lang === 'id' ? 'Pilih wilayah asal petani' : 'Select origin region'}
                className="grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {ORIGIN_REGIONS.map((region) => {
                  const isActive = region.id === activeRegion.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleRegionChange(region.id)}
                      className={`px-3.5 py-2.5 rounded-lg text-left border transition-colors ${
                        isActive
                          ? 'bg-[#1B4332] text-white border-[#1B4332]'
                          : 'bg-[#F3F2ED] text-[#171614] border-black/10 hover:bg-[#EAE8E0]'
                      }`}
                    >
                      <span className="block text-xs font-semibold truncate">
                        {region.province}
                      </span>
                      <span
                        className={`block text-[11px] truncate mt-0.5 ${
                          isActive ? 'text-white/80' : 'text-[#5C5852]'
                        }`}
                      >
                        {region.regionName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 rounded-xl border border-black/10 bg-white space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-black/8">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[#171614]">
                      {activeRegion.regionName}
                    </h3>
                    <p className="text-xs text-[#5C5852] mt-0.5">
                      {activeRegion.cooperative} · {activeRegion.species}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#1B4332] font-medium tabular-nums">
                    {activeRegion.elevation}
                  </span>
                </div>

                <p className="text-sm text-[#3B3833] leading-relaxed">
                  {activeRegion.story[lang]}
                </p>

                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-black/8 text-sm">
                  <div>
                    <dt className="text-xs text-[#6B665E]">
                      {lang === 'id' ? 'Petani Aktif' : 'Partner Farmers'}
                    </dt>
                    <dd className="font-mono font-medium text-[#171614] tabular-nums mt-1">
                      {activeRegion.farmerCount} {lang === 'id' ? 'KK' : 'Farms'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B665E]">
                      {lang === 'id' ? 'Kapasitas / Tahun' : 'Annual Volume'}
                    </dt>
                    <dd className="font-mono font-medium text-[#171614] tabular-nums mt-1">
                      {activeRegion.annualCapacityKg.toLocaleString('en-US')} kg
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B665E]">
                      {lang === 'id' ? 'Musim Panen' : 'Harvest Window'}
                    </dt>
                    <dd className="font-medium text-[#171614] mt-1">
                      {activeRegion.harvestWindow[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B665E]">
                      {lang === 'id' ? 'Batch Siap Kirim' : 'Ready Lot ID'}
                    </dt>
                    <dd className="font-mono font-medium text-[#1B4332] mt-1">
                      {activeRegion.readyLotCode}
                    </dd>
                  </div>
                </dl>

                <div className="pt-3 border-t border-black/8 text-xs text-[#5C5852]">
                  <span className="font-semibold text-[#171614]">
                    {lang === 'id' ? 'Profil Sensorik: ' : 'Sensory Profile: '}
                  </span>
                  {activeRegion.aromaProfile[lang]}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Batch Traceability Verifier */}
        <div className="p-6 lg:p-8 rounded-xl border border-black/10 bg-[#F3F2ED] space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#5C5852]">
                {lang === 'id'
                  ? 'Verifikasi Ketertelusuran Lot Panen 2026'
                  : '2026 Harvest Lot Traceability Lookup'}
              </p>
              <h3 className="font-display text-2xl font-medium text-[#171614] mt-1">
                {lang === 'id'
                  ? 'Periksa Riwayat Batch & Sertifikat Laboratorium Sebelum Memesan'
                  : 'Inspect Harvest Origin, Curing Days & HPLC Lab Metrics by Lot'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#E6E3DA] border border-black/8">
              {TRACE_LOTS.map((lot) => (
                <button
                  key={lot.code}
                  type="button"
                  onClick={() => setSelectedLotCode(lot.code)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    lot.code === activeLot.code
                      ? 'bg-white text-[#171614] font-medium shadow-xs'
                      : 'text-[#5C5852] hover:text-[#171614]'
                  }`}
                >
                  {lot.code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white p-6 rounded-xl border border-black/8">
            <div className="md:col-span-4 space-y-1.5">
              <p className="text-xs font-mono text-[#1B4332] font-medium">
                {activeLot.code} · {activeLot.labRef}
              </p>
              <h4 className="text-base font-semibold text-[#171614]">{activeLot.species}</h4>
              <p className="text-xs text-[#5C5852]">
                {activeLot.cooperative} · {activeLot.region}
              </p>
              <p className="text-xs text-[#3B3833] pt-1">{activeLot.status[lang]}</p>
            </div>

            <dl className="md:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm border-y md:border-y-0 md:border-x border-black/10 py-4 md:py-0 md:px-6">
              <div>
                <dt className="text-xs text-[#6B665E]">
                  {lang === 'id' ? 'Tanggal Panen' : 'Harvest Date'}
                </dt>
                <dd className="font-mono text-[#171614] mt-1">{activeLot.harvestDate}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B665E]">
                  {lang === 'id' ? 'Durasi Curing' : 'Curing Cycle'}
                </dt>
                <dd className="font-mono text-[#171614] tabular-nums mt-1">
                  {activeLot.curingDurationDays} {lang === 'id' ? 'hari' : 'days'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B665E]">Vanilin / Air</dt>
                <dd className="font-mono text-[#171614] tabular-nums mt-1">
                  {activeLot.vanillinPercent} / {activeLot.moisturePercent}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B665E]">
                  {lang === 'id' ? 'Stok Tersedia' : 'Available Stock'}
                </dt>
                <dd className="font-mono font-medium text-[#1B4332] tabular-nums mt-1">
                  {activeLot.availableKg.toLocaleString('en-US')} kg
                </dd>
              </div>
            </dl>

            <div className="md:col-span-2 flex md:justify-end">
              <button
                type="button"
                onClick={() => onSelectLotForQuote(activeLot.code)}
                className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#1B4332] text-white text-xs font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'id' ? 'Pesan Lot Ini' : 'Reserve Lot'}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
