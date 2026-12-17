import React from 'react';
import { HeartHandshake, MessageSquareWarning, Gavel, Stamp } from 'lucide-react';

const PHASE_ICONS = [HeartHandshake, MessageSquareWarning, Gavel, Stamp];

export function ProceedingsTimeline({ timeline }) {
  return (
    <section className="timeline-section" aria-labelledby="timeline-heading">
      <div className="section-header">
        <span className="section-eyebrow">CHRONOLOGY OF THE FALLOUT</span>
        <h2 id="timeline-heading" className="section-title">
          Case Proceedings &amp; Dramatic Timeline
        </h2>
        <p className="section-lead">
          An official chronological record of how things went from &ldquo;besties&rdquo; to
          courtroom paperwork.
        </p>
      </div>

      <div className="timeline-track">
        {timeline.map((item, idx) => {
          const Icon = PHASE_ICONS[idx % PHASE_ICONS.length];
          const isFinal = idx === timeline.length - 1;
          return (
            <article
              key={item.title}
              className={`timeline-card ${isFinal ? 'timeline-card-final' : ''}`}
              style={{ animationDelay: `${0.12 + idx * 0.14}s` }}
            >
              <div className="timeline-marker">
                <div className="marker-circle">
                  <Icon size={18} />
                </div>
                {idx < timeline.length - 1 && <div className="marker-line" />}
              </div>

              <div className="timeline-content">
                <div className="timeline-meta-row">
                  <span className="phase-tag">{item.phase}</span>
                  <span className="date-tag">{item.dateLabel}</span>
                  <span className={`status-tag ${isFinal ? 'is-final' : ''}`}>
                    {item.status}
                  </span>
                </div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-summary">{item.summary}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
