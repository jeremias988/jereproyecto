import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoriaDelMundo } from './historia-del-mundo';

describe('HistoriaDelMundo', () => {
  let component: HistoriaDelMundo;
  let fixture: ComponentFixture<HistoriaDelMundo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoriaDelMundo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoriaDelMundo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
