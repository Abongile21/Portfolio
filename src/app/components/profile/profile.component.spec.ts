import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ResumeDataService } from '../../Services/resumedata.service';

import { ProfileComponent } from './profile.component';

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProfileComponent],
      imports: [RouterTestingModule],
      providers: [ResumeDataService]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show and automatically rotate the job-seeking roles on the home profile', fakeAsync(() => {
    const roleLabel = fixture.nativeElement.querySelector('[aria-live="polite"]');
    const initialRole = roleLabel.textContent.trim();

    expect(initialRole).toBe('Graduate Software Engineer');

    tick(3000);
    fixture.detectChanges();

    expect(roleLabel.textContent.trim()).toBe('Junior Software Engineer');
    fixture.destroy();
  }));
});
