import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8082/api';

  constructor(private http: HttpClient) { }

  // Auth
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, credentials);
  }

  // Admin - Docentes
  getDocentesAdmin(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/docentes`);
  }
  createDocente(docente: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin/docentes`, docente);
  }
  updateDocente(id: number, docente: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/admin/docentes/${id}`, docente);
  }
  deleteDocente(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/docentes/${id}`);
  }

  // Admin - Cursos
  getCursosAdmin(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/cursos`);
  }
  createCurso(curso: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin/cursos`, curso);
  }
  updateCurso(id: number, curso: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/admin/cursos/${id}`, curso);
  }
  deleteCurso(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/cursos/${id}`);
  }

  // Admin - Talleres
  getTalleresAdmin(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/talleres`);
  }
  createTaller(taller: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/admin/talleres`, taller);
  }
  updateTaller(id: number, taller: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/admin/talleres/${id}`, taller);
  }
  deleteTaller(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/talleres/${id}`);
  }

  // Estudiante
  getDocentesEstudiante(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/estudiante/docentes`);
  }
  getCursosEstudiante(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/estudiante/cursos`);
  }
  getTalleresEstudiante(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/estudiante/talleres`);
  }
  getUltimasResenas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/estudiante/resenas`);
  }
  votar(evaluacion: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/estudiante/votar`, evaluacion);
  }
}
