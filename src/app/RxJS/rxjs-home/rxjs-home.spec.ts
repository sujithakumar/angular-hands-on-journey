import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RxjsHome } from './rxjs-home';

describe('RxjsHome', () => {
  let component: RxjsHome;
  let fixture: ComponentFixture<RxjsHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsHome],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
