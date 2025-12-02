
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3000/pubs'; // Reemplaza con tu URL base de la API

  constructor(private http: HttpClient) { }

  // Leer (Read) todos los pubs
  getPubs(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // Crear (Create) un nuevo pub
  createPub(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // Actualizar (Update) un pub existente
  updatePub(id: string, data: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}`, data);
  }

  // Borrar (Delete) un pub
  deletePub(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}