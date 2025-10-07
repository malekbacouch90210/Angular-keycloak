import { Injectable } from '@angular/core';
import { Manga } from '../model/manga.model';
import { BehaviorSubject } from 'rxjs';
import { Demographie } from '../model/demographie.model';
import { Observable } from 'rxjs'; 
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { DemographieWrapper } from '../model/DemographieWrapped.model';
import { AuthService } from '../services/auth.service';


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

  constructor(private http: HttpClient , private authService : AuthService) {}

  listeMangas(): Observable<Manga[]> { 
    return this.http.get<Manga[]>(environment.apiURL+"/all");
  }

  ajouterManga(man: Manga): Observable<Manga> {
    return this.http.post<Manga>(environment.apiURL+"/addman", man);
  }

  supprimerManga(id: number) {
    const url = `${environment.apiURL}/delman/${id}`; 
    return this.http.delete(url);
  }

  consulterManga(id: number): Observable<Manga> {
    const url = `${environment.apiURL}/getbyid/${id}`; 
    return this.http.get<Manga>(url);
  }

  updateManga(man: Manga): Observable<Manga> {
    return this.http.put<Manga>(environment.apiURL+"/updateman", man);
  }

  listeDemographies(): Observable<DemographieWrapper> {
    return this.http.get<DemographieWrapper>(this.apiURLDem)
  }


  consulterDemographie(id: number): Observable<Demographie> {
    const url = `${this.apiURLDem}/${id}`;
    return this.http.get<Demographie>(url);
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
    return this.http.post<Demographie>(this.apiURLDem, dem);
  }

  updateDemographie(dem: Demographie): Observable<Demographie> {
    const url = `${this.apiURLDem}/${dem.idDem}`;
    return this.http.put<Demographie>(url, dem);
  }
}