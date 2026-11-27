import { Component, ChangeDetectionStrategy, OnInit, inject, signal, input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ModalService } from '../../services/modal.service';
import { LucideCheck, LucideCirclePlay, LucideLink, LucideVideoOff, LucideX } from '@lucide/angular';
import { Anime } from '../../models/anime.model';

@Component({
  selector: 'app-trailer-modal',
  imports: [LucideCheck, LucideCirclePlay, LucideLink, LucideVideoOff, LucideX],
  templateUrl: './trailer-modal.component.html',
  styleUrls: ['./trailer-modal.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrailerModalComponent implements OnInit {
  anime = input.required<Anime>();
  
  sanitizedTrailerUrl: SafeResourceUrl | null = null;
  videoId: string | null = null;
  copyState = signal<'idle' | 'copied'>('idle');

  private sanitizer = inject(DomSanitizer);
  private modalService = inject(ModalService);

  ngOnInit() {
    this.videoId = this.extractYouTubeId(this.anime().trailerUrl);
    if (this.videoId) {
      const embedUrl = `https://www.youtube.com/embed/${this.videoId}?autoplay=0&rel=0&modestbranding=1&color=white`;
      this.sanitizedTrailerUrl = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
    }
  }
  
  extractYouTubeId(url: string | null): string | null {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  }

  close() {
    this.modalService.close();
  }

  async copyTrailerUrl() {
    const { trailerUrl } = this.anime();
    if (this.copyState() === 'copied' || !trailerUrl) return;

    try {
        await navigator.clipboard.writeText(trailerUrl);
        this.copyState.set('copied');
        setTimeout(() => {
          this.copyState.set('idle');
        }, 2000);
    } catch (err) {
        console.error('Failed to copy trailer URL: ', err);
    }
  }
} 