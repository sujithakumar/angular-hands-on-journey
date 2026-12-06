import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subcomp3 } from './subcomp3';

describe('Subcomp3', () => {
  let component: Subcomp3;
  let fixture: ComponentFixture<Subcomp3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Subcomp3],
    }).compileComponents();

    fixture = TestBed.createComponent(Subcomp3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
