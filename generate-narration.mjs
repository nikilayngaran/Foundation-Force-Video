#!/usr/bin/env node
/**
 * Generates French narration for the Fondation Force video via ElevenLabs.
 *
 * Usage:
 *   node generate-narration.mjs <API_KEY>              — generate with default voice
 *   node generate-narration.mjs <API_KEY> --list       — list available voices
 *   node generate-narration.mjs <API_KEY> <VOICE_ID>   — use a specific voice
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_KEY = process.argv[2];
const VOICE_ARG = process.argv[3];

if (!API_KEY) {
  console.error('Usage: node generate-narration.mjs <API_KEY> [VOICE_ID | --list]');
  process.exit(1);
}

// ── List voices ──────────────────────────────────────────────────────────────
if (VOICE_ARG === '--list') {
  const res = await fetch('https://api.elevenlabs.io/v1/voices', {
    headers: { 'xi-api-key': API_KEY },
  });
  const data = await res.json();
  console.log('\nAvailable voices:\n');
  (data.voices ?? []).forEach((v) => {
    const accent = v.labels?.accent ?? '—';
    const lang   = v.labels?.language ?? '';
    console.log(`  ${v.voice_id}   ${v.name.padEnd(20)} ${accent} ${lang}`);
  });
  process.exit(0);
}

// ── Config ───────────────────────────────────────────────────────────────────
// Default: Adam — works well with eleven_multilingual_v2 for French.
// Run with --list to pick a different voice, then pass its ID as second arg.
const VOICE_ID = VOICE_ARG || 'pNInz6obpgDQGcFmaJgB';
const MODEL_ID = 'eleven_multilingual_v2';

// ── Narration script (French, aligned with 2:39 video) ───────────────────────
//
//   [0:00] INTRO
//   [0:07] MISSION
//   [0:15] RÉVOLUTION
//   [0:24] TIMELINE  (voice ends ~0:41, then music carries to 0:51)
//   [0:51] PONT
//   [1:01] IDENTITÉ
//   [1:14] CHIFFRES PHASE 1
//   [1:27] CHIFFRES PHASE 2
//   [1:31] TROPHÉES intro
//   [1:47] TROPHÉES crédit
//   [1:52] COMMUNAUTÉ intro  (then silence during word montage)
//   [2:07] COMMUNAUTÉ coda
//   [2:16] OUTRO
//
const NARRATION = `\
En 1991, en Alsace, une fondation voyait le jour.

Depuis 35 ans, elle porte une conviction :
une découverte ne change rien si elle n'atteint pas le patient.
La preuve. Le soin. L'usage réel.

Cette même année, la médecine entrait dans une ère de révolutions.

Le génome humain déchiffré. Les cellules souches. CRISPR.
Les vaccins à ARN messager.
En 35 ans, la médecine a changé de visage.
Pendant ce temps, la Fondation Force construisait, en Alsace,
les conditions pour que l'innovation en santé atteigne les patients.
Finançant des projets de recherche, soutenant des chercheurs,
portant les découvertes jusqu'à l'impact réel.

Mais aucune de ces avancées n'est tombée du ciel.
Derrière chacune, des chercheurs, des moyens, une volonté.
Faire avancer la santé.

Fondation Force.
Reconnue d'utilité publique depuis 1991.
Au cœur de l'Alsace, au service de l'innovation médicale.

Trente et un projets soutenus entre 2020 et 2025.
Plus de cinq millions d'euros directement investis.
Cent pour cent des dons affectés aux projets.
Dix-huit essais cliniques accompagnés.
Six experts de renommée internationale.
Cinq appels à projets. Plus de six cents professionnels mobilisés.
Un impact concret, au service des patients.

Depuis 2022, les Trophées Force récompensent une génération de projets.
Diagnostiquer plus tôt, mieux traiter, mieux accompagner les patients.
Des équipes qui transforment l'innovation en solutions concrètes.

Avec Jean Sibilia et Lilla Merabet, cette aventure collective continue.

La Fondation Force, c'est aussi une communauté.

Tout cela, pour améliorer la santé de demain.

Les découvertes de demain s'écrivent aujourd'hui.
Et elles ont besoin de vous.
Rejoignez la Fondation Force sur fondation-force.fr.\
`;

// ── Generate ─────────────────────────────────────────────────────────────────
console.log(`\nVoice : ${VOICE_ID}`);
console.log(`Model : ${MODEL_ID}`);
console.log(`Chars : ${NARRATION.length}\n`);
console.log('Calling ElevenLabs API…');

const response = await fetch(
  `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
  {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: NARRATION,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
        style: 0.3,
        use_speaker_boost: true,
      },
    }),
  }
);

if (!response.ok) {
  const err = await response.text();
  console.error(`\nElevenLabs error ${response.status}:`, err);
  process.exit(1);
}

const outDir  = path.join(__dirname, 'public', 'audio');
const outFile = path.join(outDir, 'narration.mp3');
fs.mkdirSync(outDir, { recursive: true });

const buffer = await response.arrayBuffer();
fs.writeFileSync(outFile, Buffer.from(buffer));

const kb = (buffer.byteLength / 1024).toFixed(0);
console.log(`\n✓  Saved → public/audio/narration.mp3  (${kb} KB)`);
console.log('   Restart Remotion Studio to pick up the new file.\n');
