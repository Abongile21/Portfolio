import { Component, OnInit, HostListener } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { InteractionSoundService } from '../../../Services/interaction-sound.service';

@Component({
  selector: 'app-resume-view',
  standalone: false,
  templateUrl: './resume-view.component.html',
  styleUrls: ['./resume-view.component.css']
})
export class ResumeViewComponent implements OnInit {
  readonly pdfSrc: SafeResourceUrl;
  zoom = 1.0;

  readonly minZoom = 0.6;
  readonly maxZoom = 2.2;
  readonly zoomStep = 0.1;

  isFullscreen = false;
  zoomDisplay = '100%';

  constructor(
    private router: Router,
    private sanitizer: DomSanitizer,
    private interactionSound: InteractionSoundService
  ) {
    this.pdfSrc = this.sanitizer.bypassSecurityTrustResourceUrl('assets/Abongile_Nyakatya_Resume.pdf');
  }

  ngOnInit(): void {
    this.updateZoomDisplay();
  }

  playInteractionSound(): void {
    this.interactionSound.play();
  }

  zoomIn(): void {
    if (this.zoom < this.maxZoom) {
      this.zoom = parseFloat((this.zoom + this.zoomStep).toFixed(1));
      this.updateZoomDisplay();
    }
  }

  zoomOut(): void {
    if (this.zoom > this.minZoom) {
      this.zoom = parseFloat((this.zoom - this.zoomStep).toFixed(1));
      this.updateZoomDisplay();
    }
  }

  onZoomChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.zoom = parseFloat(value);
    this.updateZoomDisplay();
  }

  private updateZoomDisplay(): void {
    this.zoomDisplay = `${Math.round(this.zoom * 100)}%`;
  }

  goBack(): void {
    window.close();

    window.setTimeout(() => {
      if (!window.closed) {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          this.router.navigate(['/portfolio']);
        }
      }
    }, 100);
  }

  toggleFullscreen(): void {
    this.isFullscreen = !this.isFullscreen;
    const elem = document.documentElement;
    if (this.isFullscreen) {
      if (elem.requestFullscreen) elem.requestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  }

  // Smooth reset zoom shortcut
  @HostListener('window:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {
    if (event.ctrlKey && event.key === '0') {
      this.zoom = 1.0;
      this.updateZoomDisplay();
      event.preventDefault();
    }
  }
}
