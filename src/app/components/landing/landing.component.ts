import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: false,
  templateUrl: './landing.component.html'
})
export class LandingComponent implements OnInit, OnDestroy {
  readonly roles = [
    'Graduate Software Engineer',
    'Junior Software Engineer',
    'Full-Stack Developer',
    'Angular Developer',
    '.NET Developer'
  ];
  currentRoleIndex = 0;
  private roleRotationTimer?: ReturnType<typeof setInterval>;

  constructor(private router: Router) { }

  ngOnInit(): void {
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
