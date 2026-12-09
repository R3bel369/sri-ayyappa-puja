import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dark, light, Palette } from '../theme/colors';

export type ThemeMode = 'system' | 'light' | 'dark';
export type Settings = {
  fontSize: number; theme: ThemeMode; reading: boolean;
  favorites: string[]; last: string | null; repeatVerse: boolean; repeatAll: boolean;
};
export const FONT_MIN = 16;
export const FONT_MAX = 44;
const DEFAULTS: Settings = {
  fontSize: 24, theme: 'system', reading: false, favorites: [], last: null, repeatVerse: false, repeatAll: false,
};
const KEY = 'sri-shiva-stotralu.settings.v1';

type Ctx = Settings & {
  ready: boolean; colors: Palette; isDark: boolean;
  update: (patch: Partial<Settings>) => void;
  toggleFavorite: (id: string) => void;
  bumpFont: (delta: number) => void;
};
const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Settings>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const scheme = useColorScheme();
  const loaded = useRef(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setState({ ...DEFAULTS, ...JSON.parse(raw) });
      } catch {
        // fall back to defaults
      }
      loaded.current = true;
      setReady(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state]);

  const update = useCallback((patch: Partial<Settings>) => setState((s) => ({ ...s, ...patch })), []);
  const toggleFavorite = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
    }));
  }, []);
  const bumpFont = useCallback((delta: number) => {
    setState((s) => ({ ...s, fontSize: Math.min(FONT_MAX, Math.max(FONT_MIN, s.fontSize + delta)) }));
  }, []);

  const isDark = state.theme === 'dark' || (state.theme === 'system' && scheme === 'dark');
  const value = useMemo<Ctx>(
    () => ({ ...state, ready, colors: isDark ? dark : light, isDark, update, toggleFavorite, bumpFont }),
    [state, ready, isDark, update, toggleFavorite, bumpFont],
  );
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Ctx {
  const c = useContext(SettingsContext);
  if (!c) throw new Error('useSettings must be used inside SettingsProvider');
  return c;
}
