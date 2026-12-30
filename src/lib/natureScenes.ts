import type {CSSProperties} from 'react';
import natureAlpineLake from '../assets/images/nature_alpine_lake_1798560596719.jpg';
import natureAutumnWoods from '../assets/images/nature_autumn_woods_1798560599112.jpg';
import natureBambooGrove from '../assets/images/nature_bamboo_grove_1798560596925.jpg';
import natureCoastalCliffs from '../assets/images/nature_coastal_cliffs_1798560598391.jpg';
import natureMountainRiver from '../assets/images/nature_mountain_river_1798560227921.jpg';
import natureRiverForest from '../assets/images/nature_river_forest_1798560225281.jpg';
import natureSunlitStream from '../assets/images/nature_sunlit_stream_1798560226039.jpg';
import natureWaterfallCanyon from '../assets/images/nature_waterfall_canyon_1798560596248.jpg';
import natureWildflowerMeadow from '../assets/images/nature_wildflower_meadow_1798560597519.jpg';

export interface BaseLandscape {
  id: string;
  name: string;
  src: string;
  alt: string;
  fallbackGradient: string;
}

export interface AtmosphereMood {
  id: string;
  label: string;
  filter: string;
  scrim: string;
  sunGlow: string;
}

export interface FramingCrop {
  objectPosition: string;
  scale: number;
}

export interface ResolvedNatureScene {
  key: string;
  label: string;
  src: string;
  alt: string;
  fallbackGradient: string;
  imageStyle: CSSProperties;
  scrimBackground: string;
  sunGlowBackground: string;
}

export const BASE_LANDSCAPES: readonly BaseLandscape[] = [
  {
    id: 'misty-river',
    name: 'Misty River',
    src: natureRiverForest,
    alt: 'Calm emerald river winding through misty pine forest',
    fallbackGradient: 'linear-gradient(135deg, #1B3328 0%, #2F5241 55%, #CFE0D4 100%)',
  },
  {
    id: 'alpine-lake',
    name: 'Alpine Lake',
    src: natureAlpineLake,
    alt: 'Glassy turquoise alpine lake mirroring snow-capped mountain peaks and pine shoreline',
    fallbackGradient: 'linear-gradient(135deg, #183241 0%, #2D6B73 55%, #D3E7EE 100%)',
  },
  {
    id: 'bamboo-grove',
    name: 'Bamboo Grove',
    src: natureBambooGrove,
    alt: 'Tall green bamboo forest with warm golden morning sunbeams over a mossy stone path',
    fallbackGradient: 'linear-gradient(135deg, #1B301E 0%, #446637 55%, #E0E8C8 100%)',
  },
  {
    id: 'waterfall-canyon',
    name: 'Mossy Waterfall',
    src: natureWaterfallCanyon,
    alt: 'Gentle waterfall cascading down mossy cliffs into an emerald forest pool',
    fallbackGradient: 'linear-gradient(135deg, #132C28 0%, #215952 55%, #C9DED6 100%)',
  },
  {
    id: 'autumn-lake',
    name: 'Autumn Lake',
    src: natureAutumnWoods,
    alt: 'Golden and maple autumn woods reflected in a calm misty woodland lake',
    fallbackGradient: 'linear-gradient(135deg, #3A2A1D 0%, #8C6335 55%, #EFE1CB 100%)',
  },
  {
    id: 'coastal-cliffs',
    name: 'Coastal Cliffs',
    src: natureCoastalCliffs,
    alt: 'Calm sea waves meeting mossy green coastal cliffs at pastel sunrise',
    fallbackGradient: 'linear-gradient(135deg, #1E383D 0%, #4A7D82 55%, #F2DDD2 100%)',
  },
  {
    id: 'sunlit-stream',
    name: 'Sunlit Stream',
    src: natureSunlitStream,
    alt: 'Sunlit woodland stream flowing between mossy boulders and green ferns',
    fallbackGradient: 'linear-gradient(135deg, #1F3523 0%, #43663D 55%, #DCE8CE 100%)',
  },
  {
    id: 'wildflower-meadow',
    name: 'Wildflower Meadow',
    src: natureWildflowerMeadow,
    alt: 'Sunlit green hillside meadow with wildflowers overlooking misty blue mountain valleys',
    fallbackGradient: 'linear-gradient(135deg, #273B4F 0%, #5B7D6D 55%, #F0EAD6 100%)',
  },
  {
    id: 'mountain-dawn',
    name: 'Mountain Dawn',
    src: natureMountainRiver,
    alt: 'Quiet dawn mountain river reflecting evergreen trees and misty hills',
    fallbackGradient: 'linear-gradient(135deg, #1D2D3B 0%, #3E5D57 55%, #E7E3D8 100%)',
  },
];

// 16 gentle natural time-of-day / weather moods keeping photography realistic
const ATMOSPHERE_MOODS: readonly AtmosphereMood[] = [
  {
    id: 'morning-mist',
    label: 'Morning Mist',
    filter: 'brightness(1.02) contrast(0.98) saturate(0.96)',
    scrim: 'linear-gradient(180deg, rgba(242,248,244,0.48) 0%, rgba(232,242,236,0.34) 52%, rgba(23,43,33,0.44) 100%)',
    sunGlow: 'radial-gradient(ellipse at 18% 12%, rgba(244,250,245,0.42), transparent 55%)',
  },
  {
    id: 'golden-dawn',
    label: 'Golden Dawn',
    filter: 'brightness(1.03) contrast(1.02) saturate(1.08) sepia(0.14)',
    scrim: 'linear-gradient(180deg, rgba(254,244,225,0.44) 0%, rgba(240,234,218,0.30) 52%, rgba(36,28,18,0.44) 100%)',
    sunGlow: 'radial-gradient(ellipse at 82% 14%, rgba(255,222,158,0.36), transparent 52%)',
  },
  {
    id: 'emerald-canopy',
    label: 'Emerald Shade',
    filter: 'brightness(0.96) contrast(1.04) saturate(1.10) hue-rotate(6deg)',
    scrim: 'linear-gradient(180deg, rgba(226,243,234,0.40) 0%, rgba(214,234,222,0.28) 52%, rgba(12,32,24,0.48) 100%)',
    sunGlow: 'radial-gradient(ellipse at 50% 8%, rgba(188,236,208,0.26), transparent 56%)',
  },
  {
    id: 'pastel-sunrise',
    label: 'Rose Sunrise',
    filter: 'brightness(1.02) contrast(0.99) saturate(1.04) sepia(0.08) hue-rotate(-8deg)',
    scrim: 'linear-gradient(180deg, rgba(253,238,232,0.44) 0%, rgba(235,236,238,0.28) 52%, rgba(32,26,34,0.44) 100%)',
    sunGlow: 'radial-gradient(ellipse at 14% 16%, rgba(255,208,192,0.34), transparent 54%)',
  },
  {
    id: 'silver-rain',
    label: 'Monsoon Silver',
    filter: 'brightness(0.94) contrast(1.02) saturate(0.76) hue-rotate(-4deg)',
    scrim: 'linear-gradient(180deg, rgba(228,236,238,0.46) 0%, rgba(212,224,226,0.32) 52%, rgba(20,30,36,0.50) 100%)',
    sunGlow: 'radial-gradient(ellipse at 50% 0%, rgba(220,235,240,0.30), transparent 60%)',
  },
  {
    id: 'amber-dusk',
    label: 'Amber Dusk',
    filter: 'brightness(0.95) contrast(1.05) saturate(1.12) sepia(0.20) hue-rotate(-10deg)',
    scrim: 'linear-gradient(180deg, rgba(248,228,204,0.38) 0%, rgba(220,206,192,0.28) 52%, rgba(34,22,16,0.52) 100%)',
    sunGlow: 'radial-gradient(ellipse at 86% 24%, rgba(255,196,120,0.32), transparent 50%)',
  },
  {
    id: 'alpine-crisp',
    label: 'Crisp Breeze',
    filter: 'brightness(1.03) contrast(1.03) saturate(1.02) hue-rotate(10deg)',
    scrim: 'linear-gradient(180deg, rgba(232,245,250,0.44) 0%, rgba(222,238,242,0.28) 52%, rgba(16,34,44,0.44) 100%)',
    sunGlow: 'radial-gradient(ellipse at 28% 6%, rgba(214,242,255,0.34), transparent 56%)',
  },
  {
    id: 'sunbeam-sage',
    label: 'Sunbeam Sage',
    filter: 'brightness(1.04) contrast(0.99) saturate(1.04) sepia(0.06) hue-rotate(4deg)',
    scrim: 'linear-gradient(180deg, rgba(244,248,236,0.46) 0%, rgba(232,240,224,0.30) 52%, rgba(24,38,26,0.42) 100%)',
    sunGlow: 'radial-gradient(ellipse at 64% 10%, rgba(248,246,204,0.36), transparent 52%)',
  },
  {
    id: 'twilight-blue',
    label: 'Quiet Twilight',
    filter: 'brightness(0.88) contrast(1.06) saturate(0.92) hue-rotate(-14deg)',
    scrim: 'linear-gradient(180deg, rgba(212,224,240,0.36) 0%, rgba(196,210,228,0.26) 52%, rgba(16,24,38,0.56) 100%)',
    sunGlow: 'radial-gradient(ellipse at 76% 12%, rgba(190,214,248,0.26), transparent 55%)',
  },
  {
    id: 'soft-meadow',
    label: 'Warm Daylight',
    filter: 'brightness(1.05) contrast(0.97) saturate(1.06)',
    scrim: 'linear-gradient(180deg, rgba(248,249,240,0.46) 0%, rgba(238,242,228,0.32) 52%, rgba(28,38,28,0.40) 100%)',
    sunGlow: 'radial-gradient(ellipse at 40% 10%, rgba(255,250,224,0.34), transparent 54%)',
  },
  {
    id: 'cedar-fog',
    label: 'Cedar Fog',
    filter: 'brightness(0.97) contrast(0.94) saturate(0.84) sepia(0.06)',
    scrim: 'linear-gradient(180deg, rgba(236,240,236,0.50) 0%, rgba(224,230,224,0.36) 52%, rgba(22,30,26,0.46) 100%)',
    sunGlow: 'radial-gradient(ellipse at 50% 42%, rgba(238,244,238,0.32), transparent 62%)',
  },
  {
    id: 'spring-dew',
    label: 'Spring Dew',
    filter: 'brightness(1.02) contrast(1.01) saturate(1.14) hue-rotate(12deg)',
    scrim: 'linear-gradient(180deg, rgba(236,249,242,0.42) 0%, rgba(224,242,232,0.28) 52%, rgba(16,38,28,0.44) 100%)',
    sunGlow: 'radial-gradient(ellipse at 20% 18%, rgba(206,248,224,0.30), transparent 55%)',
  },
  {
    id: 'autumn-glow',
    label: 'Autumn Light',
    filter: 'brightness(1.01) contrast(1.04) saturate(1.10) sepia(0.18)',
    scrim: 'linear-gradient(180deg, rgba(252,240,220,0.42) 0%, rgba(236,226,208,0.30) 52%, rgba(36,24,16,0.46) 100%)',
    sunGlow: 'radial-gradient(ellipse at 72% 18%, rgba(255,214,152,0.32), transparent 52%)',
  },
  {
    id: 'pearl-haze',
    label: 'Pearl Haze',
    filter: 'brightness(1.04) contrast(0.95) saturate(0.88)',
    scrim: 'linear-gradient(180deg, rgba(245,247,246,0.50) 0%, rgba(234,238,238,0.36) 52%, rgba(26,34,34,0.42) 100%)',
    sunGlow: 'radial-gradient(ellipse at 32% 16%, rgba(248,250,252,0.40), transparent 58%)',
  },
  {
    id: 'deep-pine',
    label: 'Deep Forest',
    filter: 'brightness(0.90) contrast(1.07) saturate(1.04) hue-rotate(8deg)',
    scrim: 'linear-gradient(180deg, rgba(220,236,228,0.38) 0%, rgba(204,224,214,0.26) 52%, rgba(10,26,20,0.54) 100%)',
    sunGlow: 'radial-gradient(ellipse at 85% 8%, rgba(196,232,212,0.24), transparent 54%)',
  },
  {
    id: 'sunset-mist',
    label: 'Evening Mist',
    filter: 'brightness(0.96) contrast(1.02) saturate(1.06) sepia(0.12) hue-rotate(-14deg)',
    scrim: 'linear-gradient(180deg, rgba(248,234,234,0.40) 0%, rgba(228,220,228,0.28) 52%, rgba(28,22,34,0.50) 100%)',
    sunGlow: 'radial-gradient(ellipse at 12% 24%, rgba(255,204,196,0.30), transparent 52%)',
  },
];

// 10 subtle focal crops so repeated base biomes frame different peaks, trees, or waters
const FRAMING_CROPS: readonly FramingCrop[] = [
  {objectPosition: '50% 50%', scale: 1.02},
  {objectPosition: '18% 42%', scale: 1.14},
  {objectPosition: '82% 40%', scale: 1.14},
  {objectPosition: '50% 24%', scale: 1.12},
  {objectPosition: '50% 76%', scale: 1.12},
  {objectPosition: '24% 66%', scale: 1.16},
  {objectPosition: '76% 64%', scale: 1.16},
  {objectPosition: '36% 32%', scale: 1.18},
  {objectPosition: '66% 30%', scale: 1.18},
  {objectPosition: '50% 58%', scale: 1.08},
];

/**
 * Deterministically assigns a unique nature scenery composition (photo + mood + focal crop + flip)
 * for every question ID (#001–#440+), guaranteeing zero repeats across all 440 questions and
 * ensuring every 9 consecutive questions showcase all 9 distinct landscapes.
 */
export function getNatureSceneForProblem(problemId: number, shuffleStep = 0): ResolvedNatureScene {
  const safeId = Math.max(1, Math.floor(problemId));
  const i = safeId - 1 + shuffleStep * 13;

  const photoIdx = ((i % BASE_LANDSCAPES.length) + BASE_LANDSCAPES.length) % BASE_LANDSCAPES.length;
  const q = Math.floor(i / BASE_LANDSCAPES.length);
  const flipX = Math.abs(q) % 2 === 1;
  const moodIdx = ((q * 5 + photoIdx * 7) % ATMOSPHERE_MOODS.length + ATMOSPHERE_MOODS.length) % ATMOSPHERE_MOODS.length;
  const cropIdx =
    ((Math.floor(q / ATMOSPHERE_MOODS.length) + q * 7 + photoIdx * 3) % FRAMING_CROPS.length + FRAMING_CROPS.length) %
    FRAMING_CROPS.length;

  const base = BASE_LANDSCAPES[photoIdx];
  const mood = ATMOSPHERE_MOODS[moodIdx];
  const crop = FRAMING_CROPS[cropIdx];

  return {
    key: `${base.id}-${mood.id}-${cropIdx}-${flipX ? 'f' : 'n'}`,
    label: `${base.name} · ${mood.label}`,
    src: base.src,
    alt: `${base.alt} in ${mood.label.toLowerCase()} light`,
    fallbackGradient: base.fallbackGradient,
    imageStyle: {
      objectPosition: crop.objectPosition,
      transform: `${flipX ? 'scaleX(-1) ' : ''}scale(${crop.scale})`,
      filter: mood.filter,
    },
    scrimBackground: mood.scrim,
    sunGlowBackground: mood.sunGlow,
  };
}
