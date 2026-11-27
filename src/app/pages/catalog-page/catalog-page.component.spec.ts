import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { CatalogPageComponent } from './catalog-page.component';
import { AnimeService } from '../../services/anime.service';
import { Anime, AnimeListResponse } from '../../models/anime.model';

const romance: Anime = {
  slug: 'ao-no-hako',
  title: 'Ao no Hako',
  titleEnglish: null,
  titleJapanese: null,
  images: {
    cover: 'https://example.com/assets/AnimeImages/ao-no-hako.jpg',
    thumb: 'https://example.com/assets/AnimeImages_thumbs/ao-no-hako.webp',
    alternatives: [],
    alternativesThumbs: [],
  },
  releaseYear: 2024,
  studios: [],
  type: 'TV',
  demographic: null,
  themes: [],
  genres: ['Romance'],
  explicitGenres: [],
  episodes: 25,
  synopsis: '',
  trailerUrl: null,
};

describe('CatalogPageComponent', () => {
  async function openRoute(type: string, value: string) {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ type, value })) } },
      ],
    });
    // Solo interesa el effect que traduce la ruta en filtro, no la galería.
    TestBed.overrideComponent(CatalogPageComponent, { set: { template: '', imports: [] } });
    TestBed.createComponent(CatalogPageComponent);

    const response: AnimeListResponse = {
      data: [romance],
      meta: { page: 1, limit: 100, total: 1, totalPages: 1 },
    };
    TestBed.tick();
    TestBed.inject(HttpTestingController).expectOne('/api/v1/animes?limit=100&page=1').flush(response);
    await new Promise(resolve => setTimeout(resolve));
    TestBed.tick();
    return TestBed.inject(AnimeService);
  }

  it('applies a filter from a valid route', async () => {
    const animeService = await openRoute('genre', 'romance');
    expect(animeService.activeFilter()).toEqual({ type: 'genre', value: 'Romance' });
  });

  it('ignores a filter type that does not exist', async () => {
    const animeService = await openRoute('foo', 'romance');
    expect(animeService.activeFilter()).toEqual({ type: 'all', value: '' });
  });
});
