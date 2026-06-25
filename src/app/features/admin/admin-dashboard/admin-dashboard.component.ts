import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  currentTab = 'docentes';
  docentes: any[] = [];
  cursos: any[] = [];
  talleres: any[] = [];

  showDocenteModal = false;
  showCursoModal = false;
  showTallerModal = false;

  newDocente: any = { id: null, nombre: '', facultad: '', departamento: '', fotoUrl: '/images/avatars/default.png', calificacionPromedio: 0, totalResenas: 0 };
  newCurso: any = { id: null, nombre: '', carrera: '', facultad: '', calificacionPromedio: 0, totalResenas: 0 };
  newTaller: any = { id: null, nombre: '', descripcion: '', fecha: '', calificacionPromedio: 0, totalResenas: 0 };

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.apiService.getDocentesAdmin().subscribe(data => {
      this.docentes = data;
      this.cdr.detectChanges();
    });
    this.apiService.getCursosAdmin().subscribe(data => {
      this.cursos = data;
      this.cdr.detectChanges();
    });
    this.apiService.getTalleresAdmin().subscribe(data => {
      this.talleres = data;
      this.cdr.detectChanges();
    });
  }

  openDocenteModal(docente?: any): void {
    if (docente) {
      this.newDocente = { ...docente };
    } else {
      this.newDocente = { id: null, nombre: '', facultad: '', departamento: '', fotoUrl: '/images/avatars/default.png', calificacionPromedio: 0, totalResenas: 0 };
    }
    this.showDocenteModal = true;
  }

  openCursoModal(curso?: any): void {
    if (curso) {
      this.newCurso = { ...curso };
    } else {
      this.newCurso = { id: null, nombre: '', carrera: '', facultad: '', calificacionPromedio: 0, totalResenas: 0 };
    }
    this.showCursoModal = true;
  }

  openTallerModal(taller?: any): void {
    if (taller) {
      this.newTaller = { ...taller };
    } else {
      this.newTaller = { id: null, nombre: '', descripcion: '', fecha: '', calificacionPromedio: 0, totalResenas: 0 };
    }
    this.showTallerModal = true;
  }

  saveDocente(): void {
    const ob = this.newDocente.id ? this.apiService.updateDocente(this.newDocente.id, this.newDocente) : this.apiService.createDocente(this.newDocente);
    ob.subscribe(() => {
      this.showDocenteModal = false;
      this.loadData();
    });
  }

  saveCurso(): void {
    const ob = this.newCurso.id ? this.apiService.updateCurso(this.newCurso.id, this.newCurso) : this.apiService.createCurso(this.newCurso);
    ob.subscribe(() => {
      this.showCursoModal = false;
      this.loadData();
    });
  }

  saveTaller(): void {
    const ob = this.newTaller.id ? this.apiService.updateTaller(this.newTaller.id, this.newTaller) : this.apiService.createTaller(this.newTaller);
    ob.subscribe(() => {
      this.showTallerModal = false;
      this.loadData();
    });
  }

  deleteDocente(id: number): void {
    this.apiService.deleteDocente(id).subscribe(() => this.loadData());
  }

  deleteCurso(id: number): void {
    this.apiService.deleteCurso(id).subscribe(() => this.loadData());
  }

  deleteTaller(id: number): void {
    this.apiService.deleteTaller(id).subscribe(() => this.loadData());
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
