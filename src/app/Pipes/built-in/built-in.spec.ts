import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BuiltIn } from './built-in';

describe('BuiltIn', () => {
  let component: BuiltIn;
  let fixture: ComponentFixture<BuiltIn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuiltIn],
    }).compileComponents();

    fixture = TestBed.createComponent(BuiltIn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
