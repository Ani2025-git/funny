import React, { useRef, useState } from 'react';
import { UploadCloud, Trash2 } from 'lucide-react';

export function EvidenceUploadCard({ evidenceUrl, onUpload, onClear }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        onUpload(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="rounded-2xl bg-courtCard border border-goldGlow/30 p-5 sm:p-6 shadow-xl no-print">
      <h2 className="font-serif text-xl font-bold text-goldBright flex items-center gap-2 mb-1">
        <UploadCloud size={18} />
        <span>Evidence Upload (Optional)</span>
      </h2>
      <p className="text-xs text-slate-400 mb-4">
        Upload a funny chat screenshot to attach directly to the official certificate docket:
      </p>

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
        className={`rounded-xl border-2 border-dashed p-5 text-center cursor-pointer transition ${
          isDragging
            ? 'border-goldBright bg-goldGlow/10'
            : 'border-slate-700 hover:border-goldGlow/60 bg-abyss/60'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <UploadCloud size={26} className="mx-auto text-goldBright mb-2" />
        <p className="text-xs sm:text-sm text-slate-200 font-medium">
          Drag &amp; drop screenshot here, or <span className="text-goldBright underline">browse</span>
        </p>
        <p className="text-[11px] text-slate-500 mt-1">
          Displayed as &ldquo;Exhibit A: Undeniable Proof of Audacity.&rdquo;
        </p>
      </div>

      {evidenceUrl && (
        <div className="mt-3 flex items-center justify-between text-xs text-emerald-300">
          <span>Exhibit A attached to certificate docket.</span>
          <button
            type="button"
            onClick={() => {
              onClear();
              if (inputRef.current) inputRef.current.value = '';
            }}
            className="inline-flex items-center gap-1 text-rose-400 hover:underline"
          >
            <Trash2 size={13} />
            <span>Remove</span>
          </button>
        </div>
      )}
    </section>
  );
}
