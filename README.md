# Angular InfiniteScroll Directive

## Purpose

Small Angular 22 demo with standalone components, signals and built-in control flow. It uses a custom directive to emit `scrollEndReached` when the user scrolls near the bottom of a container.

The project includes two screens:

- GitHub user list with search and pagination.
- Rick and Morty character list with filtering and pagination.

## Features

- Reusable attribute directive: `[infiniteScroll]`.
- Configurable `threshold` input (percentage of scroll distance).
- No false positives when:
  - the list cannot scroll (container height is enough for content),
  - the user scrolls upward,
  - or list size is reset.
- Stable trigger behavior:
  - emits only once per downward scroll pass,
  - allows another emit after content append or when the consumer scrolls up/down again.

## Quick start

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Directive usage

```html
<div
  infiniteScroll
  [threshold]="85"
  (scrollEndReached)="loadMore()"
  class="table-container"
></div>
```

```ts
import { Component, signal } from '@angular/core';
import { InfiniteScrollDirective } from './infinite-scroll.directive';

@Component({
  imports: [InfiniteScrollDirective],
  templateUrl: './list.component.html'
})
export class ListComponent {
  loading = signal(false);
  endReached = signal(false);

  loadMore() {
    if (this.loading() || this.endReached()) return;

    this.loading.set(true);
    // call API page++
    // on success: append items
    // on failure: show retry UI and call loading.set(false)
    // the user can retry by scrolling near bottom again after an upward movement
  }
}
```

If a page request fails and content height does not grow, the next retry can still happen when the user scrolls down again after moving up, as long as the consumer keeps request overlap blocked with a `loading` guard.

## Test commands (Vitest)

```bash
npm test -- --watch=false --include src/app/shared/directive/infinite-scroll.directive.spec.ts
```

## Known limits

- No virtual scrolling or windowing.
- No request debouncing in the directive itself.
- API state (loading, retry, exhausted) is handled in the host component.

## What I learned

- Guarding against `scrollHeight === clientHeight` avoids division-by-zero errors.
- Retry behavior is more reliable when the directive emits once per scroll direction pass and the component owns the loading/exhausted guards.
- DOM reset and content append need to be treated as state transitions in the scroll listener.
