import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MapTapFilter } from './map-tap-filter';

describe('MapTapFilter', () => {
  let component: MapTapFilter;
  let fixture: ComponentFixture<MapTapFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapTapFilter],
    }).compileComponents();

    fixture = TestBed.createComponent(MapTapFilter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
