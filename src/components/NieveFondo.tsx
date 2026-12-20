interface Copo {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  soloDesktop?: boolean;
}

const COPOS: Copo[] = [
  { left: "6%", size: 6, duration: "15s", delay: "-2s", opacity: 0.35 },
  { left: "16%", size: 4, duration: "19s", delay: "-9s", opacity: 0.25 },
  { left: "27%", size: 7, duration: "17s", delay: "-4s", opacity: 0.3, soloDesktop: true },
  { left: "36%", size: 5, duration: "21s", delay: "-12s", opacity: 0.25 },
  { left: "45%", size: 6, duration: "16s", delay: "-7s", opacity: 0.3, soloDesktop: true },
  { left: "54%", size: 4, duration: "20s", delay: "-3s", opacity: 0.25 },
  { left: "63%", size: 7, duration: "18s", delay: "-11s", opacity: 0.35, soloDesktop: true },
  { left: "72%", size: 5, duration: "15s", delay: "-6s", opacity: 0.28 },
  { left: "81%", size: 6, duration: "22s", delay: "-14s", opacity: 0.3, soloDesktop: true },
  { left: "90%", size: 4, duration: "17s", delay: "-5s", opacity: 0.25 },
  { left: "12%", size: 5, duration: "23s", delay: "-16s", opacity: 0.22, soloDesktop: true },
  { left: "95%", size: 5, duration: "19s", delay: "-8s", opacity: 0.24, soloDesktop: true },
];

export function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {COPOS.map((copo, idx) => (
        <span
          key={idx}
          className={`snowflake absolute top-0 rounded-full bg-pine/25 ${
            copo.soloDesktop ? "hidden sm:block" : "block"
          }`}
          style={{
            left: copo.left,
            width: `${copo.size}px`,
            height: `${copo.size}px`,
            opacity: copo.opacity,
            animationDuration: copo.duration,
            animationDelay: copo.delay,
          }}
        />
      ))}
    </div>
  );
}
