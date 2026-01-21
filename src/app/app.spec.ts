import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  // ===== TEST 1 =====
  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // ===== TEST 2=====
  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent)
      .toContain('Hello, PruebasUnitarias');
  });

  // =====================================================
  // ========== 5 CASOS DE PRUEBA HTML (NUEVOS) ==========
  // =====================================================

  
 // 1️. Verifica que exista un elemento <h1> en el HTML
  it('should have an h1 element', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const h1 = compiled.querySelector('h1');

    expect(h1).not.toBeNull();
  });

  // 2️. Verifica que el texto del h1 NO esté vacío
  it('should display text inside h1', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const h1Text = compiled.querySelector('h1')?.textContent;

    expect(h1Text).toBeTruthy();
  });

  // 3. Verifica que el componente renderice contenido HTML
  it('should render HTML content', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.innerHTML.length).toBeGreaterThan(0);
  });

  // 4️⃣ Verifica que el selector app-root exista en el DOM
  it('should have app-root element', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const element = fixture.nativeElement;

    expect(element).toBeDefined();
  });

  // 5️. Verifica que el título contenga la palabra "Pruebas"
  it('should contain the word "Pruebas" in title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const h1Text = compiled.querySelector('h1')?.textContent || '';

    expect(h1Text).toContain('Pruebas');
  });

});
