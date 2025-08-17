import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class Master {

  // Subject
  onLogin: Subject<boolean> = new Subject<boolean>();

  http = inject(HttpClient);

  getApi(id: any) {
    const uId = id ? id : '';
    return this.http.get("http://localhost:8001/api/v1/contacts/" + uId);
  }

  postApi(endPoint: any, data: any) {
    console.log("EndPoint and Data: ", endPoint, data);
    return this.http.post("http://localhost:8001/api/v1/contacts/" + endPoint, data);
  }

  updateApi(id: any, data: any) {
    const uId = id ? id : '';
    console.log("ID: ", uId);
    console.log("Data: ", data);
    return this.http.put("http://localhost:8001/api/v1/contacts/" + uId, data);
  }

  deleteApi(id: any) {
    const uId = id ? id : "";
    return this.http.delete("http://localhost:8001/api/v1/contacts/" + uId);
  }
}
