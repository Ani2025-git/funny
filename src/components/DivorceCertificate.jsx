import React from 'react';
import { ShieldAlert, FileCheck2 } from 'lucide-react';
import { OfficialSeal } from './OfficialSeal';
import { BrokenHeart } from './BrokenHeart';

export function DivorceCertificate({ data }) {
  return (
    <section className="certificate-section" aria-labelledby="cert-title">
      <div className="section-header">
        <span className="section-eyebrow">CERTIFIED DECREE OF DISSOLUTION</span>
        <h2 id="cert-title" className="section-title">
          The Official Legal Document
        </h2>
      </div>

      <div className="certificate-paper">
        {/* Ornate double frame inside paper */}
        <div className="paper-border-outer">
          <div className="paper-border-inner">
            {/* Corner ornaments */}
            <span className="corner-ornament top-left" aria-hidden="true" />
            <span className="corner-ornament top-right" aria-hidden="true" />
            <span className="corner-ornament bottom-left" aria-hidden="true" />
            <span className="corner-ornament bottom-right" aria-hidden="true" />

            {/* Top Header */}
            <div className="cert-header">
              <div className="cert-meta-bar">
                <div className="cert-meta-item">
                  <span className="meta-key">DOCUMENT ID</span>
                  <span className="meta-val">{data.documentId}</span>
                </div>
                <div className="cert-emblem-mini" aria-hidden="true">
                  <BrokenHeart split={true} size={46} />
                </div>
                <div className="cert-meta-item align-right">
                  <span className="meta-key">DATE OF DECREE</span>
                  <span className="meta-val">{data.date}</span>
                </div>
              </div>

              <p className="cert-court">{data.courtName}</p>
              <h3 className="cert-main-title">{data.documentTitle}</h3>
              <p className="cert-jurisdiction">{data.jurisdiction}</p>
              <div className="cert-divider-line" />
            </div>

            {/* Parties Banner */}
            <div className="parties-grid">
              <div className="party-box">
                <span className="party-label">{data.partyA.role}</span>
                <h4 className="party-name">{data.partyA.name}</h4>
                <span className="party-sub">{data.partyA.title}</span>
              </div>

              <div className="parties-center-divider">
                <span className="and-badge">AND</span>
              </div>

              <div className="party-box">
                <span className="party-label">{data.partyB.role}</span>
                <h4 className="party-name">{data.partyB.name}</h4>
                <span className="party-sub">{data.partyB.title}</span>
              </div>
            </div>

            {/* Formal Preamble */}
            <p className="cert-preamble">
              LET IT BE KNOWN TO ALL MUTUAL FRIENDS, GROUP CHATS, AND SOCIAL CIRCLES THAT on this{' '}
              <strong>{data.date}</strong>, under Document ID <strong>{data.documentId}</strong>,
              the friendship formerly existing between <strong>{data.partyA.name}</strong> and{' '}
              <strong>{data.partyB.name}</strong> is hereby formally, dramatically, and humorously
              dissolved in accordance with the following bindingly non-binding articles:
            </p>

            {/* Legal Clauses */}
            <div className="clauses-list">
              {data.clauses.map((clause) => (
                <div key={clause.article} className="clause-item">
                  <h5 className="clause-heading">{clause.article}</h5>
                  <p className="clause-body">{clause.text}</p>
                </div>
              ))}
            </div>

            {/* Signatures & Official Seal Row */}
            <div className="cert-bottom-grid">
              <div className="signatures-area">
                <div className="sig-section-heading">
                  <FileCheck2 size={15} />
                  <span>EXECUTED SIGNATURES &amp; ATTESTATION</span>
                </div>

                <div className="signatures-grid">
                  {/* Party A Signature */}
                  <div className="signature-block">
                    <div className="sig-script">{data.partyA.signature}</div>
                    <div className="sig-rule" />
                    <div className="sig-name">{data.partyA.name}</div>
                    <div className="sig-role">{data.partyA.role}</div>
                  </div>

                  {/* Party B Signature */}
                  <div className="signature-block">
                    <div className="sig-script">{data.partyB.signature}</div>
                    <div className="sig-rule" />
                    <div className="sig-name">{data.partyB.name}</div>
                    <div className="sig-role">{data.partyB.role}</div>
                  </div>

                  {/* Witness 1 */}
                  <div className="signature-block">
                    <div className="sig-script">{data.witnesses[0].signature}</div>
                    <div className="sig-rule" />
                    <div className="sig-name">{data.witnesses[0].name}</div>
                    <div className="sig-role">
                      Witness 1 • {data.witnesses[0].title}
                    </div>
                  </div>

                  {/* Witness 2 */}
                  <div className="signature-block">
                    <div className="sig-script">{data.witnesses[1].signature}</div>
                    <div className="sig-rule" />
                    <div className="sig-name">{data.witnesses[1].name}</div>
                    <div className="sig-role">
                      Witness 2 • {data.witnesses[1].title}
                    </div>
                  </div>
                </div>
              </div>

              <div className="seal-column">
                <OfficialSeal text={data.sealText} docId={data.documentId} animate={true} />
              </div>
            </div>

            {/* Paper Footer Disclaimer */}
            <div className="cert-paper-disclaimer">
              <ShieldAlert size={15} />
              <span>{data.disclaimer}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
