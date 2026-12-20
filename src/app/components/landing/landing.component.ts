import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ResumeDataService } from '../../Services/resumedata.service';

@Component({
  selector: 'app-landing',
  standalone: false,
  templateUrl: './landing.component.html'
})
export class LandingComponent implements OnInit, OnDestroy {
  roles: readonly string[] = [];
  currentRoleIndex = 0;
  private roleRotationTimer?: ReturnType<typeof setInterval>;

  constructor(
    private router: Router,
    private resumeDataService: ResumeDataService
  ) { }

  ngOnInit(): void {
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

  viewAsDeveloper() {
    
    this.router.navigate(['/developer-mode']);
  }

  viewAsNonDeveloper() {
    this.router.navigate(['/portfolio']);
  }

}
