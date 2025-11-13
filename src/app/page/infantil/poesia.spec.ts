import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Poesia } from './poesia';

describe('Poesia', () => {
  let component: Poesia;
  let fixture: ComponentFixture<Poesia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Poesia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Poesia);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
