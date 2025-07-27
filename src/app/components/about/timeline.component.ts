import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  company?: string;
  tech?: string[];
}

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="timeline">
      @for (item of items; track item.year) {
        <div class="timeline-item" data-aos="fade-up">
          <div class="timeline-badge">{{item.year}}</div>
          <div class="timeline-content">
            <h3>{{item.title}}</h3>
            @if (item.company) {
              <h4>{{item.company}}</h4>
            }
            <p>{{item.description}}</p>
            @if (item.tech) {
              <div class="tech-stack">
                @for (tech of item.tech; track tech) {
                  <span class="tech-badge">{{tech}}</span>
                }
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .timeline {
      position: relative;
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 0;
    }

    .timeline::after {
      content: '';
      position: absolute;
      width: 2px;
      background: #3f51b5;
      top: 0;
      bottom: 0;
      left: 50%;
      margin-left: -1px;
    }

    .timeline-item {
      padding: 10px 40px;
      position: relative;
      width: 50%;
      &:nth-child(odd) {
        left: 0;
        .timeline-content { margin-right: 40px; }
      }
      &:nth-child(even) {
        left: 50%;
        .timeline-content { margin-left: 40px; }
      }
    }

    @media (max-width: 768px) {
      .timeline::after { left: 31px; }
      .timeline-item {
        width: 100%;
        padding-left: 70px;
        padding-right: 25px;
        &:nth-child(even) {
          left: 0;
          .timeline-content { margin-left: 0; }
        }
      }
    }
  `]
})
export class TimelineComponent {
  @Input() items: TimelineItem[] = [];
}
