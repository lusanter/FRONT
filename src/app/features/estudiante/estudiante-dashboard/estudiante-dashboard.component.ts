import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-estudiante-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiante-dashboard.component.html',
  styleUrls: ['./estudiante-dashboard.component.scss']
})
export class EstudianteDashboardComponent implements OnInit {
  docentes: any[] = [];
  cursos: any[] = [];
  talleres: any[] = [];
  actividades: any[] = [];
  ultimasResenas: any[] = [];
  usuarioNombre: string = 'Estudiante';
  
  selectedDocente: any = null;
  selectedCurso: any = null;
  evaluacion = {
    claridadDominio: 5,
    utilidadMaterial: 5,
    pertinenciaActividades: 5,
    organizacionLogistica: 5,
    logroObjetivos: 5,
    comentarios: ''
  };
  mensajeExito = '';

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.apiService.getDocentesEstudiante().subscribe(data => {
      // Ordenar por calificación (Top Docentes)
      this.docentes = data.sort((a, b) => (b.calificacionPromedio || 0) - (a.calificacionPromedio || 0));
      this.cdr.detectChanges();
    });
    
    this.apiService.getCursosEstudiante().subscribe(data => {
      this.cursos = data;
      this.actualizarActividades();
    });

    this.apiService.getTalleresEstudiante().subscribe(data => {
      this.talleres = data;
      this.actualizarActividades();
    });

    this.apiService.getUltimasResenas().subscribe(data => {
      this.ultimasResenas = data;
      this.cdr.detectChanges();
    });
  }

  actualizarActividades() {
    this.actividades = [
      ...this.cursos.map(c => ({...c, tipo: 'Curso'})),
      ...this.talleres.map(t => ({...t, tipo: 'Taller'}))
    ];
    this.cdr.detectChanges();
  }

  seleccionarParaEvaluar(docente: any) {
    this.selectedDocente = docente;
    if (this.actividades.length > 0) {
      this.selectedCurso = this.actividades[0];
    }
  }

  cancelarEvaluacion() {
    this.selectedDocente = null;
    this.mensajeExito = '';
  }

  enviarEvaluacion() {
    if (!this.selectedDocente || !this.selectedCurso) return;

    const evalData = {
      docenteId: this.selectedDocente.id,
      docenteNombre: this.selectedDocente.nombre,
      cursoId: this.selectedCurso.id,
      cursoNombre: this.selectedCurso.nombre,
      claridadDominio: this.evaluacion.claridadDominio,
      utilidadMaterial: this.evaluacion.utilidadMaterial,
      pertinenciaActividades: this.evaluacion.pertinenciaActividades,
      organizacionLogistica: this.evaluacion.organizacionLogistica,
      logroObjetivos: this.evaluacion.logroObjetivos,
      comentarios: this.evaluacion.comentarios
    };

    this.apiService.votar(evalData).subscribe({
      next: () => {
        this.mensajeExito = '¡Evaluación enviada con éxito!';
        this.cdr.detectChanges();
        setTimeout(() => {
          this.cancelarEvaluacion();
          // Recargar docentes para ver actualización de promedios
          this.apiService.getDocentesEstudiante().subscribe(data => {
            this.docentes = data;
            this.cdr.detectChanges();
          });
        }, 2000);
      },
      error: (err) => {
        if (err.error && err.error.error) {
          alert(err.error.error);
        } else {
          alert('Error al enviar la evaluación');
        }
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
