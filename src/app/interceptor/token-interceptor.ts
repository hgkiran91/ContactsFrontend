import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  let router = inject(Router);
  console.log("Request data: ", req);
  const token = localStorage.getItem("accessToken");
  // console.log("Token: ", token);
  let newReq = req;

  if(token) {
    newReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    })
    console.log("Interceptor Request: ", newReq);
  } else {
    console.log("No Token!....Redirecting to Login Page");
    router.navigateByUrl("/login");
  }

  return next(newReq);

  // if (token) {
  //   let decodeToken = jwtDecode(token);
  //   const isExpired = decodeToken && decodeToken.exp ? decodeToken.exp < Date.now() / 1000 : false;
  //   if (isExpired) {
  //     console.log("Token Expired");
  //     localStorage.removeItem("accessToken");
  //     router.navigateByUrl("/login");
  //     // Return the original request or an empty observable to satisfy the return type
  //     return next(req);
  //   } else {
  //     newReq = req.clone({
  //       setHeaders: {
  //         Authorization: `Bearer ${token}`
  //       }
  //     });
  //     console.log("New Req: ", newReq);

  //   }
  // } else {
  //   console.log("No Token");
  //   router.navigateByUrl("/login");
  // }
  // // Always return next(req) if no token is present
  // // return next(req);
  // return next(newReq);
};
