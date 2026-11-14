import { musicList } from './music_list';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchMusic(options: { fail?: boolean } = {}) {
    await wait(800);
    if (options.fail) {
        throw new Error('Could not load music archive');
    }

    return musicList;
}