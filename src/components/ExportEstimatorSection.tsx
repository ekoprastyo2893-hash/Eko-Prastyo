import { useState } from 'react';
import { FileCheck2, PackageCheck, Plane, Ship } from 'lucide-react';
import type { Language } from '../types';
import { VANILLA_PRODUCTS } from '../data/vanillaData';

export interface EstimatorPayload {
  productId: string;
  volumeKg: number;
  shippingMode: 'FOB' | 'CIF_AIR' | 'CIF_SEA';
  destination: string;
  estimatedTotalUsd: number;
}

interface ExportEstimatorSectionProps {
  lang: Language;
  onApplyEstimateToRfq: (payload: EstimatorPayload) => void;
}

const DESTINATIONS = [
  { id: 'eu', labelId: 'Eropa (Rotterdam / Hamburg / Paris)', labelEn: 'Europe (Rotterdam / Hamburg / Paris)', airRate: 13, seaRate: 4.5, airDays: '4–6 hari', seaDays: '26–32 hari' },
  { id: 'us', labelId: 'Amerika Utara (Los Angeles / New York)', labelEn: 'North America (Los Angeles / New York)', airRate: 15, seaRate: 5.2, airDays: '5–7 hari', seaDays: '28–35 hari' },
  { id: 'jp', labelId: 'Asia Timur (Tokyo / Osaka / Seoul)', labelEn: 'East Asia (Tokyo / Osaka / Seoul)', airRate: 9, seaRate: 3.0, airDays: '2–4 hari', seaDays: '12–16 hari' },
  { id: 'me', labelId: 'Timur Tengah (Dubai / Riyadh)', labelEn: 'Middle East (Dubai / Riyadh)', airRate: 11, seaRate: 3.8, airDays: '3–5 hari', seaDays: '16–22 hari' },
];

export function ExportEstimatorSection({
  lang,
  onApplyEstimateToRfq,
}: ExportEstimatorSectionProps) {
  const [selectedProductId, setSelectedProductId] = useState<string>(VANILLA_PRODUCTS[0].id);
  const [volumeKg, setVolumeKg] = useState<number>(50);
  const [shippingMode, setShippingMode] = useState<'FOB' | 'CIF_AIR' | 'CIF_SEA'>('CIF_AIR');
  const [destinationId, setDestinationId] = useState<string>('eu');

  const product =
    VANILLA_PRODUCTS.find((p) => p.id === selectedProductId) ?? VANILLA_PRODUCTS[0];
  const destination = DESTINATIONS.find((d) => d.id === destinationId) ?? DESTINATIONS[0];

  const effectiveKg = Math.max(product.moqKg, volumeKg);
  const discountRate = effectiveKg >= 500 ? 0.08 : effectiveKg >= 100 ? 0.04 : 0;
  const unitFob = Math.round(product.fobPriceUsd * (1 - discountRate));
  const freightPerKg =
    shippingMode === 'FOB'
      ? 0
      : shippingMode === 'CIF_AIR'
        ? destination.airRate
        : destination.seaRate;

  const goodsTotal = unitFob * effectiveKg;
  const freightTotal = Math.round(freightPerKg * effectiveKg);
  const grandTotal = goodsTotal + freightTotal;
  const masterCartons = Math.ceil(effectiveKg / 25);

  const exportDocs = [
    {
      title: lang === 'id' ? 'Phytosanitary Certificate' : 'Phytosanitary Certificate',
      detail:
        lang === 'id'
          ? 'Diterbitkan resmi oleh Badan Karantina Pertanian RI untuk setiap pengiriman.'
          : 'Issued officially by the Indonesian Agricultural Quarantine Agency per shipment.',
    },
    {
      title: lang === 'id' ? 'Certificate of Origin (SKA)' : 'Certificate of Origin (COO)',
      detail:
        lang === 'id'
          ? 'Form A / Form E / EUR.1 / REX untuk pembebasan atau keringanan bea masuk negara tujuan.'
          : 'Form A / Form E / EUR.1 / REX documentation supporting preferential import tariffs.',
    },
    {
      title: lang === 'id' ? 'Certificate of Analysis (HPLC)' : 'Certificate of Analysis (HPLC)',
      detail:
        lang === 'id'
          ? 'Laporan laboratorium terakreditasi memuat kadar vanilin, air, dan bebas mikroba patogen.'
          : 'Accredited lab report confirming vanillin percentage, moisture, and microbiological safety.',
    },
    {
      title: lang === 'id' ? 'Packing List & Invoice Ekspor' : 'Commercial Invoice & Packing List',
      detail:
        lang === 'id'
          ? 'Kode HS 0905.10 / 0905.20, nomor segel kontainer/AWB, dan rincian batch vakum.'
          : 'HS 0905.10 / 0905.20 classification, AWB/seal numbers, and vacuum carton manifest.',
    },
  ];

  return (
    <section id="ekspor" className="py-20 lg:py-28 border-t border-black/10 bg-[#FAFAF7]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Export Compliance & Documentation */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#5C5852] tracking-wide">
                {lang === 'id'
                  ? '05. Kepatuhan Ekspor & Logistik Global'
                  : '05. Export Compliance & Global Logistics'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#171614] text-balance">
                {lang === 'id'
                  ? 'Dokumen Lengkap dari Pelabuhan Surabaya & Bandara Soekarno-Hatta'
                  : 'Clearance-Ready Documentation from Surabaya & Jakarta Hubs'}
              </h2>
              <p className="text-sm leading-relaxed text-[#3B3833]">
                {lang === 'id'
                  ? 'Pengiriman udara (DHL Express / Air Cargo) berangkat 3–5 hari setelah konfirmasi PO. Pengiriman laut kontainer berpendingin ringan (LCL/FCL) tersedia untuk kontrak industri.'
                  : 'Air freight (DHL Express / Air Cargo) dispatches 3–5 days post-PO confirmation. Temperature-buffered LCL and FCL sea freight options are available for industrial contracts.'}
              </p>
            </div>

            <div className="space-y-4">
              {exportDocs.map((doc, idx) => (
                <div
                  key={doc.title}
                  className="flex items-start gap-4 p-4 rounded-xl border border-black/10 bg-[#F3F2ED]"
                >
                  <span className="font-mono text-xs text-[#1B4332] font-medium pt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#171614]">{doc.title}</h3>
                    <p className="text-xs text-[#5C5852] mt-1 leading-relaxed">{doc.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Shipping & Volume Estimator */}
          <div className="lg:col-span-7 p-6 lg:p-8 rounded-xl border border-black/10 bg-white space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-black/10">
              <div>
                <h3 className="font-display text-2xl font-medium text-[#171614]">
                  {lang === 'id'
                    ? 'Kalkulator Estimasi Ekspor'
                    : 'Export Landed Cost Estimator'}
                </h3>
                <p className="text-xs text-[#5C5852] mt-0.5">
                  {lang === 'id'
                    ? 'Simulasikan volume pesanan, diskon kuantitas, dan estimasi ongkos kirim.'
                    : 'Estimate volume tier pricing, freight basis, and export carton count.'}
                </p>
              </div>
              <span className="text-xs font-mono text-[#1B4332]">
                {discountRate > 0
                  ? `${lang === 'id' ? 'Diskon Volume' : 'Volume Tier'} -${discountRate * 100}%`
                  : lang === 'id'
                    ? 'Tarif Standar'
                    : 'Standard Tier'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-[#3B3833] mb-1.5">
                  {lang === 'id' ? 'Pilih Mutu Produk' : 'Select Vanilla Grade'}
                </label>
                <select
                  value={selectedProductId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setSelectedProductId(nextId);
                    const nextProd = VANILLA_PRODUCTS.find((p) => p.id === nextId);
                    if (nextProd && volumeKg < nextProd.moqKg) {
                      setVolumeKg(nextProd.moqKg);
                    }
                  }}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                >
                  {VANILLA_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name[lang]} (${p.fobPriceUsd}/kg)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#3B3833] mb-1.5">
                  {lang === 'id' ? 'Kawasan Tujuan' : 'Destination Region'}
                </label>
                <select
                  value={destinationId}
                  onChange={(e) => setDestinationId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-[#FAFAF7] text-[#171614] focus:outline-none focus:border-[#1B4332]"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {lang === 'id' ? d.labelId : d.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="volume-slider" className="font-medium text-[#3B3833]">
                  {lang === 'id' ? 'Volume Pesanan (kg)' : 'Order Volume (kg)'}
                </label>
                <span className="font-mono font-semibold text-sm text-[#171614] tabular-nums">
                  {effectiveKg.toLocaleString('en-US')} kg (MOQ {product.moqKg} kg)
                </span>
              </div>
              <input
                id="volume-slider"
                type="range"
                min={product.moqKg}
                max={1000}
                step={5}
                value={effectiveKg}
                onChange={(e) => setVolumeKg(Number(e.target.value))}
                className="w-full accent-[#1B4332] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#6B665E] tabular-nums">
                <span>{product.moqKg} kg</span>
                <span>100 kg (-4%)</span>
                <span>500 kg (-8%)</span>
                <span>1,000 kg</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-[#3B3833]">
                {lang === 'id' ? 'Metode & Incoterm Pengiriman' : 'Shipping Mode & Incoterm'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setShippingMode('FOB')}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-left transition-colors ${
                    shippingMode === 'FOB'
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-[#FAFAF7] text-[#171614] border-black/15 hover:bg-[#F3F2ED]'
                  }`}
                >
                  <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold">FOB Indonesia</span>
                    <span className={`block text-[11px] ${shippingMode === 'FOB' ? 'text-white/80' : 'text-[#5C5852]'}`}>
                      Sub / CGK Port
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMode('CIF_AIR')}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-left transition-colors ${
                    shippingMode === 'CIF_AIR'
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-[#FAFAF7] text-[#171614] border-black/15 hover:bg-[#F3F2ED]'
                  }`}
                >
                  <Plane className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold">CIF Air Cargo</span>
                    <span className={`block text-[11px] ${shippingMode === 'CIF_AIR' ? 'text-white/80' : 'text-[#5C5852]'}`}>
                      {destination.airDays}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMode('CIF_SEA')}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-left transition-colors ${
                    shippingMode === 'CIF_SEA'
                      ? 'bg-[#1B4332] text-white border-[#1B4332]'
                      : 'bg-[#FAFAF7] text-[#171614] border-black/15 hover:bg-[#F3F2ED]'
                  }`}
                >
                  <Ship className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold">CIF Sea Freight</span>
                    <span className={`block text-[11px] ${shippingMode === 'CIF_SEA' ? 'text-white/80' : 'text-[#5C5852]'}`}>
                      {destination.seaDays}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#171614] text-[#FAFAF7] space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-white/65 block">
                    {lang === 'id' ? 'Harga Unit FOB' : 'FOB Unit Price'}
                  </span>
                  <span className="font-mono text-base font-medium tabular-nums mt-0.5 block">
                    ${unitFob} / kg
                  </span>
                </div>
                <div>
                  <span className="text-white/65 block">
                    {lang === 'id' ? 'Estimasi Ongkos Kirim' : 'Est. Freight'}
                  </span>
                  <span className="font-mono text-base font-medium tabular-nums mt-0.5 block">
                    ${freightTotal.toLocaleString('en-US')}
                  </span>
                </div>
                <div>
                  <span className="text-white/65 block">
                    {lang === 'id' ? 'Karton Ekspor' : 'Master Cartons'}
                  </span>
                  <span className="font-mono text-base font-medium tabular-nums mt-0.5 block">
                    {masterCartons} box (25 kg)
                  </span>
                </div>
                <div>
                  <span className="text-white/65 block">
                    {lang === 'id' ? 'Total Indikatif' : 'Indicative Total'}
                  </span>
                  <span className="font-mono text-lg font-semibold text-[#A7D7B8] tabular-nums mt-0.5 block">
                    ${grandTotal.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs text-white/75">
                  <PackageCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {lang === 'id'
                    ? 'Termasuk kemasan vakum food-grade & dokumen ekspor penuh.'
                    : 'Includes food-grade vacuum sealing & full export clearance docs.'}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onApplyEstimateToRfq({
                      productId: product.id,
                      volumeKg: effectiveKg,
                      shippingMode,
                      destination: lang === 'id' ? destination.labelId : destination.labelEn,
                      estimatedTotalUsd: grandTotal,
                    })
                  }
                  className="px-4 py-2 rounded-lg bg-white text-[#171614] text-xs font-semibold hover:bg-[#ECEAE2] transition-colors whitespace-nowrap shrink-0"
                >
                  {lang === 'id' ? 'Kunci Estimasi ke RFQ' : 'Use Estimate in RFQ'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
