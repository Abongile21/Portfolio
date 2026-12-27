// profile.component.ts
import { Component, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { ResumeDataService } from '../../Services/resumedata.service';
import { InteractionSoundService } from '../../Services/interaction-sound.service';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, OnDestroy {
  profile: any;
  roles: readonly string[] = [];
  currentRoleIndex = 0;
  private roleRotationTimer?: ReturnType<typeof setInterval>;

  constructor(
    private resumeDataService: ResumeDataService,
    private elementRef: ElementRef,
    private interactionSound: InteractionSoundService
  ) { }

  ngOnInit(): void {
    this.profile = this.resumeDataService.getResumeData();
    this.roles = this.resumeDataService.seekingRoles;
    this.roleRotationTimer = setInterval(() => {
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
    }, 3000);
  }

  ngOnDestroy(): void {
    if (this.roleRotationTimer !== undefined) {
      clearInterval(this.roleRotationTimer);
    }
  }

  scrollToSection(sectionId: string): void {
    this.interactionSound.play();
    const portfolio = this.elementRef.nativeElement.closest('.portfolio-shell');
    portfolio?.querySelector(`#${sectionId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
