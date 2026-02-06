// Nombre: Jennifer Nathaly Loor Mecias
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductosService {
  // CAMBIADO A 3080
  private url = 'http://localhost:3080/api/productos';

  constructor(private http: HttpClient) { }

  obtenerPorId(id: number): Observable<any> {
    return this.http.get(`${this.url}/${id}`);
  }
}