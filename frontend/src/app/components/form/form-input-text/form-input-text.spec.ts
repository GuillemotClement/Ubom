import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormInputText } from './form-input-text';

describe('FormInputText', () => {
  let component: FormInputText;
  let fixture: ComponentFixture<FormInputText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormInputText],
    }).compileComponents();

    fixture = TestBed.createComponent(FormInputText);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
