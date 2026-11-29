import { Component, inject, signal } from '@angular/core';
import { ISearchResponse, IUser, IOrderType } from '../@core/models/github.model';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollDirective } from '../shared/directive/infinite-scroll.directive';
import { GithubService } from '../@core/services/github.service';

@Component({
  selector: 'app-github',
  imports: [FormsModule, InfiniteScrollDirective],
  templateUrl: './github.component.html',
  styleUrls: ['./github.component.scss']
})
export class GithubComponent {

  readonly searchResults = signal<IUser[]>([]);
  readonly keyword = signal('');
  readonly loading = signal(false);
  page: number = 0;
  perPage: number = 40;
  orderType: IOrderType = 'desc';
  isScroll: boolean = false;

  private readonly github = inject(GithubService);

  onSearchClicked() {
    this.getResult(this.isScroll);
  }

  loadMore() {
    if (this.loading()) return
    this.loading.set(true);
    this.page++;
    this.isScroll = true;
    this.getResult(this.isScroll);
  }

  getResult(isScroll: boolean) {
    this.loading.set(true);
    this.github.getSearchResult(this.keyword(), this.page, this.perPage, this.orderType).subscribe((result: ISearchResponse) => {
      if (isScroll) { this.searchResults.update(items => [...items, ...result.items]); } else {
        this.searchResults.set(result.items);
      }
      this.loading.set(false);
      this.isScroll = false;
    },
      error => {
        this.loading.set(false);
        this.isScroll = false;
      })
  }


  onReset() {
    this.searchResults.set([]);
  }
}
