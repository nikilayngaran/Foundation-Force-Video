import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

const MILESTONES = [
  {
    year: '1991',
    global: 'Le projet génome humain se lance',
    force: 'Fondation FORCE est fondée en Alsace',
    subtitle: "Première fondation dédiée à l'innovation en santé",
    badge: null,
  },
  {
    year: '1996',
    global: 'Dolly, premier mammifère cloné',
    force: 'FORCE finance ses premiers projets de recherche clinique à Strasbourg',
    subtitle: null,
    badge: null,
  },
  {
    year: '2003',
    global: 'Le génome humain entièrement séquencé',
    force: 'FORCE soutient des partenariats en génomique en Alsace',
    subtitle: "3 milliards de lettres d'ADN entièrement décodées",
    badge: null,
  },
  {
    year: '2006',
    global: 'Cellules souches iPSC de Yamanaka',
    force: 'FORCE soutient la recherche en médecine régénératrice',
    subtitle: null,
    badge: '🏆 Prix Nobel 2012',
  },
  {
    year: '2007',
    global: "L'iPhone lance l'ère de la santé mobile",
    force: 'FORCE pionnière du financement de la santé numérique en région',
    subtitle: null,
    badge: null,
  },
  {
    year: '2012',
    global: "CRISPR-Cas9 : éditer l'ADN devient possible",
    force: 'FORCE finance des études de faisabilité en thérapie génique',
    subtitle: null,
    badge: '🏆 Prix Nobel 2020',
  },
  {
    year: '2018',
    global: "L'immunothérapie du cancer",
    force: 'FORCE soutient des essais cliniques en immuno-oncologie',
    subtitle: 'Le système immunitaire apprend à détruire les tumeurs',
    badge: '🏆 Prix Nobel 2018',
  },
  {
    year: '2020',
    global: 'Vaccins ARNm contre le COVID-19',
    force: "FORCE accélère le financement de la recherche en santé d'urgence",
    subtitle: null,
    badge: '🏆 Prix Nobel 2023',
  },
  {
    year: '2023',
    global: 'Première thérapie CRISPR approuvée : Casgevy',
    force: "FORCE investit dans l'innovation thérapeutique pour les maladies rares",
    subtitle: 'Traitement de la drépanocytose approuvé par les régulateurs',
    badge: null,
  },
  {
    year: '2024',
    global: "L'IA entre en médecine",
    force: 'FORCE intègre le diagnostic assisté par IA dans ses projets financés',
    subtitle: 'Les algorithmes lisent les scanners mieux que les médecins',
    badge: null,
  },
  {
    year: '2026',
    global: "35 ans d'innovation en santé",
    force: '4,2 M€ redistribués · 20 projets · 25 études cliniques · 10 experts',
    subtitle: "Et les découvertes de demain s'écrivent aujourd'hui.",
    badge: null,
  },
];

const N = MILESTONES.length;
const MILESTONE_STARTS = Array.from({ length: N }, (_, i) => 30 + i * 75);

// HTML timeline geometry
// Container: left=60, right=60 → width=1800px
// Dots padded 20px from each edge → effective span = 1760px
const CONT_PAD = 20;
const CONT_WIDTH = 1800; // 1920 - 60 - 60
const DOT_X_CONT = Array.from(
  { length: N },
  (_, i) => CONT_PAD + (i * (CONT_WIDTH - CONT_PAD * 2)) / (N - 1)
);

// Keyframes for smooth active-dot slide between milestones (container-relative px)
const ACTIVE_KF: number[] = [0, MILESTONE_STARTS[0]];
const ACTIVE_KV: number[] = [DOT_X_CONT[0], DOT_X_CONT[0]];
for (let i = 1; i < N; i++) {
  ACTIVE_KF.push(MILESTONE_STARTS[i], MILESTONE_STARTS[i] + 30);
  ACTIVE_KV.push(DOT_X_CONT[i - 1], DOT_X_CONT[i]);
}

// Timeline layout heights (used to compute text-block bottom offset)
const BAR_BOTTOM = 80;       // timeline container bottom from screen edge
const LABEL_ROW_H = 28;      // year label row
const LABEL_GAP = 16;        // gap between labels and track
const TRACK_ROW_H = 28;      // track row (tall enough for 28px dot)
const BAR_TOTAL_H = LABEL_ROW_H + LABEL_GAP + TRACK_ROW_H;  // 72px
const SPACING_ABOVE = 180;   // desired gap between text block bottom and bar top
const TEXT_BOTTOM = BAR_BOTTOM + BAR_TOTAL_H + SPACING_ABOVE; // 332px

interface Props { sceneDuration: number }

export const Scene3_Timeline: React.FC<Props> = ({ sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [sceneDuration - 15, sceneDuration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  const headerOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const activeDotXCont = interpolate(frame, ACTIVE_KF, ACTIVE_KV, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const filledTrackWidth = Math.max(0, activeDotXCont - CONT_PAD);

  // Index of the last milestone whose start frame has passed (-1 = none yet)
  const currentIdx = MILESTONE_STARTS.reduce((acc, s, i) => (frame >= s ? i : acc), -1);

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: headerOpacity,
          color: 'rgba(255,255,255,0.7)',
          fontSize: 16,
          fontFamily: 'sans-serif',
          fontWeight: 600,
          letterSpacing: 4,
        }}
      >
        35 ANS DE DÉCOUVERTES · 1991 → 2026
      </div>

      {/* ── Milestone text blocks — centered, anchored above timeline ──── */}
      {MILESTONES.map((m, i) => {
        const start = MILESTONE_STARTS[i];
        const fadeOutEnd = i < N - 1 ? MILESTONE_STARTS[i + 1] : sceneDuration - 15;
        const fadeOutStart = fadeOutEnd - 15;

        const mOpacity = interpolate(
          frame,
          [start, start + 15, fadeOutStart, fadeOutEnd],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        // Existing spring animations — unchanged
        const yearScale = spring({
          frame: Math.max(0, frame - start),
          fps,
          config: { stiffness: 180, damping: 12 },
        });

        const titleOpacity = interpolate(frame, [start + 10, start + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const titleY = interpolate(frame, [start + 10, start + 30], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const forceOpacity = interpolate(frame, [start + 20, start + 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const subtitleOpacity = interpolate(frame, [start + 30, start + 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

        const badgeScale = spring({
          frame: Math.max(0, frame - (start + 20)),
          fps,
          config: { stiffness: 150, damping: 8 },
        });

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom: TEXT_BOTTOM,
              left: 200,
              right: 200,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              opacity: mOpacity,
            }}
          >
            {/* Year number */}
            <div
              style={{
                color: '#4FC3F7',
                fontSize: 100,
                fontWeight: 800,
                fontFamily: 'sans-serif',
                lineHeight: 1,
                transform: `scale(${yearScale})`,
                transformOrigin: 'center bottom',
              }}
            >
              {m.year}
            </div>

            {/* Global title */}
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 38,
                fontWeight: 700,
                fontFamily: 'sans-serif',
                textAlign: 'center',
                lineHeight: 1.25,
                opacity: titleOpacity,
                transform: `translateY(${titleY}px)`,
              }}
            >
              {m.global}
            </div>

            {/* FORCE line */}
            <div style={{ textAlign: 'center', opacity: forceOpacity }}>
              <span style={{ color: '#4FC3F7', fontSize: 22, fontWeight: 600, fontFamily: 'sans-serif' }}>
                FORCE :{' '}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.88)', fontSize: 22, fontWeight: 400, fontFamily: 'sans-serif' }}>
                {m.force}
              </span>
            </div>

            {/* Subtitle */}
            {m.subtitle && (
              <div
                style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: 20,
                  fontFamily: 'sans-serif',
                  textAlign: 'center',
                  lineHeight: 1.4,
                  opacity: subtitleOpacity,
                }}
              >
                {m.subtitle}
              </div>
            )}

            {/* Prix Nobel badge */}
            {m.badge && (
              <div
                style={{
                  transform: `scale(${badgeScale})`,
                  transformOrigin: 'center top',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: 'rgba(245,200,66,0.15)',
                  border: '1px solid #F5C842',
                  borderRadius: 24,
                  padding: '8px 20px',
                }}
              >
                <Img
                  src={staticFile('logo/Nobelprize.png')}
                  style={{ width: 36, height: 36, objectFit: 'contain' }}
                />
                <span style={{ color: '#F5C842', fontSize: 20, fontFamily: 'sans-serif', fontWeight: 600 }}>
                  {m.badge.replace(/^🏆\s*/, '')}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {/* ── Timeline bar — HTML, bottom 80px ───────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          bottom: BAR_BOTTOM,
          left: 60,
          right: 60,
        }}
      >
        {/* Year labels row — above track */}
        <div style={{ position: 'relative', height: LABEL_ROW_H, marginBottom: LABEL_GAP }}>
          {MILESTONES.map((m, i) => {
            const isPast = frame >= MILESTONE_STARTS[i];
            const isActive = currentIdx === i;
            const isEndpoint = m.year === '1991' || m.year === '2026';

            let color: string;
            let fontWeight: number;
            let fontSize: number;

            if (isActive) {
              color = '#4FC3F7';
              fontWeight = 700;
              fontSize = 17;
            } else if (isEndpoint) {
              color = '#FFFFFF';
              fontWeight = 600;
              fontSize = 15;
            } else if (isPast) {
              color = 'rgba(255,255,255,0.8)';
              fontWeight = 400;
              fontSize = 15;
            } else {
              color = 'rgba(255,255,255,0.5)';
              fontWeight = 400;
              fontSize = 15;
            }

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: DOT_X_CONT[i],
                  bottom: 0,
                  transform: 'translateX(-50%)',
                  color,
                  fontSize,
                  fontWeight,
                  fontFamily: 'sans-serif',
                  whiteSpace: 'nowrap',
                }}
              >
                {m.year}
              </div>
            );
          })}
        </div>

        {/* Track + dots row */}
        <div style={{ position: 'relative', height: TRACK_ROW_H }}>

          {/* Background rail */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
              left: CONT_PAD,
              right: CONT_PAD,
              height: 6,
              borderRadius: 3,
              backgroundColor: 'rgba(255,255,255,0.12)',
            }}
          />

          {/* Cyan filled progress */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
              left: CONT_PAD,
              width: filledTrackWidth,
              height: 6,
              borderRadius: 3,
              backgroundColor: '#4FC3F7',
            }}
          />

          {/* Past / future dots */}
          {MILESTONES.map((_, i) => {
            const isPast = frame >= MILESTONE_STARTS[i];
            const size = isPast ? 16 : 12;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: DOT_X_CONT[i],
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: size,
                  height: size,
                  borderRadius: size / 2,
                  backgroundColor: isPast ? '#4FC3F7' : 'transparent',
                  border: isPast ? 'none' : '1.5px solid rgba(255,255,255,0.3)',
                  zIndex: 1,
                }}
              />
            );
          })}

          {/* Active white dot with cyan glow */}
          {frame >= MILESTONE_STARTS[0] && (
            <div
              style={{
                position: 'absolute',
                left: activeDotXCont,
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: '#FFFFFF',
                boxShadow: '0 0 16px rgba(79,195,247,1)',
                zIndex: 2,
              }}
            />
          )}
        </div>
      </div>

    </AbsoluteFill>
  );
};
