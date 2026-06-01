import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // Hace que el servicio sea accesible en cualquier componente
})
export class SidebarService {
  // Variable simple para saber si la barra lateral está abierta (true) o cerrada (false)
  isOpen: boolean = true;

  // Función para alternar entre abierto y cerrado
  toggle() {
    this.isOpen = !this.isOpen;
  }

  // Función para establecer el estado directamente
  setOpen(open: boolean) {
    this.isOpen = open;
  }
}
