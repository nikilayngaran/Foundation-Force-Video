import React from 'react';

function buildECGPath(): string {
  const parts: string[] = [];
  const beatWidth = 240;
  for (let i = 0; i < 8; i++) {
    const x = i * beatWidth;
    if (i === 0) parts.push(`M ${x},50`);
    else parts.push(`L ${x},50`);
    parts.push(`L ${x + 60},50`);
    parts.push(`C ${x + 70},40 ${x + 90},40 ${x + 100},50`);
    parts.push(`L ${x + 140},50`);
    parts.push(`L ${x + 145},30 L ${x + 150},80 L ${x + 155},5 L ${x + 160},90 L ${x + 165},50`);
    parts.push(`L ${x + 190},50`);
    parts.push(`C ${x + 200},35 ${x + 220},35 ${x + 230},50`);
    parts.push(`L ${x + 240},50`);
  }
  return parts.join(' ');
}

const ECG_PATH = buildECGPath();
const DASH = 4200;

interface ECGLineProps {
  progress: number;
  opacity?: number;
}

export const ECGLine: React.FC<ECGLineProps> = ({ progress, opacity = 0.25 }) => (
  <svg
    viewBox="0 0 1920 100"
    width={1920}
    height={100}
    style={{ position: 'absolute', bottom: 40, left: 0, opacity }}
  >
    <path
      d={ECG_PATH}
      fill="none"
      stroke="#4FC3F7"
      strokeWidth="2.5"
      strokeDasharray={DASH}
      strokeDashoffset={DASH * (1 - progress)}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
