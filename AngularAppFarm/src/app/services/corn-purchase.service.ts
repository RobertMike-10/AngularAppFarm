import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { environment } from '..//../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CornPurchaseService {
  private apiUrl = `${environment.apiUrl}corns/buy`;

  constructor(private http: HttpClient) {}

  buyCorn(quantity: number) {
    console.log(`Buying ${environment.apiUrl}`);
    return this.http.post(`${this.apiUrl}/${quantity}`, {})
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }
}