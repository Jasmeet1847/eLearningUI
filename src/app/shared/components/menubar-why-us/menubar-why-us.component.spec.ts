import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenubarWhyUsComponent } from './menubar-why-us.component';

describe('MenubarWhyUsComponent', () => {
  let component: MenubarWhyUsComponent;
  let fixture: ComponentFixture<MenubarWhyUsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MenubarWhyUsComponent]
    });
    fixture = TestBed.createComponent(MenubarWhyUsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
