import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class InteractionSoundService {
  private readonly audio = new Audio('assets/sound1.mp3');

  constructor() {
    this.audio.volume = 0.04;
  }

  play(): void {
    this.audio.pause();
    this.audio.currentTime = 0;
    void this.audio.play().catch(() => undefined);
  }
}
