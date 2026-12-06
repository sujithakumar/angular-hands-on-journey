import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subcomp2 } from './subcomp2';

describe('Subcomp2', () => {
  let component: Subcomp2;
  let fixture: ComponentFixture<Subcomp2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subcomp2],
    }).compileComponents();

    fixture = TestBed.createComponent(Subcomp2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
