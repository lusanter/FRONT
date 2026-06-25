import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  credentials = { email: '', password: '' };
  errorMessage = '';
  isLoading = false;

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    this.errorMessage = '';
    this.isLoading = true;

    this.apiService.login(this.credentials).subscribe({
      next: (response) => {
        this.authService.setToken(response.token);
        this.authService.setRole(response.rol);
        
        if (response.rol === 'ADMIN') {
          this.router.navigate(['/admin/docentes']);
        } else {
          this.router.navigate(['/estudiante/votar']);
        }
      },
      error: (err) => {
        this.errorMessage = 'Credenciales incorrectas.';
        this.isLoading = false;
      }
    });
  }
}
