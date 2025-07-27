import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav [class.scrolled]="isScrolled" class="fixed w-full z-50 transition-all duration-300">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-center h-16">
          <a routerLink="/" class="text-xl font-bold">Portfolio</a>
          
          <button class="md:hidden" (click)="toggleMenu()">
            <span class="block w-6 h-0.5 bg-gray-600 mb-1"></span>
            <span class="block w-6 h-0.5 bg-gray-600 mb-1"></span>
            <span class="block w-6 h-0.5 bg-gray-600"></span>
          </button>

          <ul class="hidden md:flex space-x-8" [class.show-menu]="isMenuOpen">
            <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a></li>
            <li><a routerLink="/about" routerLinkActive="active">About</a></li>
            <li><a routerLink="/projects" routerLinkActive="active">Projects</a></li>
            <li><a routerLink="/skills" routerLinkActive="active">Skills</a></li>
            <li><a routerLink="/contact" routerLinkActive="active">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    nav {
      background: transparent;
      &.scrolled {
        @apply bg-white/90 backdrop-blur-md shadow-lg;
      }
    }
    .active {
      @apply text-blue-600 font-semibold;
    }
    @media (max-width: 768px) {
      .show-menu {
        @apply flex flex-col absolute top-16 left-0 w-full bg-white shadow-lg;
        li {
          @apply p-4 border-b;
        }
      }
    }
  `]
})
export class NavComponent {
  isScrolled = false;
  isMenuOpen = false;

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
