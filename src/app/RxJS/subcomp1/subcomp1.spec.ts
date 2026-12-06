import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subcomp1 } from './subcomp1';

describe('Subcomp1', () => {
  let component: Subcomp1;
  let fixture: ComponentFixture<Subcomp1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subcomp1],
    }).compileComponents();

    fixture = TestBed.createComponent(Subcomp1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
