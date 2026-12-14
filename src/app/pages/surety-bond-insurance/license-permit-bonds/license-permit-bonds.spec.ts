import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LicensePermitBonds } from './license-permit-bonds';


describe('LicensePermitBonds', () => {
  let component: LicensePermitBonds;
  let fixture: ComponentFixture<LicensePermitBonds>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LicensePermitBonds]
    })
      .compileComponents();

    fixture = TestBed.createComponent(LicensePermitBonds);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
