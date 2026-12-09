export type Palette = {
  bg: string; card: string; text: string; sub: string; primary: string; gold: string;
  border: string; accent: string; onPrimary: string; soft: string;
};
export const light: Palette = {
  bg: '#FFF8E7', card: '#FFFDF5', text: '#5C1212', sub: '#8A5A44', primary: '#E8730C',
  gold: '#C9A227', border: '#E7D3A0', accent: '#B8860B', onPrimary: '#FFFFFF', soft: '#FFF0CC',
};
export const dark: Palette = {
  bg: '#1E0D09', card: '#2E1812', text: '#FBE9C8', sub: '#D0A98A', primary: '#FF9933',
  gold: '#E6BE4A', border: '#5A3A22', accent: '#F0C75E', onPrimary: '#2A0F0A', soft: '#3A2218',
};
export const FONT = {
  regular: 'NotoSansTelugu_400Regular',
  medium: 'NotoSansTelugu_500Medium',
  bold: 'NotoSansTelugu_700Bold',
} as const;
