import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { Post, posts } from './posts';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.html'
})
export class Blog {
  protected readonly posts = posts;
  protected readonly selected = signal<Post | null>(null);
  private readonly note = viewChild<ElementRef<HTMLDialogElement>>('note');

  protected open(post: Post): void {
    this.selected.set(post);
    const dialog = this.note()?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  protected close(): void {
    this.note()?.nativeElement.close();
  }

  protected backdrop(event: MouseEvent): void {
    if (event.target === this.note()?.nativeElement) {
      this.close();
    }
  }

  protected clear(): void {
    this.selected.set(null);
  }
}
