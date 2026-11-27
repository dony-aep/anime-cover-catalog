import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';

describe('FavoritesService', () => {
  const STORAGE_KEY = 'anime_favorites';

  afterEach(() => {
    localStorage.removeItem(STORAGE_KEY);
  });

  it('loads the stored titles', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(['Ao no Hako', 'Frieren']));
    expect(TestBed.inject(FavoritesService).getFavoriteTitles()).toEqual(['Ao no Hako', 'Frieren']);
  });

  it('ignores a stored value that is not an array', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify('abc'));
    expect(TestBed.inject(FavoritesService).favoritesCount()).toBe(0);
  });

  it('drops entries that are not strings', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(['Ao no Hako', 3, null]));
    expect(TestBed.inject(FavoritesService).getFavoriteTitles()).toEqual(['Ao no Hako']);
  });
});
