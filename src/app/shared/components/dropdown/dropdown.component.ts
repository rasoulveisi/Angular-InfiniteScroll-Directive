import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-dropdown',
  host: { '(document:click)': 'handleClick($event)' },
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss']
})
export class DropdownComponent {
  readonly list = input<{ id: number; name: string }[]>([]);
  readonly onSelect = output<{ id: number; name: string }>();
  readonly isDropdownOpen = signal(false);
  readonly selectedLabel = signal('Select a sort');

  handleClick(event: MouseEvent) {
    const clickedElement = event.target as HTMLElement;
    const filterPopup = document.getElementById('dropdown');

    if (filterPopup && !filterPopup.contains(clickedElement)) {
      this.isDropdownOpen.set(false);
    }
  }

  toggleDropdown() {
    this.isDropdownOpen.update(open => !open);
  }

  onSelectItem(selected: { id: number; name: string }) {
    this.selectedLabel.set(selected.name);
    this.onSelect.emit(selected);
    this.isDropdownOpen.set(false);
  }
}
