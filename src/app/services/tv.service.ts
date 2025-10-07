import { Injectable } from '@angular/core';
import { Tv } from '../model/tv.model';
import { Marque } from '../model/marque.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MarqueWrapper } from '../model/Marque-Wrapped';
import { AuthService } from './auth.service';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class TvService {
  apiURL: string = 'http://localhost:8081/tvs/api';
  apiURLMar: string = 'http://localhost:8081/tvs/api/marques';

  constructor(private http: HttpClient, private authService: AuthService) {}

  listeTvs(): Observable<Tv[]> {
    return this.http.get<Tv[]>(`${this.apiURL}/all`, httpOptions);
  }

  ajouterTv(tv: Tv): Observable<Tv> {
    return this.http.post<Tv>(`${this.apiURL}/addtv`, tv, httpOptions);
  }

  supprimerTv(id: number) {
    const url = `${this.apiURL}/deltv/${id}`;
    return this.http.delete(url, httpOptions);
  }

  consulterTv(id: number): Observable<Tv> {
    const url = `${this.apiURL}/getbyid/${id}`;
    return this.http.get<Tv>(url, httpOptions);
  }

  updateTv(tv: Tv): Observable<Tv> {
    return this.http.put<Tv>(`${this.apiURL}/updatetv`, tv, httpOptions);
  }

  listeMarques(): Observable<MarqueWrapper> {
    return this.http.get<MarqueWrapper>(this.apiURLMar, httpOptions);
  }

  consulterMarque(id: number): Observable<Marque> {
    const url = `${this.apiURLMar}/${id}`;
    return this.http.get<Marque>(url, httpOptions);
  }

  rechercherParMarque(idMar: number): Observable<Tv[]> {
    const url = `${this.apiURL}/tvsMar/${idMar}`;
    return this.http.get<Tv[]>(url, httpOptions);
  }

  rechercherParNom(nom: string): Observable<Tv[]> {
    const url = `${this.apiURL}/tvsByName/${nom}`;
    return this.http.get<Tv[]>(url, httpOptions);
  }

  addMarque(mar: Marque): Observable<Marque> {
    return this.http.post<Marque>(this.apiURLMar, mar, httpOptions);
  }

  updateMarque(mar: Marque): Observable<Marque> {
    const url = `${this.apiURLMar}/${mar.idMar}`;
    return this.http.put<Marque>(url, mar, httpOptions);
  }
}
