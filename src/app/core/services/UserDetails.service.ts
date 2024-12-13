import { Injectable } from '@angular/core';
import { LoginDetails } from '../interfaces/UserDetails ';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class UserDetailsService {

  private serverUrl = 'https://localhost:7169/api/Account/login';

  constructor(private http: HttpClient) {}

  UserLogin(loginDetails: LoginDetails): Observable<any> {
    debugger;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.serverUrl, loginDetails, { headers });
  }
}
