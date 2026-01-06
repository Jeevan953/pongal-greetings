import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PongalGreeting } from './pongal-greeting';

describe('PongalGreeting', () => {
  let component: PongalGreeting;
  let fixture: ComponentFixture<PongalGreeting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PongalGreeting]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PongalGreeting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
