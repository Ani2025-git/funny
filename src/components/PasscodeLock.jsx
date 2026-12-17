import React, { useState } from 'react';
import { Lock, Heart, KeyRound, Delete } from 'lucide-react';
import { REGISTRY_CONFIG } from '../data/loveRegistryData';

export function PasscodeLock({ onUnlock }) {
  const [code, setCode] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const submitCode = (candidate) => {
    if (candidate === REGISTRY_CONFIG.passcode) {
      setErrorMsg('');
      onUnlock();
      return;
    }
    setErrorMsg('Not quite! Check the hint and try our special date.');
    setErrorShake(false);
    window.setTimeout(() => setErrorShake(true), 10);
    window.setTimeout(() => setErrorShake(false), 450);
  };

  const handleDigit = (digit) => {
    if (code.length >= 8) return;
    const next = code + digit;
    setCode(next);
    setErrorMsg('');
    if (next.length === 8) {
      window.setTimeout(() => submitCode(next), 120);
    }
  };

  const handleBackspace = () => {
    setCode((prev) => prev.slice(0, -1));
    setErrorMsg('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    submitCode(code);
  };

  const formattedDots = Array.from({ length: 8 }, (_, idx) => code[idx] || '');

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 sm:p-6 z-10">
      <div
        className={`w-full max-w-md glass-card-glow rounded-3xl p-6 sm:p-9 text-center animate-fade-up ${
          errorShake ? 'animate-error-shake' : ''
        }`}
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-crimsonRose/30 to-roseGold/20 border border-roseGold/40 text-neonPink mb-5">
          <Lock size={28} />
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-roseGold">
          Private Love Registry
        </p>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
          {REGISTRY_CONFIG.partnerA} <span className="text-neonPink">❤️</span>{' '}
          {REGISTRY_CONFIG.partnerB}
        </h1>

        <p className="mt-2 text-xs sm:text-sm text-slate-300">
          Enter our 8-digit special date passcode (DDMMYYYY) to unlock our memories.
        </p>

        <div className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-roseGold/10 border border-roseGold/30 text-xs text-roseGold font-medium">
          <KeyRound size={13} />
          <span>{REGISTRY_CONFIG.passcodeHint}</span>
        </div>

        {/* Visual 8-slot passcode indicator */}
        <form onSubmit={handleFormSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
            {formattedDots.map((char, idx) => (
              <div
                key={idx}
                className={`h-11 sm:h-12 rounded-xl flex items-center justify-center font-mono text-base sm:text-lg font-bold border transition ${
                  char
                    ? 'bg-neonPink/15 border-neonPink text-white shadow-[0_0_14px_rgba(251,113,133,0.25)]'
                    : 'bg-obsidian/70 border-slate-700 text-slate-600'
                }`}
              >
                {char ? '•' : ''}
              </div>
            ))}
          </div>

          <input
            type="password"
            inputMode="numeric"
            maxLength={8}
            value={code}
            onChange={(e) => {
              const cleaned = e.target.value.replace(/\D/g, '').slice(0, 8);
              setCode(cleaned);
              setErrorMsg('');
              if (cleaned.length === 8) {
                window.setTimeout(() => submitCode(cleaned), 120);
              }
            }}
            placeholder="Type 8-digit date or tap keypad..."
            aria-label="Enter 8-digit passcode"
            className="w-full min-h-[44px] rounded-xl bg-obsidian/80 border border-slate-700 focus:border-neonPink px-4 py-2.5 text-center text-sm text-white placeholder-slate-500 focus:outline-none tracking-widest"
          />

          {errorMsg && <p className="text-xs text-rose-400 font-medium">{errorMsg}</p>}

          {/* Touch-friendly keypad */}
          <div className="grid grid-cols-3 gap-2.5 max-w-[270px] mx-auto">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => handleDigit(d)}
                className="min-h-[46px] rounded-xl bg-white/5 hover:bg-neonPink/20 border border-white/10 hover:border-neonPink/50 text-white font-semibold text-base transition active:scale-95"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setCode('');
                setErrorMsg('');
              }}
              className="min-h-[46px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-300 transition"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="min-h-[46px] rounded-xl bg-white/5 hover:bg-neonPink/20 border border-white/10 hover:border-neonPink/50 text-white font-semibold text-base transition active:scale-95"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              aria-label="Delete digit"
              className="min-h-[46px] rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 transition"
            >
              <Delete size={18} />
            </button>
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-crimsonRose via-rose-600 to-neonPink hover:brightness-110 text-white font-semibold text-sm tracking-wide shadow-[0_10px_30px_rgba(244,63,94,0.35)] transition"
          >
            <Heart size={16} className="fill-current" />
            <span>Unlock Our Love Registry</span>
          </button>
        </form>
      </div>
    </div>
  );
}
