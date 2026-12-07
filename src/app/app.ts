import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { profile } from './profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html'
})
export class App {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);
  protected readonly glowX = signal(-400);
  protected readonly glowY = signal(-400);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:pointermove', ['$event'])
  protected moveGlow(event: PointerEvent): void {
    this.glowX.set(event.clientX);
    this.glowY.set(event.clientY);
  }
}
