// Nombre: Jennifer Nathaly Loor Mecias
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Obligatorio para *ngIf
import { ProductosService } from './services/productos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html' 
})
export class AppComponent implements OnInit {
  productoIndividual: any; 

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.productosService.obtenerPorId(1).subscribe({
      next: (data: any) => {
        this.productoIndividual = data;
        console.log('Datos cargados exitosamente:', data);
      },
      error: (e: any) => {
        console.error('Error: Revisa que el servidor en el puerto 3080 esté encendido', e);
      }
    });
  }
}