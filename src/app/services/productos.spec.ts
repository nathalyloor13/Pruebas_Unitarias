// Nombre: Jennifer Nathaly Loor Mecias - Pruebas Unitarias
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductosService } from './productos';

describe('ProductosService', () => {
  let service: ProductosService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductosService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ProductosService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  // C.1 Prueba Unitaria: Validar respuesta correcta (Ciclo TDD)
  it('debe obtener los datos del producto 1 correctamente (Arrange-Act-Assert)', () => {
    // 1. Arrange
    const mockRespuesta = { id: 1, nombre: 'Monitor 24"', precio: 150 };

    // 2. Act: Cambiamos getProducto por obtenerPorId para que coincida con tu servicio
    service.obtenerPorId(1).subscribe((data: any) => {
      // 3. Assert
      expect(data.nombre).toEqual('Monitor 24"');
      expect(data.id).toBe(1);
    });

    // Simulación: Cambiamos puerto 3080 a 3000 para que coincida con tu servidor real
    const req = httpMock.expectOne('http://localhost:3080/api/productos/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockRespuesta); 
  });

  // C.1 Segunda prueba: Manejo de error (TDD)
  it('debe manejar un error 404 si el producto no existe', () => {
    // Usamos : any para evitar el error de "implicitly has an any type"
    service.obtenerPorId(999).subscribe({
      error: (error: any) => {
        expect(error.status).toBe(404);
      }
    });

    const req = httpMock.expectOne('http://localhost:3080/api/productos/999');
    req.flush('No encontrado', { status: 404, statusText: 'Not Found' });
  });

  afterEach(() => {
    httpMock.verify(); 
  });
});