import { infinitScrollDirective } from './infinite-scroll.directive';

describe('infinitScrollDirective', () => {
  let directive: infinitScrollDirective;
  let onScrollReachedSpy: jasmine.Spy;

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
    directive = new infinitScrollDirective();
    onScrollReachedSpy = jasmine.createSpy();
    directive.scrollEndReached.subscribe(onScrollReachedSpy);
    directive.threshold = 50;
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
