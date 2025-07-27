import { Routes } from '@angular/router';
import { HomeNew } from './components/home-new/home-new';
import { AboutNew } from './components/about-new/about-new';
import { ProjectsComponent } from './components/projects/projects.component';
import { SkillsNew } from './components/skills-new/skills-new';
import { ContactNew } from './components/contact-new/contact-new';

export const routes: Routes = [
  { path: '', component: HomeNew },
  { path: 'home', component: HomeNew },
  { path: 'about', component: AboutNew },
  { path: 'projects', component: ProjectsComponent },
  { path: 'skills', component: SkillsNew },
  { path: 'contact', component: ContactNew },
  { path: '**', redirectTo: '' }
];
