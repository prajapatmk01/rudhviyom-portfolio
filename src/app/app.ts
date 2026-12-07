import { Component, HostListener, signal } from '@angular/core';
import { profile } from './profile';

@Component({
  selector: 'app-root',
  templateUrl: './app.html'
})
export class App {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);
  protected readonly glowX = signal(-400);
  protected readonly glowY = signal(-400);
  protected readonly openWork = signal(0);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected selectWork(index: number): void {
    this.openWork.set(index);
  }

  @HostListener('document:pointermove', ['$event'])
  protected moveGlow(event: PointerEvent): void {
    this.glowX.set(event.clientX);
    this.glowY.set(event.clientY);
  }
}
