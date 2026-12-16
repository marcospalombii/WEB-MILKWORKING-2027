import { useEffect, useState } from 'react';

const EVENT_START_MS = new Date('2027-04-16T08:00:00-03:00').getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(nowMs: number): TimeRemaining {
  const diff = Math.max(0, EVENT_START_MS - nowMs);
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function padTwoDigits(value: number): string {
  return String(value).padStart(2, '0');
}

export function EventCountdown() {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    getTimeRemaining(Date.now()),
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemaining(getTimeRemaining(Date.now()));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const units = [
    { label: 'Días', value: padTwoDigits(remaining.days) },
    { label: 'Horas', value: padTwoDigits(remaining.hours) },
    { label: 'Min', value: padTwoDigits(remaining.minutes) },
    { label: 'Seg', value: padTwoDigits(remaining.seconds) },
  ];

  return (
    <div
      role="timer"
      aria-label="Cuenta regresiva hasta el inicio de MILKWORKING 2027"
      className="mt-6 w-full max-w-[440px]"
    >
      <div className="relative overflow-hidden rounded-md border border-white/12 bg-[#0B1F3A]/45 backdrop-blur-xs">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#0EA5E9]/45 to-transparent"
        />

        <div className="grid grid-cols-4 divide-x divide-white/10 py-3 sm:py-3.5">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center px-2 sm:px-3"
            >
              <span
                key={unit.value}
                className="mw-countdown-tick font-['Plus_Jakarta_Sans'] text-[clamp(1.25rem,2.1vw,1.625rem)] font-semibold leading-none tracking-[-0.015em] text-white tabular-nums"
              >
                {unit.value}
              </span>
              <span className="mt-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-[#BAE6FD]/75">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-2.5 text-[0.75rem] font-normal tracking-[0.02em] text-white/65">
        Cupos y agenda por afinidad
        <span aria-hidden="true" className="mx-1.5 text-[#0EA5E9]">·</span>
        Asegurá tu lugar
      </p>
    </div>
  );
}
