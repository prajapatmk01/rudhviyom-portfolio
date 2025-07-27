import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { ProjectService, Project } from '../shared/services/project.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatChipsModule],
  template: `
    <section class="projects-section">
      <div class="container">
        <h1>My Projects</h1>
        <p class="section-description">
          Here are some of my recent projects showcasing data engineering, web development, and cloud solutions
        </p>

        <div class="filter-tabs">
          <button 
            *ngFor="let filter of filters" 
            [class.active]="activeFilter === filter"
            (click)="setFilter(filter)"
            class="filter-btn">
            {{filter}}
          </button>
        </div>

        <div class="projects-grid">
          @for (project of filteredProjects; track project.id) {
            <mat-card class="project-card">
              <img mat-card-image [src]="project.imageUrl" [alt]="project.title" class="project-image">
              <mat-card-header>
                <mat-card-title>{{project.title}}</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <p class="project-description">{{project.description}}</p>
                <div class="technologies">
                  @for (tech of project.technologies; track tech) {
                    <mat-chip color="primary">{{tech}}</mat-chip>
                  }
                </div>
              </mat-card-content>
              <mat-card-actions>
                @if (project.githubUrl) {
                  <a [href]="project.githubUrl" target="_blank" mat-button color="primary">
                    View Code
                  </a>
                }
                @if (project.liveUrl) {
                  <a [href]="project.liveUrl" target="_blank" mat-stroked-button color="accent">
                    Live Demo
                  </a>
                }
              </mat-card-actions>
            </mat-card>
          }
        </div>

        @if (filteredProjects.length === 0) {
          <div class="no-projects">
            <p>No projects found for the selected filter.</p>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .projects-section {
      padding: 4rem 2rem;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 1rem;
      color: #1a1a1a;
    }

    .section-description {
      text-align: center;
      font-size: 1.1rem;
      color: #666;
      margin-bottom: 3rem;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .filter-tabs {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.75rem 1.5rem;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .filter-btn:hover {
      border-color: #1976d2;
      color: #1976d2;
    }

    .filter-btn.active {
      background: #1976d2;
      color: white;
      border-color: #1976d2;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
    }

    .project-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      overflow: hidden;
    }

    .project-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    }

    .project-image {
      height: 200px;
      object-fit: cover;
    }

    .project-description {
      color: #666;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .technologies {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .no-projects {
      text-align: center;
      padding: 3rem;
      color: #666;
    }

    @media (max-width: 768px) {
      h1 {
        font-size: 2rem;
      }

      .projects-grid {
        grid-template-columns: 1fr;
      }

      .filter-tabs {
        gap: 0.5rem;
      }

      .filter-btn {
        padding: 0.5rem 1rem;
        font-size: 0.9rem;
      }
    }
  `]
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  activeFilter = 'All';
  filters = ['All', 'Data Engineering', 'Web Development', 'Cloud Solutions', 'Machine Learning'];

  constructor(
    private projectService: ProjectService,
    private seoService: SeoService
  ) {}

  ngOnInit() {
    this.projects = this.projectService.getProjects();
    this.filteredProjects = this.projects;
    
    this.seoService.updateMeta({
      title: 'Projects - Data Engineering & Development Portfolio',
      description: 'Browse my portfolio of data engineering projects, web applications, and cloud solutions built with modern technologies.'
    });
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
    
    if (filter === 'All') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(project => {
        const projectCategories = this.getProjectCategories(project);
        return projectCategories.includes(filter);
      });
    }
  }

  private getProjectCategories(project: Project): string[] {
    const categories: string[] = [];
    
    // Check technologies to determine categories
    const dataEngTech = ['Apache Beam', 'BigQuery', 'Pub/Sub', 'Dataflow', 'Python', 'GCP'];
    const webDevTech = ['Angular', 'React', 'TypeScript', 'Node.js', 'JavaScript', 'HTML', 'CSS'];
    const cloudTech = ['GCP', 'AWS', 'Docker', 'Kubernetes', 'Terraform'];
    const mlTech = ['Vertex AI', 'MLflow', 'TensorFlow', 'Python', 'Jupyter'];
    
    const projectTech = project.technologies.map(tech => tech.toLowerCase());
    
    if (dataEngTech.some(tech => projectTech.includes(tech.toLowerCase()))) {
      categories.push('Data Engineering');
    }
    
    if (webDevTech.some(tech => projectTech.includes(tech.toLowerCase()))) {
      categories.push('Web Development');
    }
    
    if (cloudTech.some(tech => projectTech.includes(tech.toLowerCase()))) {
      categories.push('Cloud Solutions');
    }
    
    if (mlTech.some(tech => projectTech.includes(tech.toLowerCase()))) {
      categories.push('Machine Learning');
    }
    
    return categories;
  }
}
