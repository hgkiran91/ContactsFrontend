import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Master } from '../../services/master';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-layout',
  imports: [RouterLink  , RouterOutlet, TitleCasePipe],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {

  loginUserName = '';
  router = inject(Router);

  constructor(private masterService: Master) {
    this.readLoggedData();
    this.masterService.onLogin.subscribe(res => {
      this.readLoggedData();
    })
  }

  readLoggedData() {
    const userName = localStorage.getItem("userName");
    if (userName != null) {
      this.loginUserName = userName;
    }
  }

  onLogOff() {
    localStorage.removeItem("userName");
    // this.readLoggedData();
    this.router.navigateByUrl('/login');
  }

}
