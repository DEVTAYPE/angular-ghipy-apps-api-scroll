import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GifService } from '../../services/gifs.service';
import { GifList } from '../../components/gifs-list-page/gif-list/gif-list';

@Component({
  selector: 'app-gif-history',
  imports: [GifList],
  templateUrl: './gif-history.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class GifHistory {
  query = toSignal(inject(ActivatedRoute).params.pipe(map((params) => params['query'])));

  gifService = inject(GifService);
  gifsByKey = computed(() => {
    return this.gifService.getHistoryGifs(this.query());
  });
}
