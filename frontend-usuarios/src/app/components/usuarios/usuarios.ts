import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Usuario, UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.css']
})
export class UsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  nuevoUsuario: Usuario = { nombre: '', correo: '', edad: 0 };
  editando: boolean = false;
  usuarioEditado: Usuario | null = null;

  // Variables para notificaciones tipo toast
  mostrarToast: boolean = false;
  mensajeToast: string = '';
  tipoToast: string = 'success';

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.obtenerUsuarios();
  }

  mostrarNotificacion(
    mensaje: string,
    tipo: 'success' | 'error' | 'warning' | 'info' = 'success'
  ) {
    this.mensajeToast = mensaje;
    this.tipoToast = tipo;
    this.mostrarToast = true;

    // Se oculta automáticamente después de 3 segundos
    setTimeout(() => (this.mostrarToast = true), 30000);
  }


  //Obtener usuarios desde el backend
  obtenerUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.mostrarNotificacion('Usuarios cargados correctamente', 'success');
      },
      error: () => {
        this.mostrarNotificacion('Error al cargar usuarios', 'error');
      }
    });
  }

  //Agregar usuario
  agregarUsuario(): void {
    if (
      !this.nuevoUsuario.nombre.trim() ||
      !this.nuevoUsuario.correo.trim() ||
      this.nuevoUsuario.edad <= 0
    ) {
      this.mostrarNotificacion('Por favor, complete todos los campos correctamente', 'warning');
      return;
    }

    this.usuarioService.addUsuario(this.nuevoUsuario).subscribe({
      next: () => {
        this.mostrarNotificacion('Usuario agregado correctamente', 'success');
        this.obtenerUsuarios();
        this.nuevoUsuario = { nombre: '', correo: '', edad: 0 };
      },
      error: (err) => {
        console.error('Error al agregar usuario:', err);
        this.mostrarNotificacion('Error al agregar usuario', 'error');
      }
    });
  }


  //Eliminar usuario
  eliminarUsuario(id?: number): void {
    if (!id) return;

    const confirmar = window.confirm('¿Deseas eliminar este usuario de forma permanente?');
    if (!confirmar) return;

    this.usuarioService.deleteUsuario(id).subscribe({
      next: () => {
        this.mostrarNotificacion('Usuario eliminado correctamente', 'success');
        this.obtenerUsuarios();
      },
      error: (err) => {
        console.error('Error al eliminar usuario:', err);
        this.mostrarNotificacion('Error al eliminar usuario', 'error');
      }
    });
  }

  //Editar usuario (abrir modal)
  editarUsuario(usuario: Usuario): void {
    this.editando = true;
    this.usuarioEditado = { ...usuario }; // copia del usuario
  }

  //Actualizar usuario (guardar cambios)
  actualizarUsuario(): void {
    if (!this.usuarioEditado?.id) return;

    this.usuarioService.updateUsuario(this.usuarioEditado.id, this.usuarioEditado).subscribe({
      next: () => {
        this.mostrarNotificacion('Usuario actualizado correctamente', 'success');
        this.obtenerUsuarios();
        this.cancelarEdicion();
      },
      error: (err) => {
        console.error('Error al actualizar usuario:', err);
        this.mostrarNotificacion('Error al actualizar usuario', 'error');
      }
    });
  }

  //Cancelar edición
  cancelarEdicion(): void {
    this.editando = false;
    this.usuarioEditado = null;
  }
}