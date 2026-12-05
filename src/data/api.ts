import type { Music } from '@/types';
import { musicList } from './music_list';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchMusic(options: { fail?: boolean } = {}): Promise<Music[]> {
  await wait(800);
  if (options.fail) {
    throw new Error('Could not load music archive');
  }

  return [...musicList];
}

export type NewMusicInput = Omit<Music, 'id'>;

export async function saveMusic(newItem: NewMusicInput): Promise<Music> {
  await wait(600);

  const nextId =
    musicList.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

  const created: Music = {
    ...newItem,
    id: nextId,
  };

  musicList.unshift(created);
  return created;
}

export async function updateMusic(
  id: string | number,
  updatedFields: NewMusicInput
): Promise<Music | undefined> {
  await wait(600);

  const index = musicList.findIndex((item) => String(item.id) === String(id));
  if (index === -1) {
    return undefined;
  }

  const updated: Music = {
    ...musicList[index],
    ...updatedFields,
    id: musicList[index].id,
  };

  musicList[index] = updated;
  return updated;
}

export function getAlbumById(id: string | string[] | undefined) {
  const rawId = Array.isArray(id) ? id[0] : id;
  if (!rawId) return undefined;

  const numericId = Number(rawId);
  if (Number.isNaN(numericId)) return undefined;

  return musicList.find((item) => Number(item.id) === numericId);
}