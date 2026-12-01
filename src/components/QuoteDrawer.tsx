import { useState, useEffect, type FormEvent } from 'react';
import { X, Trash2, Plus, Minus, CheckCircle2 } from 'lucide-react';
import type { Incoterm, Language, QuoteItem, VanillaProduct } from '../types';

interface QuoteDrawerProps {
  isOpen: boolean;
  lang: Language;
  incoterm: Incoterm;
  items: QuoteItem[];
  products: VanillaProduct[];
  onClose: () => void;
  onChangeIncoterm: (term: Incoterm) => void;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearItems: () => void;
}

export function QuoteDrawer({
  isOpen,
  lang,
  incoterm,
  items,
  products,
  onClose,
  onChangeIncoterm,
  onUpdateQty,
  onRemoveItem,
  onClearItems,
}: QuoteDrawerProps) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [requestSampleKit, setRequestSampleKit] = useState(false);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const detailedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      const unitPrice = incoterm === 'FOB' ? product.fobPriceUsd : product.cifPriceUsd;
      return {
        ...item,
        product,
        unitPrice,
        subtotal: unitPrice * item.quantityKg,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const totalKg = detailedItems.reduce((acc, item) => acc + item.quantityKg, 0);
  const totalUsd = detailedItems.reduce((acc, item) => acc + item.subtotal, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (detailedItems.length === 0 && !requestSampleKit) {
      setError(
        lang === 'id'
          ? 'Pilih minimal satu mutu vanila atau centang paket sampel uji lab.'
          : 'Select at least one vanilla grade or check the lab sample kit option.'
      );
      return;
    }

    if (!company.trim() || !country.trim()) {
      setError(
        lang === 'id'
          ? 'Nama perusahaan dan negara tujuan wajib diisi.'
          : 'Company name and destination country are required.'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(
        lang === 'id'
          ? 'Masukkan alamat email bisnis yang valid.'
          : 'Please enter a valid business email address.'
      );
      return;
    }

    const refCode = `BV-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
    onClearItems();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FAFAF7] h-full border-l border-black/10 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/10 bg-[#F3F2ED]">
          <div>
            <h2
              id="quote-drawer-title"
              className="font-display text-2xl font-medium text-[#171614]"
            >
              {lang === 'id' ? 'Daftar Penawaran Ekspor' : 'Export Quote List'}
            </h2>
            <p className="text-xs text-[#5C5852] mt-0.5">
              {lang === 'id'
                ? 'Hitung estimasi FOB/CIF dan kirim permintaan proforma invoice.'
                : 'Calculate FOB/CIF estimates and request a proforma invoice.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup daftar penawaran' : 'Close quote drawer'}
            className="p-2 rounded-lg text-[#5C5852] hover:text-[#171614] hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {submittedRef ? (
            <div className="p-6 rounded-xl border border-[#1B4332]/25 bg-[#F3F2ED] space-y-3">
              <div className="flex items-center gap-2.5 text-[#1B4332]">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-sm">
                  {lang === 'id'
                    ? 'Permintaan Penawaran Diterima'
                    : 'Export Quote Request Received'}
                </span>
              </div>
              <p className="text-sm text-[#3B3833] leading-relaxed">
                {lang === 'id'
                  ? `Terima kasih, ${company}. Tim ekspor kami akan mengirimkan proforma invoice, COA lot terbaru, dan jadwal pengiriman ke ${email} dalam 1x24 jam kerja.`
                  : `Thank you, ${company}. Our export desk will send the proforma invoice, latest lot COA, and dispatch schedule to ${email} within 24 business hours.`}
              </p>
              <div className="pt-2 border-t border-black/10 flex items-center justify-between text-xs font-mono text-[#5C5852]">
                <span>{lang === 'id' ? 'Nomor Referensi' : 'Reference ID'}</span>
                <span className="text-[#171614] font-medium">{submittedRef}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setCompany('');
                  setEmail('');
                  setCountry('');
                  setNotes('');
                  onClose();
                }}
                className="w-full mt-2 py-2.5 px-4 rounded-lg bg-[#1B4332] text-white text-sm font-medium hover:bg-[#143326] transition-colors"
              >
                {lang === 'id' ? 'Selesai' : 'Done'}
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-black/10">
                <span className="text-xs font-medium text-[#5C5852]">
                  {lang === 'id' ? 'Skema Pengiriman' : 'Incoterm Basis'}
                </span>
                <div className="inline-flex p-1 rounded-lg bg-[#ECEAE2] border border-black/8">
                  <button
                    type="button"
                    onClick={() => onChangeIncoterm('FOB')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      incoterm === 'FOB'
                        ? 'bg-white text-[#171614] shadow-xs'
                        : 'text-[#5C5852] hover:text-[#171614]'
                    }`}
                  >
                    FOB ID
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIncoterm('CIF')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      incoterm === 'CIF'
                        ? 'bg-white text-[#171614] shadow-xs'
                        : 'text-[#5C5852] hover:text-[#171614]'
                    }`}
                  >
                    CIF Air
                  </button>
                </div>
              </div>

              {detailedItems.length === 0 ? (
                <div className="py-8 px-4 text-center border border-dashed border-black/15 rounded-xl bg-[#F3F2ED]/60">
                  <p className="text-sm text-[#3B3833]">
                    {lang === 'id'
                      ? 'Belum ada mutu vanila yang dipilih dari katalog.'
                      : 'No vanilla grades added from the catalog yet.'}
                  </p>
                  <p className="text-xs text-[#6B665E] mt-1">
                    {lang === 'id'
                      ? 'Tambahkan produk dari Katalog Mutu atau centang paket sampel di bawah.'
                      : 'Add products from the Grade Catalog or select the sample kit below.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {detailedItems.map(({ product, quantityKg, unitPrice, subtotal }) => (
                    <div
                      key={product.id}
                      className="p-4 rounded-xl border border-black/10 bg-white space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-xs font-mono text-[#6B665E]">
                            {product.sku} · MOQ {product.moqKg} kg
                          </span>
                          <h4 className="text-sm font-semibold text-[#171614]">
                            {product.name[lang]}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={lang === 'id' ? 'Hapus item' : 'Remove item'}
                          className="p-1.5 text-[#6B665E] hover:text-red-700 rounded-md transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-4 pt-2 border-t border-black/8">
                        <div className="inline-flex items-center border border-black/15 rounded-lg bg-[#FAFAF7]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQty(product.id, Math.max(product.moqKg, quantityKg - 5))
                            }
                            aria-label="Decrease quantity"
                            className="p-2 text-[#3B3833] hover:text-[#171614]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-mono tabular-nums text-[#171614]">
                            {quantityKg} kg
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, quantityKg + 5)}
                            aria-label="Increase quantity"
                            className="p-2 text-[#3B3833] hover:text-[#171614]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-mono text-[#6B665E] tabular-nums block">
                            ${unitPrice}/kg × {quantityKg}
                          </span>
                          <span className="text-sm font-mono font-semibold text-[#171614] tabular-nums">
                            USD ${subtotal.toLocaleString('en-US')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="p-4 rounded-xl bg-[#171614] text-[#FAFAF7] flex items-center justify-between">
                    <div>
                      <span className="text-xs text-white/70 block">
                        {lang === 'id'
                          ? `Total Estimasi (${incoterm}) · ${totalKg} kg`
                          : `Estimated Total (${incoterm}) · ${totalKg} kg`}
                      </span>
                      <span className="font-mono text-lg font-medium tabular-nums">
                        USD ${totalUsd.toLocaleString('en-US')}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-white/75">HS 0905.10</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-black/10">
                <label className="flex items-start gap-3 p-3.5 rounded-xl border border-black/10 bg-[#F3F2ED] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requestSampleKit}
                    onChange={(e) => setRequestSampleKit(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#1B4332]"
                  />
                  <span className="text-xs leading-relaxed text-[#3B3833]">
                    <strong className="text-[#171614] block">
                      {lang === 'id'
                        ? 'Sertakan Paket Sampel Evaluasi (500g Mix Grade)'
                        : 'Include Evaluation Sample Kit (500g Multi-Grade)'}
                    </strong>
                    {lang === 'id'
                      ? 'Berisi masing-masing 150g Planifolia Grade A, Tahitensis Grade A, dan Extraction Grade B via DHL Express.'
                      : 'Includes 150g each of Planifolia Grade A, Tahitensis Grade A, and Extraction Grade B via DHL Express.'}
                  </span>
                </label>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-[#3B3833] mb-1">
                      {lang === 'id' ? 'Nama Perusahaan / Pembeli *' : 'Company / Buyer Name *'}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={lang === 'id' ? 'Contoh: Alpine Patisserie GmbH' : 'e.g. Alpine Patisserie GmbH'}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-white text-[#171614] focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#3B3833] mb-1">
                        {lang === 'id' ? 'Email Bisnis *' : 'Business Email *'}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-white text-[#171614] focus:outline-none focus:border-[#1B4332]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#3B3833] mb-1">
                        {lang === 'id' ? 'Negara & Pelabuhan Tujuan *' : 'Destination Country / Port *'}
                      </label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder={lang === 'id' ? 'Jerman / Hamburg' : 'Germany / Hamburg'}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-black/15 bg-white text-[#171614] focus:outline-none focus:border-[#1B4332]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3B3833] mb-1">
                      {lang === 'id' ? 'Catatan Kadar Air / Kemasan' : 'Moisture or Packaging Notes'}
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === 'id'
                          ? 'Misal: butuh kemasan vakum 1 kg & SKA Form A...'
                          : 'e.g. 1 kg vacuum packs & Certificate of Origin Form A...'
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-black/15 bg-white text-[#171614] focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded-lg bg-[#1B4332] text-white text-sm font-medium hover:bg-[#143326] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  {lang === 'id'
                    ? 'Kirim Permintaan Proforma Invoice'
                    : 'Submit Proforma Invoice Request'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
