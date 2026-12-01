import { useEffect, useState } from 'react';
import { Check, Copy, Printer, X } from 'lucide-react';
import type { Language } from '../types';
import { CORPORATE_LEGAL_FACTS } from '../data/vanillaData';

interface CompanyFactSheetModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
  onOpenRfq: () => void;
}

export function CompanyFactSheetModal({
  isOpen,
  lang,
  onClose,
  onOpenRfq,
}: CompanyFactSheetModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopySummary = async () => {
    const summaryText = [
      `${CORPORATE_LEGAL_FACTS.legalName} (${CORPORATE_LEGAL_FACTS.brandName})`,
      `Founded: ${CORPORATE_LEGAL_FACTS.foundedYear}`,
      `HQ: ${CORPORATE_LEGAL_FACTS.headquarters}`,
      `Curing Hubs: ${CORPORATE_LEGAL_FACTS.curingHubs}`,
      `HS Codes: ${CORPORATE_LEGAL_FACTS.hsCodes}`,
      `Licenses: ${CORPORATE_LEGAL_FACTS.exportLicenses}`,
      `Contact: ${CORPORATE_LEGAL_FACTS.email}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="company-factsheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAFAF7] border border-black/10 rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-black/10 bg-[#F3F2ED]">
          <div>
            <p className="text-xs font-mono text-[#5C5852]">
              {lang === 'id' ? 'Profil Perusahaan & Legalitas Ekspor' : 'Corporate Profile & Export Credentials'}
            </p>
            <h3
              id="company-factsheet-title"
              className="font-display text-2xl font-medium text-[#171614] mt-1"
            >
              {CORPORATE_LEGAL_FACTS.legalName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup profil perusahaan' : 'Close corporate profile'}
            className="p-2 rounded-lg text-[#5C5852] hover:text-[#171614] hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <p className="text-sm leading-relaxed text-[#3B3833]">
            {lang === 'id'
              ? 'PT Bumi Pesona Bersama (merek dagang Bumi Vanila) adalah perusahaan eksportir vanila Indonesia yang beroperasi dengan model perdagangan langsung bersama 424 petani mitra di Jawa Tengah, Bali, Flores, dan Papua.'
              : 'PT Bumi Pesona Bersama (trading as Bumi Vanila) is an Indonesian vanilla export house operating a direct-trade model with 424 smallholder farmers across Central Java, Bali, Flores, and Papua.'}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-white border border-black/10 text-sm">
            <div>
              <dt className="text-xs text-[#6B665E]">
                {lang === 'id' ? 'Nama Badan Hukum' : 'Legal Entity'}
              </dt>
              <dd className="font-medium text-[#171614] mt-0.5">
                {CORPORATE_LEGAL_FACTS.legalName}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#6B665E]">
                {lang === 'id' ? 'Tahun Berdiri & Jaringan Petani' : 'Founded & Farmer Network'}
              </dt>
              <dd className="font-mono text-[#171614] tabular-nums mt-0.5">
                {CORPORATE_LEGAL_FACTS.foundedYear} · 424 {lang === 'id' ? 'Petani' : 'Farmers'}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#6B665E]">
                {lang === 'id' ? 'Kantor Pusat & Gudang Konsolidasi' : 'Headquarters & Consolidation'}
              </dt>
              <dd className="text-[#171614] mt-0.5">{CORPORATE_LEGAL_FACTS.headquarters}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#6B665E]">
                {lang === 'id' ? 'Stasiun Curing Daerah' : 'Regional Curing Stations'}
              </dt>
              <dd className="text-[#171614] mt-0.5">{CORPORATE_LEGAL_FACTS.curingHubs}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#6B665E]">
                {lang === 'id' ? 'Klasifikasi HS Ekspor' : 'Export HS Classification'}
              </dt>
              <dd className="font-mono text-xs text-[#171614] mt-0.5">
                {CORPORATE_LEGAL_FACTS.hsCodes}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#6B665E]">
                {lang === 'id' ? 'Kapasitas Pasokan Tahunan' : 'Annual Export Capacity'}
              </dt>
              <dd className="font-mono text-[#171614] tabular-nums mt-0.5">18,400 kg / yr</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#6B665E]">
                {lang === 'id' ? 'Perizinan & Kepatuhan Ekspor' : 'Licensing & Compliance'}
              </dt>
              <dd className="text-xs text-[#171614] mt-0.5">
                {CORPORATE_LEGAL_FACTS.exportLicenses}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-black/10 bg-[#F3F2ED]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-black/15 bg-white text-xs font-medium text-[#171614] hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                  {lang === 'id' ? 'Profil Disalin' : 'Copied'}
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  {lang === 'id' ? 'Salin Ringkasan' : 'Copy Brief'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-black/15 bg-white text-xs font-medium text-[#171614] hover:bg-black/5 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              {lang === 'id' ? 'Cetak / PDF' : 'Print / PDF'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenRfq();
            }}
            className="px-4 py-2 rounded-lg bg-[#1B4332] text-white text-xs font-medium hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'id' ? 'Hubungi Meja Ekspor' : 'Contact Export Desk'}
          </button>
        </div>
      </div>
    </div>
  );
}
