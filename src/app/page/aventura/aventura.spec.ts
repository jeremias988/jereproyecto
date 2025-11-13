import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aventura } from './aventura';

describe('Aventura', () => {
  let component: Aventura;
  let fixture: ComponentFixture<Aventura>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aventura]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aventura);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
