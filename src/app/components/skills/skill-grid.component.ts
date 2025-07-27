import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { SectionHeaderComponent } from '../../shared/components/section-header.component';

interface Skill {
  name: string;
  level: number;
  category: string;
  icon?: string;
}

@Component({
  selector: 'app-skill-grid',
  standalone: true,
  imports: [CommonModule, MatProgressBarModule, SectionHeaderComponent],
  template: `
    <section class="py-16">
      <app-section-header 
        title="Skills & Technologies"
        subtitle="My technical skills and areas of expertise"
      />
      
      @for (category of categories; track category) {
        <div class="mb-12" [attr.data-aos]="'fade-up'">
          <h3 class="text-xl font-bold mb-6">{{category}}</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (skill of getSkillsByCategory(category); track skill.name) {
              <div class="skill-card">
                <div class="flex items-center mb-2">
                  @if (skill.icon) {
                    <img [src]="skill.icon" [alt]="skill.name" class="w-6 h-6 mr-2">
                  }
                  <span>{{skill.name}}</span>
                </div>
                <mat-progress-bar 
                  [value]="skill.level"
                  class="custom-progress"
                >
                </mat-progress-bar>
              </div>
            }
          </div>
        </div>
      }
    </section>
  `,
  styles: [`
    .skill-card {
      @apply p-4 bg-white rounded-lg shadow-sm;
    }
    .custom-progress {
      height: 8px;
      border-radius: 4px;
    }
  `]
})
export class SkillGridComponent {
  skills: Skill[] = [
    { name: 'Python', level: 90, category: 'Languages', icon: 'assets/icons/python.svg' },
    { name: 'Apache Beam', level: 85, category: 'Data Engineering', icon: 'assets/icons/beam.svg' },
    { name: 'GCP', level: 88, category: 'Cloud', icon: 'assets/icons/gcp.svg' },
    // Add more skills
  ];

  get categories(): string[] {
    return [...new Set(this.skills.map(s => s.category))];
  }

  getSkillsByCategory(category: string): Skill[] {
    return this.skills.filter(s => s.category === category);
  }
}
