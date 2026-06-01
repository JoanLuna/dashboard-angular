import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Módulo estándar para enlaces ngModel si fueran necesarios
import { TableComponent, TableColumn } from '../../shared/components/table/table.component';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

// Interfaz que define la forma de un objeto Usuario
interface UserItem {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  estado: string;
  fechaRegistro: Date;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, // Módulo estándar para formularios simples
    TableComponent, 
    ModalComponent, 
    InputComponent, 
    ButtonComponent
  ],
  template: `
    <div class="users-page">
      <div class="page-header">
        <div class="header-left">
          <h2 class="page-title">Directorio de Usuarios</h2>
          <p class="page-subtitle">Gestiona los accesos, roles y estados de los usuarios del sistema.</p>
        </div>
        
        <!-- Botón para abrir el modal (llama a abrirModalCrear) -->
        <app-button 
          variant="primary" 
          icon="plus" 
          (btnClick)="abrirModalCrear()"
        >
          Nuevo Usuario
        </app-button>
      </div>

      <!-- Tabla dinámica reutilizable -->
      <div class="card table-card">
        <app-table
          [data]="users"
          [columns]="columns"
          [pageSize]="5"
          [enableEdit]="true"
          [enableDelete]="true"
          (editRow)="abrirModalEditar($event)"
          (deleteRow)="eliminarUsuario($event)"
        >
        </app-table>
      </div>

      <!-- Modal para Crear / Editar Usuario -->
      <app-modal
        [visible]="modalVisible"
        [title]="esModoEdicion ? 'Editar Usuario' : 'Registrar Nuevo Usuario'"
        sizeWidth="480px"
        (close)="cerrarModal()"
      >
        <!-- Cuerpo del Formulario: Usamos enlace bidireccional simple [(value)] -->
        <div class="simple-form">
          <app-input
            label="Nombre Completo"
            placeholder="Ej. Juan Pérez"
            [(value)]="usuarioForm.nombre"
            [required]="true"
            [error]="errorNombre"
          >
          </app-input>

          <app-input
            label="Correo Electrónico"
            placeholder="Ej. juan.perez@example.com"
            type="email"
            [(value)]="usuarioForm.correo"
            [required]="true"
            [error]="errorCorreo"
          >
          </app-input>

          <!-- Selectores nativos con bordes rectos -->
          <div class="select-group">
            <label class="select-label">Rol del Usuario</label>
            <select [(ngModel)]="usuarioForm.rol" class="custom-select">
              <option value="Administrador">Administrador</option>
              <option value="Editor">Editor</option>
              <option value="Usuario">Usuario</option>
            </select>
          </div>

          <div class="select-group">
            <label class="select-label">Estado de Cuenta</label>
            <select [(ngModel)]="usuarioForm.estado" class="custom-select">
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
              <option value="Suspendido">Suspendido</option>
            </select>
          </div>
        </div>

        <!-- Pie del Modal con Botones Proyectados usando slot 'footer' -->
        <div footer>
          <app-button 
            variant="outline" 
            (btnClick)="cerrarModal()"
          >
            Cancelar
          </app-button>
          
          <app-button 
            variant="primary" 
            (btnClick)="guardarUsuario()"
          >
            Guardar
          </app-button>
        </div>
      </app-modal>
    </div>
  `,
  styles: [`
    .users-page {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 8px;
    }

    .page-title {
      font-size: 22px;
      font-weight: 500;
      margin-bottom: 4px;
    }

    .page-subtitle {
      color: var(--text-secondary);
      font-size: 14px;
      margin: 0;
    }

    .table-card {
      padding: 0;
      overflow: hidden;
    }

    .select-group {
      display: flex;
      flex-direction: column;
      margin-bottom: 16px;
    }

    .select-label {
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .custom-select {
      height: 40px;
      padding: 8px 12px;
      font-size: 14px;
      background-color: var(--input-bg);
      border: 1px solid var(--input-border);
      color: var(--input-text);
      outline: none;
      width: 100%;
    }

    .custom-select:focus {
      border-color: var(--accent);
    }
  `]
})
export class UsersComponent implements OnInit {
  // Array de usuarios que se pinta en la tabla
  users: UserItem[] = [];
  
  // Configuración de las columnas de la tabla
  columns: TableColumn[] = [];
  
  // Variables para controlar el modal
  modalVisible = false;
  esModoEdicion = false;
  selectedUserId: number | null = null;

  // EXPLICACIÓN DEL FORMULARIO SIMPLIFICADO:
  // En lugar de usar complejos Reactive Forms (FormGroup), usamos un objeto de javascript común
  // que enlazamos con [(value)] y [(ngModel)] en el HTML.
  usuarioForm = {
    nombre: '',
    correo: '',
    rol: 'Usuario',
    estado: 'Activo'
  };

  // Variables simples para gestionar mensajes de error individuales
  errorNombre: string | null = null;
  errorCorreo: string | null = null;

  ngOnInit(): void {
    // Definimos las columnas que queremos mostrar en la tabla
    this.columns = [
      { key: 'id', label: 'ID', align: 'left', type: 'number' },
      { key: 'nombre', label: 'Nombre completo', align: 'left' },
      { key: 'correo', label: 'Correo', align: 'left' },
      { key: 'rol', label: 'Rol', align: 'left', type: 'badge', badgeClassMap: {
        'Administrador': 'badge-danger',
        'Editor': 'badge-info',
        'Usuario': 'badge-default'
      }},
      { key: 'estado', label: 'Estado', align: 'center', type: 'badge', badgeClassMap: {
        'Activo': 'badge-success',
        'Inactivo': 'badge-warning',
        'Suspendido': 'badge-danger'
      }},
      { key: 'fechaRegistro', label: 'Fecha de Registro', align: 'left', type: 'date' }
    ];

    // Datos iniciales de prueba (Mock Data)
    this.users = [
      { id: 1, nombre: 'Carlos Mendoza', correo: 'carlos.mendoza@example.com', rol: 'Administrador', estado: 'Activo', fechaRegistro: new Date(2025, 4, 12) },
      { id: 2, nombre: 'Ana Gómez', correo: 'ana.gomez@example.com', rol: 'Editor', estado: 'Activo', fechaRegistro: new Date(2025, 6, 21) },
      { id: 3, nombre: 'Luis Rodríguez', correo: 'luis.rod@example.com', rol: 'Usuario', estado: 'Inactivo', fechaRegistro: new Date(2025, 8, 1) },
      { id: 4, nombre: 'Sofía Martínez', correo: 'sofia.martinez@example.com', rol: 'Editor', estado: 'Activo', fechaRegistro: new Date(2025, 9, 15) },
      { id: 5, nombre: 'Miguel Sánchez', correo: 'miguel.s@example.com', rol: 'Usuario', estado: 'Suspendido', fechaRegistro: new Date(2026, 0, 8) },
      { id: 6, nombre: 'Diana Flores', correo: 'diana.flores@example.com', rol: 'Usuario', estado: 'Activo', fechaRegistro: new Date(2026, 2, 19) },
      { id: 7, nombre: 'Jorge Luna', correo: 'jorge.luna@example.com', rol: 'Administrador', estado: 'Activo', fechaRegistro: new Date(2026, 4, 29) }
    ];
  }

  // Prepara los campos para registrar un nuevo usuario
  abrirModalCrear() {
    this.esModoEdicion = false;
    this.selectedUserId = null;
    this.limpiarErrores();
    
    // Reseteamos el objeto del formulario a valores por defecto
    this.usuarioForm = {
      nombre: '',
      correo: '',
      rol: 'Usuario',
      estado: 'Activo'
    };
    
    this.modalVisible = true;
  }

  // Carga los datos del usuario seleccionado para modificarlos
  abrirModalEditar(user: UserItem) {
    this.esModoEdicion = true;
    this.selectedUserId = user.id;
    this.limpiarErrores();
    
    // Clonamos el usuario en el objeto del formulario
    this.usuarioForm = {
      nombre: user.nombre,
      correo: user.correo,
      rol: user.rol,
      estado: user.estado
    };
    
    this.modalVisible = true;
  }

  cerrarModal() {
    this.modalVisible = false;
  }

  limpiarErrores() {
    this.errorNombre = null;
    this.errorCorreo = null;
  }

  // Valida los datos introducidos manualmente (Sencillo de entender)
  validarFormulario(): boolean {
    this.limpiarErrores();
    let esValido = true;

    if (!this.usuarioForm.nombre || this.usuarioForm.nombre.trim().length < 3) {
      this.errorNombre = 'El nombre es requerido (mínimo 3 letras).';
      esValido = false;
    }

    if (!this.usuarioForm.correo || !this.usuarioForm.correo.includes('@')) {
      this.errorCorreo = 'Ingrese un correo electrónico válido.';
      esValido = false;
    }

    return esValido;
  }

  // Guarda la información en el array mock
  guardarUsuario() {
    if (!this.validarFormulario()) return; // Si falla la validación, frena aquí

    if (this.esModoEdicion && this.selectedUserId !== null) {
      // Caso 1: Editar
      this.users = this.users.map(u => {
        if (u.id === this.selectedUserId) {
          // Reemplazamos los datos viejos con los modificados del formulario
          return { ...u, ...this.usuarioForm };
        }
        return u;
      });
    } else {
      // Caso 2: Crear
      const nuevoId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
      
      const nuevoUsuario: UserItem = {
        id: nuevoId,
        nombre: this.usuarioForm.nombre,
        correo: this.usuarioForm.correo,
        rol: this.usuarioForm.rol,
        estado: this.usuarioForm.estado,
        fechaRegistro: new Date()
      };
      
      // Añadimos el nuevo usuario al inicio de la lista
      this.users = [nuevoUsuario, ...this.users];
    }

    this.cerrarModal();
  }

  // Elimina un usuario de la lista mock tras confirmar
  eliminarUsuario(user: UserItem) {
    const confirmar = confirm(`¿Está seguro de eliminar al usuario ${user.nombre}?`);
    if (confirmar) {
      this.users = this.users.filter(u => u.id !== user.id);
    }
  }
}
