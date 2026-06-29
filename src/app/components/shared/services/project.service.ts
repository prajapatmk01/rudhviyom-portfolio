import { Injectable } from '@angular/core';

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  categories: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private projects: Project[] = [
    {
      id: 1,
      title: 'GCP Data Pipeline',
      description: 'Developed real-time data pipelines using Apache Beam and GCP services to process millions of records daily with automatic scaling and error handling.',
      technologies: ['Python', 'Apache Beam', 'GCP', 'BigQuery', 'Pub/Sub', 'Dataflow'],
      imageUrl: 'assets/projects/pipeline.jpg',
      githubUrl: 'https://github.com/yourusername/gcp-pipeline',
      featured: true,
      categories: ['Data Engineering', 'Cloud Solutions']
    },
    {
      id: 2,
      title: 'E-commerce Analytics Dashboard',
      description: 'Built a comprehensive analytics dashboard for e-commerce data using Angular, D3.js, and real-time data visualization with interactive charts.',
      technologies: ['Angular', 'TypeScript', 'D3.js', 'Node.js', 'PostgreSQL', 'Docker'],
      imageUrl: 'assets/projects/dashboard.jpg',
      githubUrl: 'https://github.com/yourusername/analytics-dashboard',
      liveUrl: 'https://analytics-demo.example.com',
      featured: true,
      categories: ['Web Development']
    },
    {
      id: 3,
      title: 'Machine Learning Model Deployment',
      description: 'Automated ML model deployment pipeline on GCP using Vertex AI, with CI/CD integration and model monitoring capabilities.',
      technologies: ['Python', 'Vertex AI', 'Docker', 'Kubernetes', 'MLflow', 'FastAPI'],
      imageUrl: 'assets/projects/ml-deployment.jpg',
      githubUrl: 'https://github.com/yourusername/ml-deployment',
      featured: true,
      categories: ['Machine Learning', 'Cloud Solutions']
    },
    {
      id: 4,
      title: 'Real-time Chat Application',
      description: 'Full-stack real-time chat application with user authentication, room management, and message history using modern web technologies.',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT', 'Material-UI'],
      imageUrl: 'assets/projects/chat-app.jpg',
      githubUrl: 'https://github.com/yourusername/chat-app',
      liveUrl: 'https://chat-demo.example.com',
      featured: false,
      categories: ['Web Development']
    },
    {
      id: 5,
      title: 'Serverless Data Processing',
      description: 'Serverless architecture for processing data streams using Google Cloud Functions, triggered by Pub/Sub events with automatic scaling.',
      technologies: ['Python', 'Cloud Functions', 'Pub/Sub', 'BigQuery', 'Cloud Storage', 'Terraform'],
      imageUrl: 'assets/projects/serverless.jpg',
      githubUrl: 'https://github.com/yourusername/serverless-processing',
      featured: false,
      categories: ['Data Engineering', 'Cloud Solutions']
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'Modern portfolio website built with Angular 20, featuring responsive design, SSR, and optimized performance with Lighthouse score of 95+.',
      technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'SSR', 'PWA', 'Material Design'],
      imageUrl: 'assets/projects/portfolio.jpg',
      githubUrl: 'https://github.com/yourusername/portfolio',
      liveUrl: 'https://portfolio.example.com',
      featured: false,
      categories: ['Web Development']
    }
  ];

  getProjects(): Project[] {
    return this.projects;
  }

  getProjectById(id: number): Project | undefined {
    return this.projects.find(project => project.id === id);
  }

  getFeaturedProjects(): Project[] {
    return this.projects.filter(p => p.featured);
  }
}
