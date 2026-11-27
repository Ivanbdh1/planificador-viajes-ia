import { Component, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DatosViaje } from '../models/itinerario';

// Componente del formulario: recoge los datos del viaje, los valida y los envía al padre.
@Component({
  imports: [FormsModule], // necesario para usar [(ngModel)] y (ngSubmit)
  selector: 'app-formulario',
  styleUrl: './formulario.css',
  templateUrl: './formulario.html',
})
export class Formulario {
  // Entrada: el componente padre nos dice si se está generando una respuesta
  cargando = input(false);

  // Salida: avisamos al padre cuando los datos son correctos
  enviar = output<DatosViaje>();

  // Valores del formulario (enlazados con [(ngModel)])
  destino: string = '';
  dias: number | null = 3;
  viajeros: number | null = 2;
  presupuesto: number | null = null;

  // Opciones de intereses y las que ha marcado el usuario
  opcionesIntereses: string[] = [
    'Cultura',
    'Gastronomía',
    'Naturaleza',
    'Playa',
    'Ocio nocturno',
    'Deporte',
    'Compras',
  ];
  interesesElegidos: string[] = [];

  // Pasa a true al pulsar el botón; sirve para mostrar los errores aunque no se haya tocado un campo
  intentoEnvio: boolean = false;

  // Marca o desmarca un interés
  alternarInteres(interes: string, marcado: boolean): void {
    if (marcado) {
      this.interesesElegidos.push(interes);
    } else {
      this.interesesElegidos = this.interesesElegidos.filter((i) => i !== interes);
    }
  }

  // El destino, sin espacios al principio y al final, debe tener entre 2 y 60 caracteres
  destinoIncorrecto(): boolean {
    const largo = this.destino.trim().length;
    return largo < 2 || largo > 60;
  }

  // Se ejecuta al enviar el formulario (evento ngSubmit)
  enviarFormulario(formulario: NgForm): void {
    this.intentoEnvio = true;

    // Si algún dato no es válido, no se envía nada
    if (formulario.invalid || this.destinoIncorrecto() || this.interesesElegidos.length === 0) {
      return;
    }

    this.enviar.emit({
      destino: this.destino.trim(),
      dias: this.dias!,
      viajeros: this.viajeros!,
      presupuesto: this.presupuesto!,
      intereses: this.interesesElegidos,
    });
  }
}
