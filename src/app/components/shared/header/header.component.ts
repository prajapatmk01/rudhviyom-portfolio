import { Component, HostListener } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, RouterLink, RouterLinkActive],
  template: `
    <mat-toolbar [class.scrolled]="isScrolled" class="fixed w-full z-50 transition-all duration-300">
      <span class="flex-grow">Portfolio</span>
      <nav class="hidden md:flex gap-4">
        <a mat-button routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
        <a mat-button routerLink="/about" routerLinkActive="active">About</a>
        <a mat-button routerLink="/projects" routerLinkActive="active">Projects</a>
        <a mat-button routerLink="/skills" routerLinkActive="active">Skills</a>
        <a mat-button routerLink="/contact" routerLinkActive="active">Contact</a>
      </nav>
    </mat-toolbar>
  `,
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }
}
