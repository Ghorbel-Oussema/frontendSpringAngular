import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPlanningCalendarComponent } from './admin-planning-calendar.component';

describe('AdminPlanningCalendarComponent', () => {
  let component: AdminPlanningCalendarComponent;
  let fixture: ComponentFixture<AdminPlanningCalendarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminPlanningCalendarComponent]
    });
    fixture = TestBed.createComponent(AdminPlanningCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
