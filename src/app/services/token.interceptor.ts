import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

const excludeArray: string[] = ['/login', '/register', '/verifyEmail/'];

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  
  // Check if the URL contains any of the excluded paths
  const shouldExclude = excludeArray.some(path => req.url.includes(path));
  
  if (!shouldExclude) {
    const jwt = authService.getToken();
    if (jwt) {  // Only add token if it exists
      const reqWithToken = req.clone({
        setHeaders: {
          Authorization: `Bearer ${jwt}`
        }
      });
      return next(reqWithToken);
    }
  }
  
  return next(req);
};
