import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * Servicio de autenticación simple
 * En producción, esto debería conectarse a un backend real
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'fintrack_auth';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$: Observable<boolean> = this.isAuthenticatedSubject.asObservable();

  constructor() {
    this.checkAuthStatus();
  }

  /**
   * Verificar estado de autenticación
   */
  private checkAuthStatus(): void {
    const authData = localStorage.getItem(this.STORAGE_KEY);
    this.isAuthenticatedSubject.next(!!authData);
  }

  /**
   * Iniciar sesión
   */
  login(username: string, password: string): Observable<boolean> {
    // Simulación de autenticación
    // En producción, esto haría una petición HTTP
    return new Observable(observer => {
      setTimeout(() => {
        if (username && password) {
          const authData = { username, timestamp: Date.now() };
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(authData));
          this.isAuthenticatedSubject.next(true);
          observer.next(true);
        } else {
          observer.next(false);
        }
        observer.complete();
      }, 500);
    });
  }

  /**
   * Cerrar sesión
   */
  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.isAuthenticatedSubject.next(false);
  }

  /**
   * Verificar si está autenticado
   */
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Obtener usuario actual
   */
  getCurrentUser(): any {
    const authData = localStorage.getItem(this.STORAGE_KEY);
    return authData ? JSON.parse(authData) : null;
  }
}

