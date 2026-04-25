import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IntegranteService {

  private apiUrl = 'http://localhost:8080/api/familia';

  constructor(private http: HttpClient) {}

  obtenerIntegrantes(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}