import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Formulario } from './formulario/formulario';
import { DatosViaje, Itinerario } from './models/itinerario';
import { Resultado } from './resultado/resultado';
import { Viaje } from './services/viaje';

// Componente principal: conecta el formulario, el servicio y el resultado.
@Component({
  imports: [Formulario, Resultado],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // Inyectamos el servicio que hace las peticiones HTTP
  private viaje = inject(Viaje);

  // Estados de la pantalla (con signal para que Angular actualice la vista al cambiar)
  cargando = signal(false); // true mientras Gemini genera la respuesta
  error = signal(''); // mensaje de error (vacío si todo va bien)
  itinerario = signal<Itinerario | null>(null); // resultado (null si aún no hay)

  // Se ejecuta cuando el formulario emite datos válidos
  generar(datos: DatosViaje): void {
    // Antes de pedir: activamos "cargando" y limpiamos error y resultado anteriores
    this.cargando.set(true);
    this.error.set('');
    this.itinerario.set(null);

    this.viaje.generarItinerario(datos).subscribe({
      // Respuesta correcta
      next: (respuesta) => {
        this.itinerario.set(respuesta);
        this.cargando.set(false);
      },
      // Algo ha fallado: mostramos un mensaje claro
      error: (fallo: HttpErrorResponse) => {
        if (fallo.status === 0) {
          // status 0 = no se ha podido contactar con el servidor
          this.error.set('No se puede conectar con el servidor. ¿Está arrancado el backend?');
        } else {
          // El servidor manda su mensaje dentro de { error: "..." }
          this.error.set(fallo.error?.error ?? 'Ha ocurrido un error inesperado.');
        }
        this.cargando.set(false);
      },
    });
  }
}
