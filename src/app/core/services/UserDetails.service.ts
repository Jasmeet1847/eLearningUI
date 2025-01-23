import { Injectable } from '@angular/core';
import { LoginDetails, UpdatePassword } from '../interfaces/UserDetails ';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class UserDetailsService {

  private serverUrl = 'https://localhost:7169/api/Account/login';
  private serverUpdateUrl = 'https://localhost:7169/api/Account/UpdateUserPassword';

  constructor(private http: HttpClient) {}

  UserLogin(loginDetails: LoginDetails): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.serverUrl, loginDetails, { headers });
  }

  UpdateProfilePasswordRequest(userEmail:string,userDetails:UpdatePassword): Observable<any>
  {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const body = {userEmail,...userDetails};
    console.log(body);
    return this.http.post(this.serverUpdateUrl, body, { headers });
  }
}
