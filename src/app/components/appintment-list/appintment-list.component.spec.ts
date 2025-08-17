import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppintmentListComponent } from './appintment-list.component';

describe('AppintmentListComponent', () => {
  let component: AppintmentListComponent;
  let fixture: ComponentFixture<AppintmentListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppintmentListComponent]
    });
    fixture = TestBed.createComponent(AppintmentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
