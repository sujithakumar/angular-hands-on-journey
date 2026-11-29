import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildRouting } from './child-routing';

describe('ChildRouting', () => {
  let component: ChildRouting;
  let fixture: ComponentFixture<ChildRouting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildRouting],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildRouting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
