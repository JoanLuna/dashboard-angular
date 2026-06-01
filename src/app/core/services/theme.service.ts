import { Injectable } from '@angular/core';

// Definimos los tipos de temas válidos
export type AppTheme = 'light' | 'dark' | 'pastel-blue' | 'pastel-red' | 'dark-blue';

@Injectable({
  providedIn: 'root' // Indica que este servicio está disponible en toda la aplicación
})
export class ThemeService {
  private readonly STORAGE_KEY = 'app-dashboard-theme';
  
  // Propiedad simple para almacenar el tema actual
  currentTheme: AppTheme = 'light';

  constructor() {
    // Al cargar la aplicación, intentamos recuperar el tema guardado
    const savedTheme = localStorage.getItem(this.STORAGE_KEY) as AppTheme;
    
    // Verificamos si es uno de los temas permitidos
    if (savedTheme && ['light', 'dark', 'pastel-blue', 'pastel-red', 'dark-blue'].includes(savedTheme)) {
      this.currentTheme = savedTheme;
    }
    
    // Aplicamos el tema cargado al cuerpo (body) del HTML
    this.applyTheme(this.currentTheme);
  }

  // Método para cambiar el tema de color
  setTheme(theme: AppTheme) {
    this.currentTheme = theme;
    localStorage.setItem(this.STORAGE_KEY, theme); // Lo guardamos para que no se pierda al recargar
    this.applyTheme(theme); // Lo aplicamos visualmente
  }

  // Método privado para modificar las clases en el body de index.html
  private applyTheme(theme: AppTheme) {
    const body = document.body;
    
    // Eliminamos cualquier tema previo
    const themeClasses = ['theme-light', 'theme-dark', 'theme-pastel-blue', 'theme-pastel-red', 'theme-dark-blue'];
    themeClasses.forEach(cls => body.classList.remove(cls));
    
    // Agregamos la clase del nuevo tema (por ejemplo, 'theme-dark')
    body.classList.add(`theme-${theme}`);
  }
}
