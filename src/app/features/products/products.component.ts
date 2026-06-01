import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableComponent, TableColumn } from '../../shared/components/table/table.component';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

// Interfaz que define un Producto
interface ProductItem {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  estadoStock: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, // Módulo estándar para enlaces bidireccionales nativos [(ngModel)]
    TableComponent, 
    ModalComponent, 
    InputComponent, 
    ButtonComponent
  ],
  template: `
    <div class="products-page">
      <div class="page-header">
        <div class="header-left">
          <h2 class="page-title">Inventario de Productos</h2>
          <p class="page-subtitle">Monitorea niveles de stock, categorías y precios de tus artículos.</p>
        </div>
        
        <!-- Botón para abrir el modal (llama a abrirModalCrear) -->
        <app-button 
          variant="primary" 
          icon="plus" 
          (btnClick)="abrirModalCrear()"
        >
          Agregar Producto
        </app-button>
      </div>

      <!-- Tabla dinámica reutilizable -->
      <div class="card table-card">
        <app-table
          [data]="products"
          [columns]="columns"
          [pageSize]="5"
          [enableEdit]="true"
          [enableDelete]="true"
          (editRow)="abrirModalEditar($event)"
          (deleteRow)="eliminarProducto($event)"
        >
        </app-table>
      </div>

      <!-- Modal para Agregar / Editar Producto -->
      <app-modal
        [visible]="modalVisible"
        [title]="esModoEdicion ? 'Editar Producto' : 'Agregar Nuevo Producto'"
        sizeWidth="480px"
        (close)="cerrarModal()"
      >
        <!-- Cuerpo del Formulario enlazado de forma bidireccional simple [(value)] -->
        <div class="simple-form">
          <app-input
            label="Nombre del Producto"
            placeholder="Ej. Teclado Mecánico RGB"
            [(value)]="productoForm.nombre"
            [required]="true"
            [error]="errorNombre"
          >
          </app-input>

          <!-- Fila de dos columnas con Grid -->
          <div class="grid-form-row">
            <app-input
              label="Precio (USD)"
              placeholder="Ej. 89.99"
              type="number"
              [(value)]="productoForm.precio"
              [required]="true"
              [error]="errorPrecio"
            >
            </app-input>

            <app-input
              label="Cantidad en Stock"
              placeholder="Ej. 25"
              type="number"
              [(value)]="productoForm.stock"
              [required]="true"
              [error]="errorStock"
            >
            </app-input>
          </div>

          <!-- Selector de Categoría nativo -->
          <div class="select-group">
            <label class="select-label">Categoría</label>
            <select [(ngModel)]="productoForm.categoria" class="custom-select">
              <option value="Tecnología">Tecnología</option>
              <option value="Oficina">Oficina</option>
              <option value="Accesorios">Accesorios</option>
              <option value="Mobiliario">Mobiliario</option>
            </select>
          </div>
        </div>

        <!-- Pie de botones personalizados para el modal -->
        <div footer>
          <app-button 
            variant="outline" 
            (btnClick)="cerrarModal()"
          >
            Cancelar
          </app-button>
          
          <app-button 
            variant="primary" 
            (btnClick)="guardarProducto()"
          >
            Guardar
          </app-button>
        </div>
      </app-modal>
    </div>
  `,
  styles: [`
    .products-page {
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

    .grid-form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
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
export class ProductsComponent implements OnInit {
  // Lista de productos
  products: ProductItem[] = [];
  
  // Configuración de las columnas de la tabla
  columns: TableColumn[] = [];
  
  // Controles de visibilidad y edición
  modalVisible = false;
  esModoEdicion = false;
  selectedProductId: number | null = null;

  // Objeto simple para almacenar el formulario de manera comprensible
  productoForm = {
    nombre: '',
    categoria: 'Tecnología',
    precio: 0,
    stock: 0
  };

  // Variables simples de gestión de errores
  errorNombre: string | null = null;
  errorPrecio: string | null = null;
  errorStock: string | null = null;

  constructor() {}

  ngOnInit(): void {
    // Definimos las columnas que queremos en la tabla de productos
    this.columns = [
      { key: 'id', label: 'SKU', align: 'left', type: 'number' },
      { key: 'nombre', label: 'Producto', align: 'left' },
      { key: 'categoria', label: 'Categoría', align: 'left' },
      { key: 'precio', label: 'Precio Unitario', align: 'right', type: 'currency' },
      { key: 'stock', label: 'Stock Cant.', align: 'right', type: 'number' },
      { key: 'estadoStock', label: 'Nivel', align: 'center', type: 'badge', badgeClassMap: {
        'Suficiente': 'badge-success',
        'Bajo Stock': 'badge-warning',
        'Agotado': 'badge-danger'
      }}
    ];

    // Mock data del catálogo inicial
    this.products = [
      { id: 101, nombre: 'Monitor Ultrawide 34"', categoria: 'Tecnología', precio: 349.99, stock: 12, estadoStock: 'Suficiente' },
      { id: 102, nombre: 'Teclado Mecánico Inalámbrico', categoria: 'Tecnología', precio: 120.00, stock: 4, estadoStock: 'Bajo Stock' },
      { id: 103, nombre: 'Mouse Ergonómico MX', categoria: 'Tecnología', precio: 79.50, stock: 25, estadoStock: 'Suficiente' },
      { id: 104, nombre: 'Escritorio de Pie Eléctrico', categoria: 'Mobiliario', precio: 450.00, stock: 2, estadoStock: 'Bajo Stock' },
      { id: 105, nombre: 'Silla Ergonómica Pro', categoria: 'Mobiliario', precio: 299.99, stock: 0, estadoStock: 'Agotado' },
      { id: 106, nombre: 'Lámpara de Escritorio LED', categoria: 'Oficina', precio: 35.00, stock: 45, estadoStock: 'Suficiente' },
      { id: 107, nombre: 'Hub USB-C 8 en 1', categoria: 'Accesorios', precio: 59.99, stock: 18, estadoStock: 'Suficiente' }
    ];
  }

  // Prepara los campos para agregar un nuevo producto
  abrirModalCrear() {
    this.esModoEdicion = false;
    this.selectedProductId = null;
    this.limpiarErrores();
    
    this.productoForm = {
      nombre: '',
      categoria: 'Tecnología',
      precio: 0,
      stock: 0
    };
    
    this.modalVisible = true;
  }

  // Carga los datos del producto a editar
  abrirModalEditar(product: ProductItem) {
    this.esModoEdicion = true;
    this.selectedProductId = product.id;
    this.limpiarErrores();
    
    this.productoForm = {
      nombre: product.nombre,
      categoria: product.categoria,
      precio: product.precio,
      stock: product.stock
    };
    
    this.modalVisible = true;
  }

  cerrarModal() {
    this.modalVisible = false;
  }

  limpiarErrores() {
    this.errorNombre = null;
    this.errorPrecio = null;
    this.errorStock = null;
  }

  // Validador manual intuitivo
  validarFormulario(): boolean {
    this.limpiarErrores();
    let esValido = true;

    if (!this.productoForm.nombre || this.productoForm.nombre.trim().length < 3) {
      this.errorNombre = 'El nombre del producto es requerido (mínimo 3 letras).';
      esValido = false;
    }

    if (this.productoForm.precio === null || this.productoForm.precio <= 0) {
      this.errorPrecio = 'El precio debe ser un número mayor a 0.';
      esValido = false;
    }

    if (this.productoForm.stock === null || this.productoForm.stock < 0) {
      this.errorStock = 'El stock no puede ser un número negativo.';
      esValido = false;
    }

    return esValido;
  }

  // Calcula automáticamente el estado visual según la cantidad
  private calcularNivelStock(stock: number): string {
    if (stock === 0) return 'Agotado';
    if (stock <= 5) return 'Bajo Stock';
    return 'Suficiente';
  }

  guardarProducto() {
    if (!this.validarFormulario()) return;

    const estado = this.calcularNivelStock(this.productoForm.stock);

    if (this.esModoEdicion && this.selectedProductId !== null) {
      // Editar
      this.products = this.products.map(p => {
        if (p.id === this.selectedProductId) {
          return { ...p, ...this.productoForm, estadoStock: estado };
        }
        return p;
      });
    } else {
      // Crear
      const nuevoId = this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 101;
      
      const nuevoProducto: ProductItem = {
        id: nuevoId,
        nombre: this.productoForm.nombre,
        categoria: this.productoForm.categoria,
        precio: this.productoForm.precio,
        stock: this.productoForm.stock,
        estadoStock: estado
      };
      
      this.products = [nuevoProducto, ...this.products];
    }

    this.cerrarModal();
  }

  // Elimina de la lista mock
  eliminarProducto(product: ProductItem) {
    const confirmar = confirm(`¿Está seguro de eliminar el producto ${product.nombre}?`);
    if (confirmar) {
      this.products = this.products.filter(p => p.id !== product.id);
    }
  }
}
