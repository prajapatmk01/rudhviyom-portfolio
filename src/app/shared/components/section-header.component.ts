import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <div class="section-header" [attr.data-aos]="'fade-up'">
      <h2 class="text-3xl font-bold text-center mb-8">{{title}}</h2>
      @if (subtitle) {
        <p class="text-center text-gray-600 mb-12">{{subtitle}}</p>
      }
    </div>
  `
})
export class SectionHeaderComponent {
  @Input() title!: string;
  @Input() subtitle?: string;
}
