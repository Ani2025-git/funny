import React, { useEffect, useState } from 'react';
import { CalendarHeart, Sparkles } from 'lucide-react';
import { REGISTRY_CONFIG } from '../data/loveRegistryData';

function computeLoveDuration(startIso, nowDate) {
  const start = new Date(startIso);
  if (nowDate < start) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = nowDate.getFullYear() - start.getFullYear();
  let months = nowDate.getMonth() - start.getMonth();
  let days = nowDate.getDate() - start.getDate();
  let hours = nowDate.getHours() - start.getHours();
  let minutes = nowDate.getMinutes() - start.getMinutes();
  let seconds = nowDate.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonthLastDay = new Date(
      nowDate.getFullYear(),
      nowDate.getMonth(),
      0
    ).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days, hours, minutes, seconds };
}

function computeNextAnniversary(nowDate) {
  const currentYear = nowDate.getFullYear();
  let target = new Date(currentYear, 7, 15, 0, 0, 0); // Aug 15
  if (nowDate >= target) {
    target = new Date(currentYear + 1, 7, 15, 0, 0, 0);
  }
  const anniversaryNumber = target.getFullYear() - 2025;
  const diffMs = Math.max(0, target.getTime() - nowDate.getTime());

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    targetDateLabel: `15 August ${target.getFullYear()}`,
    anniversaryNumber,
    days,
    hours,
    minutes,
    seconds,
  };
}

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function HeroLoveTimer() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const elapsed = computeLoveDuration(REGISTRY_CONFIG.startDateIso, now);
  const nextAnniv = computeNextAnniversary(now);

  const units = [
    { label: 'Years', value: elapsed.years },
    { label: 'Months', value: elapsed.months },
    { label: 'Days', value: elapsed.days },
    { label: 'Hours', value: elapsed.hours },
    { label: 'Minutes', value: elapsed.minutes },
    { label: 'Seconds', value: elapsed.seconds },
  ];

  return (
    <section id="love-timer" className="relative pt-4 pb-8 space-y-8 animate-fade-up">
      {/* Main Hero */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-roseGold/10 border border-roseGold/35 text-roseGold text-xs font-semibold tracking-[0.2em] uppercase">
          <Sparkles size={13} className="text-neonPink" />
          <span>Forever Registered • Since {REGISTRY_CONFIG.startDateDisplay}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          <span className="bg-gradient-to-r from-white via-roseGold to-white bg-clip-text text-transparent">
            {REGISTRY_CONFIG.partnerA}
          </span>{' '}
          <span className="inline-block text-neonPink animate-heartbeat mx-1 sm:mx-2">❤️</span>{' '}
          <span className="bg-gradient-to-r from-white via-roseGold to-white bg-clip-text text-transparent">
            {REGISTRY_CONFIG.partnerB}
          </span>
        </h1>

        <p className="max-w-2xl mx-auto font-cormorant italic text-lg sm:text-2xl text-roseGold/90">
          &ldquo;Every heartbeat, every shared laugh, and every second since 15/08/2025—archived
          forever in our personal universe.&rdquo;
        </p>
      </div>

      {/* Live Love Counter Grid */}
      <div className="glass-card-glow rounded-3xl p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-roseGold">
            ⏱️ Live Love Timer
          </span>
          <span className="text-xs font-mono text-neonPink">
            Counting since {REGISTRY_CONFIG.startDateShort}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {units.map((u) => (
            <div
              key={u.label}
              className="rounded-2xl bg-obsidian/70 border border-roseGold/20 p-4 text-center shadow-inner"
            >
              <div className="font-serif text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                {String(u.value).padStart(2, '0')}
              </div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-roseGold">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Anniversary Countdown Card */}
      <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-5 border-l-4 border-l-neonPink">
        <div className="flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
          <div className="w-12 h-12 rounded-2xl bg-crimsonRose/25 border border-neonPink/40 flex items-center justify-center text-neonPink shrink-0">
            <CalendarHeart size={24} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-roseGold">
              Next Anniversary Countdown
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">
              {ordinal(nextAnniv.anniversaryNumber)} Anniversary • {nextAnniv.targetDateLabel}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-3 w-full md:w-auto">
          {[
            { k: 'Days', v: nextAnniv.days },
            { k: 'Hrs', v: nextAnniv.hours },
            { k: 'Min', v: nextAnniv.minutes },
            { k: 'Sec', v: nextAnniv.seconds },
          ].map((item) => (
            <div
              key={item.k}
              className="rounded-xl bg-obsidian/80 border border-roseGold/20 px-3 py-2 text-center"
            >
              <div className="font-mono text-lg sm:text-xl font-bold text-neonPink tabular-nums">
                {String(item.v).padStart(2, '0')}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-slate-400">{item.k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
