import { create } from 'zustand';
import { createMusic, deleteMusic, fetchMusic, updateMusic } from '../data/api';
import type { Music } from '../types';

export type LoadStatus = 'idle' | 'loading' | 'error' | 'ready';

export interface MusicStoreState {
  items: Music[];
  status: LoadStatus;
  error: string | null;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addMusic: (input: Omit<Music, 'id'>) => Promise<Music>;
  updateMusic: (id: string | number, patch: Omit<Music, 'id'>) => Promise<Music>;
  deleteMusic: (id: string | number) => Promise<void>;
}

export const useMusicStore = create<MusicStoreState>()((set, get) => ({
  items: [],
  status: 'idle',
  error: null,
  load: async () => {
    if (get().status === 'loading') return;
    console.log('[MusicStore] loading music archive...');
    set({ status: 'loading', error: null });
    try {
      const data = await fetchMusic();
      set({ items: data, status: 'ready' });
    } catch (err) {
      set({
        status: 'error',
        error: err instanceof Error ? err.message : 'Failed to load music items',
      });
    }
  },
  refresh: async () => {
    try {
      const data = await fetchMusic();
      set({ items: data, status: 'ready', error: null });
    } catch (err) {
      set({
        status: 'error',
        error: err instanceof Error ? err.message : 'Failed to refresh music items',
      });
    }
  },
  addMusic: async (input) => {
    const created = await createMusic(input);
    set((state) => ({
      items: [created, ...state.items],
      status: 'ready',
      error: null,
    }));
    return created;
  },
  updateMusic: async (id, patch) => {
    const updated = await updateMusic(id, patch);
    if (!updated) {
      throw new Error(`Music item ${id} not found`);
    }
    set((state) => ({
      items: state.items.map((item) => (String(item.id) === String(id) ? updated : item)),
      error: null,
    }));
    return updated;
  },
  deleteMusic: async (id) => {
    await deleteMusic(id);
    set((state) => ({
      items: state.items.filter((item) => String(item.id) !== String(id)),
      error: null,
    }));
  },
}));

export function useMusic(id: string | string[] | number | undefined): {
  item: Music | undefined;
  status: LoadStatus;
} {
  const rawId = Array.isArray(id) ? id[0] : id;
  const status = useMusicStore((state) => state.status);
  const item = useMusicStore((state) => {
    if (rawId === undefined || rawId === '') return undefined;
    return state.items.find((entry) => String(entry.id) === String(rawId));
  });

  return { item, status };
}