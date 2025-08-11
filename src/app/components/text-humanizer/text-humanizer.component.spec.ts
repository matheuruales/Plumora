import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextHumanizerComponent } from './text-humanizer.component';

describe('TextHumanizerComponent', () => {
  let component: TextHumanizerComponent;
  let fixture: ComponentFixture<TextHumanizerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TextHumanizerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextHumanizerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
