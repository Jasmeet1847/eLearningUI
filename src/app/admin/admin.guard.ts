import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { TokenService } from 'src/app/core/services/token.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const _token = inject(TokenService);

  // Example: Fetch the user's role from localStorage
  const userRole = _token.getUserRole();

  if (userRole === 'Admin') {
    // If the user is an admin, allow access
    return true;
  }
  else if(userRole === 'Teacher')
  {
    return true;
  }
   else {
    // If the user is not an admin, redirect to the login page or another route
    router.navigate(['']);
    return false;
  }
};
