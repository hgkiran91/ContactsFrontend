import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { Master } from '../../services/master';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)])
  })

  http = inject(HttpClient);
  router = inject(Router);
  masterService = inject(Master);

  onLogin() {
    // debugger;
    const loginDetails = this.loginForm.value;
    console.log("Lofin Details: ", loginDetails);
    // this.http.post("http://localhost:8001/api/v1/users/login", loginDetails).subscribe({
    this.masterService.postApi("/users/login", loginDetails).subscribe({
      next: (response: any) => {
        // debugger
        if (response.result) {
          const decodeToken = jwtDecode(response.accessToken)
          console.log("Decoded Token Data: ", decodeToken);
          localStorage.setItem("accessToken", response.accessToken)
          const userDetails = response.data;
          localStorage.setItem("userName", userDetails.userName);

          const exp = decodeToken?.exp ?? 0;
          this.autoLogout(exp); // ⏳ schedule logout
          this.router.navigateByUrl("/dashboard");
          console.log("Login Message: ", response.message);
        } else {
          alert(response.message);
        }

      },
      error: (error) => {
        // debugger
        alert(error.eror);
      }
    })
  }

  signUpLink() {
    this.router.navigateByUrl("/sign-up");
  }

  autoLogout(exp: number) {
    const expMs = exp * 1000;
    const nowMs = Date.now();
    const timeout = expMs - nowMs;

    if (timeout > 0) {
      console.log(`Auto logout scheduled in ${Math.floor(timeout / 1000)} seconds`);
      setTimeout(() => this.logout(), timeout);
    } else {
      this.logout();
    }
  }

  logout() {
    console.log("Logging out...");
    localStorage.clear();
    this.router.navigateByUrl("/login");
  }

}
