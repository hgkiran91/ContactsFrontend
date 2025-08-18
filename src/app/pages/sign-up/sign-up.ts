import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Master } from '../../services/master';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {

  signUpForm: FormGroup = new FormGroup({
    userName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)])
  });

  http = inject(HttpClient);
  router = inject(Router);
  emailId: boolean = false;
  masterService = inject(Master);

  onSignIn() {
    const signUpData = this.signUpForm.value;
    this.masterService.postApi("/users/register", signUpData).subscribe({
      // this.http.post("http://localhost:8001/api/v1/users/register", signUpData).subscribe({
      next: (response: any) => {
        const user = response.data;
        if (response.message == "User Exists!") {
          if (user.email == signUpData.email) {
            this.emailId = true
          }
        } else if (response.message == "Added new User") {
          const loginDetails = {
            email: signUpData.email,
            password: signUpData.password
          }
          this.masterService.postApi("/users/login", loginDetails).subscribe({
            next: (loginResponse: any) => {
              if (loginResponse.result) {
                const decodeToken = jwtDecode(loginResponse.accessToken)
                console.log("Decoded Token Data: ", decodeToken);
                localStorage.setItem("accessToken", loginResponse.accessToken)
                const userDetails = loginResponse.data;
                localStorage.setItem("userName", userDetails.userName);

                const exp = decodeToken?.exp ?? 0;
                this.autoLogout(exp); // ⏳ schedule logout
                this.router.navigateByUrl("/dashboard");
                console.log("Login Message: ", loginResponse.message);
                alert(`${response.message} and ${loginResponse.message}`)
              } else {
                alert(loginResponse.message);
              }
            },
            error: (error) => {
              alert(error.eror);
            }
          })
        }
      },
      error: (error) => {
        alert(error.error);
      }
    });
  }

  onLogin() {
    this.router.navigateByUrl("/login");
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
