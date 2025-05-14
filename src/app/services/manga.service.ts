import { Injectable } from '@angular/core';
import { Manga } from '../model/manga.model';
import { BehaviorSubject } from 'rxjs';
import { Demographie } from '../model/demographie.model';
import { Observable } from 'rxjs'; 
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { DemographieWrapper } from '../model/DemographieWrapped.model';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class MangaService {
  apiURLDem: string = 'http://localhost:8082/mangas/dem'; // URL spécifique pour les démographies
  manga!: Manga;
  mangas: Manga[] = [];
  demographies: Demographie[] = [];

  constructor(private http: HttpClient) {}

  listeMangas(): Observable<Manga[]> {
    return this.http.get<Manga[]>(environment.apiURL);
  }

  ajouterManga(man: Manga): Observable<Manga> {
    return this.http.post<Manga>(environment.apiURL, man, httpOptions);
  }

  supprimerManga(id: number) {
    const url = `${environment.apiURL}/${id}`;
    return this.http.delete(url, httpOptions);
  }

  consulterManga(id: number): Observable<Manga> {
    const url = `${environment.apiURL}/${id}`;
    return this.http.get<Manga>(url);
  }

  updateManga(man: Manga): Observable<Manga> {
    return this.http.put<Manga>(environment.apiURL, man, httpOptions);
  }

  listeDemographies(): Observable<DemographieWrapper> {
    return this.http.get<DemographieWrapper>(this.apiURLDem);
  }

  consulterDemographie(id: number): Demographie {
    return this.demographies.find(dem => dem.idDem == id)!;
  }

  rechercherParDemographie(idDem: number): Observable<Manga[]> {
  const url = `${environment.apiURL}/mansDem/${idDem}`;
  return this.http.get<Manga[]>(url);
  }
  
  rechercherParNom(nom: string): Observable<Manga[]> {
    const url = `${environment.apiURL}/mansByName/${nom}`;
    return this.http.get<Manga[]>(url);
  }

  ajouterDemographie(dem: Demographie): Observable<Demographie> {
    return this.http.post<Demographie>(this.apiURLDem, dem, httpOptions);
  }

  updateDemographie(dem: Demographie): Observable<Demographie> {
    const url = `${this.apiURLDem}/${dem.idDem}`;
    return this.http.put<Demographie>(url, dem, httpOptions);
  }

}