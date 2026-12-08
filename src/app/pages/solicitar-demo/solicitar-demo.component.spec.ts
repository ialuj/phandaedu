import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitarDemoComponent } from './solicitar-demo.component';

describe('SolicitarDemoComponent', () => {
  let component: SolicitarDemoComponent;
  let fixture: ComponentFixture<SolicitarDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitarDemoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitarDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
