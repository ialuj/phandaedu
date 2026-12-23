import { Directive, ElementRef, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit {
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    const nativeEl = this.el.nativeElement;
    this.renderer.addClass(nativeEl, 'opacity-0');
    this.renderer.addClass(nativeEl, 'translate-y-6');
    this.renderer.addClass(nativeEl, 'transition-all');
    this.renderer.addClass(nativeEl, 'duration-700');
    this.renderer.addClass(nativeEl, 'ease-out');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.renderer.removeClass(nativeEl, 'opacity-0');
            this.renderer.removeClass(nativeEl, 'translate-y-6');
            this.renderer.addClass(nativeEl, 'opacity-100');
            this.renderer.addClass(nativeEl, 'translate-y-0');
            observer.unobserve(nativeEl);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(nativeEl);
  }
}
