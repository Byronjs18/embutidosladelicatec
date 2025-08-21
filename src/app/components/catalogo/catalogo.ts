import { Component } from '@angular/core';
import { NgIf, NgFor, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Producto {
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
}
declare var google: any;

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [NgIf, NgFor, DecimalPipe, FormsModule],

  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class CatalogoComponent {

  seccionActiva = 'tienda';

  // Campos del formulario de contacto
  nombre = '';
  correo = '';
  asunto = '';
  mensaje = '';
  productoSeleccionado: Producto | null = null;

  mostrarSeccion(seccion: string) {
    this.seccionActiva = seccion;
  }

  productos: Producto[] = [
    { nombre: 'Chorizo Tradicional', descripcion: 'Chorizo artesanal...', precio: 25.50, imagen: 'assets/img/Tradicional.jpg' },
    { nombre: 'Longaniza Española', descripcion: 'Salchicha estilo español...', precio: 30.00, imagen: 'assets/img/EspanolaL.png' },
    { nombre: 'Longaniza Picante', descripcion: 'Con un toque picante...', precio: 55.00, imagen: 'assets/img/PicanteL.jpg' },
    { nombre: 'Chorizo Ahumado', descripcion: 'Sabor ahumado intenso...', precio: 55.00, imagen: 'assets/img/AhumadoC.jpg' },
    { nombre: 'Chorizo Canadiense', descripcion: 'Sabor ahumado intenso...', precio: 49.00, imagen: 'assets/img/AhumadoC.jpg' },
    { nombre: 'Chorizo Albamar', descripcion: 'Sabor ahumado intenso...', precio: 60.00, imagen: 'assets/img/AhumadoC.jpg' },
    { nombre: 'Longaniza Moronga', descripcion: 'Con un toque picante...', precio: 45.00, imagen: 'assets/img/PicanteL.jpg' },
    { nombre: 'Longaniza Soya', descripcion: 'Con un toque picante...', precio: 55.00, imagen: 'assets/img/PicanteL.jpg' },
    { nombre: 'Chorizo Noruego', descripcion: 'Chorizo artesanal...', precio: 25.50, imagen: 'assets/img/Tradicional.jpg' },
    { nombre: 'Longaniza John', descripcion: 'Salchicha estilo español...', precio: 30.00, imagen: 'assets/img/EspanolaL.png' },
  ];

  // Función para abrir WhatsApp con mensaje
  enviarWhatsApp() {
    const numero = "50249701580"; // tu número de WhatsApp con código de país
    let texto = `Hola, soy ${this.nombre}.\nCorreo: ${this.correo}\nAsunto: ${this.asunto}\nMensaje: ${this.mensaje}`;

    if (this.productoSeleccionado) {
      texto += `\nProducto de interés: ${this.productoSeleccionado.nombre}`;
    }

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
  }

  // Función para seleccionar producto
  seleccionarProducto(producto: Producto) {
    this.productoSeleccionado = producto;
  }
}
