import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  
  const user = auth.getCurrentUser();
  if (!user) return next(req);

  const cloned = req.clone({
    setHeaders: {
      Authorization: `Bearer ${user.token}`
    }
  });

  return next(cloned);
};