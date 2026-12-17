import React from 'react';
import { Download, Printer, RotateCcw } from 'lucide-react';
import { PROJECT_INFO } from '../data/storyData';
import { OfficialSeal } from './OfficialSeal';
import { generateCertificatePdf } from '../utils/generateCertificatePdf';

export function CertificateView({ onReplay, customBanner }) {
  const handleDownloadPdf = () => {
    generateCertificatePdf(PROJECT_INFO);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="certificate-container">
      <div className="cert-card-luxury">
        <div className="cert-inner-frame">
          <div className="cert-top-meta">
            <span>DOC ID: {PROJECT_INFO.documentId}</span>
            <span>DATE: {PROJECT_INFO.date.toUpperCase()}</span>
          </div>

          <h3 className="cert-luxury-title">{PROJECT_INFO.documentTitle}</h3>
          <p className="cert-luxury-sub">
            {customBanner ||
              `${PROJECT_INFO.websiteName} — ${PROJECT_INFO.subtitle}`}
          </p>

          <div className="cert-parties-row">
            <div className="cert-party-box">
              <span>PARTY A (FIRST PARTY)</span>
              <strong>{PROJECT_INFO.partyA}</strong>
            </div>

            <div className="cert-vs-pill">AND</div>

            <div className="cert-party-box">
              <span>PARTY B (SECOND PARTY)</span>
              <strong>{PROJECT_INFO.partyB}</strong>
            </div>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.08rem',
              lineHeight: 1.6,
              color: '#e8dde2',
              maxWidth: 680,
              margin: '0 auto',
            }}
          >
            Witnessed by <strong>{PROJECT_INFO.witness1}</strong> and{' '}
            <strong>{PROJECT_INFO.witness2}</strong> on <strong>{PROJECT_INFO.date}</strong> under
            Document ID <strong>{PROJECT_INFO.documentId}</strong>. All excessive drama, inside jokes,
            and suspiciously late replies are officially entered into the permanent hall of memories.
          </p>

          <div className="cert-signatures-seal">
            <div className="cert-sig-grid">
              <div className="cert-sig-item">
                <div className="sig-hand">{PROJECT_INFO.partyA}</div>
                <div className="sig-line" />
                <div className="sig-who">{PROJECT_INFO.partyA}</div>
                <div className="sig-role">Party A</div>
              </div>

              <div className="cert-sig-item">
                <div className="sig-hand">{PROJECT_INFO.partyB}</div>
                <div className="sig-line" />
                <div className="sig-who">{PROJECT_INFO.partyB}</div>
                <div className="sig-role">Party B</div>
              </div>

              <div className="cert-sig-item">
                <div className="sig-hand">{PROJECT_INFO.witness1}</div>
                <div className="sig-line" />
                <div className="sig-who">{PROJECT_INFO.witness1}</div>
                <div className="sig-role">Witness 1</div>
              </div>

              <div className="cert-sig-item">
                <div className="sig-hand">{PROJECT_INFO.witness2}</div>
                <div className="sig-line" />
                <div className="sig-who">{PROJECT_INFO.witness2}</div>
                <div className="sig-role">Witness 2</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <OfficialSeal
                text={PROJECT_INFO.sealText}
                docId={PROJECT_INFO.documentId}
                animate={true}
              />
            </div>
          </div>

          <div className="cert-disclaimer-box" role="note">
            {PROJECT_INFO.disclaimer}
          </div>
        </div>
      </div>

      <div className="cert-actions-row no-print">
        <button type="button" className="btn-drama-gold" onClick={handleDownloadPdf}>
          <Download size={17} />
          <span>Download PDF</span>
        </button>

        <button type="button" className="btn-drama-ghost" onClick={handlePrint}>
          <Printer size={17} />
          <span>Print Certificate</span>
        </button>

        <button type="button" className="btn-drama-primary" onClick={onReplay}>
          <RotateCcw size={17} />
          <span>Replay Experience</span>
        </button>
      </div>
    </div>
  );
}
