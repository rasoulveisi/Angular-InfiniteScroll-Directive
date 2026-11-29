import type { Mock } from 'vitest';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { InfiniteScrollDirective } from './infinite-scroll.directive';

@Component({
  imports: [InfiniteScrollDirective],
  template: '<div infiniteScroll [threshold]="threshold"></div>'
})
class TestHostComponent {
  threshold = 50;
}

describe('InfiniteScrollDirective', () => {
  let directive: InfiniteScrollDirective;
  let onScrollReachedSpy: Mock<(value: boolean) => void>;

  const createScrollEvent = (scrollTop: number, scrollHeight: number, clientHeight: number): Event => {
    return {
      target: {
        scrollTop,
        scrollHeight,
        clientHeight,
      },
    } as unknown as Event;
  };

  beforeEach(() => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    directive = fixture.debugElement.query(By.directive(InfiniteScrollDirective)).injector.get(InfiniteScrollDirective);
    onScrollReachedSpy = vi.fn<(value: boolean) => void>();
    directive.scrollEndReached.subscribe(onScrollReachedSpy);
  });

  it('should emit when scroll passes threshold going downward', () => {
    directive.onScroll(createScrollEvent(20, 100, 50));
    directive.onScroll(createScrollEvent(50, 100, 50));

    expect(onScrollReachedSpy).toHaveBeenCalledTimes(1);
  });

  it('should not emit for upward scroll movement', () => {
    directive.onScroll(createScrollEvent(49, 200, 100));
    directive.onScroll(createScrollEvent(40, 200, 100));
    directive.onScroll(createScrollEvent(20, 200, 100));

    directive.onScroll(createScrollEvent(60, 200, 100));

    expect(onScrollReachedSpy).toHaveBeenCalledTimes(1);
  });

  it('should guard against no scrollable content', () => {
    directive.onScroll(createScrollEvent(10, 100, 100));
    directive.onScroll(createScrollEvent(80, 100, 100));

    expect(onScrollReachedSpy).not.toHaveBeenCalled();
  });

  it('should emit again when content height is appended', () => {
    directive.onScroll(createScrollEvent(40, 150, 100));
    directive.onScroll(createScrollEvent(70, 220, 100));

    expect(onScrollReachedSpy).toHaveBeenCalledTimes(2);
  });

  it('should allow a second emission after list reset', () => {
    directive.onScroll(createScrollEvent(70, 180, 100));
    directive.onScroll(createScrollEvent(20, 120, 100));
    directive.onScroll(createScrollEvent(30, 120, 100));

    expect(onScrollReachedSpy).toHaveBeenCalledTimes(2);
  });
});
