import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);
  currentTheme = signal<'light' | 'dark'>('light');

  constructor() {
    if (this.isBrowser) {
      const storedTheme = localStorage.getItem('theme');
      if (storedTheme === 'light' || storedTheme === 'dark') {
        this.currentTheme.set(storedTheme);
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.currentTheme.set(prefersDark ? 'dark' : 'light');
      }
    }

    effect(() => {
        if (this.isBrowser) {
            const root = document.documentElement;
            // Las transiciones de hover también animan los colores; sin anularlas el cambio de
            // tema se ve escalonado. El reflow aplica los colores nuevos antes de reactivarlas.
            root.classList.add('theme-switching');
            root.classList.toggle('dark-mode', this.currentTheme() === 'dark');
            void root.offsetWidth;
            requestAnimationFrame(() => root.classList.remove('theme-switching'));
            localStorage.setItem('theme', this.currentTheme());
        }
    });
  }

  toggleTheme() {
    this.currentTheme.update(theme => (theme === 'light' ? 'dark' : 'light'));
  }
} 