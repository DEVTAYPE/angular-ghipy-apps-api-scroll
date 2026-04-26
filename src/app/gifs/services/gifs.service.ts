import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { map, tap } from 'rxjs';
import { IGif } from '../interfaces/giphy.interface';
import { GifMapper } from '../mapper/gif.mapper';

const loadFromLocalStorage = (): Record<string, IGif[]> => {
  const gifs = localStorage.getItem('gifs');
  return JSON.parse(gifs ?? '{}') ?? {};
};

@Injectable({
  providedIn: 'root',
})
export class GifService {
  private http = inject(HttpClient);

  trendingGifsLoading = signal<boolean>(true);
  trendingGifs = signal<IGif[]>([]);

  searchHistory = signal<Record<string, IGif[]>>(loadFromLocalStorage());
  searchHistoryKeys = computed<string[]>(() => Object.keys(this.searchHistory()));

  saveToLocalStorage = effect(() => {
    localStorage.setItem('gifs', JSON.stringify(this.searchHistory()));
  });

  constructor() {
    this.loadTrendingGifs();
  }

  loadTrendingGifs() {
    this.http
      .get(`${environment.giphyUrl}/stickers/trending?api_key=${environment.giphyApiKey}`, {
        params: {
          limit: 20,
        },
      })
      .subscribe((data: any) => {
        const gifs = GifMapper.mapGiphyItemsToGifArray(data.data);
        this.trendingGifs.set(gifs);
        this.trendingGifsLoading.set(false);
      });
  }

  searchGifs(query: string) {
    // this.trendingGifsLoading.set(true);
    return this.http
      .get(
        `${environment.giphyUrl}/stickers/search?api_key=${environment.giphyApiKey}&q=${query}`,
        {
          params: {
            limit: 20,
          },
        },
      )
      .pipe(
        map((resp: any) => GifMapper.mapGiphyItemsToGifArray(resp.data)),
        tap((items) => {
          this.searchHistory.update((history) => ({
            ...history,
            [query.toLowerCase()]: items,
          }));
        }),
      );
  }

  getHistoryGifs(query: string): IGif[] {
    return this.searchHistory()[query] ?? [];
  }
}
