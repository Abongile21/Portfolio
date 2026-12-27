// contact.component.ts
import { Component, OnInit } from '@angular/core';
import { ResumeDataService } from '../../Services/resumedata.service';
import { InteractionSoundService } from '../../Services/interaction-sound.service';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  contact: any;

  constructor(
    private resumeDataService: ResumeDataService,
    private interactionSound: InteractionSoundService
  ) { }

  ngOnInit(): void {
    this.contact = this.resumeDataService.getResumeData().contact;
  }

  playInteractionSound(): void {
    this.interactionSound.play();
  }
}
