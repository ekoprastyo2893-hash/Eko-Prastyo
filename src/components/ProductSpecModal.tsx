import { useEffect } from 'react';
import { X, Plus, Check } from 'lucide-react';
import type { Incoterm, Language, VanillaProduct } from '../types';
import { SafeImage } from './SafeImage';

interface ProductSpecModalProps {
  product: VanillaProduct | null;
  lang: Language;
  incoterm: Incoterm;
  isAdded: boolean;
  onClose: () => void;
  onAddToQuote: (productId: string) => void;
}

export function ProductSpecModal({
  product,
  lang,
  incoterm,
  isAdded,
  onClose,
  onAddToQuote,
}: ProductSpecModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const unitPrice = incoterm === 'FOB' ? product.fobPriceUsd : product.cifPriceUsd;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#FAFAF7] border border-black/10 rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-black/10 bg-[#F3F2ED]">
          <div>
            <p className="text-xs font-mono text-[#5C5852] tracking-wide tabular-nums">
              {product.sku} · HS {product.hsCode} · {product.species}
            </p>
            <h3
              id="spec-modal-title"
              className="font-display text-2xl font-medium text-[#171614] mt-1"
            >
              {product.name[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup spesifikasi' : 'Close specification'}
            className="p-2 rounded-lg text-[#5C5852] hover:text-[#171614] hover:bg-black/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#1B4332]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {product.image && (
              <div className="md:col-span-5 aspect-[4/3] rounded-lg overflow-hidden border border-black/10 bg-[#ECEAE2]">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt ? product.imageAlt[lang] : product.name[lang]}
                  fallbackLabel={product.name[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className={product.image ? 'md:col-span-7 space-y-4' : 'md:col-span-12 space-y-4'}>
              <p className="text-sm leading-relaxed text-[#3B3833]">
                {product.aromaNotes[lang]}
              </p>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 pt-2 border-t border-black/10 text-sm">
                <div>
                  <dt className="text-xs text-[#6B665E]">
                    {lang === 'id' ? 'Asal Kebun' : 'Origin'}
                  </dt>
                  <dd className="font-medium text-[#171614] mt-0.5">{product.origin}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B665E]">
                    {lang === 'id' ? 'Panjang / Bentuk' : 'Length / Form'}
                  </dt>
                  <dd className="font-mono text-[#171614] tabular-nums mt-0.5">{product.podLength}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B665E]">
                    {lang === 'id' ? 'Kadar Air' : 'Moisture'}
                  </dt>
                  <dd className="font-mono text-[#171614] tabular-nums mt-0.5">{product.moisture}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B665E]">
                    {lang === 'id' ? 'Kadar Vanilin (HPLC)' : 'Vanillin (HPLC)'}
                  </dt>
                  <dd className="font-mono text-[#171614] tabular-nums mt-0.5">{product.vanillin}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B665E]">
                    {lang === 'id' ? 'Jumlah Per Kg' : 'Bean Count'}
                  </dt>
                  <dd className="font-mono text-[#171614] tabular-nums mt-0.5">{product.beansPerKg}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B665E]">
                    {lang === 'id' ? 'Minimum Order (MOQ)' : 'Minimum Order'}
                  </dt>
                  <dd className="font-mono text-[#171614] tabular-nums mt-0.5">{product.moqKg} kg</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="border-t border-black/10 pt-5">
            <h4 className="text-sm font-semibold text-[#171614] mb-3">
              {lang === 'id'
                ? 'Parameter Uji Laboratorium & Keamanan Pangan'
                : 'Laboratory Assay & Food Safety Limits'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#F3F2ED] border border-black/8">
                <span className="text-[#6B665E] block">
                  {lang === 'id' ? 'Metode Kadar Vanilin' : 'Vanillin Assay Method'}
                </span>
                <span className="font-mono text-[#171614] mt-1 block">
                  {product.labProfile.vanillinMethod}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F3F2ED] border border-black/8">
                <span className="text-[#6B665E] block">
                  {lang === 'id' ? 'Metode Kadar Air' : 'Moisture Method'}
                </span>
                <span className="font-mono text-[#171614] mt-1 block">
                  {product.labProfile.moistureMethod}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F3F2ED] border border-black/8">
                <span className="text-[#6B665E] block">Total Plate Count / Yeast & Mold</span>
                <span className="font-mono text-[#171614] tabular-nums mt-1 block">
                  {product.labProfile.totalPlateCount} · {product.labProfile.yeastMold}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-[#F3F2ED] border border-black/8">
                <span className="text-[#6B665E] block">
                  {lang === 'id' ? 'Salmonella & Masa Simpan' : 'Salmonella & Shelf Life'}
                </span>
                <span className="font-mono text-[#171614] mt-1 block">
                  {product.labProfile.salmonella} · {product.labProfile.shelfLife[lang]}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-black/10 pt-4 text-sm text-[#3B3833]">
            <span className="font-semibold text-[#171614]">
              {lang === 'id' ? 'Standar Kemasan Ekspor: ' : 'Export Packaging: '}
            </span>
            {product.packaging[lang]}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-t border-black/10 bg-[#F3F2ED]">
          <div>
            <span className="text-xs text-[#6B665E] block">
              {incoterm === 'FOB'
                ? lang === 'id'
                  ? 'Harga Indikatif FOB Surabaya/Jakarta'
                  : 'Indicative FOB Surabaya/Jakarta'
                : lang === 'id'
                  ? 'Harga Indikatif CIF Air Express'
                  : 'Indicative CIF Air Express'}
            </span>
            <span className="font-mono text-xl font-medium text-[#171614] tabular-nums">
              USD ${unitPrice} / kg
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAddToQuote(product.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-[#1B4332] text-white hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                {lang === 'id' ? 'Sudah di Daftar Penawaran' : 'Added to Quote List'}
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" aria-hidden="true" />
                {lang === 'id' ? 'Tambah ke Daftar Penawaran' : 'Add to Export Quote'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
