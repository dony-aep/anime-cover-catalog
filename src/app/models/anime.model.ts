import type { AnimeResponse } from '../../../api/_lib/api-schema';

/** An anime as returned by the catalog API (/api/v1). Image URLs are absolute. */
export type Anime = AnimeResponse;

/** Envelope of GET /api/v1/animes. */
export interface AnimeListResponse {
    data: Anime[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export type FilterType = 'all' | 'genre' | 'theme' | 'demographic' | 'type' | 'explicitGenre' | 'year';

export interface Filter {
    type: FilterType;
    value: string;
}

export type SortOrder = 'asc' | 'desc';
export type SortField = 'date' | 'name';
export type DateSortOrder = 'newest' | 'oldest';
