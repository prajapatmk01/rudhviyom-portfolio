import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { ProjectService, Project } from '../shared/services/project.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatChipsModule, MatIconModule],
  template: `
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="gradient-text">Hello, I'm Rudhviyom</h1>
        <h2 class="subtitle">Data Engineer & Full Stack Developer</h2>
        <p class="bio">Building scalable GCP data pipelines and high-performance modern web applications.</p>
        <div class="actions">
          <button mat-raised-button color="primary" routerLink="/projects">View My Work</button>
          <a mat-stroked-button color="accent" href="assets/resume.pdf" target="_blank">Download Resume</a>
        </div>
      </div>
    </section>

    <section class="featured-projects">
      <div class="container">
        <h3>Featured Projects</h3>
        <div class="projects-grid">
          @defer (on viewport) {
            @for (project of featuredProjects; track project.id) {
              <mat-card class="project-card">
                <img mat-card-image [src]="project.imageUrl" [alt]="project.title" class="project-image">
                <mat-card-header>
                  <mat-card-title>{{project.title}}</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                  <p class="project-description">{{project.description}}</p>
                  <div class="technologies">
                    @for (tech of project.technologies; track tech) {
                      <mat-chip class="small-chip" color="primary">{{tech}}</mat-chip>
                    }
                  </div>
                </mat-card-content>
                <mat-card-actions>
                  <a [href]="project.githubUrl" target="_blank" mat-button>Code</a>
                  @if (project.liveUrl) {
                    <a [href]="project.liveUrl" target="_blank" mat-button color="primary">Demo</a>
                  }
                </mat-card-actions>
              </mat-card>
            }
          } @placeholder {
            <div class="loading-placeholder">Loading projects...</div>
          }
        </div>
        <div class="actions centered">
          <button mat-button color="primary" routerLink="/projects">
            View All Projects <mat-icon>arrow_forward</mat-icon>
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .hero-section {
      min-height: 60vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      background: #fbfbfb;
      padding: 2rem;
    }
    .gradient-text {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      background: linear-gradient(45deg, #1976d2, #64b5f6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 1rem;
    }
    .subtitle {
      font-size: 1.5rem;
      color: #444;
      margin-bottom: 1.5rem;
    }
    .bio {
      max-width: 600px;
      margin: 0 auto 2rem;
      font-size: 1.1rem;
      color: #666;
      line-height: 1.6;
    }
    .featured-projects {
      padding: 5rem 0;
      background: white;
      h3 {
        text-align: center;
        font-size: 2rem;
        margin-bottom: 3rem;
      }
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
    }
    .project-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      transition: transform 0.3s ease;
    }
    .project-card:hover {
      transform: translateY(-8px);
    }
    .project-image {
      height: 180px;
      object-fit: cover;
    }
    .technologies {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 1rem;
    }
    .small-chip {
      font-size: 0.75rem;
      min-height: 24px;
    }
    .centered {
      display: flex;
      justify-content: center;
    }
  `]
})
export class HomeComponent implements OnInit {
  featuredProjects: Project[] = [];

  constructor(
    private projectService: ProjectService,
    private seoService: SeoService
  ) {}

  ngOnInit() {
    this.featuredProjects = this.projectService.getFeaturedProjects();

    this.seoService.updateMeta({
      title: 'Rudhviyom | Data Engineer & Full Stack Developer',
      description: 'Building scalable GCP data pipelines and high-performance modern web applications.'
    });
  }
}
