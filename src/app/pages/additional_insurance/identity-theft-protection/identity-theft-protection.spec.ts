import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IdentityTheftProtection } from './identity-theft-protection';

describe('IdentityTheftProtection', () => {
  let component: IdentityTheftProtection;
  let fixture: ComponentFixture<IdentityTheftProtection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IdentityTheftProtection]
    })
      .compileComponents();

    fixture = TestBed.createComponent(IdentityTheftProtection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
