import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WindstormHailInsurance } from './windstorm-hail-insurance';

describe('WindstormHailInsurance', () => {
  let component: WindstormHailInsurance;
  let fixture: ComponentFixture<WindstormHailInsurance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WindstormHailInsurance]
    })
      .compileComponents();

    fixture = TestBed.createComponent(WindstormHailInsurance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
