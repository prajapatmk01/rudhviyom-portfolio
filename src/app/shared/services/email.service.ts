import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  constructor(private http: HttpClient) {}

  sendEmail(formData: ContactForm): Observable<any> {
    // Replace with your email service endpoint
    return this.http.post('your-api-endpoint', formData);
  }
}
