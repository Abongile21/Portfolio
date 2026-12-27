import { Component, OnInit } from '@angular/core';
import { ResumeDataService } from '../../Services/resumedata.service';
import { InteractionSoundService } from '../../Services/interaction-sound.service';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.component.html'
})
export class ProjectsComponent{
  projects: any[] = [];

  constructor(
    private resumeDataService: ResumeDataService,
    private interactionSound: InteractionSoundService
  ) {}

  ngOnInit(): void {
    const data = this.resumeDataService.getResumeData();
    this.projects= data.projects;
  }

  playInteractionSound(): void {
    this.interactionSound.play();
  }
}
