import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private readonly TOKEN_KEY = 'JWTToken'; // Key used for localStorage

  // Save token to localStorage
  saveToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  // Get token from localStorage
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  // Decode token and retrieve payload
  getDecodedToken(): any {
    const token = this.getToken();
    if (token) {
      try {
        return jwtDecode(token);
      } catch (error) {
        console.error('Invalid token', error);
        return null;
      }
    }
    return null;
  }

  // Get specific user information like role or name
  getUserRole(): string | null {
    const decodedToken = this.getDecodedToken();
  
    // Null check for decodedToken
    if (!decodedToken) {
      return null;
    }
  
    // Access the role if decodedToken exists
    return decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
  }
  

  getUserName(): string | null {
    const decodedToken = this.getDecodedToken();
    return decodedToken ? decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] : null;
  }

  getUserEmail(): string | null {
    const decodedToken = this.getDecodedToken();
    return decodedToken ? decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] : null;
  }

  // Check if token is expired
  isTokenExpired(): boolean {
    const decodedToken = this.getDecodedToken();
    if (decodedToken && decodedToken.exp) {
      const currentTime = Math.floor(Date.now() / 1000);
      return decodedToken.exp < currentTime;
    }
    return true;
  }

  // Remove token from localStorage (logout)
  clearToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }
}
