import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AjaxOperations } from './ajax-operations';

describe('AjaxOperations', () => {
  let component: AjaxOperations;
  let fixture: ComponentFixture<AjaxOperations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AjaxOperations],
    }).compileComponents();

    fixture = TestBed.createComponent(AjaxOperations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
