import { Injectable, computed, inject, resource, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Anime, AnimeListResponse, DateSortOrder, Filter, SortField, SortOrder } from '../models/anime.model';

type SortKey = `date-${DateSortOrder}` | `name-${SortOrder}`;

@Injectable({
  providedIn: 'root'
})
export class AnimeService {
  private http = inject(HttpClient);
  private readonly INITIAL_LOAD_COUNT = 24;
  private readonly API_URL = '/api/v1/animes';
  private readonly PAGE_SIZE = 100; // API max per page

  // Fetch the whole catalog: page 1 tells us totalPages, the rest load in parallel.
  private catalogResource = resource({
    defaultValue: [] as Anime[],
    loader: async () => {
      try {
        const first = await firstValueFrom(this.getPage(1));
        const remaining = [];
        for (let page = 2; page <= first.meta.totalPages; page++) {
          remaining.push(firstValueFrom(this.getPage(page)));
        }
        const rest = await Promise.all(remaining);
        return [first, ...rest].flatMap(page => page.data);
      } catch (err) {
        console.error('Failed to load the anime catalog:', err);
        throw err;
      }
    }
  });

  // In the error state resource.value() throws; degrade to an empty catalog
  // and let catalogError drive any future error UI.
  animes = computed(() => this.catalogResource.hasValue() ? this.catalogResource.value() : []);
  catalogLoading = this.catalogResource.isLoading;
  catalogError = this.catalogResource.error;
  searchTerm = signal<string>('');
  activeFilter = signal<Filter>({ type: 'all', value: '' });
  sortBy = signal<SortField>('date');
  nameSort = signal<SortOrder>('asc');
  dateSort = signal<DateSortOrder>('newest');
  allAnimesLoaded = signal(false);

  // Columnas que pinta ahora la galería. La primera tanda se redondea hacia arriba a filas
  // completas para que la última no quede a medias (24 en 7 columnas dejaba 3 sueltas).
  private galleryColumns = signal(1);
  private initialLoadCount = computed(() => {
    const columns = this.galleryColumns();
    return Math.ceil(this.INITIAL_LOAD_COUNT / columns) * columns;
  });

  animesByFilter = computed(() => {
    const animes = this.animes();
    // Desestructurado fuera del callback: con filter.type el compilador pierde el
    // estrechamiento dentro de filter() y el default exhaustivo no compila.
    const { type, value } = this.activeFilter();

    if (type === 'all') {
      return animes;
    }

    return animes.filter(anime => {
      switch (type) {
        case 'genre':
          return anime.genres.includes(value);
        case 'theme':
          return anime.themes.includes(value);
        case 'type':
          return anime.type === value;
        case 'demographic':
          return anime.demographic === value;
        case 'explicitGenre':
          return anime.explicitGenres.includes(value);
        case 'year':
          return anime.releaseYear !== null && String(anime.releaseYear) === value;
        default: {
          const unreachable: never = type;
          return unreachable;
        }
      }
    });
  });

  filteredAnimes = computed(() => {
    const animes = this.animesByFilter();
    const searchTerm = this.searchTerm().toLowerCase();

    if (!searchTerm) {
      return animes;
    }

    return animes.filter(a => {
      const term = searchTerm;
      return a.title.toLowerCase().includes(term)
        || (a.titleEnglish?.toLowerCase().includes(term) ?? false)
        || (a.titleJapanese?.toLowerCase().includes(term) ?? false);
    });
  });

  // Pre-compute the 4 sort combinations and cache them
  private sortedAnimesCache = computed(() => {
    const animes = this.filteredAnimes();

    // By release year; titles of the same year always go A-Z
    const sortByDate = (dateOrder: DateSortOrder): Anime[] => {
      return [...animes].sort((a, b) => {
        const yearA = a.releaseYear ?? 0;
        const yearB = b.releaseYear ?? 0;
        if (yearA !== yearB) {
          return dateOrder === 'newest' ? yearB - yearA : yearA - yearB;
        }

        const titleA = a.title.toLowerCase();
        const titleB = b.title.toLowerCase();
        if (titleA < titleB) return -1;
        if (titleA > titleB) return 1;

        return 0;
      });
    };

    const sortByName = (nameOrder: SortOrder): Anime[] => {
      return [...animes].sort((a, b) => {
        const order = a.title.toLowerCase().localeCompare(b.title.toLowerCase());
        return nameOrder === 'asc' ? order : -order;
      });
    };

    const cache: Record<SortKey, Anime[]> = {
      'date-newest': sortByDate('newest'),
      'date-oldest': sortByDate('oldest'),
      'name-asc': sortByName('asc'),
      'name-desc': sortByName('desc'),
    };
    return cache;
  });

  // Simply retrieve from cache - O(1) lookup
  sortedAnimes = computed(() => {
    const cache = this.sortedAnimesCache();
    const key: SortKey = this.sortBy() === 'name'
      ? `name-${this.nameSort()}`
      : `date-${this.dateSort()}`;
    return cache[key];
  });

  noResults = computed(() => {
    const searchActive = this.searchTerm().length > 0;
    const filterActive = this.activeFilter().type !== 'all';
    return this.filteredAnimes().length === 0 && (searchActive || filterActive);
  });

  // Detects if the current filter has no animes at all (before search)
  filterHasNoAnimes = computed(() => {
    const filter = this.activeFilter();
    if (filter.type === 'all') return false;
    return this.animesByFilter().length === 0;
  });

  visibleAnimes = computed(() => {
    const animes = this.sortedAnimes();
    if (this.allAnimesLoaded()) {
      return animes;
    }
    return animes.slice(0, this.initialLoadCount());
  });

  private getPage(page: number) {
    return this.http.get<AnimeListResponse>(`${this.API_URL}?limit=${this.PAGE_SIZE}&page=${page}`);
  }

  changeSearchTerm(term: string) {
    this.searchTerm.set(term);
    this.allAnimesLoaded.set(false);
  }

  changeFilter(filter: Filter) {
    this.activeFilter.set(filter);
    this.allAnimesLoaded.set(false);
  }

  // Cada criterio empieza en su sentido habitual, así el segmento inactivo nunca arrastra un Z-A u Oldest de antes.
  setSortBy(field: SortField) {
    this.sortBy.set(field);
    if (field === 'name') {
      this.nameSort.set('asc');
    } else {
      this.dateSort.set('newest');
    }
  }

  toggleNameSort() {
    this.nameSort.update(current => (current === 'asc' ? 'desc' : 'asc'));
  }

  toggleDateSort() {
    this.dateSort.update(current => (current === 'newest' ? 'oldest' : 'newest'));
  }

  loadAllAnimes() {
    this.allAnimesLoaded.set(true);
  }

  setGalleryColumns(columns: number) {
    if (columns > 0) this.galleryColumns.set(columns);
  }

  clearSearchAndFilters() {
    this.searchTerm.set('');
    this.activeFilter.set({ type: 'all', value: '' });
    this.allAnimesLoaded.set(false);
  }
} 