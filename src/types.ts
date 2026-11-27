export type Format = 'Vinyl' | 'Cassette' | 'CD';

export type Music = {
    id: number;
    title: string;
    artist: string;
    releaseYear: string;
    format: Format;
    rating: number;
    condition: number;
    image: string | null;
    notes?: string;
};