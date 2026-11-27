import { Component, input } from '@angular/core';
import { Itinerario } from '../models/itinerario';

// Componente de resultado: muestra el itinerario con formato (tarjetas, tabla y lista).
@Component({
  imports: [],
  selector: 'app-resultado',
  styleUrl: './resultado.css',
  templateUrl: './resultado.html',
})
export class Resultado {
  // Entrada: el itinerario que nos pasa el componente padre (obligatorio)
  itinerario = input.required<Itinerario>();

  // Icono según el momento del día
  iconoMomento(momento: string): string {
    if (momento === 'Mañana') return '🌅';
    if (momento === 'Tarde') return '☀️';
    return '🌙';
  }
}
