import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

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

  onSignIn() {
    const signUpData = this.signUpForm.value;
    this.http.post("http://localhost:8001/api/v1/users/register", signUpData).subscribe({
      next: (response: any) => {
        const user = response.data;
        if (response.message == "User Exists!") {
          if (user.email == signUpData.email) {
            this.emailId = true
          }
        } else if (response.message == "Added new User") {
          localStorage.setItem("userName", response.userName);
          this.router.navigateByUrl("/dashboard");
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

}
