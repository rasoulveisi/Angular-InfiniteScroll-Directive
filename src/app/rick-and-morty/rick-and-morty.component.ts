import { Component, OnInit, inject, signal } from '@angular/core';
import { ICharacterResult, IGetCharacter } from '../@core/models/rickandmorty.model';
import { DropdownComponent } from '../shared/components/dropdown/dropdown.component';
import { InfiniteScrollDirective } from '../shared/directive/infinite-scroll.directive';
import { RickAndMortyService } from '../@core/services/rickandmorty.service';

@Component({
  selector: 'app-rick-and-morty',
  imports: [DropdownComponent, InfiniteScrollDirective],
  templateUrl: './rick-and-morty.component.html',
  styleUrls: ['./rick-and-morty.component.scss']
})
export class RickAndMortyComponent implements OnInit {

  readonly loading = signal(false);
  page: number = 0;
  readonly rickAndMortyResults = signal<ICharacterResult[]>([]);
  selectedStatus: 'alive' | 'dead' | 'unknown' | '' = '';
  status = [
    { id: 1, name: 'alive' },
    { id: 2, name: 'dead' },
    { id: 3, name: 'unknown' },
  ]

  private readonly rickAndMorty = inject(RickAndMortyService);

  ngOnInit(): void {
    this.getResult();
  }

  loadMore() {
    if (this.loading()) return
    this.loading.set(true);
    this.page++;
    this.getResult();
  }

  getResult() {
    this.loading.set(true);
    this.rickAndMorty.getRickAndMorty(this.page, this.selectedStatus).subscribe((result: IGetCharacter) => {
      this.rickAndMortyResults.update(items => [...items, ...result.results]);
      this.loading.set(false);
    },
      error => {
        this.loading.set(false);
      })
  }

  onSelectStatus(event: { id: number, name: string }) {
    this.selectedStatus = event.name as 'alive' | 'dead' | 'unknown';
    this.rickAndMortyResults.set([]);
    this.getResult();
  }
}
