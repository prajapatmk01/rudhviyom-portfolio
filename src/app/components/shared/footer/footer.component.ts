import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-gray-900 text-white py-12">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="footer-section">
            <h3 class="text-xl font-bold mb-4">Contact</h3>
            <p>Email: your.email@example.com</p>
            <p>Location: Your Location</p>
          </div>
          <div class="footer-section">
            <h3 class="text-xl font-bold mb-4">Quick Links</h3>
            <ul class="space-y-2">
              <li><a routerLink="/about">About</a></li>
              <li><a routerLink="/projects">Projects</a></li>
              <li><a routerLink="/skills">Skills</a></li>
              <li><a routerLink="/contact">Contact</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3 class="text-xl font-bold mb-4">Connect</h3>
            <div class="flex space-x-4">
              <a href="https://github.com/yourusername" target="_blank" class="hover:text-primary">
                <i class="fab fa-github text-2xl"></i>
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" class="hover:text-primary">
                <i class="fab fa-linkedin text-2xl"></i>
              </a>
            </div>
          </div>
        </div>
        <div class="text-center mt-8 pt-8 border-t border-gray-800">
          <p>&copy; {{currentYear}} Your Name. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
