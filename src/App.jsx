import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CASE_DETAILS,
  DEFAULT_ASSETS_TERMS,
  DEFAULT_GROUNDS,
  TREAT_COMPENSATION_ITEMS,
} from './data/courtData';
import { playCourtChime, playGavelSlam, playSignClick } from './utils/courtAudio';
import { BreakingNewsTicker } from './components/BreakingNewsTicker';
import { OpeningCurtainModal } from './components/OpeningCurtainModal';
import { DramaMeter } from './components/DramaMeter';
import { OfficialCertificate } from './components/OfficialCertificate';
import { TreatCalculator } from './components/TreatCalculator';
import { GroundsAndAssetsPanel } from './components/GroundsAndAssetsPanel';
import { WitnessVerdictsPanel } from './components/WitnessVerdictsPanel';
import { EvidenceUploadCard } from './components/EvidenceUploadCard';
import { CourtActionsBar } from './components/CourtActionsBar';
import { ReconcileModal } from './components/ReconcileModal';
import { FriendshipEpilogue } from './components/FriendshipEpilogue';

export default function App() {
  const [isIntroOpen, setIsIntroOpen] = useState(true);
  const [groundsOptions, setGroundsOptions] = useState(DEFAULT_GROUNDS);
  const [selectedGrounds, setSelectedGrounds] = useState(DEFAULT_GROUNDS.slice(0, 2));
  const [selectedAssets, setSelectedAssets] = useState(DEFAULT_ASSETS_TERMS);

  const [selectedTreats, setSelectedTreats] = useState(() =>
    TREAT_COMPENSATION_ITEMS.reduce((acc, item) => {
      acc[item.id] = !!item.defaultChecked;
      return acc;
    }, {})
  );
  const [apologyWaived, setApologyWaived] = useState(false);

  const [witnessVerdicts, setWitnessVerdicts] = useState({
    witness1: 'Need Treat to Decide',
    witness2: 'Guilty',
  });

  const [evidenceUrl, setEvidenceUrl] = useState('');

  const [signatures, setSignatures] = useState({
    partyA: null,
    partyB: null,
    witness1: null,
    witness2: null,
  });

  const [isStamped, setIsStamped] = useState(false);
  const [stampKey, setStampKey] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [showEpilogue, setShowEpilogue] = useState(false);
  const [isReconcileOpen, setIsReconcileOpen] = useState(false);
  const [isReconciled, setIsReconciled] = useState(false);
  const epilogueTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (epilogueTimerRef.current) clearTimeout(epilogueTimerRef.current);
    };
  }, []);

  const totalSettlementOwed = TREAT_COMPENSATION_ITEMS.reduce((sum, item) => {
    if (!selectedTreats[item.id]) return sum;
    if (item.waivable && apologyWaived) return sum;
    return sum + item.amount;
  }, 0);

  const handleEnterCourt = () => {
    playCourtChime();
    setIsIntroOpen(false);
  };

  const handleToggleGround = (reason) => {
    setSelectedGrounds((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  };

  const handleAddCustomGround = (customReason) => {
    if (!groundsOptions.includes(customReason)) {
      setGroundsOptions((prev) => [...prev, customReason]);
    }
    if (!selectedGrounds.includes(customReason)) {
      setSelectedGrounds((prev) => [...prev, customReason]);
    }
  };

  const handleToggleAsset = (term) => {
    setSelectedAssets((prev) =>
      prev.includes(term) ? prev.filter((t) => t !== term) : [...prev, term]
    );
  };

  const handleToggleTreat = (id) => {
    setSelectedTreats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectWitnessVerdict = (witnessKey, verdict) => {
    setWitnessVerdicts((prev) => ({ ...prev, [witnessKey]: verdict }));
  };

  const handleSign = (key) => {
    playSignClick();
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setSignatures((prev) => ({ ...prev, [key]: timestamp }));
  };

  const handleClearSignature = (key) => {
    setSignatures((prev) => ({ ...prev, [key]: null }));
  };

  const handleAutoSignAll = () => {
    playSignClick();
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setSignatures({
      partyA: timestamp,
      partyB: timestamp,
      witness1: timestamp,
      witness2: timestamp,
    });
  };

  const fireDramaConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 78,
      origin: { y: 0.56 },
      colors: ['#b91c1c', '#d4af37', '#ffffff', '#f43f5e'],
    });
  };

  const handleStrikeGavel = () => {
    playGavelSlam();
    setIsReconciled(false);
    setIsStamped(true);
    setStampKey((k) => k + 1);
    setIsShaking(false);
    window.setTimeout(() => setIsShaking(true), 10);
    window.setTimeout(() => setIsShaking(false), 520);
    fireDramaConfetti();

    if (epilogueTimerRef.current) clearTimeout(epilogueTimerRef.current);
    epilogueTimerRef.current = window.setTimeout(() => {
      playCourtChime();
      setShowEpilogue(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.45 },
        colors: ['#d4af37', '#f1cf65', '#ffffff', '#b91c1c'],
      });
    }, 1350);
  };

  const handleReconcile = () => {
    if (epilogueTimerRef.current) clearTimeout(epilogueTimerRef.current);
    playCourtChime();
    setIsStamped(false);
    setShowEpilogue(false);
    setIsReconciled(true);
    setIsReconcileOpen(true);
    fireDramaConfetti();
  };

  const handleReplayFromStart = () => {
    if (epilogueTimerRef.current) clearTimeout(epilogueTimerRef.current);
    setShowEpilogue(false);
    setIsStamped(false);
    setIsReconciled(false);
    setSignatures({
      partyA: null,
      partyB: null,
      witness1: null,
      witness2: null,
    });
    setIsIntroOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <BreakingNewsTicker />

      <OpeningCurtainModal isOpen={isIntroOpen} onEnter={handleEnterCourt} />

      <div
        className={`flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:px-6 lg:px-8 sm:py-10 space-y-6 sm:space-y-8 ${
          isShaking ? 'animate-gavel-shake' : ''
        }`}
      >
        {showEpilogue && (
          <FriendshipEpilogue
            onPrintCertificate={() => window.print()}
            onReplay={handleReplayFromStart}
            totalSettlementOwed={totalSettlementOwed}
          />
        )}

        {/* Keep certificate mounted for print even when Epilogue screen is active */}
        <div className={showEpilogue ? 'hidden print:block' : 'space-y-6 sm:space-y-8'}>
          {/* Top Portal Header */}
          <header className="text-center space-y-2 no-print">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-courtCard border border-goldGlow/40 text-[11px] sm:text-xs font-semibold text-goldBright tracking-wider uppercase">
              <span>⚖️ {CASE_DETAILS.appTitle}</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Notice of Friendship Dissolution
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Case No. <span className="font-mono text-goldBright">{CASE_DETAILS.caseNumber}</span> •
              Official Separation Date: <strong>{CASE_DETAILS.separationDate}</strong>
            </p>
          </header>

          {/* Live Drama & Patience Meter */}
          <DramaMeter
            groundsCount={selectedGrounds.length}
            isReconciled={isReconciled}
          />

          {/* Official Certificate Centerpiece */}
          <main>
            <OfficialCertificate
              selectedGrounds={selectedGrounds}
              selectedAssets={selectedAssets}
              totalSettlementOwed={totalSettlementOwed}
              witnessVerdicts={witnessVerdicts}
              evidenceUrl={evidenceUrl}
              signatures={signatures}
              onSign={handleSign}
              onClearSignature={handleClearSignature}
              isStamped={isStamped}
              stampKey={stampKey}
            />
          </main>

          {/* Interactive Docket Controls Grid */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <GroundsAndAssetsPanel
              groundsOptions={groundsOptions}
              selectedGrounds={selectedGrounds}
              onToggleGround={handleToggleGround}
              onAddCustomGround={handleAddCustomGround}
              assetsOptions={DEFAULT_ASSETS_TERMS}
              selectedAssets={selectedAssets}
              onToggleAsset={handleToggleAsset}
            />

            <div className="space-y-6">
              <TreatCalculator
                selectedItems={selectedTreats}
                onToggleItem={handleToggleTreat}
                apologyWaived={apologyWaived}
                onToggleApology={() => setApologyWaived((v) => !v)}
              />

              <WitnessVerdictsPanel
                verdicts={witnessVerdicts}
                onSelectVerdict={handleSelectWitnessVerdict}
              />

              <EvidenceUploadCard
                evidenceUrl={evidenceUrl}
                onUpload={setEvidenceUrl}
                onClear={() => setEvidenceUrl('')}
              />
            </div>
          </div>

          {/* Gavel, Reconcile, Print & WhatsApp Share */}
          <CourtActionsBar
            onStrikeGavel={handleStrikeGavel}
            onReconcile={handleReconcile}
            onAutoSignAll={handleAutoSignAll}
            onPrint={() => window.print()}
            isStamped={isStamped}
            totalSettlementOwed={totalSettlementOwed}
          />
        </div>
      </div>

      <ReconcileModal
        isOpen={isReconcileOpen}
        onClose={() => setIsReconcileOpen(false)}
      />
    </div>
  );
}
