import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface FormateurDto {
  id: number;
  nom: string;
  email?: string;
  specialiteId?: number;
  specialiteNom?: string;
}

export interface CoursDto {
  code: string;
  titre: string;
  description?: string;
}

export interface CoursDetailsDto {
  code: string;
  titre: string;
  description?: string;
  formateurId?: number;
  formateurNom?: string;
  specialiteId?: number;
  specialiteNom?: string;
}

export interface SeanceDto {
  id: number;
  date: string;        // YYYY-MM-DD
  heureDebut: string;  // HH:mm:ss
  heureFin: string;
  coursCode?: string;
  coursTitre?: string;
  groupeId?: number;
  groupeNom?: string;
  salleId?: number;
  salleNom?: string;
  formateurId?: number;
  formateurNom?: string;
}

export interface EtudiantMeDto {
  matricule: string;
  nom?: string;
  prenom?: string;
  groupeId?: number;
  groupeNom?: string;
  email?: string;
}

export interface NoteDto {
  id?: number;
  valeur: number;
  etudiantMatricule?: string | null;
  coursCode?: string;
  coursTitre?: string;
}

export interface NoteUpsertDto {
  etudiantMatricule: string;
  coursCode: string;
  valeur?: number ;
}

export interface GroupeMiniDto {
  id: number;
  nom: string;
}

export interface GroupeNotesDto {
  groupeId: number;
  groupeNom: string;
  moyenne: number;
}

@Injectable({ providedIn: 'root' })
export class FormateurApiService {
  private base = 'http://localhost:8080/api/formateur';

  constructor(private http: HttpClient) {}

  me(): Observable<FormateurDto> {
    return this.http.get<FormateurDto>(`${this.base}/me`);
  }

  myCours(): Observable<CoursDto[]> {
    return this.http.get<CoursDto[]>(`${this.base}/me/cours`);
  }

  coursDetails(code: string): Observable<CoursDetailsDto> {
    return this.http.get<CoursDetailsDto>(`${this.base}/me/cours/${code}`);
  }

  coursSeances(code: string, from?: string, to?: string): Observable<SeanceDto[]> {
    let params = new HttpParams();
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);
    return this.http.get<SeanceDto[]>(`${this.base}/me/cours/${code}/seances`, { params });
  }

  coursGroupes(code: string): Observable<GroupeMiniDto[]> {
    return this.http.get<GroupeMiniDto[]>(`${this.base}/me/cours/${code}/groupes`);
  }

  groupesNotes(code: string): Observable<GroupeNotesDto[]> {
    return this.http.get<GroupeNotesDto[]>(`${this.base}/me/cours/${code}/groupes-notes`);
  }

  planning(from?: string, to?: string, coursCode?: string, groupeId?: number, salleId?: number): Observable<SeanceDto[]> {
    let params = new HttpParams();
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);
    if (coursCode) params = params.set('coursCode', coursCode);
    if (groupeId != null) params = params.set('groupeId', String(groupeId));
    if (salleId != null) params = params.set('salleId', String(salleId));
    return this.http.get<SeanceDto[]>(`${this.base}/me/seances`, { params });
  }

  studentsOfGroup(groupeId: number): Observable<EtudiantMeDto[]> {
    return this.http.get<EtudiantMeDto[]>(`${this.base}/groupes/${groupeId}/etudiants`);
  }

  studentsOfGroupForCours(code: string, groupeId: number): Observable<EtudiantMeDto[]> {
    return this.http.get<EtudiantMeDto[]>(`${this.base}/me/cours/${code}/groupes/${groupeId}/etudiants`);
  }

  notesByCoursAndGroupe(coursCode: string, groupeId: number): Observable<NoteDto[]> {
    const params = new HttpParams()
      .set('coursCode', coursCode)
      .set('groupeId', String(groupeId));
    return this.http.get<NoteDto[]>(`${this.base}/me/notes`, { params });
  }

  upsertNote(body: NoteUpsertDto): Observable<NoteDto> {
    return this.http.post<NoteDto>(`${this.base}/notes`, body);
  }

  avgCours(code: string): Observable<number> {
    return this.http.get<number>(`${this.base}/stats/cours/${code}/moyenne`);
  }

  avgCoursGroupe(code: string, groupeId: number): Observable<number> {
    return this.http.get<number>(`${this.base}/stats/cours/${code}/groupes/${groupeId}/moyenne`);
  }

  notesPdf(coursCode: string, groupeId: number): Observable<Blob> {
    const params = new HttpParams()
      .set('coursCode', coursCode)
      .set('groupeId', String(groupeId));

    return this.http.get(`${this.base}/me/notes/pdf`, {
      params,
      responseType: 'blob'
    });
  }
}
