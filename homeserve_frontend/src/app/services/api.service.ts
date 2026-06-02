import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  API_URL = 'http://localhost:8000/';; // replace with your backend IP

  constructor(private http: HttpClient) { }

  call_http_post(options: any) {

    this.http.post(this.API_URL + options.url, options.data || {})
      .subscribe(
        res => {
          if (options.successCb) {
            options.successCb(res);
          }
        },
        err => {
          if (options.errorCb) {
            options.errorCb(err);
          }
        }
      );

  }

}