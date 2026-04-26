import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { GifList } from '../../components/gifs-list-page/gif-list/gif-list';
import { GifService } from '../../services/gifs.service';
import { IGif } from '../../interfaces/giphy.interface';

@Component({
  selector: 'app-search-page',
  imports: [GifList],
  templateUrl: './search-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SearchPage {
  querySearch = inject(GifService);
  gifs = signal<IGif[]>([]);

  onSearch(query: string) {
    console.log('Tap');
    this.querySearch.searchGifs(query).subscribe((resp: any) => {
      this.gifs.set(resp);
    });
  }
}
