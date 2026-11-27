import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { DatosViaje, Itinerario } from '../models/itinerario';

// Servicio: aquí van las peticiones HTTP (los componentes no llaman al servidor directamente)
@Service()
export class Viaje {
  // HttpClient es la herramienta de Angular para hacer peticiones HTTP
  private http = inject(HttpClient);

  // Dirección del endpoint del servidor Express
  private url = 'http://localhost:3000/api/itinerario';

  // Envía los datos del formulario al servidor y devuelve el itinerario
  generarItinerario(datos: DatosViaje): Observable<Itinerario> {
    return this.http.post<Itinerario>(this.url, datos);
  }
}
