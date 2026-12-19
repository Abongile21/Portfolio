import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EducationComponent } from './education.component';

describe('EducationComponent', () => {
  let component: EducationComponent;
  let fixture: ComponentFixture<EducationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EducationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EducationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should automatically show the completed software development certificate and topics', () => {
    const educationText = fixture.nativeElement.textContent;

    expect(educationText).toContain('Certificate in Software Development');
    expect(educationText).toContain('March 2025 - January 2026');
    expect(educationText).toContain('Completed');
    expect(educationText).toContain('.NET MAUI');
    expect(educationText).toContain('ASP.NET Core');
    expect(educationText).toContain('Microsoft Azure');
  });
});
