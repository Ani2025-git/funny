import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Upload,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from 'lucide-react';

// Resize image gently via canvas so base64 fits comfortably in localStorage
function compressImageToDataUrl(file, maxWidth = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function MemoryGallery({ photos, onAddPhoto, onDeletePhoto }) {
  const fileInputRef = useRef(null);
  const [caption, setCaption] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    for (const file of files) {
      try {
        const dataUrl = await compressImageToDataUrl(file);
        onAddPhoto({
          id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          src: dataUrl,
          caption: caption.trim() || 'Captured Moment ❤️',
          date: date || new Date().toISOString().slice(0, 10),
        });
      } catch {
        // Ignore unreadable image
      }
    }
    setCaption('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, photos.length]);

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <section id="gallery" className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-roseGold">
          Visual Scrapbook
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-1">
          Memory Photo Gallery
        </h2>
      </div>

      {/* Upload Box */}
      <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-roseGold mb-1.5">
              Photo Caption
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g., Sunset walk together..."
              className="w-full min-h-[44px] rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-roseGold mb-1.5">
              Memory Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-3.5 py-2 text-sm text-white focus:outline-none"
            />
          </div>
        </div>

        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
          }}
          className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition ${
            isDragging
              ? 'border-neonPink bg-neonPink/10'
              : 'border-roseGold/35 hover:border-neonPink bg-obsidian/55'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <Upload size={26} className="mx-auto text-neonPink mb-2" />
          <p className="text-sm font-medium text-white">
            Drag &amp; drop photos here, or <span className="text-roseGold underline">browse device</span>
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Saved automatically to your browser&apos;s local memory vault
          </p>
        </div>
      </div>

      {/* Masonry Gallery */}
      {photos.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center text-slate-400 space-y-2">
          <Camera size={32} className="mx-auto text-roseGold/60" />
          <p className="text-sm">
            No photos uploaded yet. Add your favorite snapshots above to start your masonry wall!
          </p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {photos.map((photo, idx) => (
            <figure
              key={photo.id}
              className="break-inside-avoid glass-card rounded-2xl overflow-hidden group relative"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="block w-full text-left focus:outline-none"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-auto object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              </button>

              <figcaption className="p-3.5 flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-white">{photo.caption}</p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-roseGold mt-0.5">
                    <Calendar size={11} />
                    <span>{photo.date}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onDeletePhoto(photo.id)}
                  aria-label="Delete photo"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-rose-400 transition shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Slider */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <X size={20} />
          </button>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <div
            className="max-w-4xl w-full text-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="max-h-[76vh] w-auto max-w-full mx-auto rounded-2xl border border-roseGold/35 shadow-2xl object-contain"
            />
            <div>
              <p className="font-serif text-xl text-white">{activePhoto.caption}</p>
              <p className="text-xs font-mono text-roseGold mt-0.5">
                {activePhoto.date} • {lightboxIdx + 1} / {photos.length}
              </p>
            </div>
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i + 1) % photos.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
