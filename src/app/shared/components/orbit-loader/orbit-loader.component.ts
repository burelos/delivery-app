import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orbit-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orbit-loader.component.html',
  styleUrls: ['./orbit-loader.component.scss'],
})
export class OrbitLoaderComponent {
  /** Texto principal que se muestra debajo de la animación */
  text = input('CARGANDO');

  /** Si true, ocupa toda la pantalla con fondo oscuro. Si false, se ajusta al contenedor */
  fullscreen = input(true);
}
