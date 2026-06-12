import {
  Directive,
  ElementRef,
  HostListener,
  Input
} from '@angular/core';

@Directive({
  selector: '[appTrackClick]',
  standalone: true
})
export class TrackClickDirective {

  @Input() trackingTag = '';

  constructor(
    private elementRef: ElementRef
  ) {}

  @HostListener('click')
  onClick() {

    console.log(
      'Tracking:',
      this.trackingTag
    );

  }

}