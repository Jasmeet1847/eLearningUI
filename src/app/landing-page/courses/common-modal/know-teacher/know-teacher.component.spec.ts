import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KnowTeacherComponent } from './know-teacher.component';

describe('KnowTeacherComponent', () => {
  let component: KnowTeacherComponent;
  let fixture: ComponentFixture<KnowTeacherComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KnowTeacherComponent]
    });
    fixture = TestBed.createComponent(KnowTeacherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
