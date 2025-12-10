import { TestBed } from '@angular/core/testing';
import { HttpInterceptorFn, HttpEvent } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

describe('authInterceptor', () => {
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    const authSpy = jasmine.createSpyObj('AuthService', ['getCurrentUser']);
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: authSpy }
      ]
    });
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
  });

  it('should add Authorization header if user exists', () => {
    authService.getCurrentUser.and.returnValue({ id: 1, name: 'Test', username: 'testuser', token: 'test-token' });
    
    let capturedReq: any;
    const next = (req: any): Observable<HttpEvent<any>> => {
      capturedReq = req;
      return new Observable(observer => observer.complete());
    };

    TestBed.runInInjectionContext(() => {
      authInterceptor({ url: 'http://api.test', method: 'GET' } as any, next);
    });

    expect(capturedReq.headers.get('Authorization')).toBe('Bearer test-token');
  });

  it('should not modify request if user is null', () => {
    authService.getCurrentUser.and.returnValue(null);
    
    let capturedReq: any;
    const next = (req: any): Observable<HttpEvent<any>> => {
      capturedReq = req;
      return new Observable(observer => observer.complete());
    };

    TestBed.runInInjectionContext(() => {
      authInterceptor({ url: 'http://api.test', method: 'GET' } as any, next);
    });

    expect(capturedReq.headers.has('Authorization')).toBe(false);
  });
});