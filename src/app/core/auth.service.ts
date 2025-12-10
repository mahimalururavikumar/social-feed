import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface AuthUser {
  id: number;
  name: string;
  username: string;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'socialfeed_user';
  private userSubject = new BehaviorSubject<AuthUser | null>(this.loadUserFromStorage());

  user$ = this.userSubject.asObservable();

  constructor(private router: Router) {}

  private loadUserFromStorage(): AuthUser | null {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? JSON.parse(raw) as AuthUser : null;
  }

  private saveUserToStorage(user: AuthUser | null) {
    if (user) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(this.STORAGE_KEY);
    }
    this.userSubject.next(user);
  }

  isLoggedIn$(): Observable<boolean> {
    return this.user$.pipe(map(u => !!u));
  }

  getCurrentUser(): AuthUser | null {
    return this.userSubject.value;
  }

  // Fake login - validate minimal checks and create a dummy token
  login(username: string, password: string): Promise<AuthUser> {
    // In real app: call backend and return observable/promise
    return new Promise((resolve) => {
      const fakeUser: AuthUser = {
        id: username === 'jane' ? 2 : 1,
        name: username === 'jane' ? 'Jane Doe' : 'Ravi Kumar',
        username,
        token: 'fake-jwt-token-' + Date.now()
      };
      this.saveUserToStorage(fakeUser);
      resolve(fakeUser);
    });
  }

  logout(redirect = true) {
    this.saveUserToStorage(null);
    if (redirect) this.router.navigate(['/login']);
  }
}
