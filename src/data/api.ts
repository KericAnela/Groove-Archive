import type { Music } from '@/types';
import { musicList } from './music_list';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let newMusicList: Music[] = [...musicList];

export async function fetchMusic(options: { fail?: boolean } = {}): Promise<Music[]> {
  await wait(800);
  if (options.fail) {
    throw new Error('Could not load music archive');
  }

  return [...newMusicList];
}

export type NewMusicInput = Omit<Music, 'id'>;

export async function saveMusic(newItem: NewMusicInput): Promise<Music> {
  await wait(600);

  const nextId =
    newMusicList.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

  const created: Music = {
    ...newItem,
    id: nextId,
  };

  newMusicList = [created, ...newMusicList];
  return created;
}

export async function updateMusic(
  id: string | number,
  updatedFields: Partial<NewMusicInput>
): Promise<Music | undefined> {
  await wait(600);

  const index = newMusicList.findIndex((item) => String(item.id) === String(id));
  if (index === -1) {
    return undefined;
  }

  const updated: Music = {
    ...newMusicList[index],
    ...updatedFields,
    id: newMusicList[index].id,
  };

  newMusicList = newMusicList.map((item, idx) => (idx === index ? updated : item));
  return updated;
}

export function getAlbumById(id: string | string[] | undefined) {
  const rawId = Array.isArray(id) ? id[0] : id;
  if (!rawId) return undefined;

  const numericId = Number(rawId);
  if (Number.isNaN(numericId)) return undefined;

  return newMusicList.find((item) => Number(item.id) === numericId);
}

export async function createMusic(input: NewMusicInput): Promise<Music> {
  await wait(600);
  const created: Music = {
    ...input,
    id: Date.now(),
  };
  newMusicList = [created, ...newMusicList];
  return created;
}

export async function deleteMusic(id: string | number): Promise<void> {
  await wait(600);
  newMusicList = newMusicList.filter((item) => String(item.id) !== String(id));
}