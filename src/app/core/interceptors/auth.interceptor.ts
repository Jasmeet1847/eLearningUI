import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenService } from '../services/token.service'; // Adjust the path to TokenService

@Injectable({
  providedIn: 'root', // Ensures the interceptor is provided throughout the app
})
export class AuthInterceptor implements HttpInterceptor {
  constructor(private tokenService: TokenService) {} // Inject TokenService

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const excludedUrls = ['https://localhost:7169/api/Account/login'];

    // Skip the interceptor for the login URL
    if (excludedUrls.some(url => req.url.includes(url))) {
      return next.handle(req);
    }

    const token = this.tokenService.getToken();
    // Clone the request to add the Authorization header
    const clonedRequest = token
      ? req.clone({
          headers: req.headers.set('Authorization', `Bearer ${token}`),
        })
      : req;

    // Pass the cloned request to the next handler
    return next.handle(clonedRequest);
  }
}
