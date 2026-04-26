import { IGif } from '../interfaces/giphy.interface';

export class GifMapper {
  static mapGiphyItemToGif(item: any): IGif {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url,
    };
  }

  static mapGiphyItemsToGifArray(items: any[]): IGif[] {
    return items.map(this.mapGiphyItemToGif);
  }
}
