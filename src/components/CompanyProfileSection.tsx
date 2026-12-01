import { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Globe2, ShieldCheck } from 'lucide-react';
import type { Language } from '../types';
import {
  CLIENT_TESTIMONIALS,
  COMPANY_MILESTONES,
  CORPORATE_LEGAL_FACTS,
  EXPORT_CORRIDORS,
  LEADERSHIP_TEAM,
} from '../data/vanillaData';

interface CompanyProfileSectionProps {
  lang: Language;
  onOpenFactSheet: () => void;
}

type ProfileTab = 'vision' | 'mission' | 'governance';
type ShowcaseTab = 'milestones' | 'footprint' | 'leadership';

export function CompanyProfileSection({
  lang,
  onOpenFactSheet,
}: CompanyProfileSectionProps) {
  const [profileTab, setProfileTab] = useState<ProfileTab>('vision');
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>('milestones');

  return (
    <section id="profil" className="py-20 lg:py-28 border-t border-black/10 bg-[#FAFAF7]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-14">
        {/* Header + Corporate Overview Bento */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left Bento Block: Corporate Identity */}
          <div className="lg:col-span-7 p-8 lg:p-10 rounded-xl border border-black/10 bg-white flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#5C5852] tracking-wide">
                {lang === 'id'
                  ? '01. Profil Perusahaan · PT Bumi Pesona Bersama'
                  : '01. Corporate Profile · PT Bumi Pesona Bersama'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#171614] text-balance">
                {lang === 'id'
                  ? 'Membangun Standar Baru Ekspor Vanila Indonesia yang Transparan & Berkeadilan'
                  : 'Setting a Transparent, Farmer-First Standard for Indonesian Vanilla Export'}
              </h2>
              <p className="text-base text-[#3B3833] leading-relaxed">
                {lang === 'id'
                  ? 'Berdiri sejak 2019 di Surabaya dan Bali, Bumi Vanila hadir untuk menjembatani kesenjangan antara kualitas luar biasa kebun vanila Nusantara dengan standar ketat industri pangan dan parfum internasional—tanpa melalui rantai perantara berlapis.'
                  : 'Founded in 2019 across Surabaya and Bali, Bumi Vanila bridges the gap between extraordinary Indonesian highland vanilla harvests and the strict technical requirements of global food and fragrance houses—without multi-layer broker markups.'}
              </p>
            </div>

            <div className="pt-6 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#5C5852] space-y-0.5">
                <span className="font-semibold text-[#171614] block">
                  {CORPORATE_LEGAL_FACTS.legalName}
                </span>
                <span className="font-mono">
                  Surabaya HQ · 14 {lang === 'id' ? 'Negara Tujuan' : 'Export Countries'} · 99.4%{' '}
                  {lang === 'id' ? 'Lolos Karantina' : 'Clearance Rate'}
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenFactSheet}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-black/15 bg-[#FAFAF7] text-xs font-medium text-[#171614] hover:bg-[#ECEAE2] transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                {lang === 'id' ? 'Ringkasan Legal & Profil' : 'Company Fact Sheet'}
              </button>
            </div>
          </div>

          {/* Right Bento Block: Vision, Mission & Governance Switcher */}
          <div className="lg:col-span-5 p-8 rounded-xl border border-black/10 bg-[#F3F2ED] flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div
                role="tablist"
                aria-label={lang === 'id' ? 'Pilar perusahaan' : 'Company pillars'}
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#E6E3DA] border border-black/8"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={profileTab === 'vision'}
                  onClick={() => setProfileTab('vision')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    profileTab === 'vision'
                      ? 'bg-white text-[#171614] shadow-xs'
                      : 'text-[#5C5852] hover:text-[#171614]'
                  }`}
                >
                  {lang === 'id' ? 'Visi 2030' : '2030 Vision'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={profileTab === 'mission'}
                  onClick={() => setProfileTab('mission')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    profileTab === 'mission'
                      ? 'bg-white text-[#171614] shadow-xs'
                      : 'text-[#5C5852] hover:text-[#171614]'
                  }`}
                >
                  {lang === 'id' ? 'Misi Kami' : 'Mission'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={profileTab === 'governance'}
                  onClick={() => setProfileTab('governance')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    profileTab === 'governance'
                      ? 'bg-white text-[#171614] shadow-xs'
                      : 'text-[#5C5852] hover:text-[#171614]'
                  }`}
                >
                  {lang === 'id' ? 'Kepatuhan' : 'Compliance'}
                </button>
              </div>

              {profileTab === 'vision' && (
                <div className="space-y-3">
                  <h3 className="font-display text-2xl font-medium text-[#171614]">
                    {lang === 'id'
                      ? 'Menjadikan Vanila Indonesia Tolok Ukur Mutu Dunia'
                      : 'Making Indonesian Vanilla the Global Benchmark for Origin Quality'}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3B3833]">
                    {lang === 'id'
                      ? 'Kami menargetkan kemitraan dengan 1.000 petani kecil pada 2030 melalui stasiun curing bersama di tiap kabupaten penghasil, sehingga nilai tambah pascapanen tetap tinggal di desa.'
                      : 'By 2030 we aim to partner with 1,000 smallholder farmers through decentralized village curing stations, keeping post-harvest value creation inside farming communities.'}
                  </p>
                </div>
              )}

              {profileTab === 'mission' && (
                <ul className="space-y-3 text-sm text-[#3B3833]">
                  <li className="pb-2.5 border-b border-black/8">
                    <span className="font-semibold text-[#171614] block">
                      {lang === 'id' ? '01. Harga Panen Transparan' : '01. Transparent Farmgate Contracts'}
                    </span>
                    {lang === 'id'
                      ? 'Pembelian langsung dari koperasi dengan insentif mutu kadar vanilin.'
                      : 'Direct cooperative purchasing with quality bonuses tied to vanillin yield.'}
                  </li>
                  <li className="pb-2.5 border-b border-black/8">
                    <span className="font-semibold text-[#171614] block">
                      {lang === 'id' ? '02. Konsistensi Curing Terukur' : '02. Measurable Curing Discipline'}
                    </span>
                    {lang === 'id'
                      ? 'Pengeringan alami 115 hari dan pengujian laboratorium HPLC tiap lot.'
                      : '115-day slow sun-curing backed by independent HPLC testing per lot.'}
                  </li>
                  <li>
                    <span className="font-semibold text-[#171614] block">
                      {lang === 'id' ? '03. Keandalan Logistik Global' : '03. Global Dispatch Reliability'}
                    </span>
                    {lang === 'id'
                      ? 'Kepatuhan penuh karantina, SKA, dan pengiriman tepat waktu ke 14 negara.'
                      : 'Complete phytosanitary, COO, and on-time freight across 14 markets.'}
                  </li>
                </ul>
              )}

              {profileTab === 'governance' && (
                <div className="space-y-3 text-sm text-[#3B3833]">
                  <div className="flex items-start gap-3 pb-2.5 border-b border-black/8">
                    <ShieldCheck className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-semibold text-[#171614] block">
                        {lang === 'id' ? 'Legalitas Eksportir Terdaftar' : 'Licensed Indonesian Exporter'}
                      </span>
                      <span className="text-xs text-[#5C5852]">
                        {CORPORATE_LEGAL_FACTS.exportLicenses}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe2 className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <span className="font-semibold text-[#171614] block">
                        {lang === 'id' ? 'Standar Uji Pangan ISO 5565-2' : 'ISO 5565-2 Assay Alignment'}
                      </span>
                      <span className="text-xs text-[#5C5852]">
                        {lang === 'id'
                          ? 'Bebas residu pestisida sintetis, aflatoksin, dan kontaminasi Salmonella.'
                          : 'Verified free from synthetic pesticide residues, aflatoxins, and Salmonella.'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-black/10 grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[#6B665E] block">
                  {lang === 'id' ? 'Kenaikan Margin Petani' : 'Farmer Net Margin Lift'}
                </span>
                <span className="font-mono text-base font-semibold text-[#1B4332] tabular-nums mt-0.5 block">
                  +42%
                </span>
              </div>
              <div>
                <span className="text-[#6B665E] block">
                  {lang === 'id' ? 'Retensi Pembeli B2B' : 'B2B Buyer Retention'}
                </span>
                <span className="font-mono text-base font-semibold text-[#171614] tabular-nums mt-0.5 block">
                  94.5%
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interactive Corporate Showcase: Milestones | Global Export Footprint | Leadership */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/10">
            <h3 className="font-display text-2xl font-medium text-[#171614]">
              {showcaseTab === 'milestones' &&
                (lang === 'id' ? 'Perjalanan & Tonggak Pertumbuhan' : 'Corporate Milestones (2019–2026)')}
              {showcaseTab === 'footprint' &&
                (lang === 'id' ? 'Koridor Ekspor Global (14 Negara)' : 'Global Export Corridors (14 Countries)')}
              {showcaseTab === 'leadership' &&
                (lang === 'id' ? 'Tim Manajemen & Ahli Agronomi' : 'Leadership & Agronomy Team')}
            </h3>

            <div
              role="tablist"
              aria-label={lang === 'id' ? 'Detail profil perusahaan' : 'Corporate profile details'}
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAE8E0] border border-black/8"
            >
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === 'milestones'}
                onClick={() => setShowcaseTab('milestones')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  showcaseTab === 'milestones'
                    ? 'bg-white text-[#171614] shadow-xs'
                    : 'text-[#5C5852] hover:text-[#171614]'
                }`}
              >
                {lang === 'id' ? 'Linimasa' : 'Milestones'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === 'footprint'}
                onClick={() => setShowcaseTab('footprint')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  showcaseTab === 'footprint'
                    ? 'bg-white text-[#171614] shadow-xs'
                    : 'text-[#5C5852] hover:text-[#171614]'
                }`}
              >
                {lang === 'id' ? 'Pasar Ekspor' : 'Export Reach'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === 'leadership'}
                onClick={() => setShowcaseTab('leadership')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  showcaseTab === 'leadership'
                    ? 'bg-white text-[#171614] shadow-xs'
                    : 'text-[#5C5852] hover:text-[#171614]'
                }`}
              >
                {lang === 'id' ? 'Tim Pimpinan' : 'Leadership'}
              </button>
            </div>
          </div>

          {showcaseTab === 'milestones' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COMPANY_MILESTONES.map((item) => (
                <div
                  key={item.year}
                  className="p-6 rounded-xl border border-black/10 bg-white flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <span className="font-mono text-sm font-semibold text-[#1B4332] tabular-nums block">
                      {item.year}
                    </span>
                    <h4 className="font-display text-lg font-medium text-[#171614]">
                      {item.title[lang]}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#5C5852]">
                      {item.description[lang]}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-black/8 text-xs font-mono text-[#171614] tabular-nums">
                    {item.metric[lang]}
                  </p>
                </div>
              ))}
            </div>
          )}

          {showcaseTab === 'footprint' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {EXPORT_CORRIDORS.map((corridor) => (
                <div
                  key={corridor.id}
                  className="p-6 rounded-xl border border-black/10 bg-white flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-medium text-[#171614]">
                        {corridor.region[lang]}
                      </h4>
                      <span className="font-mono text-sm font-semibold text-[#1B4332] tabular-nums">
                        {corridor.sharePercent}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-[#5C5852]">{corridor.ports}</p>
                    <p className="text-xs leading-relaxed text-[#3B3833] pt-1">
                      {corridor.clients[lang]}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-black/8 text-xs font-mono text-[#5C5852] tabular-nums">
                    {corridor.leadTime[lang]}
                  </p>
                </div>
              ))}
            </div>
          )}

          {showcaseTab === 'leadership' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LEADERSHIP_TEAM.map((member) => (
                <div
                  key={member.id}
                  className="p-6 rounded-xl border border-black/10 bg-white flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        aria-hidden="true"
                        className="w-11 h-11 rounded-lg bg-[#1B4332] text-white font-display text-base font-medium flex items-center justify-center shrink-0"
                      >
                        {member.initials}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#171614]">{member.name}</h4>
                        <p className="text-xs text-[#5C5852]">{member.role[lang]}</p>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[#3B3833]">{member.bio[lang]}</p>
                  </div>
                  <p className="pt-3 border-t border-black/8 text-xs font-mono text-[#1B4332]">
                    {member.focus[lang]}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Client Proof: Attributable International Buyer Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          {CLIENT_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="p-6 lg:p-8 rounded-xl border border-black/10 bg-[#F3F2ED] flex flex-col justify-between space-y-5"
            >
              <p className="font-display text-lg leading-snug text-[#171614]">
                {item.quote[lang]}
              </p>
              <footer className="pt-4 border-t border-black/10 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <div>
                  <span className="font-semibold text-[#171614]">{item.author}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#5C5852]">
                    {item.role[lang]}, {item.company}
                  </span>
                </div>
                <span className="font-mono text-[#1B4332] font-medium tabular-nums">
                  {item.outcome[lang]}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
