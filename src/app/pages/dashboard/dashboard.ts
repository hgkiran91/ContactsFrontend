import { UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [UpperCasePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  loginUserName = "";

  constructor () {
    this.readLoggedData();
  }

    readLoggedData() {
    const userName = localStorage.getItem("userName");
    if (userName != null) {
      this.loginUserName = userName;
    }
  }

}
