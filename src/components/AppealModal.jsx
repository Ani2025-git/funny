import React, { useEffect } from 'react';
import { Gavel, X, Ban } from 'lucide-react';

export function AppealModal({ isOpen, onClose, data }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appeal-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-x"
          onClick={onClose}
          aria-label="Close popup"
        >
          <X size={18} />
        </button>

        <div className="modal-stamp-badge">
          <Ban size={14} />
          <span>MOTION DENIED</span>
        </div>

        <div className="modal-gavel-icon">
          <Gavel size={34} />
        </div>

        <h3 id="appeal-modal-title" className="modal-title">
          {data.appealPopupTitle}
        </h3>

        <p className="modal-message">{data.appealPopupMessage}</p>

        <div className="modal-footnote">
          <strong>Docket Note ({data.documentId}):</strong> Our judges are currently on an
          indefinite chai break. Please direct all emotional grievances to a diary.
        </div>

        <button type="button" className="btn-modal-accept" onClick={onClose}>
          Accept My Fate &amp; Return
        </button>
      </div>
    </div>
  );
}
