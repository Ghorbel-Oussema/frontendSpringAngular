import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

export interface EtudiantMeDto {
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  groupeId?: number;
  groupeNom?: string;
}

export interface NoteDto {
  id: number;
  valeur: number;
  coursCode?: string;
  coursTitre?: string;
}

export interface SeanceDto {
  id: number;
  date: string;        // LocalDate -> string "YYYY-MM-DD"
  heureDebut: string;  // LocalTime -> string "HH:mm:ss"
  heureFin: string;
  salleId?: number;
  salleNom?: string;
  coursCode?: string;
  coursTitre?: string;
  formateurId?: number;
  formateurNom?: string;
  groupeId?: number;
  groupeNom?: string;
}

export interface CoursDetailsDto {
  code: string;
  titre: string;
  description: string;
  formateurId?: number;
  formateurNom?: string;
  specialiteId?: number;
  specialiteNom?: string;
}

@Injectable({ providedIn: 'root' })
export class EtudiantApiService {
  private base = environment.apiUrl + '/etudiant'; // ex: http://localhost:8080/api/etudiant

  constructor(private http: HttpClient) {}

  me(): Observable<EtudiantMeDto> {
    return this.http.get<EtudiantMeDto>(`${this.base}/me`);
  }

  myNotes(): Observable<NoteDto[]> {
    return this.http.get<NoteDto[]>(`${this.base}/me/notes`);
  }

  myNotesByCours(code: string): Observable<NoteDto[]> {
    return this.http.get<NoteDto[]>(`${this.base}/me/notes/${code}`);
  }

  mySeances(from?: string, to?: string): Observable<SeanceDto[]> {
    let params = new HttpParams();
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);

    return this.http.get<SeanceDto[]>(`${this.base}/me/seances`, { params });
  }

  coursDetails(code: string): Observable<CoursDetailsDto> {
    return this.http.get<CoursDetailsDto>(`${this.base}/me/cours/${code}`);
  }

  planningPdf(from?: string, to?: string): Observable<Blob> {
    let params = new HttpParams();
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);

    return this.http.get(`${this.base}/me/seances/pdf`, {
      params,
      responseType: 'blob'
    });
  }
}
