import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { LandingComponent } from './landing.component';

describe('LandingComponent', () => {
  let component: LandingComponent;
  let fixture: ComponentFixture<LandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LandingComponent],
      imports: [RouterTestingModule]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LandingComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should automatically rotate the displayed role', fakeAsync(() => {
    fixture.detectChanges();
    const initialRole = component.roles[component.currentRoleIndex];

    tick(3000);

    expect(component.roles[component.currentRoleIndex]).not.toBe(initialRole);
    fixture.destroy();
  }));
});
