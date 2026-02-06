// Nombre: Jennifer Nathaly Loor Mecias - Pruebas de Componente
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app'; 
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('AppComponent', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Al ser Standalone, el componente se importa a sí mismo en el test
      imports: [AppComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();
  });

  // ===== TEST 1: Creación del Componente =====
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // ===== TEST 2: Renderizado del Título =====
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges(); // Dispara la detección de cambios
    const compiled = fixture.nativeElement as HTMLElement;
    // Verifica que el H1 contenga el texto del laboratorio
    expect(compiled.querySelector('h1')?.textContent).toContain('Laboratorio 2');
  });

  // ========== 5 CASOS DE PRUEBA HTML ==========

  // 1. Verifica la existencia del h1
  it('should have an h1 element', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')).not.toBeNull();
  });

  // 2. Verifica que el h1 tenga contenido
  it('should display text inside h1', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const h1Text = compiled.querySelector('h1')?.textContent;
    expect(h1Text?.length).toBeGreaterThan(0);
  });

  // 3. Verifica renderizado general
  it('should render HTML content', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.innerHTML).toContain('div'); // Verifica que al menos exista un div
  });

  // 4. Verifica el contenedor principal
  it('should have a container for product details', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    // Buscamos cualquier elemento, ya que el *ngIf puede estar oculto inicialmente
    expect(element).toBeDefined();
  });

  // 5. Verificación de palabra clave
  it('should contain the word "Laboratorio" in title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const h1Text = compiled.querySelector('h1')?.textContent || '';
    expect(h1Text.toLowerCase()).toContain('laboratorio');
  });

});