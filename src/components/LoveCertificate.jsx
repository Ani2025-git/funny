import React, { useRef, useState } from 'react';
import { Award, Download, Image as ImageIcon, Share2, Check } from 'lucide-react';
import { REGISTRY_CONFIG } from '../data/loveRegistryData';
import { downloadCertificateImage, downloadCertificatePdf } from '../utils/exportCertificate';

export function LoveCertificate() {
  const certRef = useRef(null);
  const [shareMsg, setShareMsg] = useState('');
  const [isExportingImg, setIsExportingImg] = useState(false);

  const handleShare = async () => {
    const shareText = `${REGISTRY_CONFIG.partnerA} ❤️ ${REGISTRY_CONFIG.partnerB} — Official Love Registry (${REGISTRY_CONFIG.registryId}) since ${REGISTRY_CONFIG.startDateDisplay}!`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Official Digital Love Registry',
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or unsupported fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setShareMsg('Registry link copied to clipboard!');
      window.setTimeout(() => setShareMsg(''), 3000);
    } catch {
      setShareMsg('Copy the URL from your address bar to share!');
      window.setTimeout(() => setShareMsg(''), 3000);
    }
  };

  const handleDownloadImage = async () => {
    setIsExportingImg(true);
    try {
      await downloadCertificateImage(certRef.current, REGISTRY_CONFIG.registryId);
    } finally {
      setIsExportingImg(false);
    }
  };

  return (
    <section id="certificate" className="space-y-5">
      <div className="text-center space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-roseGold">
          Verified Digital Record
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
          Official Digital Love Registry Certificate
        </h2>
      </div>

      <div
        ref={certRef}
        className="relative max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#16192e] via-[#0c0f1d] to-[#1a0d18] border-2 border-roseGold/60 p-4 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.75)]"
      >
        <div className="relative rounded-2xl border border-neonPink/35 p-5 sm:p-10 overflow-hidden">
          {/* Decorative corner glow */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-neonPink/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-roseGold/10 blur-3xl" />

          {/* Top Meta Row */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-roseGold border-b border-roseGold/20 pb-4">
            <span>REGISTRY ID: {REGISTRY_CONFIG.registryId}</span>
            <span>START DATE: {REGISTRY_CONFIG.startDateDisplay.toUpperCase()}</span>
          </div>

          {/* Center Emblem + Header */}
          <div className="relative z-10 text-center my-6 sm:my-8 space-y-3">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-roseGold/30 to-crimsonRose/30 border border-roseGold/60 text-roseGold">
              <Award size={28} />
            </div>

            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-neonPink">
              Official Love Registry Archive
            </p>

            <h3 className="font-serif text-2xl sm:text-4xl font-extrabold text-white tracking-wide">
              Certificate of Eternal Love
            </h3>

            <div className="pt-2">
              <p className="font-cursive text-3xl sm:text-5xl text-roseGold leading-tight">
                {REGISTRY_CONFIG.partnerA} <span className="text-neonPink">&amp;</span>{' '}
                {REGISTRY_CONFIG.partnerB}
              </p>
            </div>

            <p className="max-w-xl mx-auto font-cormorant italic text-base sm:text-xl text-slate-300 leading-relaxed pt-2">
              This certifies that on <strong>{REGISTRY_CONFIG.startDateDisplay}</strong>, two souls
              officially registered their bond under Registry ID{' '}
              <span className="font-mono text-sm text-roseGold">{REGISTRY_CONFIG.registryId}</span>—
              choosing love, loyalty, and endless adventures together.
            </p>
          </div>

          {/* Bottom Signatures + Holographic Seal */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 items-center gap-6 pt-6 border-t border-roseGold/20">
            <div className="text-center">
              <div className="font-cursive text-3xl text-roseGold">{REGISTRY_CONFIG.partnerA}</div>
              <div className="h-px bg-roseGold/40 w-44 mx-auto my-1.5" />
              <div className="text-xs font-semibold text-white">{REGISTRY_CONFIG.partnerA}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-400">Partner I</div>
            </div>

            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full border-2 border-roseGold/70 bg-obsidian/80 flex flex-col items-center justify-center text-center shadow-[0_0_25px_rgba(232,180,184,0.25)]">
                <span className="text-[9px] font-bold tracking-widest text-neonPink uppercase">
                  Verified
                </span>
                <span className="text-lg my-0.5 text-neonPink">♥</span>
                <span className="text-[9px] font-mono text-roseGold">
                  {REGISTRY_CONFIG.startDateShort}
                </span>
              </div>
            </div>

            <div className="text-center">
              <div className="font-cursive text-3xl text-roseGold">{REGISTRY_CONFIG.partnerB}</div>
              <div className="h-px bg-roseGold/40 w-44 mx-auto my-1.5" />
              <div className="text-xs font-semibold text-white">{REGISTRY_CONFIG.partnerB}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-400">Partner II</div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 no-print">
        <button
          type="button"
          onClick={() => downloadCertificatePdf(REGISTRY_CONFIG)}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-crimsonRose to-neonPink hover:brightness-110 text-white text-sm font-semibold shadow-lg transition"
        >
          <Download size={16} />
          <span>Download as PDF</span>
        </button>

        <button
          type="button"
          onClick={handleDownloadImage}
          disabled={isExportingImg}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-roseGold/15 hover:bg-roseGold/25 border border-roseGold/45 text-roseGold text-sm font-semibold transition disabled:opacity-60"
        >
          <ImageIcon size={16} />
          <span>{isExportingImg ? 'Rendering Image...' : 'Download as Image'}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-sm font-semibold transition"
        >
          <Share2 size={16} />
          <span>Share Link</span>
        </button>
      </div>

      {shareMsg && (
        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-300 font-medium">
          <Check size={14} />
          <span>{shareMsg}</span>
        </div>
      )}
    </section>
  );
}
