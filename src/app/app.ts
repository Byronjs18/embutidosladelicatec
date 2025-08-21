import { Component } from '@angular/core';
import { CatalogoComponent } from './components/catalogo/catalogo'; // Importa tu componente


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CatalogoComponent], // Lo agregas aquí
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'catalogo-embutidos';
}
