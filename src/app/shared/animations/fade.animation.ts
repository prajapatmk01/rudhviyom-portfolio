import { trigger, transition, style, animate } from '@angular/animations';

export const fadeAnimation = trigger('fadeAnimation', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(20px)' }),
    animate('0.3s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
  ]),
  transition(':leave', [
    animate('0.3s ease-in', style({ opacity: 0, transform: 'translateY(20px)' }))
  ])
]);

export const slideAnimation = trigger('slideAnimation', [
  transition(':enter', [
    style({ transform: 'translateX(-100%)' }),
    animate('0.3s ease-out', style({ transform: 'translateX(0)' }))
  ]),
  transition(':leave', [
    animate('0.3s ease-in', style({ transform: 'translateX(100%)' }))
  ])
]);
