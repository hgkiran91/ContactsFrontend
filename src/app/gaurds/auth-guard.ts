import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  console.log("authgaurd");

  const router = inject(Router);

  const isLogIn = localStorage.getItem("accessToken");
  if (isLogIn != null) {
    return true;
  } else {
    router.navigateByUrl("/login");
    return false;
  }

};
