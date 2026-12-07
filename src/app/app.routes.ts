import { Routes } from '@angular/router';
import { Blog } from './blog';
import { Home } from './home';
import { PostPage } from './post';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'blog', component: Blog },
  { path: 'blog/:slug', component: PostPage },
  { path: '**', redirectTo: '' }
];
