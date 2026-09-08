import { Directive, EventEmitter, HostListener, Input, Output } from "@angular/core";

@Directive({
  selector: "[infinitScroll]",
})
export class infinitScrollDirective {
  @Input() threshold:number = 85;
  @Output() scrollEndReached = new EventEmitter<boolean>();
  previousValues = { scrollTop: 0, scrollHeight: 0 };
  private hasTriggered = false;

  @HostListener("scroll", ["$event"])
  onScroll(event: Event) {
    const element = event.target as HTMLElement;
    const scrollTop = element.scrollTop;
    const scrollHeight = element.scrollHeight;
    const clientHeight = element.clientHeight;

    const maxScrollDistance = scrollHeight - clientHeight;

    if (maxScrollDistance <= 0) {
      this.previousValues = { scrollTop, scrollHeight };
      this.hasTriggered = false;
      return;
    }

    const scrollPercentage = (scrollTop / maxScrollDistance) * 100;
    const isHeightReduced = this.previousValues.scrollHeight > scrollHeight;
    const isHeightIncreased = scrollHeight > this.previousValues.scrollHeight;

    const isScrollDown = scrollTop > this.previousValues.scrollTop;

    if (isHeightReduced || !isScrollDown) {
      this.hasTriggered = false;
    }

    if (isHeightIncreased) {
      this.hasTriggered = false;
    }

    if (isScrollDown && !this.hasTriggered && scrollPercentage >= this.threshold) {
      this.hasTriggered = true;
      this.scrollEndReached.emit(true);
    }

    this.previousValues = {
      scrollTop,
      scrollHeight,
    };
  }
}
