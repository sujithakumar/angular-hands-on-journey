import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TimeBased } from './time-based';

describe('TimeBased', () => {
  let component: TimeBased;
  let fixture: ComponentFixture<TimeBased>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeBased],
    }).compileComponents();

    fixture = TestBed.createComponent(TimeBased);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
