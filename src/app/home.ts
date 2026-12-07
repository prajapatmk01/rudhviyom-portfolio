import { Component, signal } from '@angular/core';
import { profile } from './profile';

@Component({
  selector: 'app-home',
  templateUrl: './home.html'
})
export class Home {
  protected readonly profile = profile;
  protected readonly openWork = signal(0);

  protected selectWork(index: number): void {
    this.openWork.set(index);
  }
}
