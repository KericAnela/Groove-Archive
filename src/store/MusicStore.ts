import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { musicList } from '../data/music_list';
import type { Music } from '../types';

export interface MusicStoreState {
  items: Music[];
  hydrated: boolean;
  addMusic: (input: Omit<Music, 'id'>) => Music;
  updateMusic: (id: string | number, patch: Omit<Music, 'id'>) => Music;
  deleteMusic: (id: string | number) => void;
}

export const useMusicStore = create<MusicStoreState>()(
  persist(
    (set) => ({
      items: musicList,
      hydrated: false,
      addMusic: (input) => {
        const created: Music = {
          ...input,
          id: Number(Date.now()),
        };
        set((state) => ({
          items: [created, ...state.items],
        }));
        return created;
      },
      updateMusic: (id, patch) => {
        const updated: Music = {
          ...patch,
          id: Number(id),
        };
        set((state) => ({
          items: state.items.map((item) => (String(item.id) === String(id) ? updated : item)),
        }));
        return updated;
      },
      deleteMusic: (id) => {
        set((state) => ({
          items: state.items.filter((item) => String(item.id) !== String(id)),
        }));
      },
    }),
    {
      name: 'music-archive-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => () => {
        useMusicStore.setState({ hydrated: true });
      },
    },
  ),
);

export function useMusic(id: string | string[] | number | undefined): {
  item: Music | undefined;
  hydrated: boolean;
} {
  const rawId = Array.isArray(id) ? id[0] : id;
  const hydrated = useMusicStore((state) => state.hydrated);
  const item = useMusicStore((state) => {
    if (rawId === undefined || rawId === '') return undefined;
    return state.items.find((entry) => String(entry.id) === String(rawId));
  });

  return { item, hydrated };
}