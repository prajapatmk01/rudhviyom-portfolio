import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { postBySlug } from './posts';

@Component({
  selector: 'app-post',
  imports: [RouterLink],
  templateUrl: './post.html'
})
export class PostPage {
  readonly slug = input('');
  protected readonly post = computed(() => postBySlug(this.slug()));
}
