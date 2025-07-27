import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
}

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatChipsModule],
  template: `
    <mat-card class="project-card h-full" data-aos="fade-up">
      <img mat-card-image [src]="project.image" [alt]="project.title">
      <mat-card-content>
        <h3 class="text-xl font-bold mb-2">{{project.title}}</h3>
        <p class="mb-4">{{project.description}}</p>
        <mat-chip-set>
          @for (tag of project.tags; track tag) {
            <mat-chip>{{tag}}</mat-chip>
          }
        </mat-chip-set>
      </mat-card-content>
      <mat-card-actions class="flex justify-end gap-2">
        @if (project.github) {
          <a mat-button [href]="project.github" target="_blank">GitHub</a>
        }
        @if (project.demo) {
          <a mat-raised-button color="primary" [href]="project.demo" target="_blank">Live Demo</a>
        }
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .project-card {
      transition: transform 0.3s ease;
      &:hover {
        transform: translateY(-5px);
      }
    }
  `]
})
export class ProjectCardComponent {
  @Input() project!: Project;
}
