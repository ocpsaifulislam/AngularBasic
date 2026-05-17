import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) { }

  login(email: string, password: string): boolean {

    if (email === 'admin@grade.com' && password === 'admin123') {

      const user = {
        email: email
      };

      localStorage.setItem('user', JSON.stringify(user));

      return true;
    }

    return false;
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('user') !== null;
  }

  logout(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}