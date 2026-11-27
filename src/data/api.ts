import { musicList } from './music_list';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchMusic(options: { fail?: boolean } = {}) {
    await wait(800);
    if (options.fail) {
        throw new Error('Could not load music archive');
    }

    return musicList;
}

export function getAlbumById(id: string | string[] | undefined) {
  const rawId = Array.isArray(id) ? id[0] : id;
  if (!rawId) return undefined;

  const numericId = Number(rawId);
  if (Number.isNaN(numericId)) return undefined;

  return musicList.find((item) => Number(item.id) === numericId);
}