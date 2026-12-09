export type BeachThemeId = 'cliffs' | 'sunset' | 'aerial';

export interface BeachBackgroundPreset {
  id: BeachThemeId;
  shortLabel: string;
  fullLabel: string;
  imageUrl: string;
  /** Tailored directional gradient overlay ensuring >= 7:1 text contrast on left while keeping right ocean/3D glass vivid */
  heroOverlayStyle: string;
  showcaseOverlayStyle: string;
}

export const BEACH_BACKGROUNDS: readonly BeachBackgroundPreset[] = [
  {
    id: 'cliffs',
    shortLabel: '01 Tebing',
    fullLabel: 'Tebing & Kabut Laut (Recommended)',
    imageUrl: '/images/backgrounds/beach-cliffs.webp',
    heroOverlayStyle:
      'linear-gradient(98deg, rgba(5, 13, 26, 0.84) 0%, rgba(8, 21, 38, 0.62) 50%, rgba(11, 29, 51, 0.36) 100%)',
    showcaseOverlayStyle:
      'linear-gradient(180deg, rgba(5, 13, 26, 0.80) 0%, rgba(8, 22, 40, 0.72) 55%, rgba(5, 13, 26, 0.88) 100%)',
  },
  {
    id: 'sunset',
    shortLabel: '02 Senja',
    fullLabel: 'Pantai Senja Keemasan',
    imageUrl: '/images/backgrounds/beach-sunset.webp',
    heroOverlayStyle:
      'linear-gradient(100deg, rgba(10, 14, 26, 0.86) 0%, rgba(14, 22, 38, 0.66) 54%, rgba(18, 26, 42, 0.38) 100%)',
    showcaseOverlayStyle:
      'linear-gradient(180deg, rgba(10, 15, 28, 0.82) 0%, rgba(14, 22, 38, 0.75) 55%, rgba(8, 14, 26, 0.90) 100%)',
  },
  {
    id: 'aerial',
    shortLabel: '03 Toska',
    fullLabel: 'Pantai Toska Aerial',
    imageUrl: '/images/backgrounds/beach-aerial.webp',
    heroOverlayStyle:
      'linear-gradient(100deg, rgba(5, 15, 28, 0.88) 0%, rgba(7, 24, 42, 0.68) 54%, rgba(8, 30, 48, 0.38) 100%)',
    showcaseOverlayStyle:
      'linear-gradient(180deg, rgba(5, 16, 30, 0.84) 0%, rgba(7, 25, 42, 0.76) 55%, rgba(5, 15, 28, 0.90) 100%)',
  },
] as const;

export function getBeachPreset(id: BeachThemeId): BeachBackgroundPreset {
  return (
    BEACH_BACKGROUNDS.find((item) => item.id === id) ?? BEACH_BACKGROUNDS[0]
  );
}
