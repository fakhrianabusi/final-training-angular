import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalT } from './signal-t';

describe('SignalT', () => {
  let component: SignalT;
  let fixture: ComponentFixture<SignalT>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalT],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalT);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
