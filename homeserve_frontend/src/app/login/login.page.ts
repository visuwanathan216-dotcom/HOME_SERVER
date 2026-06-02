import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class LoginPage {

  constructor(private api: ApiService) { }

  login(
    name: any,
    location: any,
    email: any,
    phone: any,
    password: any
  ) {

    this.api.call_http_post({

      url: 'loginUser',
      data: {
        name: name,
        location: location,
        email: email,
        phone: phone,
        password: password
      },
      successCb: (res: any) => {
        console.log(res);
        if (res.status === true) {
          alert('Login Successful');
          alert('Your data has been saved to the database.');
        } else {
          alert(res.message || 'Invalid Details');
        }
      },

      errorCb: (err: any) => {

        console.log(err);
        alert(`Server error: ${err.message || err.statusText || 'connection failed'}`);

      }

    });

  }

}